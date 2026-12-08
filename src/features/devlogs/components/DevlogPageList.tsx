import type { DevlogPagePost } from "../../home/types/devlogPageTypes";
import DevlogPageCard from "./DevlogPageCard";
interface DevlogPageListProps {
  posts: DevlogPagePost[];
}

export default function DevlogPageList({ posts }: DevlogPageListProps) {
  if (posts.length === 0) {
    return <p className="devlog-page-list-empty">No devlogs in this category yet.</p>;
  }
  return (
    <ul className="devlog-page-list">
      {posts.map((post) => (
        <DevlogPageCard
          key={post.id}
          post={post}
        />
      ))}
    </ul>
  );
}