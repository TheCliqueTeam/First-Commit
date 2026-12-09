import type {
  DevlogPageCategory,
  DevlogPageFilter,
} from "../../home/types/devlogPageTypes";

export const DevlogPageCategoryLabels: Record<DevlogPageCategory, string> = {
  technical: "Technical",
  teamwork: "Teamwork",
};

export const DevlogPageFilterOptions: DevlogPageFilter[] = [
  "all",
  "technical",
  "teamwork",
];
