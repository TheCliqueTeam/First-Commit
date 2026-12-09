import { Link } from "react-router-dom";
import type { Project } from "../types/Project";
import ProjectPreview from "./ProjectPreview";
import { RightLineArrowIcon } from "../../../assets/icons/arrows/RightArrowsIcon";

type ProjectCardProps = { project: Project };

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article
      className="project-card"
      data-tone={project.tone}
      aria-labelledby={`${project.id}-title`}
    >
      <header className="project-card-header">
        <span className="project-category">
          <span className="project-dot" aria-hidden="true" />
          {project.category}
        </span>
        <Link
          className="project-details-button"
          to={`/projects/${project.slug}`}
          aria-label={`View details for ${project.name}`}
        >
          <RightLineArrowIcon className="rotate-arrow" />
        </Link>
      </header>
      <div className="project-card-body">
        <Link
          className="project-preview-link"
          to={`/projects/${project.slug}`}
          aria-label={`View ${project.name} project details`}
        >
          <ProjectPreview name={project.name} image={project.previewImage} />
        </Link>
        <div className="project-heading">
          <h3 id={`${project.id}-title`}>
            <Link to={`/projects/${project.slug}`}>{project.name}</Link>
          </h3>
          <span className="project-author">@{project.author}</span>
        </div>
        <p className="project-description">{project.description}</p>
        <footer className="project-card-footer">
          <ul className="project-technologies" aria-label="Technologies">
            {project.technologyTags.map((technology) => (
              <li key={technology.name} data-color={technology.color}>
                {technology.name}
              </li>
            ))}
          </ul>
          <span className="project-period">{project.period}</span>
        </footer>
      </div>
    </article>
  );
}
