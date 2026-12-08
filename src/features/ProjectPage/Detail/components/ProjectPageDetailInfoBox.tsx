type ProjectPageDetailInfoBoxProps = {
  title: string;
  text: string;
  color: "red" | "teal";
};

export default function ProjectPageDetailInfoBox({
  title,
  text,
  color,
}: ProjectPageDetailInfoBoxProps){
  return (
    <div className={`project-page-detail-box project-page-detail-box-${color}`}>
      <h2 className="project-page-detail-box-title">
        <span className="project-page-detail-box-dot" aria-hidden="true" />
        {title}
      </h2>
      <p className="project-page-detail-box-text">{text}</p>
    </div>
  );
}