import type { ReactElement } from "react";
import Skeleton from "../../../components/ui/Skeleton/Skeleton";
import "../../../styles/skeleton/devlogDetailSkeleton.css";

const introLines = [1, 2, 3];
const sectionLines = [1, 2, 3, 4];
const calloutLines = [1, 2, 3, 4];
const excerptLines = [1, 2, 3];
const cards = [1, 2];

export default function DevlogDetailSkeleton(): ReactElement {
  return (
    <div className="devlog-detail-skeleton">
      <p className="devlog-detail-skeleton-status" role="status">
        Loading article…
      </p>

      <div className="devlog-detail-skeleton-page">
        <div className="devlog-detail-skeleton-back">
          <Skeleton variant="text" width="9rem" />
        </div>

        <div className="devlog-detail-skeleton-article">
          <div className="devlog-detail-skeleton-article-top">
            <Skeleton width="5.5rem" height="1.7rem" className="devlog-detail-skeleton-pill" />
            <Skeleton variant="text" width="5rem" height="0.75rem" />
          </div>

          <div className="devlog-detail-skeleton-title">
            <Skeleton />
            <Skeleton />
          </div>

          <div className="devlog-detail-skeleton-author">
            <Skeleton variant="circle" width="2.5rem" height="2.5rem" />
            <div className="devlog-detail-skeleton-author-text">
              <Skeleton variant="text" width="8rem" height="1rem" />
              <Skeleton variant="text" width="6rem" height="0.8rem" />
            </div>
          </div>

          <div className="devlog-detail-skeleton-lines">
            {introLines.map((line) => (
              <Skeleton key={line} variant="text" />
            ))}
          </div>

          <Skeleton
            variant="text"
            width="40%"
            height="1.1rem"
            className="devlog-detail-skeleton-heading"
          />

          <div className="devlog-detail-skeleton-lines">
            {sectionLines.map((line) => (
              <Skeleton key={line} variant="text" />
            ))}
          </div>

          <div className="devlog-detail-skeleton-callout">
            <Skeleton variant="text" width="35%" height="0.95rem" />
            <div className="devlog-detail-skeleton-lines">
              {calloutLines.map((line) => (
                <Skeleton key={line} variant="text" />
              ))}
            </div>
          </div>
        </div>
      </div>

      <section className="devlog-detail-skeleton-related">
        <div className="devlog-detail-skeleton-related-heading">
          <Skeleton width="12rem" height="1.6rem" />
          <Skeleton variant="text" width="5.5rem" height="1.25rem" />
        </div>

        <div className="devlog-detail-skeleton-cards">
          {cards.map((card) => (
            <div key={card} className="devlog-detail-skeleton-card">
              <div className="devlog-detail-skeleton-card-content">
                <div className="devlog-detail-skeleton-card-meta">
                  <Skeleton
                    width="6rem"
                    height="1.2rem"
                    className="devlog-detail-skeleton-pill"
                  />
                  <Skeleton variant="text" width="3.5rem" height="0.62rem" />
                </div>
                <Skeleton height="1.1rem" className="devlog-detail-skeleton-card-title" />
                <div className="devlog-detail-skeleton-card-lines">
                  {excerptLines.map((line) => (
                    <Skeleton key={line} variant="text" />
                  ))}
                </div>
              </div>

              <div className="devlog-detail-skeleton-card-footer">
                <div className="devlog-detail-skeleton-card-author">
                  <Skeleton variant="circle" width="2rem" height="2rem" />
                  <Skeleton variant="text" width="6rem" height="0.65rem" />
                </div>
                <Skeleton variant="text" width="5.5rem" height="0.62rem" />
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}