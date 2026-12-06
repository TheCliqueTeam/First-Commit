import type { Contributor } from '../types/Contributor';

type MemberCardProps = { contributor: Contributor };

export default function MemberCard({ contributor }: MemberCardProps) {
  return (
    <article className="member-card" data-tone={contributor.tone}
      aria-labelledby={contributor.id + '-name'}>
      <img className="member-card__image" src={contributor.image}
        alt={contributor.name} width="240" height="210" />
      <h3 className="member-card__name" id={contributor.id + '-name'}>
        {contributor.name}
      </h3>
      <p className="member-card__role">{contributor.role}</p>
      <ul className="member-card__skills" aria-label={contributor.name + ' skills'}>
        {contributor.skills.map((skill) => <li key={skill}>{skill}</li>)}
      </ul>
      <button className="member-card__resume" type="button">View Resume</button>
    </article>
  );
}
