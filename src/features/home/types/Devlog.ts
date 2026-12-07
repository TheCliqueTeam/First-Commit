export type DevlogAccent = "blue" | "teal" | "red" | "navy";

export type DevlogItem = {
  id: string | number;
  category: string;
  dateTime: string;
  title: string;
  excerpt: string;
  accent: DevlogAccent;
  author: {
    name: string;
    image: string;
  };
};
