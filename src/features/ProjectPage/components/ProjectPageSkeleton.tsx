import type { ReactElement } from "react";
import Skeleton from "../../../components/ui/Skeleton/Skeleton";

const cards = [1, 2, 3, 4];

export default function ProjectPageSkeleton(): ReactElement {
  return (
    <div className="project-page-skeleton" aria-busy="true">
      <p className="project-page-skeleton-status" role="status">
        Loading projects…
      </p>

      <div className="project-page-skeleton-filters" aria-hidden="true">
        <Skeleton height="2.4rem" className="project-page-skeleton-search" />
        <div className="project-page-skeleton-filter-group">
          <Skeleton variant="text" width="4rem" />
          <Skeleton width="6rem" height="1.7rem" />
          <Skeleton width="6rem" height="1.7rem" />
          <Skeleton width="6rem" height="1.7rem" />
        </div>
        <div className="project-page-skeleton-filter-group">
          <Skeleton variant="text" width="4rem" />
          <Skeleton width="5rem" height="1.7rem" />
          <Skeleton width="5.5rem" height="1.7rem" />
          <Skeleton width="4.5rem" height="1.7rem" />
        </div>
      </div>

      <div className="project-page-skeleton-grid">
        {cards.map((card) => (
          <article className="project-page-skeleton-card" key={card}>
            <div className="project-page-skeleton-card-header">
              <Skeleton variant="text" width="7rem" height="0.8rem" />
              <Skeleton width="1.75rem" height="1.75rem" />
            </div>
            <div className="project-page-skeleton-card-body">
              <Skeleton className="project-page-skeleton-preview" />
              <div className="project-page-skeleton-card-title">
                <Skeleton variant="text" width={card % 2 === 0 ? "55%" : "68%"} height="1.25rem" />
                <Skeleton variant="text" width="5rem" height="0.7rem" />
              </div>
              <div className="project-page-skeleton-lines">
                <Skeleton variant="text" />
                <Skeleton variant="text" />
                <Skeleton variant="text" width="62%" />
              </div>
              <div className="project-page-skeleton-card-footer">
                <Skeleton width="4.5rem" height="1.4rem" />
                <Skeleton width="4rem" height="1.4rem" />
                <Skeleton width="5rem" height="0.7rem" />
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
