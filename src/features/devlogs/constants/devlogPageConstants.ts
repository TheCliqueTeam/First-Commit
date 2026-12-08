import type { DevlogPageCategory, DevlogPageFilter } from "../../home/types/devlogPageTypes";
export const DevlogPageCategoryLabels: Record<DevlogPageCategory, string> = {
    "technical": "Technical",
    "bug-fix": "Bug Fix",
    "learn": "Learn"
};  
export const DevlogPageFilterOptions: DevlogPageFilter[] = ["all", "technical", "bug-fix", "learn"];