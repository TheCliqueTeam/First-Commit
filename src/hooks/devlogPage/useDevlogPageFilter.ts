import { useState } from "react";
import type {
  DevlogPageFilter,
  DevlogPagePost,
} from "../../features/home/types/devlogPageTypes";
interface UseDevlogPageFilterResult {
  filter: DevlogPageFilter;
  setFilter: (filter: DevlogPageFilter) => void;
  filteredPosts: DevlogPagePost[];
}

export function useDevlogPageFilter(
  posts: DevlogPagePost[],
): UseDevlogPageFilterResult {
  const [filter, setFilter] = useState<DevlogPageFilter>("all");
  const filteredPosts =
    filter === "all" ? posts : posts.filter((post) => post.category === filter);
  return { filter, setFilter, filteredPosts };
}
