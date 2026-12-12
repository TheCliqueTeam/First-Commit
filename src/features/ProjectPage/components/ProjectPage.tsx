import { useEffect, useMemo, useState } from "react";
import ProjectCard from "./ProjectCard";
import ProjectFilters from "./ProjectFilters";
import ProjectsEmptyState from "./ProjectsEmptyState";
import ProjectPageSkeleton from "./ProjectPageSkeleton";
import { getProjects } from "../services/projectService";
import type { Project } from "../types/Project";

const FRONTEND_SKILLS = new Set([
  "React",
  "Next.js",
  "TypeScript",
  "JavaScript",
  "HTML/CSS",
  "Vite",
  "React Router",
  "TanStack Router",
  "OXLint",
]);

export default function ProjectPage() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [status, setStatus] = useState<"loading" | "error" | "ready">(
    "loading",
  );
  const [query, setQuery] = useState("");
  const [selectedAuthors, setSelectedAuthors] = useState<string[]>([]);
  const [selectedSkills, setSelectedSkills] = useState<string[]>([]);

  useEffect(() => {
    const controller = new AbortController();

    getProjects(controller.signal)
      .then((data) => {
        if (!controller.signal.aborted) {
          setProjects(data);
          setStatus("ready");
        }
      })
      .catch(() => {
        if (!controller.signal.aborted) setStatus("error");
      });

    return () => controller.abort();
  }, []);

  const authors = useMemo(
    () => [...new Set(projects.map((project) => project.author))],
    [projects],
  );
  const skills = useMemo(
    () =>
      [...new Set(projects.flatMap((project) => project.technologies))]
        .filter((skill) => FRONTEND_SKILLS.has(skill))
        .sort(),
    [projects],
  );

  const search = query.trim().toLowerCase();
  const filteredProjects = projects.filter(
    (project) =>
      project.name.toLowerCase().includes(search) &&
      (!selectedAuthors.length || selectedAuthors.includes(project.author)) &&
      (!selectedSkills.length ||
        selectedSkills.some((skill) => project.technologies.includes(skill))),
  );

  function clearFilters() {
    setQuery("");
    setSelectedAuthors([]);
    setSelectedSkills([]);
  }

  return (
    <div className="grid">
      <main className="projects-page">
        <div className="projects-page__content">
          <header className="projects-page__heading">
            <p className="projects-page__command">
              <span aria-hidden="true" /> $ ls ./projects --all
            </p>
            <h1>Projects</h1>
            <div className="projects-page__summary">
              <p>
                Web apps built by The Clique. Search or filter by contributor
                and skill tag.
              </p>
              {status === "ready" && (
                <p role="status" aria-live="polite">
                  {filteredProjects.length}{" "}
                  {filteredProjects.length === 1 ? "project" : "projects"} found
                </p>
              )}
            </div>
          </header>

          {status === "ready" && (
            <>
              <ProjectFilters
                query={query}
                selectedAuthors={selectedAuthors}
                selectedSkills={selectedSkills}
                authors={authors}
                skills={skills}
                onQueryChange={setQuery}
                onAuthorsChange={setSelectedAuthors}
                onSkillsChange={setSelectedSkills}
                onClear={clearFilters}
              />
              {filteredProjects.length ? (
                <div className="projects-page__grid">
                  {filteredProjects.map((project) => (
                    <ProjectCard key={project.id} project={project} />
                  ))}
                </div>
              ) : (
                <ProjectsEmptyState
                  query={query.trim()}
                  onClear={clearFilters}
                />
              )}
            </>
          )}

          {status === "loading" && <ProjectPageSkeleton />}
          {status === "error" && (
            <p role="alert">Could not load projects. Please try again later.</p>
          )}
        </div>
      </main>
    </div>
  );
}
