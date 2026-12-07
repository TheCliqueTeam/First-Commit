import { useEffect, useState } from "react";
import { getResume } from "../features/contributors/api/resume-api";
import type { Resume } from "../features/contributors/types/resume-types";

interface UseResumeReturn {
  resume: Resume | null;
  loading: boolean;
  error: string | null;
}

export function useResume(slug: string | undefined): UseResumeReturn {
  const [resume, setResume] = useState<Resume | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!slug) {
      setError("Resume not found.");
      setLoading(false);
      return;
    }

    let isActive = true;

    async function fetchResume() {
      try {
        setLoading(true);
        setError(null);
        setResume(null);

        const data = await getResume(slug);

        if (isActive) {
          setResume(data);
        }
      } catch {
        if (isActive) {
          setError("Unable to load this resume.");
        }
      } finally {
        if (isActive) {
          setLoading(false);
        }
      }
    }

    fetchResume();

    return () => {
      isActive = false;
    };
  }, [slug]);

  return { resume, loading, error };
}
