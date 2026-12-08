import type { DevlogDetail } from "./DevlogDetail";

export type DevlogSummary = Omit<DevlogDetail, "introduction" | "sections"> & {
  excerpt: string;
  accent: "blue" | "teal" | "red" | "navy";
};

export type DevlogContent = Pick<
  DevlogDetail,
  "id" | "slug" | "introduction" | "sections"
>;

export type DevlogPageData = {
  article: DevlogDetail;
  relatedDevlogs: DevlogSummary[];
};
