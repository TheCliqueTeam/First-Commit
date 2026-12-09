import type { Resume } from "../types/resume-types";

export async function getResume(
  slug: string,
  signal?: AbortSignal,
): Promise<Resume | null> {
  const response = await fetch(`/api/${slug}.json`, { signal });

  if (response.status === 404) return null;

  if (!response.ok) {
    throw new Error("Unable to load resume.");
  }

  const contentType = response.headers.get("content-type");

  if (!contentType?.includes("application/json")) {
    return null;
  }

  return response.json();
}