import type {
  DevlogContent,
  DevlogPageData,
  DevlogSummary,
} from "../types/DevlogSummary";
import type { DevlogDetailSection } from "../types/DevlogDetail";

const DEVLOGS_URL = "/api/devlogs.json";
const DEVLOG_DETAILS_URL = "/api/devlogs/";

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function isStringArray(value: unknown): value is string[] {
  return (
    Array.isArray(value) && value.every((item) => typeof item === "string")
  );
}

function isDevlogSummary(value: unknown): value is DevlogSummary {
  if (!isRecord(value) || !isRecord(value.author)) {
    return false;
  }

  return (
    typeof value.id === "number" &&
    Number.isSafeInteger(value.id) &&
    typeof value.slug === "string" &&
    typeof value.category === "string" &&
    typeof value.dateTime === "string" &&
    typeof value.title === "string" &&
    typeof value.excerpt === "string" &&
    typeof value.accent === "string" &&
    ["blue", "teal", "red", "navy"].includes(value.accent) &&
    typeof value.author.name === "string" &&
    typeof value.author.role === "string" &&
    typeof value.author.slug === "string"
  );
}

function isDevlogSection(value: unknown): value is DevlogDetailSection {
  if (!isRecord(value) || !isStringArray(value.paragraphs)) {
    return false;
  }

  if (value.heading !== undefined && typeof value.heading !== "string") {
    return false;
  }

  if (value.callout === undefined) {
    return true;
  }

  return (
    isRecord(value.callout) &&
    typeof value.callout.title === "string" &&
    typeof value.callout.body === "string"
  );
}

function isDevlogContent(value: unknown): value is DevlogContent {
  return (
    isRecord(value) &&
    typeof value.id === "number" &&
    Number.isSafeInteger(value.id) &&
    typeof value.slug === "string" &&
    isStringArray(value.introduction) &&
    Array.isArray(value.sections) &&
    value.sections.every(isDevlogSection)
  );
}

async function getJSON(url: string, signal: AbortSignal): Promise<unknown> {
  const response = await fetch(url, { signal });

  if (!response.ok) {
    throw new Error("Devlog request failed: " + response.status);
  }

  return response.json();
}

export async function getDevlogs(
  signal: AbortSignal,
): Promise<DevlogSummary[]> {
  const data = await getJSON(DEVLOGS_URL, signal);

  if (!Array.isArray(data) || !data.every(isDevlogSummary)) {
    throw new Error("Devlog list has an invalid format.");
  }

  return data;
}

export async function getDevlogPageBySlug(
  slug: string,
  signal: AbortSignal,
): Promise<DevlogPageData | null> {
  const devlogs = await getDevlogs(signal);
  const summary = devlogs.find((devlog) => devlog.slug === slug);

  if (!summary) {
    return null;
  }

  const data = await getJSON(DEVLOG_DETAILS_URL + summary.id + ".json", signal);

  if (
    !isDevlogContent(data) ||
    data.id !== summary.id ||
    data.slug !== summary.slug
  ) {
    throw new Error("Devlog detail has an invalid format.");
  }

  return {
    article: { ...summary, ...data },
    relatedDevlogs: devlogs.filter((devlog) => devlog.id !== summary.id),
  };
}
