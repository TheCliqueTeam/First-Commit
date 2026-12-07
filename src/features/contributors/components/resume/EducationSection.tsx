import type { Education } from "../../types/resume-types";
import { formatDateRange } from "../../lib/formatDate";

interface EducationSectionProps {
  education: Education[];
}

export function EducationSection({
  education,
}: EducationSectionProps) {
  if (!education.length) return null;

  return (
    <section className="education-section">
      <h2>Education</h2>

      {education.map((item, index) => (
        <article
          className="education-item"
          key={`${item.institution}-${index}`}
        >
          <div className="education-title">
            <div>
              <h3>{item.degree}</h3>
              <p>{item.institution}</p>
              {item.field && <p>{item.field}</p>}
            </div>

            <time className="education-date">
              {formatDateRange(item.startDate, item.endDate)}
            </time>
          </div>

          {item.location && (
            <p className="education-location">
              {item.location}
            </p>
          )}

          {item.description?.length ? (
            <ul className="education-description">
              {item.description.map((description, i) => (
                <li key={i}>{description}</li>
              ))}
            </ul>
          ) : null}
        </article>
      ))}
    </section>
  );
}
