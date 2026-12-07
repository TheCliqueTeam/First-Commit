import type { DevLog } from "../../types/resume-types";

interface DevLogsSectionProps {
  devLogs: DevLog[];
}

export function DevLogsSection({ devLogs }: DevLogsSectionProps) {
  if (!devLogs.length) return null;

  return (
    <section className="devlogs-section">
      <h2>DevLogs</h2>

      <ul className="devlogs-list">
        {devLogs.map((devLog, index) => (
          <li key={`${devLog.title}-${index}`}>
            <a
              href={devLog.url}
              className="devlogs-title"
              target="_blank"
              rel="noopener noreferrer"
            >
              {devLog.title}
            </a>

            {devLog.date && <time className="devlogs-date">{devLog.date}</time>}
          </li>
        ))}
      </ul>
    </section>
  );
}
