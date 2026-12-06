import MemberCard from './MemberCard';
import { contributors } from '../contributorsData';
import '../../../styles/contributors/members.css';

export default function ContributorsMembers() {
  return (
    <section className="contributors-members" aria-labelledby="members-title">
      <h2 className="contributors-members__title" id="members-title">
        Get to know us better
      </h2>
      <div className="contributors-members__grid">
        {contributors.map((contributor) => (
          <MemberCard key={contributor.id} contributor={contributor} />
        ))}
      </div>
    </section>
  );
}
