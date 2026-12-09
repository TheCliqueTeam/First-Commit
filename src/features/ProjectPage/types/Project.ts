export type ProjectTone = "navy" | "teal" | "red" | "blue";
export type ProjectToolColor = "teal" | "blue" | "red";

export type Project = {
  id: number;
  slug: string;
  tone: ProjectTone;
  category: string;
  name: string;
  author: string;
  description: string;
  previewImage: string | null;
  technologies: string[];
  technologyTags: {
    name: string;
    color: ProjectToolColor;
  }[];
  period: string;
};

export type ProjectSummary = {
  id: number;
  slug: string;
  title: string;
  tag: string;
};

export type ProjectDetail = {
  id: number;
  slug: string;
  date: string;
  tag: string;
  title: string;
  description: string;
  image: string | null;
  siteLink: string | null;
  githubLink: string | null;
  problem: string;
  solution: string;
  tools: { name: string; color: ProjectToolColor }[];
  developers: { name: string; image: string }[];
  lessons: { number: string; title: string; text: string }[];
};
