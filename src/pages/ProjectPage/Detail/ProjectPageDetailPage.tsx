import ProjectPageDetailSection from "../../../features/ProjectPage/Detail/components/ProjectPageDetailSection";
import ProjectPageDetailSkeleton from "../../../features/ProjectPage/Detail/components/ProjectPageDetailSkeleton";

const isLoading = false;

export default function ProjectPageDetailPage() {
  if (isLoading) {
    return <ProjectPageDetailSkeleton />;
  }

  return <ProjectPageDetailSection />;
}
