import type { ProjectPageDetailDeveloper } from "../types/projectPageDetailTypes";

type ProjectPageDetailDevelopersProps = {
  developers: ProjectPageDetailDeveloper[];
};

export default function ProjectPageDetailDevelopers({
  developers,
}: ProjectPageDetailDevelopersProps) {
  return (
    <div className="project-page-detail-developers">
      <h2 className="project-page-detail-developers-title">Developers</h2>
      <ul className="project-page-detail-developers-list">
        {developers.map((developer) => (
          <li key={developer.name} className="project-page-detail-developers-item">
            <img src={developer.image} alt="" className="project-page-detail-developers-image" />
            <span className="project-page-detail-developers-name">{developer.name}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}