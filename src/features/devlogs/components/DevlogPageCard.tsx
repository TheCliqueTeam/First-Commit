import { RightArrowIcon } from "../../../assets/icons/arrows/RightArrowsIcon.";
import type { DevlogPagePost } from "../../home/types/devlogPageTypes";
import { DevlogPageCategoryLabels } from "../constants/devlogPageConstants";
import "../../../styles/devlog-page/devlogPageCard.css";
import { Link } from "react-router-dom";

interface DevlogPageCardProps {
  post: DevlogPagePost;
}

export default function DevlogPageCard({ post }: DevlogPageCardProps) {
  const { title, summary, date, category, authorName, authorImage, slug } = post;

  return (
    <article className="devlog-page-card">
      <div className="devlog-page-card-top">
        <div className="devlog-page-card-author">
          <img src={authorImage} alt="" className="devlog-page-card-avatar" />
          <div className="devlog-page-card-author-info">
            <p className="devlog-page-card-author-name">{authorName}</p>
            <time className="devlog-page-card-date" dateTime={date}>
              {date.replaceAll("-", "/")}
            </time>
          </div>
        </div>
        <span className={`devlog-page-card-tag devlog-page-card-tag-${category}`}>
          {DevlogPageCategoryLabels[category]}
        </span>
      </div>
      <h2 className="devlog-page-card-title">{title}</h2>
      <div className="devlog-page-card-bottom">
        <p className="devlog-page-card-summary">{summary}</p>
        <Link to={`/devlogs/${slug}`} className="devlog-page-card-link">
          Read more
          <RightArrowIcon aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}