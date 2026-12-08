export type ProjectPageDetailToolColor = "teal" | "gray" | "red";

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
  date: string;
  tag: string;
  title: string;
  description: string;
  image: string;
  siteLink: string;
  githubLink: string;
  problem: string;
  solution: string;
  tools: ProjectPageDetailTool[];
  developers: ProjectPageDetailDeveloper[];
  lessons: ProjectPageDetailLesson[];
};