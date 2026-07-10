// Shape of the archive's content. Each Section has a `kind` that tells
// FolderFile.tsx which layout to render inside the paper, and a matching
// payload object with that layout's data. Only the payload matching
// `kind` needs to be filled in for a given section.

export interface FileEntry {
  label: string;
  value: string;
}

export interface TechStack {
  frontend: string[];
  backend: string[];
  tools: string[];
}

export interface Hobby {
  label: string;
}

export interface AboutPayload {
  photo: string;
  name: string;
  role: string;
  body: string[];
  techStack: TechStack;
  hobbies: Hobby[];
  entries?: FileEntry[];
}

export interface TimelineItem {
  role: string;
  org: string;
  period: string;
  note?: string;
}

export interface Certification {
  id: string;
  name: string;
  issuer: string;
  status: "VERIFIED" | "PENDING_RETRIEVAL";
  file?: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  tags: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  desc: string;
  tags: string[];
}

export interface ProjectGroup {
  category: string;
  items: ProjectItem[];
}

export interface GalleryItem {
  id: string;
  title: string;
  desc: string;
  src: string;
}

export interface ContactLink {
  label: string;
  value: string;
  href?: string;
  copy?: boolean;
}

export type SectionKind =
  | "about"
  | "education"
  | "experience"
  | "certifications"
  | "services"
  | "projects"
  | "gallery"
  | "contact";

export interface Section {
  id: string;
  label: string;
  caseNumber: string;
  title: string;
  summary: string;
  stamp?: string;
  kind: SectionKind;

  about?: AboutPayload;
  timeline?: TimelineItem[];
  certifications?: Certification[];
  services?: ServiceItem[];
  projectGroups?: ProjectGroup[];
  gallery?: GalleryItem[];
  contact?: ContactLink[];
  body?: string[];
}
