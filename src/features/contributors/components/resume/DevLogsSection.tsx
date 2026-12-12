import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getDevlogs } from "../../../devlogs/services/devlogService";
import type { DevlogSummary } from "../../../devlogs/types/DevlogSummary";

interface DevLogsSectionProps {
  authorSlug: string;
}

export function DevLogsSection({ authorSlug }: DevLogsSectionProps) {
  const [devLogs, setDevLogs] = useState<DevlogSummary[]>([]);

  useEffect(() => {
    const controller = new AbortController();

    getDevlogs(controller.signal)
      .then((items) =>
        setDevLogs(items.filter((item) => item.author.slug === authorSlug)),
      )
      .catch((error: unknown) => {
        if (error instanceof Error && error.name !== "AbortError") {
          console.error("Unable to load contributor devlogs:", error);
        }
      });

    return () => controller.abort();
  }, [authorSlug]);

  if (!devLogs.length) return null;

  return (
    <section className="devlogs-section">
      <h2>DevLogs</h2>
      <ul className="devlogs-list">
        {devLogs.map((devLog) => (
          <li key={devLog.id}>
            <Link to={`/devlogs/${devLog.slug}`} className="devlogs-title">
              {devLog.title}
            </Link>
            <time className="devlogs-date" dateTime={devLog.dateTime}>
              {devLog.dateTime.replace(/-/g, "/")}
            </time>
          </li>
        ))}
      </ul>
    </section>
  );
}
