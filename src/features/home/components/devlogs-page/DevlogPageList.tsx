import type { DevlogPagePost } from "../../types/devlogPageTypes"; 
import DevlogPageCard from "./DevlogPageCard";
interface DevlogPageListProps {
  posts: DevlogPagePost[]; 
}

export default function DevlogPageList({ posts }: DevlogPageListProps){
  if (posts.length === 0) {
    return <p className="devlog-page-list-empty">No devlogs in this category yet.</p>;
  }
  return (
    <div className="devlog-page-list">
      {posts.map((post) => (
        <DevlogPageCard
          key={post.id}
          post={post}
        />
      ))}
    </div>
  );
}