import type { CSSProperties } from "react";
import "../../../styles/Skeleton/Skeleton.css"

type SkeletonProps = {
  variant?: "text" | "rect" | "circle";
  width?: CSSProperties["width"];
  height?: CSSProperties["height"];
  className?: string;
};

export default function Skeleton({
  variant = "rect",
  width,
  height,
  className = "",
}: SkeletonProps) {
  return (
    <div
      className={`skeleton skeleton--${variant} ${className}`}
      style={{ width, height }}
      aria-hidden="true"
    />
  );
}