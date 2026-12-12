import { Link } from 'react-router-dom';
import type { Contributor } from '../types/Contributor';

type MemberCardProps = { contributor: Contributor };

export default function MemberCard({ contributor }: MemberCardProps) {
  return (
    <article className="member-card" data-tone={contributor.tone}
      aria-labelledby={contributor.id + '-name'}>
      <span
        className={`member-card__availability member-card__availability--${contributor.workStatus}`}
      >
        {contributor.workStatus === "open" ? "Open To Work" : "Close To Work"}
      </span>
      <img className="member-card__image" src={contributor.image}
        alt={contributor.name} />
      <h3 className="member-card__name" id={contributor.id + '-name'}>
        {contributor.name}
      </h3>
      <p className="member-card__role">{contributor.role}</p>
      <ul className="member-card__skills" aria-label={contributor.name + ' skills'}>
        {contributor.skills.map((skill) => <li key={skill}>{skill}</li>)}
      </ul>
      <Link to={`/contributors/${contributor.slug}`} className="member-card__resume" type="button">View Resume</Link>
    </article>
  );
}
