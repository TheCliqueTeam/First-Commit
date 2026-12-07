type ProjectPageDetailIntroProps = {
  image: string;
  tag: string;
  title: string;
  description: string;
  siteLink: string;
  githubLink: string;
};

export default function ProjectPageDetailIntro({
  image,
  tag,
  title,
  description,

}: ProjectPageDetailIntroProps){
  return (
    <div className="project-page-detail-intro">
      <img src={image} alt={`${title} cover`} className="project-page-detail-intro-image" />
      <div className="project-page-detail-intro-content">
        <p className="project-page-detail-intro-tag">{tag}</p>
        <h1 className="project-page-detail-intro-title">{title}</h1>
        <p className="project-page-detail-intro-text">{description}</p>
        <div className="project-page-detail-intro-buttons">
          <a
            href="./"
            target="_blank"
            rel="noreferrer"
            className="project-page-detail-intro-site-button"
          >
            Link Site ↗
          </a>
          <a
            href="https://github.com/TheCliqueTeam/"
            target="_blank"
            rel="noreferrer"
            className="project-page-detail-intro-github-button"
          >
            Github Repo ↗
          </a>
        </div>
      </div>
    </div>
  );
}