export type Contributor = {
  id: string;
  slug: string;
  name: string;
  role: string;
  image: string;
  tone: 'teal' | 'blue' | 'red' | 'muted';
  skills: string[];
  workStatus: "open" | "closed";
};
