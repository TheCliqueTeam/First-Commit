import { Link } from "react-router-dom";
import { RightLineArrowIcon } from "../../../../assets/icons/arrows/RightArrowsIcon";

type ProjectPageDetailTopProps = {
  date: string;
};

export default function ProjectPageDetailTop({ date }: ProjectPageDetailTopProps) {
  return (
    <div className="project-page-detail-top">
      <Link to="/projects" className="project-page-detail-top-back-link">
        <RightLineArrowIcon className="project-page-detail-top-back-icon" />
        Back to Projects
      </Link>
      <p className="project-page-detail-top-date">{date}</p>
    </div>
  );
}
