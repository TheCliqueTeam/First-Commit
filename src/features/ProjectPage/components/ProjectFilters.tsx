import { SearchIcon } from '../../../assets/icons/pages/projects/SearchIcon';

type ProjectFiltersProps = {
  query: string;
  selectedAuthors: string[];
  selectedSkills: string[];
  authors: string[];
  skills: string[];
  onQueryChange: (value: string) => void;
  onAuthorsChange: (value: string[]) => void;
  onSkillsChange: (value: string[]) => void;
  onClear: () => void;
};

function toggleSelection(selected: string[], value: string) {
  return selected.includes(value)
    ? selected.filter((item) => item !== value)
    : [...selected, value];
}

export default function ProjectFilters(props: ProjectFiltersProps) {
  return (
    <div className="project-filters" role="search" aria-label="Search and filter projects">
      <label className="project-search">
        <SearchIcon width={28} height={28} className='search-icon'/>
        <span className="project-search__label">Search projects by title</span>
        <input type="search" placeholder="Search projects by title..."
          value={props.query} onChange={(event) => props.onQueryChange(event.target.value)} />
      </label>
      <div className="project-filter-group" role="group" aria-label="Filter by author">
        <span>Author:</span>
        {props.authors.map((author) => (
          <button key={author} type="button" className="project-filter project-filter--author"
            aria-pressed={props.selectedAuthors.includes(author)}
            onClick={() => props.onAuthorsChange(toggleSelection(props.selectedAuthors, author))}>
            {author}
          </button>
        ))}
      </div>
      <div className="project-filter-group project-filter-group--skills" role="group" aria-label="Filter by skill">
        <span>Skills:</span>
        {props.skills.map((skill) => (
          <button key={skill} type="button" className="project-filter project-filter--skill"
            aria-pressed={props.selectedSkills.includes(skill)}
            onClick={() => props.onSkillsChange(toggleSelection(props.selectedSkills, skill))}>
            {skill}
          </button>
        ))}
      </div>
      <button className="project-clear" type="button" onClick={props.onClear}>Clear Filters</button>
    </div>
  );
}
