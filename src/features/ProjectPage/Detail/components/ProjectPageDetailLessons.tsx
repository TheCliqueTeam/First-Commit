import type { ProjectPageDetailLesson } from "../types/projectPageDetailTypes";
type ProjectPageDetailLessonsProps = {
  lessons: ProjectPageDetailLesson[];
};

export default function ProjectPageDetailLessons({
  lessons,
}: ProjectPageDetailLessonsProps) {
  return (
    <div className="project-page-detail-lessons">
      <h2 className="project-page-detail-lessons-title">Things we learn</h2>
      <ul className="project-page-detail-lessons-list">
        {lessons.map((lesson) => (
          <li key={lesson.number} className="project-page-detail-lessons-item">
            <h3 className="project-page-detail-lessons-item-title">
              <span className="project-page-detail-lessons-number">{lesson.number}.</span>{" "}
              {lesson.title}
            </h3>
            <p className="project-page-detail-lessons-text">{lesson.text}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}