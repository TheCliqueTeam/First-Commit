import type { Project } from '../../types/Project';
import ProjectPreview from './ProjectPreview';
import { RightLineArrowIcon } from '../../../../assets/icons/arrows/RightArrowsIcon.';
type ProjectCardProps = { project: Project };
export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article
      className="project-card"
      data-tone={project.tone}
      aria-labelledby={project.id + '-title'}
    >
      <header className="project-card-header">
        <span className="project-category">
          <span className="project-dot" aria-hidden="true" />
          {project.category}
        </span>
        <a
          className="project-details-button"
          href={project.previewUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={'Open ' + project.name + ' website in a new tab'}
        >
         <RightLineArrowIcon className='rotate-arrow'/> 
        </a>
      </header>
      <div className="project-card-body">
        <ProjectPreview name={project.name} url={project.previewUrl} />
        <div className="project-heading">
          <h3 id={project.id + '-title'}>{project.name}</h3>
          <span className="project-author">@{project.author}</span>
        </div>
        <p className="project-description">{project.description}</p>
        <footer className="project-card-footer">
          <ul className="project-technologies" aria-label="Technologies">
            {project.technologies.map((technology) => (
              <li key={technology}>{technology}</li>
            ))}
          </ul>
          <span className="project-period">{project.period}</span>
        </footer>
      </div>
    </article>
  );
}
