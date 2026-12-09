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

export function useSlugResource<T>(
  slug: string,
  fetcher: ResourceFetcher<T>,
  options?: UseSlugResourceOptions,
): ResourceState<T> {
  const [state, setState] = useState<ResourceState<T>>({
    status: "loading",
  });

  useEffect(() => {
    if (!slug) {
      setState({ status: "not-found" });
      return;
    }

    const controller = new AbortController();

    async function fetchResource() {
      setState({ status: "loading" });

      try {
        const data = await fetcher(slug, controller.signal);

        if (controller.signal.aborted) {
          return;
        }

        if (data === null) {
          setState({ status: "not-found" });
          return;
        }

        setState({
          status: "ready",
          data,
        });
      } catch {
        if (!controller.signal.aborted) {
          setState({
            status: "error",
            message: options?.errorMessage ?? "Unable to load this resource.",
          });
        }
      }
    }

    void fetchResource();

    return () => controller.abort();
  }, [slug, fetcher, options?.errorMessage]);

  return state;
}
