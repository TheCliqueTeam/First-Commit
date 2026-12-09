import { useEffect, useState } from "react";

export type ResourceState<T> =
  | { status: "loading" }
  | { status: "error"; message: string }
  | { status: "not-found" }
  | { status: "ready"; data: T };

type ResourceFetcher<T> = (
  slug: string,
  signal: AbortSignal,
) => Promise<T | null>;

interface UseSlugResourceOptions {
  errorMessage?: string;
}

interface StoredResource<T> {
  slug: string;
  state: ResourceState<T>;
}

export function useSlugResource<T>(
  slug: string,
  fetcher: ResourceFetcher<T>,
  options?: UseSlugResourceOptions,
): ResourceState<T> {
  const [resource, setResource] = useState<StoredResource<T> | null>(null);

  useEffect(() => {
    if (!slug) return;

    const controller = new AbortController();

    async function fetchResource() {
      try {
        const data = await fetcher(slug, controller.signal);

        if (controller.signal.aborted) return;

        setResource({
          slug,
          state:
            data === null ? { status: "not-found" } : { status: "ready", data },
        });
      } catch {
        if (!controller.signal.aborted) {
          setResource({
            slug,
            state: {
              status: "error",
              message: options?.errorMessage ?? "Unable to load this resource.",
            },
          });
        }
      }
    }

    void fetchResource();

    return () => controller.abort();
  }, [slug, fetcher, options?.errorMessage]);

  if (!slug) {
    return { status: "not-found" };
  }

  if (!resource || resource.slug !== slug) {
    return { status: "loading" };
  }

  return resource.state;
}
