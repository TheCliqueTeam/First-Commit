import { useParams } from "react-router-dom";
import ProjectPageDetailDevelopers from "./ProjectPageDetailDevelopers";
import ProjectPageDetailInfoBox from "./ProjectPageDetailInfoBox";
import ProjectPageDetailIntro from "./ProjectPageDetailIntro";
import ProjectPageDetailLessons from "./ProjectPageDetailLessons";
import ProjectPageDetailTools from "./ProjectPageDetailTools";
import ProjectPageDetailTop from "./ProjectPageDetailTop";
import { getProjectBySlug } from "../../services/projectService";
import type { ProjectPageDetailData } from "../types/projectPageDetailTypes";
import { useSlugResource } from "../../../../hooks/useSlugResource";
import NotFound from "../../../../components/layout/NotFound";
import { ErrorPage } from "../../../../components/layout/Error";
import ProjectPageDetailSkeleton from "./ProjectPageDetailSkeleton";

export default function ProjectPageDetailSection() {
  const { slug = "" } = useParams();
  const state = useSlugResource<ProjectPageDetailData>(slug, getProjectBySlug, {
    errorMessage: "Could not load this project. Please try again.",
  });

  if (state.status === "loading") {
    return (
      <main className="project-page-detail">
        <ProjectPageDetailSkeleton />
      </main>
    );
  }

  if (state.status === "error") return <ErrorPage />;

  if (state.status === "not-found") {
    return (
      <NotFound
        title="Project"
        content="This project does not exist."
        buttons={[
          {
            link: "/projects",
            text: "See other projects",
            variant: "secondary",
          },
        ]}
      />
    );
  }

  const project = state.data;

  return (
    <div className="grid">
      <main className="project-page-detail-main">
        <section className="project-page-detail">
          <ProjectPageDetailTop date={project.date} />
          <ProjectPageDetailIntro
            image={project.image}
            tag={project.tag}
            title={project.title}
            description={project.description}
            siteLink={project.siteLink}
            githubLink={project.githubLink}
          />
          <div className="project-page-detail-row">
            <ProjectPageDetailInfoBox
              title="Problem"
              text={project.problem}
              color="red"
            />
            <ProjectPageDetailInfoBox
              title="Solution"
              text={project.solution}
              color="teal"
            />
          </div>
          <div className="project-page-detail-row">
            <ProjectPageDetailTools tools={project.tools} />
            <ProjectPageDetailDevelopers developers={project.developers} />
          </div>
          <ProjectPageDetailLessons lessons={project.lessons} />
        </section>
      </main>
    </div>
  );
}
