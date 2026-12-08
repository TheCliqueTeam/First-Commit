import { RightArrowIcon } from "../../../../assets/icons/arrows/RightArrowsIcon";
type ProjectPageDetailTopProps = {
  date: string;
};

export default function ProjectPageDetailTop({ date }: ProjectPageDetailTopProps) {
  return (
    <div className="project-page-detail-top">
      <a href="/#projects" className="project-page-detail-top-back-link">
        <RightArrowIcon className="project-page-detail-top-back-icon" /> Back to Projects
      </a>
      <p className="project-page-detail-top-date">{date}</p>
    </div>
  );
}