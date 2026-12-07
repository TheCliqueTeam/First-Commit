import type { Resume } from "../types/resume-types";

export async function getResume(slug: string | undefined): Promise<Resume> {
  const response = await fetch(`/api/${slug}.json`);

  if (!response.ok) {
    throw new Error(`Failed to load resume: ${slug}`);
  }

  return response.json() as Promise<Resume>;
}
