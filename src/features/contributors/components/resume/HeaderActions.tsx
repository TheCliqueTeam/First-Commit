
import { Link } from "react-router-dom";
import { RightLineArrowIcon } from "../../../../assets/icons/arrows/RightArrowsIcon";
import { DownloadIcon } from "../../../../assets/icons/pages/ContributorsPage/DownloadIcon";

interface HeaderActionsProps {
  resumeFile: string;
  availability: string;
}

export function HeaderActions({ resumeFile, availability }: HeaderActionsProps) {
  return (
    <div className="header-actions">
      <Link to="/contributors" className="back-button">
        <RightLineArrowIcon className="back-button-icon" />
        <span className="back-button-link">
          Back to Contributors
        </span>
      </Link>
      <div className="header-actions-right">
        <span
          className={`availability ${availability.toLowerCase() === "open to work"
            ? "availability--open"
            : "availability--closed"
            }`}
        >
          {availability}
        </span>
        <a
          href={resumeFile}
          download
          className="download-button"
        >
          <span>Download Resume</span>
          <DownloadIcon className="download-icon" />
        </a>
      </div>

    </div>
  );
}
