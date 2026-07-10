// Every sound in this file is synthesized at runtime with the Web Audio
// API — there are no .mp3/.wav assets to ship or load. That means zero
// network requests for audio and total control over the "game-y" feel.

type SfxName = "hover" | "click" | "open" | "close" | "stamp" | "toggle";

class AudioEngine {
  private ctx: AudioContext | null = null;
  private master: GainNode | null = null;
  private sfxGain: GainNode | null = null;
  private musicGain: GainNode | null = null;
  private muted = false;
  private musicStarted = false;
  private musicNodes: { stop: () => void } | null = null;

  /** Must be called from inside a user gesture handler (click/keydown/etc). */
  private ensureContext() {
    if (this.ctx) return this.ctx;
    const Ctor = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    const ctx = new Ctor();

    const master = ctx.createGain();
    master.gain.value = this.muted ? 0 : 1;
    master.connect(ctx.destination);

    const sfxGain = ctx.createGain();
    sfxGain.gain.value = 0.55;
    sfxGain.connect(master);

    const musicGain = ctx.createGain();
    musicGain.gain.value = 0.16;
    musicGain.connect(master);

    this.ctx = ctx;
    this.master = master;
    this.sfxGain = sfxGain;
    this.musicGain = musicGain;
    return ctx;
  }

  resume() {
    const ctx = this.ensureContext();
    if (ctx.state === "suspended") ctx.resume();
  }

  setMuted(muted: boolean) {
    this.muted = muted;
    if (this.master && this.ctx) {
      this.master.gain.cancelScheduledValues(this.ctx.currentTime);
      this.master.gain.linearRampToValueAtTime(muted ? 0 : 1, this.ctx.currentTime + 0.08);
    }
  }

  isMuted() {
    return this.muted;
  }

  // ---------------------------------------------------------------
  // SFX — short synthesized blips built from oscillators + envelopes
  // ---------------------------------------------------------------

  play(name: SfxName) {
    const ctx = this.ensureContext();
    if (ctx.state === "suspended") ctx.resume();
    const t0 = ctx.currentTime;

    switch (name) {
      case "hover":
        this.tone(t0, { freq: 720, type: "sine", dur: 0.06, gain: 0.09, glideTo: 900 });
        break;
      case "click":
        this.tone(t0, { freq: 340, type: "square", dur: 0.045, gain: 0.14, glideTo: 220 });
        this.tone(t0 + 0.02, { freq: 880, type: "sine", dur: 0.05, gain: 0.08 });
        break;
      case "open":
        this.tone(t0, { freq: 180, type: "sawtooth", dur: 0.22, gain: 0.11, glideTo: 420 });
        this.noiseBurst(t0, 0.18, 0.05, 1400);
        break;
      case "close":
        this.tone(t0, { freq: 420, type: "sawtooth", dur: 0.18, gain: 0.1, glideTo: 140 });
        break;
      case "stamp":
        this.thud(t0);
        break;
      case "toggle":
        this.tone(t0, { freq: 500, type: "triangle", dur: 0.07, gain: 0.1, glideTo: 640 });
        break;
    }
  }

  private tone(
    t0: number,
    opts: { freq: number; type: OscillatorType; dur: number; gain: number; glideTo?: number }
  ) {
    const ctx = this.ctx!;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = opts.type;
    osc.frequency.setValueAtTime(opts.freq, t0);
    if (opts.glideTo) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(opts.glideTo, 1), t0 + opts.dur);
    }
    gain.gain.setValueAtTime(0.0001, t0);
    gain.gain.exponentialRampToValueAtTime(opts.gain, t0 + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.0001, t0 + opts.dur);
    osc.connect(gain);
    gain.connect(this.sfxGain!);
    osc.start(t0);
    osc.stop(t0 + opts.dur + 0.02);
  }

  private noiseBurst(t0: number, dur: number, level: number, filterFreq: number) {
    const ctx = this.ctx!;
    const bufferSize = Math.floor(ctx.sampleRate * dur);
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / bufferSize);

    const src = ctx.createBufferSource();
    src.buffer = buffer;
    const filter = ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.value = filterFreq;
    const gain = ctx.createGain();
    gain.gain.value = level;

    src.connect(filter);
    filter.connect(gain);
    gain.connect(this.sfxGain!);
    src.start(t0);
  }

  private thud(t0: number) {
    const ctx = this.ctx!;
    const osc = ctx.createOscillator();
    osc.type = "sine";
    osc.frequency.setValueAtTime(140, t0);
    osc.frequency.exponentialRampToValueAtTime(48, t0 + 0.16);
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, t0);
    gain.gain.exponentialRampToValueAtTime(0.35, t0 + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.22);
    osc.connect(gain);
    gain.connect(this.sfxGain!);
    osc.start(t0);
    osc.stop(t0 + 0.24);
    this.noiseBurst(t0, 0.05, 0.12, 900);
  }

  // ---------------------------------------------------------------
  // Ambient background pad — slow detuned drone + soft LFO-filtered
  // noise "room tone", built entirely from oscillators/noise so no
  // audio file is ever downloaded.
  // ---------------------------------------------------------------

  startMusic() {
    if (this.musicStarted) return;
    const ctx = this.ensureContext();
    if (ctx.state === "suspended") ctx.resume();
    this.musicStarted = true;

    const bus = this.musicGain!;
    const stops: Array<() => void> = [];

    // Two slightly detuned low drones for a slow, uneasy pad.
    const droneFreqs = [55, 55.6, 82.5];
    droneFreqs.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      osc.type = i === 2 ? "triangle" : "sine";
      osc.frequency.value = freq;

      const g = ctx.createGain();
      g.gain.value = 0;
      g.gain.setTargetAtTime(i === 2 ? 0.4 : 0.8, ctx.currentTime, 3);

      const filter = ctx.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.value = 500;

      osc.connect(filter);
      filter.connect(g);
      g.connect(bus);
      osc.start();
      stops.push(() => osc.stop());
    });

    // Slow LFO sweeping a filtered noise bed — a faint "room hum".
    const bufferSize = ctx.sampleRate * 4;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) data[i] = Math.random() * 2 - 1;
    const noise = ctx.createBufferSource();
    noise.buffer = buffer;
    noise.loop = true;

    const noiseFilter = ctx.createBiquadFilter();
    noiseFilter.type = "bandpass";
    noiseFilter.frequency.value = 320;
    noiseFilter.Q.value = 0.7;

    const noiseGain = ctx.createGain();
    noiseGain.gain.value = 0.5;

    const lfo = ctx.createOscillator();
    lfo.frequency.value = 0.05;
    const lfoGain = ctx.createGain();
    lfoGain.gain.value = 140;
    lfo.connect(lfoGain);
    lfoGain.connect(noiseFilter.frequency);

    noise.connect(noiseFilter);
    noiseFilter.connect(noiseGain);
    noiseGain.connect(bus);
    noise.start();
    lfo.start();
    stops.push(() => {
      noise.stop();
      lfo.stop();
    });

    // Occasional distant "bell" tone for a haunted-noir touch.
    let bellTimer: number | null = null;
    const scheduleBell = () => {
      const delay = 9000 + Math.random() * 12000;
      bellTimer = window.setTimeout(() => {
        if (!this.ctx) return;
        const t = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        osc.type = "sine";
        osc.frequency.value = 660;
        const g = this.ctx.createGain();
        g.gain.setValueAtTime(0.0001, t);
        g.gain.exponentialRampToValueAtTime(0.05, t + 0.05);
        g.gain.exponentialRampToValueAtTime(0.0001, t + 2.2);
        osc.connect(g);
        g.connect(bus);
        osc.start(t);
        osc.stop(t + 2.3);
        scheduleBell();
      }, delay);
    };
    scheduleBell();
    stops.push(() => {
      if (bellTimer) window.clearTimeout(bellTimer);
    });

    this.musicNodes = {
      stop: () => stops.forEach((s) => s()),
    };
  }

  stopMusic() {
    if (!this.musicStarted) return;
    this.musicNodes?.stop();
    this.musicNodes = null;
    this.musicStarted = false;
  }
}

export const audioEngine = new AudioEngine();
export type { SfxName };
