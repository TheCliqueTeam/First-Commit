import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Devlogs from "../../../features/home/components/Devlogs/Devlogs";
import { DevlogDetails } from "../../../features/devlogs/components/DevlogDetails";
import { getDevlogPageBySlug } from "../../../features/devlogs/services/devlogService";
import type { DevlogPageData } from "../../../features/devlogs/types/DevlogSummary";
import "../../../styles/DevlogsPage/devlog-details.css";

type PageState = "loading" | "error" | "not-found" | "ready";

export default function DevlogDetailsPage() {
  const { slug } = useParams();
  const [pageData, setPageData] = useState<DevlogPageData | null>(null);
  const [pageState, setPageState] = useState<PageState>("loading");

  useEffect(() => {
    const controller = new AbortController();

    if (!slug) {
      setPageState("not-found");
      return () => controller.abort();
    }

    setPageData(null);
    setPageState("loading");

    void getDevlogPageBySlug(slug, controller.signal)
      .then((result) => {
        if (controller.signal.aborted) {
          return;
        }

        if (!result) {
          setPageState("not-found");
          return;
        }

        setPageData(result);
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

  if (pageState === "not-found" || !pageData) {
    return (
      <main className="devlogs-page">
        <p role="status">Devlog not found.</p>
      </main>
    );
  }

  return (
    <main className="devlogs-page">
      <DevlogDetails devlog={pageData.article} />
      <Devlogs
        items={pageData.relatedDevlogs}
        heading="Other Devlogs"
        showIntro={false}
        variant="related"
      />
    </main>
  );
}
