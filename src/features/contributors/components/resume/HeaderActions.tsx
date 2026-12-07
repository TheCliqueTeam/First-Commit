
import { Link } from "react-router-dom";
import { RightLineArrowIcon } from "../../../../assets/icons/arrows/RightArrowsIcon";
import { DownloadIcon } from "../../../../assets/icons/pages/ContributorsPage/DownloadIcon";

interface HeaderActionsProps {
  resumeFile: string;
}

export function HeaderActions({ resumeFile }: HeaderActionsProps) {
  return (
    <div className="header-actions" style={{marginTop:"100px"}}>
      <Link to="/" className="back-button">
        <RightLineArrowIcon className="back-button-icon" />
        <span className="back-button-link">
          Back to Contributors
        </span>
      </Link>

      <a
        href={resumeFile}
        download
        className="download-button"
      >
        <span>Download Resume</span>
        <DownloadIcon className="download-icon" />
      </a>
    </div>
  );
}
