import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { DevlogDetails } from "../../../features/devlogs/components/DevlogDetails";
import { getDevlogBySlug } from "../../../features/devlogs/services/devlogService";
import type { DevlogDetail } from "../../../features/devlogs/types/DevlogDetail";
import "../../../styles/DevlogsPage/devlog-details.css";

type PageState = "loading" | "error" | "not-found" | "ready";

export default function DevlogDetailsPage() {
  const { slug } = useParams();
  const [devlog, setDevlog] = useState<DevlogDetail | null>(null);
  const [pageState, setPageState] = useState<PageState>("loading");

  useEffect(() => {
    const controller = new AbortController();

    if (!slug) {
      setPageState("not-found");
      return () => controller.abort();
    }

    setDevlog(null);
    setPageState("loading");

    void getDevlogBySlug(slug, controller.signal)
      .then((result) => {
        if (controller.signal.aborted) {
          return;
        }

        if (!result) {
          setPageState("not-found");
          return;
        }

        setDevlog(result);
        setPageState("ready");
      })
      .catch(() => {
        if (!controller.signal.aborted) {
          setPageState("error");
        }
      });

    return () => controller.abort();
  }, [slug]);

  if (pageState === "loading") {
    return (
      <main className="devlogs-page">
        <p role="status">Loading article…</p>
      </main>
    );
  }

  if (pageState === "error") {
    return (
      <main className="devlogs-page">
        <p role="alert">Could not load this article. Please try again.</p>
      </main>
    );
  }

  if (pageState === "not-found" || !devlog) {
    return (
      <main className="devlogs-page">
        <p role="status">Devlog not found.</p>
      </main>
    );
  }

  return (
    <main className="devlogs-page">
      <DevlogDetails devlog={devlog} />
    </main>
  );
}
