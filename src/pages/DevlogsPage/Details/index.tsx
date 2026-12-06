import { useEffect, useState } from "react";
import { Navigate, useParams } from "react-router-dom";
import { DevlogDetails } from "../../../features/devlogs/components/DevlogDetails";
import { getDevlogById } from "../../../features/devlogs/services/devlogService";
import type { DevlogDetail } from "../../../features/devlogs/types/DevlogDetail";
import "../../../styles/DevlogsPage/devlog-details.css";

type PageState = "loading" | "error" | "not-found" | "ready";

export default function DevlogDetailsPage() {
  const { id, slug } = useParams();
  const devlogId = Number(id);
  const [devlog, setDevlog] = useState<DevlogDetail | null>(null);
  const [pageState, setPageState] = useState<PageState>("loading");

  useEffect(() => {
    const controller = new AbortController();

    if (!Number.isSafeInteger(devlogId) || devlogId <= 0) {
      setPageState("not-found");
      return () => controller.abort();
    }

    setDevlog(null);
    setPageState("loading");

    void getDevlogById(devlogId, controller.signal)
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
  }, [devlogId]);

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

  if (slug !== devlog.slug) {
    return (
      <Navigate
        replace
        to={"/devlogs-page/" + devlog.id + "/" + devlog.slug}
      />
    );
  }

  return (
    <main className="devlogs-page">
      <DevlogDetails devlog={devlog} />
    </main>
  );
}
