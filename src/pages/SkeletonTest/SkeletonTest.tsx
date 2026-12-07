import Skeleton from "../../components/ui/skeleton/Skeleton";

export default function SkeletonTest() {
  return (
    <div style={{ width: "400px", display: "flex", flexDirection: "column", gap: "16px" }}>
      <Skeleton variant="rect" width="100%" height="180px" />
      <Skeleton variant="text" width="70%" />
      <Skeleton variant="text" width="45%" />
      <Skeleton variant="circle" width="48px" height="48px" />
    </div>
  );
}