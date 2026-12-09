export type Project = {
  id: string;
  tone: 'navy' | 'teal' | 'red' | 'blue';
  category: string;
  name: string;
  author: string;
  description: string;
  previewUrl: string;
  technologies: string[];
  period: string;
};
