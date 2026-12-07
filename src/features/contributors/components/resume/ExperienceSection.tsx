
import type { Experience } from "../../types/resume-types";
import { formatDateRange } from "../../lib/formatDate";

interface ExperienceSectionProps {
  experiences: Experience[];
}

export function ExperienceSection({
  experiences,
}: ExperienceSectionProps) {
  if (!experiences.length) return null;

  return (
    <section className="experience-section">
      <h2>Experience & Learning</h2>

      <div className="experience-list">
        {experiences.map((experience, index) => (
          <article
            className="experience-item"
            key={`${experience.organization}-${index}`}
          >
            <div className="experience-title">
              <div>
                <h3>{experience.position}</h3>
                <p>{experience.organization}</p>
              </div>

              <time className="experience-date">
                {formatDateRange(
                  experience.startDate,
                  experience.endDate,
                )}
              </time>
            </div>

            {(experience.type || experience.location) && (
              <p className="experience-meta">
                {[experience.type, experience.location]
                  .filter(Boolean)
                  .join(" · ")}
              </p>
            )}

            <ul className="experience-description">
              {experience.description.map((item, itemIndex) => (
                <li key={itemIndex}>{item}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
