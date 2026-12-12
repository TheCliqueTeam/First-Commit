import type { DevlogPageFilter } from "../../home/types/devlogPageTypes";
import {
  DevlogPageCategoryLabels,
  DevlogPageFilterOptions,
} from "../constants/devlogPageConstants";
interface DevlogPageFiltersProps {
  activeFilter: DevlogPageFilter;
  total: number;
  onChange: (filter: DevlogPageFilter) => void;
}
export function DevlogPageFilters({
  activeFilter,
  total,
  onChange,
}: DevlogPageFiltersProps) {
  return (
    <div
      className="devlog-page-filters"
      role="group"
      aria-label="Filter devlogs by category"
    >
      {DevlogPageFilterOptions.map((option) => {
        const isActive = option === activeFilter;
        return (
          <button
            key={option}
            type="button"
            className={`devlog-page-filter devlog-page-filter-${option}${
              isActive ? " devlog-page-filter-active" : ""
            }`}
            aria-pressed={isActive}
            onClick={() => onChange(option)}
          >
            {option === "all"
              ? `All (${total})`
              : DevlogPageCategoryLabels[option]}
          </button>
        );
      })}
    </div>
  );
}
