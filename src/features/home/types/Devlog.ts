export type DevlogAccent = "blue" | "teal" | "red" | "navy";

export type DevlogItem = {
  id: number;
  slug: string;
  category: string;
  dateTime: string;
  title: string;
  excerpt: string;
  accent: DevlogAccent;
  author: {
    name: string;
  };
};
