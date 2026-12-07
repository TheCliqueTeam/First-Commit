
export interface ResumeLink {
  label: string;
  url?: string;
}

export interface Profile {
  name: string;
  role: string;
  location?: string;
  email?: string;
  phone?: string;
  links: ResumeLink[];
}

export interface Education {
  institution: string;
  degree: string;
  field?: string;
  location?: string;
  startDate?: string;
  endDate?: string;
  description?: string[];
}

export interface Experience {
  position: string;
  organization: string;
  type?: string;
  location?: string;
  startDate?: string;
  endDate?: string;
  description: string[];
}

export interface Project {
  title: string;
  subtitle?: string;
  description: string[];
  technologies: string[];
  startDate?: string;
  endDate?: string;
  links?: ResumeLink[];
  image?: string;
}

export interface SkillGroup {
  name: string;
  color?: string;
  skills: string[];
}

export interface Certificate {
  title: string;
  institute: string;
  date?: string;
  startDate?: string;
  endDate?: string;
  topics?: string[];
}

export interface Language {
  name: string;
  proficiency: string;
}

export interface DevLog {
  title: string;
  date?: string;
  url: string;
}

export interface Resume {
  slug: string;
  profile: Profile;
  summary: string;
  education: Education[];
  experience: Experience[];
  projects: Project[];
  skills: SkillGroup[];
  certificates: Certificate[];
  languages: Language[];
  devLogs: DevLog[];
  resumeFile: string;
}
