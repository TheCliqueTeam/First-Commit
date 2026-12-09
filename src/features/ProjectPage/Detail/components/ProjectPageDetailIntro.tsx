import { WebsiteIcon } from "../../../../assets/icons/social/WebsiteIcon";
import { ExternalLinkIcon } from "../../../../assets/icons/social/ExternalLinkIcon";
import { GithubIcon } from "../../../../assets/icons/social/GithubIcon";

type ProjectPageDetailIntroProps = {
  image: string | null;
  tag: string;
  title: string;
  description: string;
  siteLink: string | null;
  githubLink: string | null;
};

export default function ProjectPageDetailIntro({
  image,
  tag,
  title,
  description,
  siteLink,
  githubLink,
}: ProjectPageDetailIntroProps) {
  return (
    <div className="project-page-detail-intro">
      {image ? (
        <img
          src={image}
          alt={`${title} cover`}
          className="project-page-detail-intro-image"
        />
      ) : (
        <div
          className="project-card-no-image"
          aria-label="No project preview available"
        >
          <span>No Preview Available</span>
        </div>
      )}
      <div className="project-page-detail-intro-content">
        <p className="project-page-detail-intro-tag">{tag}</p>
        <h1 className="project-page-detail-intro-title">{title}</h1>
        <p className="project-page-detail-intro-text">{description}</p>
        <div className="project-page-detail-intro-buttons">
          {siteLink && (
            <a
              href={siteLink}
              target="_blank"
              rel="noreferrer"
              className="project-page-detail-intro-site-button"
            >
              <WebsiteIcon className="website-icon" /> Link Site{" "}
              <ExternalLinkIcon />
            </a>
          )}
          {githubLink && (
            <a
              href={githubLink}
              target="_blank"
              rel="noreferrer"
              className="project-page-detail-intro-github-button"
            >
              <GithubIcon width={16} height={16} /> Github Repo{" "}
              <ExternalLinkIcon />
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
