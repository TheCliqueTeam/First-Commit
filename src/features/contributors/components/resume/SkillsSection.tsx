import type { SkillGroup } from "../../types/resume-types";

interface SkillsSectionProps {
  skills: SkillGroup[];
}

export function SkillsSection({ skills }: SkillsSectionProps) {
  if (!skills.length) return null;

  return (
    <section className="skills-section">
      <h2>Skills</h2>

      <ul className="skills-list">
        {skills.map((group) => (
          <li key={group.name}>
            <p className="skill-title">
              {group.name}:
              <span className="skill-description">
                {group.skills.join(", ")}
              </span>
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}
