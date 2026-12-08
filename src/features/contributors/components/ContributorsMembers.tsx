
import { useState } from 'react';
import MemberCard from './MemberCard';
import { contributors } from '../contributorsData';

export default function ContributorsMembers() {
  const [showOpenToWork, setShowOpenToWork] = useState(false);

  const filteredContributors = showOpenToWork
    ? contributors.filter(
        (contributor) => contributor.workStatus === 'open'
      )
    : contributors;

  return (
    <section
      className="contributors-members"
      aria-labelledby="members-title"
    >
      <div className="contributors-members__header">
        <h2 className="contributors-members__title" id="members-title">
          Get to know us better
        </h2>

        <button
          type="button"
          className={`contributors-members__filter ${
            showOpenToWork
              ? 'contributors-members__filter--active'
              : ''
          }`}
          onClick={() => setShowOpenToWork((prev) => !prev)}
          aria-pressed={showOpenToWork}
        >
          <span className="contributors-members__filter-dot" />
          Open to Work
        </button>
      </div>

      <div className="contributors-members__grid">
        {filteredContributors.map((contributor) => (
          <MemberCard
            key={contributor.id}
            contributor={contributor}
          />
        ))}
      </div>
    </section>
  );
}
