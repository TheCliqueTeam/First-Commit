import { useState } from 'react';
import ProjectCard from '../../features/projects/components/ProjectCard';
import ProjectFilters from '../../features/projects/components/ProjectFilters';
import ProjectsEmptyState from '../../features/projects/components/ProjectsEmptyState';
import { projects } from '../../features/projects/projectsData';

const authors = ['Eleena', 'Sara', 'Mahsa', 'Yasaman'];
const skills = ['React', 'TypeScript', 'JavaScript', 'HTML/CSS', 'Next.js'];
const normalize = (value: string) => value.toLowerCase().replace(/\s/g, '');

export default function ProjectsPage() {
  const [query, setQuery] = useState('');
  const [selectedAuthors, setSelectedAuthors] = useState<string[]>([]);
  const [selectedSkills, setSelectedSkills] = useState<string[]>([]);
  const search = query.trim().toLowerCase();
  const filteredProjects = projects.filter((project) =>
    project.name.toLowerCase().includes(search) &&
    (!selectedAuthors.length || selectedAuthors.includes(project.author)) &&
    (!selectedSkills.length || selectedSkills.some((skill) => project.technologies.some((technology) => normalize(technology) === normalize(skill))))
  );

  function clearFilters() {
    setQuery('');
    setSelectedAuthors([]);
    setSelectedSkills([]);
  }

  return (
    <main className="projects-page">
      <div className="projects-page__content">
        <header className="projects-page__heading">
          <p className="projects-page__command"><span aria-hidden="true" /> $ ls ./projects --all</p>
          <h1>Projects</h1>
          <div className="projects-page__summary">
            <p>Web apps built by The Clique. Search or filter by contributor and skill tag.</p>
            <p role="status" aria-live="polite">{filteredProjects.length} {filteredProjects.length === 1 ? 'project' : 'projects'} found</p>
          </div>
        </header>
        <ProjectFilters query={query} selectedAuthors={selectedAuthors} selectedSkills={selectedSkills}
          authors={authors} skills={skills} onQueryChange={setQuery}
          onAuthorsChange={setSelectedAuthors} onSkillsChange={setSelectedSkills} onClear={clearFilters} />
        {filteredProjects.length ? (
          <div className="projects-page__grid">
            {filteredProjects.map((project) => <ProjectCard key={project.id} project={project} />)}
          </div>
        ) : <ProjectsEmptyState query={query.trim()} onClear={clearFilters} />}
      </div>
    </main>
  );
}
