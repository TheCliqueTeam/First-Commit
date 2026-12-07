import ProjectCard from '../../../projects/components/ProjectCard';
import ProjectsHeader from './ProjectsHeader';
import { projects } from '../../../projects/projectsData';
import '../../../../styles/homepage/projects.css';

export default function Projects() {
  return (
    <section id="projects" className="home-projects" aria-labelledby="projects-title">
      <ProjectsHeader />
      <div className="projects-grid">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </section>
  );
}
