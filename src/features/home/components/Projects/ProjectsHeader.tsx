import { Link } from 'react-router-dom';
import { RightLineArrowIcon } from "../../../../assets/icons/arrows/RightArrowsIcon.";

export default function ProjectsHeader() {
  return (
    <div className="projects-section-heading">
      <div>
        <p className="projects-command">$ ls ./projects</p>
        <h2 id="projects-title">Projects</h2>
        <p className="projects-introduction">
          A glimpse into what each of us builds along the way.
        </p>
      </div>
      <Link className="see-all-button" to="/projects">
        See all
        <RightLineArrowIcon className="arrow-icon"/>
      </Link>
    </div>
  );
}
