import type { Project, ProjectDetail, ProjectSummary } from "../types/Project";
import EleenaImage from "../../../assets/images/Elina.webp";
import SaraImage from "../../../assets/images/Sara.webp";
import YasamanImage from "../../../assets/images/Yasaman.webp";
import MahsaImage from "../../../assets/images/Mahsa.webp";
import type { ProjectTone } from "../types/Project";

const PROJECTS_URL = "/api/projects.json";
const PROJECT_DETAILS_URL = "/api/projects/";

const authorImages: Record<string, string> = {
  "Eleena Hozhabri": EleenaImage,
  "Sara Moradkhani": SaraImage,
  "Yasaman Nasiri": YasamanImage,
  "Mahsa Mousavinia": MahsaImage,
};

const projectImages: Record<number, string> = {
  101: "/resumes/project/first-commit.webp",
  102: "/resumes/project/supermarket.webp",
  103: "/resumes/project/broken-window.webp",
  104: "/resumes/project/bad-code.webp",
  105: "/resumes/project/supermarket.webp",
  106: "/resumes/project/eleena/form-builder.webp",
  107: "/resumes/project/eleena/lost-found.webp",
  108: "/resumes/project/eleena/connecta.webp",
  109: "/resumes/project/eleena/arcadia.webp",
};

const tones: ProjectTone[] = ["navy", "teal", "red", "blue"];

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function isProjectSummary(value: unknown): value is ProjectSummary {
  return (
    isRecord(value) &&
    typeof value.id === "number" &&
    Number.isSafeInteger(value.id) &&
    typeof value.slug === "string" &&
    typeof value.title === "string" &&
    typeof value.tag === "string"
  );
}

function isProjectDetail(value: unknown): value is Omit<
  ProjectDetail,
  "image" | "developers"
> & {
  image: string | null;
  developers: { name: string }[];
} {
  return (
    isRecord(value) &&
    typeof value.id === "number" &&
    typeof value.slug === "string" &&
    typeof value.date === "string" &&
    typeof value.tag === "string" &&
    typeof value.title === "string" &&
    typeof value.description === "string" &&
    (typeof value.image === "string" || value.image === null) &&
    (typeof value.siteLink === "string" || value.siteLink === null) &&
    (typeof value.githubLink === "string" || value.githubLink === null) &&
    typeof value.problem === "string" &&
    typeof value.solution === "string" &&
    Array.isArray(value.tools) &&
    value.tools.every(
      (tool) =>
        isRecord(tool) &&
        typeof tool.name === "string" &&
        ["teal", "blue", "red"].includes(String(tool.color))
    ) &&
    Array.isArray(value.developers) &&
    value.developers.every(
      (developer) => isRecord(developer) && typeof developer.name === "string",
    ) &&
    Array.isArray(value.lessons) &&
    value.lessons.every(
      (lesson) =>
        isRecord(lesson) &&
        typeof lesson.number === "string" &&
        typeof lesson.title === "string" &&
        typeof lesson.text === "string",
    )
  );
}

async function getJSON(url: string, signal: AbortSignal): Promise<unknown> {
  const response = await fetch(url, { signal });
  if (!response.ok) {
    throw new Error(`Project request failed: ${response.status}`);
  }
  return response.json();
}

async function getProjectSummaries(
  signal: AbortSignal,
): Promise<ProjectSummary[]> {
  const data = await getJSON(PROJECTS_URL, signal);
  if (!Array.isArray(data) || !data.every(isProjectSummary)) {
    throw new Error("Project list has an invalid format.");
  }
  return data;
}

async function getProjectDetailById(
  summary: ProjectSummary,
  signal: AbortSignal,
): Promise<ProjectDetail> {
  const data = await getJSON(
    `${PROJECT_DETAILS_URL}${summary.id}.json`,
    signal,
  );
  if (
    !isProjectDetail(data) ||
    data.id !== summary.id ||
    data.slug !== summary.slug
  ) {
    throw new Error(`Project detail ${summary.id} has an invalid format.`);
  }

  return {
    ...data,
    image:
      (typeof data.image === "string" && data.image) ||
      projectImages[summary.id] ||
      null,
    developers: data.developers.map((developer) => ({
      name: developer.name,
      image: authorImages[developer.name] ?? "",
    })),
  };
}

export async function getProjects(signal: AbortSignal): Promise<Project[]> {
  const summaries = await getProjectSummaries(signal);
  const details = await Promise.all(
    summaries.map((summary) => getProjectDetailById(summary, signal)),
  );

  return details.map((detail, index) => ({
    id: detail.id,
    slug: detail.slug,
    tone: tones[index % tones.length] ?? "navy",
    category: detail.tag,
    name: detail.title,
    author:
      detail.developers.length > 1
        ? "The Clique"
        : (detail.developers[0]?.name.split(" ")[0] ?? "Unknown"),
    description: detail.description,
    previewImage: detail.image,
    technologies: detail.tools.map((tool) => tool.name),
    technologyTags: detail.tools,
    period: detail.date,
  }));
}

export async function getProjectBySlug(
  slug: string,
  signal: AbortSignal,
): Promise<ProjectDetail | null> {
  const summaries = await getProjectSummaries(signal);
  const summary = summaries.find((project) => project.slug === slug);
  if (!summary) return null;

  return getProjectDetailById(summary, signal);
}
