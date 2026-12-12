import { useRef } from "react";
import type { Project } from "../../types/resume-types";
import { RightLineArrowIcon } from "../../../../assets/icons/arrows/RightArrowsIcon";
import { formatDateRange } from "../../lib/formatDate";
import { Link } from "react-router-dom";

interface ProjectsSectionProps {
  projects: Project[];
}

function formatAuthorName(author: string) {
  return author.charAt(0).toUpperCase() + author.slice(1);
}

export function ProjectsSection({ projects }: ProjectsSectionProps) {
  const carouselRef = useRef<HTMLOListElement>(null);

  if (!projects.length) return null;

  function scrollCarousel(direction: "left" | "right") {
    const carousel = carouselRef.current;

    if (!carousel) return;

    carousel.scrollBy({
      left: direction === "left" ? -300 : 300,
      behavior: "smooth",
    });
  }

  return (
    <section className="projects-section">
      <h2>Projects</h2>

      {projects.length > 1 && (
        <div className="projects-carousel-button">
          <button
            type="button"
            aria-label="Previous projects"
            onClick={() => scrollCarousel("left")}
            className="projects-carousel-button-left"
          >
            <RightLineArrowIcon className="left-arrow-carousel" />
          </button>

          <button
            type="button"
            aria-label="Next projects"
            onClick={() => scrollCarousel("right")}
            className="projects-carousel-button-right"
          >
            <RightLineArrowIcon className="right-arrow-carousel" />
          </button>
        </div>
      )}

      <ol className="projects-carousel" ref={carouselRef}>
        {projects.map((project) => (
          <li className="project-card" key={project.title}>
            {project.image ? (
              <img
                className="project-card-img"
                src={project.image}
                alt={`${project.title} preview`}
              />
            ) : (
              <div
                className="project-card-no-image"
                aria-label="No project preview available"
              >
                <span>No Preview Available</span>
              </div>
            )}

            <div className="project-card-info">
              <div className="project-card-heading">
                <Link to={`/projects/${project.slug}`} className="project-card-title">{project.title}</Link>

                {(project.startDate || project.endDate) && (
                  <time className="project-card-date">
                    {formatDateRange(project.startDate, project.endDate)}
                  </time>
                )}
              </div>

              {project.subtitle && (
                <p className="project-card-subtitle">{project.subtitle}</p>
              )}
            </div>

            <ul className="project-card-tags">
              {project.tags.map((tag, index) => {
                const isIndividual = tag.label.toLowerCase() === "individually";

                return (
                  <li
                    key={`${tag.label}-${index}`}
                    className={
                      isIndividual
                        ? "project-tag-individual"
                        : "project-tag-collaborative"
                    }
                  >
                    {isIndividual ? (
                      <span className="project-tag-badge">Individually</span>
                    ) : (
                      <>
                        <span className="project-tag-label">with:</span>

                        {tag.authors.map((author) => (
                          <span className="project-tag-badge" key={author}>
                            {formatAuthorName(author)}
                          </span>
                        ))}
                      </>
                    )}
                  </li>
                );
              })}
            </ul>
          </li>
        ))}
      </ol>
    </section>
  );
}
