import { RightLineArrowIcon } from '../../../assets/icons/arrows/RightArrowsIcon';
import { ResetSearchIcon } from '../../../assets/icons/pages/projects/ResetSearchIcon';
import { Link } from 'react-router-dom';
import { EmptySearchIcon } from '../../../assets/icons/pages/projects/EmptySearchIcon';

type ProjectsEmptyStateProps = { query: string; onClear: () => void };

export default function ProjectsEmptyState({ query, onClear }: ProjectsEmptyStateProps) {
  return (
    <section className="projects-empty" aria-labelledby="projects-empty-title">
      <div className="projects-empty__icon"><EmptySearchIcon width={28} height={28}/></div>
      <p className="projects-empty__code">EXIT CODE 0 : NO MATCHES</p>
      <h2 id="projects-empty-title">
        {query ? `No projects matched "${query}"` : 'No projects matched your filters'}
      </h2>
      <p>We couldn't find any repositories matching<br />your current search or filter combination.</p>
      <div className="projects-empty__actions">
        <Link to="/"><RightLineArrowIcon className="projects-back-icon" /> Back to Root</Link>
        <button type="button" onClick={onClear}><ResetSearchIcon /> Clear Search &amp; Filters</button>
      </div>
    </section>
  );
}
