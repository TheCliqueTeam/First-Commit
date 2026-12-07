import type { ProjectPageDetailTool } from "../types/projectPageDetailTypes";

type ProjectPageDetailToolsProps = {
  tools: ProjectPageDetailTool[];
};

export default function ProjectPageDetailTools({ tools }: ProjectPageDetailToolsProps) {
  return (
    <div className="project-page-detail-tools">
      <h2 className="project-page-detail-tools-title">Tools</h2>
      <ul className="project-page-detail-tools-list">
        {tools.map((tool) => (
          <li
            key={tool.name}
            className={`project-page-detail-tools-item project-page-detail-tools-item-${tool.color}`}
          >
            {tool.name}
          </li>
        ))}
      </ul>
    </div>
  );
}