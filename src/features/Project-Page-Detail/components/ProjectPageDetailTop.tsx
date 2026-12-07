type ProjectPageDetailTopProps = {
  date: string;
};

export default function ProjectPageDetailTop({ date }: ProjectPageDetailTopProps){
  return (
    <div className="project-page-detail-top">
      <a href="/#projects" className="project-page-detail-top-back-link">
        <span aria-hidden="true">←</span> Back to Projects
      </a>
      <p className="project-page-detail-top-date">{date}</p>
    </div>
  );
}