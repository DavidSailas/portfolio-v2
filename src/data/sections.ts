import type { Section } from "../types/content";

// Profile + gallery images.
// Drop your files into src/assets with these exact names, or change the
// paths below to match whatever you actually have in that folder.
import photoDavid from "../assets/joker_david.jpg";
import img1 from "../assets/image1.png";
import img2 from "../assets/image2.png";
import img3 from "../assets/image3.png";
import img4 from "../assets/image4.png";
import img5 from "../assets/image5.jpg";

export const sections: Section[] = [
  {
    id: "about",
    label: "About",
    caseNumber: "CASE NO. 001",
    title: "Subject Profile",
    summary: "Background on the person behind this archive.",
    stamp: "ON FILE",
    kind: "about",
    about: {
      photo: photoDavid,
      name: "David Sailas Villondo",
      role: "Junior Full-Stack & Mobile Developer",
      body: [
        "OPEN TO OPPORTUNITIES",
        "Technical developer focused on architecting high-performance web and mobile solutions.",
        "Experienced in full-stack integration, database optimization, and tactical UI design.",
        "Committed to clean code standards and rapid deployment cycles within agile development environments.",
      ],
      techStack: {
        frontend: ["React", "Expo", "Next.js", "Tailwind", "CSS", "HTML5", "JavaScript"],
        backend: ["PHP", "Laravel", "Node.js", "TypeScript", "C", "C#", "C++", "Java", "MySQL", "Firebase"],
        tools: ["Git", "GitHub", "Discord", "VS Code", "ViteJs", "Livewire", "Trello", "Figma", "Canva"],
      },
      hobbies: [
        { label: "Competitive Gaming" },
        { label: "Content Creation" },
        { label: "Physical Endurance" },
        { label: "Analog Sketching" },
        { label: "Systems Development" },
        { label: "Acoustic Processing" },
      ],
      entries: [
        { label: "Status", value: "Open to opportunities" },
        { label: "Specialty", value: "Junior Full-Stack & Mobile Developer" },
      ],
    },
  },
  {
    id: "education",
    label: "Education",
    caseNumber: "CASE NO. 002",
    title: "Academic Record",
    summary: "Formal training on file for the subject.",
    stamp: "ON FILE",
    kind: "education",
    timeline: [
      {
        role: "Bachelor of Science in Information Technology",
        org: "St. Cecilia's College – Cebu, Inc., Minglanilla, Cebu",
        period: "May 2026",
        note: "Thesis: \u201cSchool Guidance Record Management System (SGRMS)\u201d",
      },
      {
        role: "Senior High School Graduate — TVL",
        org: "St. Cecilia's College – Cebu, Inc., Minglanilla, Cebu",
        period: "June 2022",
      },
    ],
  },
  {
    id: "experience",
    label: "Experience",
    caseNumber: "CASE NO. 003",
    title: "Field Assignments",
    summary: "Roles held and duties carried out, most recent first.",
    stamp: "VERIFIED",
    kind: "experience",
    timeline: [
      { role: "Application Developer", org: "JMS One IT — Intern", period: "2026" },
      { role: "Technical IT Support", org: "CFAI — Intern", period: "2026" },
      { role: "Full Stack Developer", org: "St. Cecilia's College — Student", period: "2025" },
      { role: "Full Stack Developer", org: "St. Cecilia's College — Student", period: "2024" },
      { role: "Developer", org: "St. Cecilia's College — Student", period: "2023" },
    ],
  },
  {
    id: "certifications",
    label: "Certifications",
    caseNumber: "CASE NO. 004",
    title: "Credentials Recovered",
    summary: "Evidence of formal training and completed programs.",
    stamp: "VERIFIED",
    kind: "certifications",
    certifications: [
      { id: "INT-01", name: "Application Developer Internship", issuer: "JMS One IT", status: "VERIFIED", file: "/certs/jms_internship.pdf" },
      { id: "INT-02", name: "Technical Support Internship", issuer: "CFAI", status: "VERIFIED", file: "/certs/cfai_internship.pdf" },
      { id: "SEM-01", name: "Cebu ICT Student Congress 2024", issuer: "PSITE Central Visayas", status: "PENDING_RETRIEVAL" },
      { id: "SEM-02", name: "Basic Fiber Optic Installation Seminar", issuer: "St. Cecilia's College", status: "PENDING_RETRIEVAL" },
    ],
  },
  {
    id: "services",
    label: "Services",
    caseNumber: "CASE NO. 005",
    title: "Services Rendered",
    summary: "What this operative is available to be hired for.",
    kind: "services",
    services: [
      {
        id: "01",
        title: "FULL-STACK WEB DEVELOPMENT",
        description: "End-to-end web solutions, from database architecture to frontend interfaces. Migrated legacy PHP systems to modern Laravel frameworks and integrated React for performance.",
        tags: ["React", "Laravel", "PHP", "NetBeans"],
      },
      {
        id: "02",
        title: "MOBILE APPLICATION DEVELOPMENT",
        description: "Engineering cross-platform mobile experiences using React Native and Expo. Experienced in cloud integration via Firebase for real-time synchronization.",
        tags: ["React Native", "Expo", "Firebase"],
      },
      {
        id: "03",
        title: "DATABASE ARCHITECTURE & OPTIMIZATION",
        description: "Hybrid data management: secure authentication via Firebase, with optimized relational database structuring for high-performance media storage.",
        tags: ["MySQL", "Firebase", "Supabase", "SQL"],
      },
      {
        id: "04",
        title: "UI/UX INTERFACE DESIGN",
        description: "Research-driven design. I adapt diverse aesthetics — from professional corporate layouts to immersive, game-inspired visuals — to fit project requirements.",
        tags: ["UI/UX", "Figma", "SVG", "Responsive"],
      },
    ],
  },
  {
    id: "projects",
    label: "Project Archive",
    caseNumber: "CASE NO. 006",
    title: "Closed Cases",
    summary: "Selected projects, shipped and filed away by category.",
    stamp: "CLOSED",
    kind: "projects",
    projectGroups: [
      {
        category: "CAPSTONE",
        items: [
          { id: "01", title: "SGRMS", desc: "School Guidance Record Management System. A robust solution for automating student record tracking and reporting.", tags: ["PHP", "Laravel", "MySQL", "Node.js"] },
        ],
      },
      {
        category: "INTERNSHIP",
        items: [
          { id: "02", title: "LGSA", desc: "Customized educational management system for Lamb of God Special Education Academy.", tags: ["React", "JavaScript", "CSS"] },
          { id: "03", title: "ITKonek", desc: "Mobile platform for booking IT services, developed during internship at JMS One IT.", tags: ["Expo", "JavaScript", "ViteJs", "Firebase"] },
        ],
      },
      {
        category: "ACADEMIC",
        items: [
          { id: "04", title: "BTT", desc: "Bank Transaction Tracker. Java-based financial monitoring tool.", tags: ["Java", "MySQL"] },
          { id: "05", title: "Thrifty", desc: "E-commerce interface for apparel retail.", tags: ["Java", "MySQL"] },
          { id: "06", title: "Retail-Store", desc: "Integrated sales and inventory management system.", tags: ["Java", "MySQL"] },
        ],
      },
    ],
  },
  {
    id: "gallery",
    label: "Asset Gallery",
    caseNumber: "CASE NO. 007",
    title: "Photographic Evidence",
    summary: "Screenshots, mockups, and visual assets on record.",
    kind: "gallery",
    gallery: [
      { id: "EV-01", title: "CFAI Certification", desc: "Technical IT Support recognition.", src: img1 },
      { id: "EV-02", title: "JMS One IT Certification", desc: "Internship completion award.", src: img2 },
      { id: "EV-03", title: "Mobile App Project", desc: "Functional prototype development.", src: img3 },
      { id: "EV-04", title: "LGSA Landing Page", desc: "UI/UX implementation preview.", src: img4 },
      { id: "EV-05", title: "Graduation Portrait", desc: "Academic completion milestone.", src: img5 },
    ],
  },
  {
    id: "contact",
    label: "Contact",
    caseNumber: "CASE NO. 008",
    title: "Get In Touch",
    summary: "How to reach the subject of this archive.",
    kind: "contact",
    contact: [
      { label: "PRIMARY EMAIL", value: "davidvillondo@gmail.com", copy: true },
      { label: "DIRECT LINE", value: "+63 9938 507 294" },
      { label: "LINKEDIN", value: "/in/david-villondo", href: "https://www.linkedin.com/in/david-villondo" },
      { label: "GITHUB", value: "/DavidSailas", href: "https://github.com/DavidSailas" },
      { label: "FACEBOOK", value: "David Sailas V. Romano" },
      { label: "INSTAGRAM", value: "@code_dasai" },
      { label: "TIKTOK", value: "@davidvillondo", href: "https://www.tiktok.com/@davidvillondo" },
    ],
  },
];
