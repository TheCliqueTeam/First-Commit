import type { ReactElement } from "react";
import Skeleton from "../../../../components/ui/Skeleton/Skeleton";
import "../../../../styles/homepage/projectPageDetail/projectPageDetail.css";
import "../../../../styles/skeleton/projectPageDetailSkeleton.css";

const boxes = [1, 2];
const tools = [1, 2, 3, 4, 5];
const developers = [1, 2, 3, 4];
const lessons = [1, 2, 3];

export default function ProjectPageDetailSkeleton(): ReactElement {
  return (
    <section className="project-page-detail" aria-busy="true" aria-label="Loading project details">
      <div className="project-page-detail-top">
        <Skeleton variant="text" width={130} />
        <Skeleton variant="text" width={150} />
      </div>

      <div className="project-page-detail-intro">
        <Skeleton className="project-page-detail-intro-image" />
        <div className="project-page-detail-intro-content project-page-detail-skeleton-content">
          <Skeleton width={100} height={22} />
          <Skeleton width={220} height={32} />
          <div className="project-page-detail-skeleton-lines">
            <Skeleton variant="text" />
            <Skeleton variant="text" />
            <Skeleton variant="text" width="60%" />
          </div>
          <div className="project-page-detail-intro-buttons">
            <Skeleton width={110} height={28} />
            <Skeleton width={110} height={28} />
          </div>
        </div>
      </div>

      <div className="project-page-detail-row">
        {boxes.map((box) => (
          <div key={box} className="project-page-detail-box project-page-detail-skeleton-card">
            <div className="project-page-detail-skeleton-lines">
              <Skeleton variant="text" width="40%" height={24} />
              <Skeleton variant="text" />
              <Skeleton variant="text" />
              <Skeleton variant="text" />
              <Skeleton variant="text" width="70%" />
            </div>
          </div>
        ))}
      </div>

      <div className="project-page-detail-row">
        <div className="project-page-detail-tools">
          <Skeleton
            variant="text"
            width={80}
            height={20}
            className="project-page-detail-tools-title"
          />
          <div className="project-page-detail-tools-list">
            {tools.map((tool) => (
              <Skeleton key={tool} width={80} height={24} />
            ))}
          </div>
        </div>
        <div className="project-page-detail-developers">
          <Skeleton
            variant="text"
            width={110}
            height={20}
            className="project-page-detail-developers-title"
          />
          <div className="project-page-detail-developers-list">
            {developers.map((developer) => (
              <Skeleton key={developer} height={32} />
            ))}
          </div>
        </div>
      </div>

      <div className="project-page-detail-lessons">
        <Skeleton
          variant="text"
          width={140}
          height={20}
          className="project-page-detail-lessons-title"
        />
        <div className="project-page-detail-lessons-list">
          {lessons.map((lesson) => (
            <div key={lesson} className="project-page-detail-lessons-item">
              <div className="project-page-detail-skeleton-lines">
                <Skeleton variant="text" width="45%" />
                <Skeleton variant="text" />
                <Skeleton variant="text" width="80%" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}