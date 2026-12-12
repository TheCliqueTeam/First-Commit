import type { ReactElement, ReactNode } from "react";
import Skeleton from "../../../../components/ui/Skeleton/Skeleton";
import "../../../../styles/Skeleton/resumeSkeleton.css";

const counters = [1, 2, 3, 4, 5, 6, 7, 8];
const socialLinks = [1, 2, 3, 4];
const devlogs = [1, 2];
const skills = [
  { id: 1, lines: 2 },
  { id: 2, lines: 1 },
  { id: 3, lines: 2 },
  { id: 4, lines: 2 },
  { id: 5, lines: 2 },
];
const projects = [
  { id: 1, pills: 1 },
  { id: 2, pills: 3 },
  { id: 3, pills: 3 },
];

type ResumeSkeletonLinesProps = {
  count: number;
};

function ResumeSkeletonLines({
  count,
}: ResumeSkeletonLinesProps): ReactElement {
  return (
    <div className="resume-skeleton-lines">
      {counters.slice(0, count).map((line) => (
        <Skeleton key={line} variant="text" />
      ))}
    </div>
  );
}

type ResumeSkeletonSectionProps = {
  className: string;
  headingWidth: string;
  children: ReactNode;
};

function ResumeSkeletonSection({
  className,
  headingWidth,
  children,
}: ResumeSkeletonSectionProps): ReactElement {
  return (
    <section className={`resume-skeleton-section ${className}`}>
      <div className="resume-skeleton-section-heading">
        <Skeleton width={headingWidth} />
      </div>
      {children}
    </section>
  );
}

export default function ResumeSkeleton(): ReactElement {
  return (
    <div className="grid">
      <div className="resume-skeleton" aria-busy="true">
        <p className="resume-skeleton-status" role="status">
          Loading resume…
        </p>

        <div className="resume-skeleton-actions">
          <Skeleton variant="text" width="9rem" />
          <div className="resume-skeleton-actions-right">
            <Skeleton
              width="8rem"
              height="2rem"
              className="resume-skeleton-pill"
            />
            <Skeleton
              width="10rem"
              height="2rem"
              className="resume-skeleton-pill"
            />
          </div>
        </div>

        <div className="resume-skeleton-intro">
          <Skeleton variant="circle" className="resume-skeleton-intro-image" />
          <div className="resume-skeleton-intro-title">
            <Skeleton width="14rem" />
            <Skeleton variant="text" width="9rem" />
          </div>
          <div className="resume-skeleton-intro-links">
            {socialLinks.map((link) => (
              <Skeleton
                key={link}
                width="6rem"
                height="1.5rem"
                className="resume-skeleton-pill"
              />
            ))}
          </div>
          <Skeleton className="resume-skeleton-intro-interest" />
        </div>

        <div className="resume-skeleton-columns">
          <div className="resume-skeleton-column resume-skeleton-column-left">
            <ResumeSkeletonSection
              className="resume-skeleton-about"
              headingWidth="7rem"
            >
              <ResumeSkeletonLines count={8} />
            </ResumeSkeletonSection>

            <ResumeSkeletonSection
              className="resume-skeleton-skills"
              headingWidth="5rem"
            >
              <ul className="resume-skeleton-list">
                {skills.map((skill) => (
                  <li key={skill.id} className="resume-skeleton-skill">
                    <Skeleton variant="circle" width="0.4rem" height="0.4rem" />
                    <ResumeSkeletonLines count={skill.lines} />
                  </li>
                ))}
              </ul>
            </ResumeSkeletonSection>
          </div>

          <div className="resume-skeleton-column resume-skeleton-column-right">
            <ResumeSkeletonSection
              className="resume-skeleton-experience"
              headingWidth="16rem"
            >
              <div className="resume-skeleton-row">
                <Skeleton variant="text" width="14rem" height="0.875rem" />
                <Skeleton variant="text" width="5.5rem" height="0.5rem" />
              </div>
              <ResumeSkeletonLines count={3} />
            </ResumeSkeletonSection>

            <ResumeSkeletonSection
              className="resume-skeleton-devlogs"
              headingWidth="6rem"
            >
              <ul className="resume-skeleton-list">
                {devlogs.map((devlog) => (
                  <li key={devlog} className="resume-skeleton-devlog">
                    <Skeleton variant="text" width="60%" height="0.8rem" />
                    <Skeleton variant="text" width="3.5rem" height="0.5rem" />
                  </li>
                ))}
              </ul>
            </ResumeSkeletonSection>

            <ResumeSkeletonSection
              className="resume-skeleton-education"
              headingWidth="7rem"
            >
              <div className="resume-skeleton-row">
                <div className="resume-skeleton-row-text">
                  <Skeleton variant="text" width="13rem" height="0.8rem" />
                  <Skeleton variant="text" width="10rem" height="0.625rem" />
                </div>
                <Skeleton variant="text" width="4.5rem" height="0.5rem" />
              </div>
            </ResumeSkeletonSection>
          </div>
        </div>

        <section className="resume-skeleton-projects">
          <div className="resume-skeleton-projects-heading">
            <Skeleton width="7rem" height="1.5rem" />
            <div className="resume-skeleton-projects-buttons">
              <Skeleton width="31px" height="31px" />
              <Skeleton width="31px" height="31px" />
            </div>
          </div>

          <div className="resume-skeleton-projects-list">
            {projects.map((project) => (
              <div key={project.id} className="resume-skeleton-project">
                <Skeleton className="resume-skeleton-project-image" />
                <div className="resume-skeleton-row">
                  <Skeleton variant="text" width="7rem" height="0.875rem" />
                  <Skeleton variant="text" width="6rem" height="0.5rem" />
                </div>
                <div className="resume-skeleton-tags">
                  {counters.slice(0, project.pills).map((pill) => (
                    <Skeleton
                      key={pill}
                      width="4rem"
                      height="1.1rem"
                      className="resume-skeleton-pill"
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
