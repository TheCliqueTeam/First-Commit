export type ProjectPageDetailToolColor = "teal" | "blue" | "red";

export type ProjectPageDetailTool = {
  name: string;
  color: ProjectPageDetailToolColor;
};

export type ProjectPageDetailDeveloper = {
  name: string;
  image: string;
};

export type ProjectPageDetailLesson = {
  number: string;
  title: string;
  text: string;
};

export type ProjectPageDetailData = {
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
  tools: ProjectPageDetailTool[];
  developers: ProjectPageDetailDeveloper[];
  lessons: ProjectPageDetailLesson[];
};
