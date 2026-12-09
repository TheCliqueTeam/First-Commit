import { useParams } from "react-router-dom";

import Devlogs from "../../../features/home/components/Devlogs/Devlogs";
import { DevlogDetails } from "../../../features/devlogs/components/DevlogDetails";
import { getDevlogPageBySlug } from "../../../features/devlogs/services/devlogService";
import type { DevlogPageData } from "../../../features/devlogs/types/DevlogSummary";

import NotFound from "../../../components/layout/NotFound";
import { ErrorPage } from "../../../components/layout/Error";
import { useSlugResource } from "../../../hooks/useSlugResource";
import DevlogDetailSkeleton from "../../../features/devlogs/components/DevlogDetailSkeleton";

export default function DevlogDetailsPage() {
  const { slug = "" } = useParams();

  const state = useSlugResource<DevlogPageData>(slug, getDevlogPageBySlug, {
    errorMessage: "Could not load this article. Please try again.",
  });

  if (state.status === "loading") {
    return (
      <main className="devlogs-page">
        <DevlogDetailSkeleton />
      </main>
    );
  }

  if (state.status === "error") {
    return <ErrorPage />;
  }

  if (state.status === "not-found") {
    return (
      <NotFound
        title="Devlog"
        content="This devlog does not exist."
        buttons={[
          { link: "/devlogs", text: "See other Devlogs", variant: "secondary" },
        ]}
      />
    );
  }

  return (
    <div className="grid">
      <main className="devlogs-page">
        <DevlogDetails devlog={state.data.article} />

        <Devlogs
          items={state.data.relatedDevlogs}
          heading="Other Devlogs"
          showIntro={false}
          variant="related"
        />
      </main>
    </div>
  );
}
