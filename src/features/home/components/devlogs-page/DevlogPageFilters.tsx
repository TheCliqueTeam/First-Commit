import type { DevlogPageFilter } from "../../types/devlogPageTypes";
import { DevlogPageCategoryLabels, DevlogPageFilterOptions} from "./devlogPageConstants";
interface DevlogPageFiltersProps {
    activeFilter: DevlogPageFilter;
    total:number;
    onChange: (filter: DevlogPageFilter) => void;
  } 
  export function DevlogPageFilters({ activeFilter ,
    total, 
    onChange

   }: DevlogPageFiltersProps) {
    return (
    <div className="devlog-page-filters" role="group" aria-label="Filter devlogs by category">
      {DevlogPageFilterOptions.map((option) => {
        const isActive = option === activeFilter;
        return (
          <button
            key={option} 
            type="button" 
            className={`devlog-page-filter${isActive ? " devlog-page-filter-active" : ""}${option === "all" ? " devlog-page-filter-all" : ""}`} 
            aria-pressed={isActive} 
            onClick={() => onChange(option)} 
          >
            {option === "all" ? `All (${total})` : DevlogPageCategoryLabels[option]}
          </button>
        );
      })}
    </div>
  );
}