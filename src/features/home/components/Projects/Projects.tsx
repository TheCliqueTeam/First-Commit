import ProjectCard from "../../../ProjectPage/components/ProjectCard";
import ProjectsHeader from "./ProjectsHeader";
import { projects } from "../../../ProjectPage/projectsData";

export default function Projects() {
  return (
    <div className="grid">
      <section
        id="projects"
        className="home-projects"
        aria-labelledby="projects-title"
      >
        <ProjectsHeader />
        <div className="projects-grid">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </section>
    </div>
  );
}
