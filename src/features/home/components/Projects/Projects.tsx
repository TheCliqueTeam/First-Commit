import ProjectCard from "../../../ProjectPage/components/ProjectCard";
import ProjectsHeader from "./ProjectsHeader";
import { projects } from "./projectsData";

export default function Projects() {
  return (
    <div className="grid">
      <main className="home-projects-main">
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
      </main>
    </div>
  );
}
