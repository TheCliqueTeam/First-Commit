import ProjectPageDetailDevelopers from "./ProjectPageDetailDevelopers";
import ProjectPageDetailInfoBox from "./ProjectPageDetailInfoBox";
import ProjectPageDetailIntro from "./ProjectPageDetailIntro";
import ProjectPageDetailLessons from "./ProjectPageDetailLessons";
import ProjectPageDetailTools from "./ProjectPageDetailTools";
import ProjectPageDetailTop from "./ProjectPageDetailTop";
import { projectPageDetailData } from "./projectPageDetailData";
import "../../../../styles/homepage/Project-Page-Detail/projectPageDetail.css";

export default function ProjectPageDetailSection(){
  const project = projectPageDetailData;
  return (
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
        <ProjectPageDetailInfoBox title="Problem" text={project.problem} color="red" />
        <ProjectPageDetailInfoBox title="Solution" text={project.solution} color="teal" />
      </div>
      <div className="project-page-detail-row">
        <ProjectPageDetailTools tools={project.tools} />
        <ProjectPageDetailDevelopers developers={project.developers} />
      </div>
      <ProjectPageDetailLessons lessons={project.lessons} />
    </section>
  );
}