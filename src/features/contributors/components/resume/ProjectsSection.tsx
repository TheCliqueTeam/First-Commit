
import { useRef } from "react";
import type { Project } from "../../types/resume-types";
import { RightLineArrowIcon } from "../../../../assets/icons/arrows/RightArrowsIcon";
import { formatDateRange } from "../../lib/formatDate";

interface ProjectsSectionProps {
  projects: Project[];
}

export function ProjectsSection({
  projects,
}: ProjectsSectionProps) {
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
            {project.image && (
              <img
                className="project-card-img"
                src={project.image}
                alt={project.title}
              />
            )}

            <h3 className="project-card-title">
              {project.title}
            </h3>

            {project.subtitle && (
              <p className="project-card-subtitle">
                {project.subtitle}
              </p>
            )}

            {(project.startDate || project.endDate) && (
              <time className="project-card-date">
                {formatDateRange(
                  project.startDate,
                  project.endDate,
                )}
              </time>
            )}

            <p className="project-card-with">Technologies:</p>

            <ul className="project-card-tags">
              {project.technologies.map((technology) => (
                <li key={technology}>{technology}</li>
              ))}
            </ul>

            {project.description.length > 0 && (
              <ul className="project-card-description">
                {project.description.map((description, index) => (
                  <li key={index}>{description}</li>
                ))}
              </ul>
            )}

            {project.links?.length ? (
              <div className="project-card-links">
                {project.links.map((link) => (
                  link.url ? (
                    <a
                      key={link.label}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {link.label}
                    </a>
                  ) : null
                ))}
              </div>
            ) : null}
          </li>
        ))}
      </ol>
    </section>
  );
}
