import { useEffect, useState } from "react";
import { getDevlogs } from "../services/devlogService";
import type { DevlogSummary } from "../types/DevlogSummary";
import type { DevlogPagePost } from "../../home/types/devlogPageTypes";
import { useDevlogPageFilter } from "../../../hooks/devlogPage/useDevlogPageFilter";
import { DevlogPageFilters } from "./DevlogPageFilters";
import DevlogPageList from "./DevlogPageList";
import DevlogPageTitle from "./DevlogPageTitle";

import ElinaImage from "../../../assets/images/Elina.webp";
import MahsaImage from "../../../assets/images/Mahsa.webp";
import SaraImage from "../../../assets/images/Sara.webp";
import YasamanImage from "../../../assets/images/Yasaman.webp";

type LoadState = "loading" | "error" | "ready";

const authorImages: Record<string, string> = {
  "Eleena Hozhabri": ElinaImage,
  "Mahsa Mousavinia": MahsaImage,
  "Sara MoradKhani": SaraImage,
  "Yasaman Nasiri": YasamanImage,
};

function toPagePost(devlog: DevlogSummary): DevlogPagePost {
  return {
    id: devlog.id,
    slug: devlog.slug,
    title: devlog.title.trim(),
    date: devlog.dateTime,
    summary: devlog.excerpt,
    category: devlog.category.toLowerCase() as DevlogPagePost["category"],
    authorName: devlog.author.name,
    authorImage: authorImages[devlog.author.name] ?? "",
  };
}

export default function DevlogPageSection() {
  const [devlogs, setDevlogs] = useState<DevlogPagePost[]>([]);
  const [loadState, setLoadState] = useState<LoadState>("loading");

  useEffect(() => {
    const controller = new AbortController();

    getDevlogs(controller.signal)
      .then((data) => {
        if (!controller.signal.aborted) {
          setDevlogs(data.map(toPagePost));
          setLoadState("ready");
        }
      })
      .catch(() => {
        if (!controller.signal.aborted) {
          setLoadState("error");
        }
      });

    return () => controller.abort();
  }, []);

  const { filter, setFilter, filteredPosts } = useDevlogPageFilter(devlogs);
  const total = devlogs.length;

  return (
    <div className="grid">
      <main className="devlog-page-main">
        <section className="devlog-page-section">
          <div className="devlog-page-header">
            <DevlogPageTitle />
            {loadState === "ready" && (
              <DevlogPageFilters
                activeFilter={filter}
                total={total}
                onChange={setFilter}
              />
            )}
          </div>

          {loadState === "loading" && (
            <p className="devlog-page-list-empty" role="status">
              Loading devlogs…
            </p>
          )}
          {loadState === "error" && (
            <p className="devlog-page-list-empty" role="alert">
              Could not load devlogs. Please try again later.
            </p>
          )}
          {loadState === "ready" && <DevlogPageList posts={filteredPosts} />}
        </section>
      </main>
    </div>
  );
}
