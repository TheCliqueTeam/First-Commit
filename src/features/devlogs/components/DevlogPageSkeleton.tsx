import type { ReactElement } from "react";
import Skeleton from "../../../components/ui/Skeleton/Skeleton";

const cards = [1, 2, 3, 4];

export default function DevlogPageSkeleton(): ReactElement {
  return (
    <div className="devlog-page-skeleton" aria-busy="true">
      <p className="devlog-page-skeleton-status" role="status">
        Loading devlogs…
      </p>

      <div className="devlog-page-skeleton-header">
        <div className="devlog-page-skeleton-filters" aria-hidden="true">
          <Skeleton width="4.2rem" height="1.8rem" />
          <Skeleton width="6.3rem" height="1.8rem" />
          <Skeleton width="6.8rem" height="1.8rem" />
        </div>
      </div>

      <div className="devlog-page-skeleton-list">
        {cards.map((card) => (
          <article className="devlog-page-skeleton-card" key={card}>
            <div className="devlog-page-skeleton-card-top">
              <div className="devlog-page-skeleton-author">
                <Skeleton variant="circle" width="2.75rem" height="2.75rem" />
                <div className="devlog-page-skeleton-author-info">
                  <Skeleton variant="text" width="8rem" height="0.85rem" />
                  <Skeleton variant="text" width="5.5rem" height="0.7rem" />
                </div>
              </div>
              <Skeleton width="6.5rem" height="1.55rem" />
            </div>

            <Skeleton
              variant="text"
              width={`${card % 2 === 0 ? "68%" : "82%"}`}
              height="1.15rem"
            />

            <div className="devlog-page-skeleton-card-bottom">
              <div className="devlog-page-skeleton-lines">
                <Skeleton variant="text" />
                <Skeleton variant="text" />
                <Skeleton variant="text" width="58%" />
              </div>
              <Skeleton variant="text" width="5.5rem" height="0.8rem" />
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
