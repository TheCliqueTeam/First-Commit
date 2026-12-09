export type DevlogPageCategory = "technical" | "teamwork";
export type DevlogPageFilter = "all" | DevlogPageCategory;

export interface DevlogPagePost {
  id: number;
  slug: string;
  title: string;
  date: string;
  summary: string;
  category: DevlogPageCategory;
  authorName: string;
  authorImage: string;
}
