import type { DevlogItem } from "../../types/Devlog";
import { Link } from "react-router-dom";
import { RightLineArrowIcon } from "../../../../assets/icons/arrows/RightArrowsIcon.";
import ElinaImage from "../../../../assets/images/Elina.webp";
import MahsaImage from "../../../../assets/images/Mahsa.webp";
import SaraImage from "../../../../assets/images/Sara.webp";
import YasamanImage from "../../../../assets/images/Yasaman.webp";

const authorImages: Record<string, string> = {
  "Eleena Hozhabri": ElinaImage,
  "Mahsa Mousavinia": MahsaImage,
  "Sara MoradKhani": SaraImage,
  "Yasaman Nasiri": YasamanImage,
};

type DevlogCardProps = {
  devlog: DevlogItem;
  slideNumber: number;
  slideCount: number;
};

export default function DevlogCard({
  devlog,
  slideNumber,
  slideCount,
}: DevlogCardProps) {
  const authorImage = authorImages[devlog.author.name];

  return (
    <li
      className="devlogs__slide"
      role="group"
      aria-roledescription="slide"
      aria-label={`${slideNumber} of ${slideCount}`}
    >
      <article className={`devlogs__card devlogs__card--${devlog.accent}`}>
        <div className="devlogs__card-content">
          <div className="devlogs__card-meta">
            <span className="devlogs__tag">{devlog.category}</span>
            <time dateTime={devlog.dateTime}>
              {devlog.dateTime.replace(/-/g, ".")}
            </time>
          </div>

          <h3 className="devlogs__card-title">{devlog.title}</h3>
          <p className="devlogs__card-excerpt">{devlog.excerpt}</p>
        </div>

        <div className="devlogs__card-footer">
          <div className="devlogs__author">
            {authorImage && (
              <img
                className="devlogs__author-image"
                src={authorImage}
                alt=""
                loading="lazy"
              />
            )}
            <span>{devlog.author.name}</span>
          </div>

          <Link
            className="devlogs__article-link"
            to="/"
            onClick={(event) => event.preventDefault()}
            aria-label={`Read this article: ${devlog.title}.`}
          >
            <span>Read this article</span>
            <RightLineArrowIcon className="rotated-arrow-icon"/>
          </Link>
        </div>
      </article>
    </li>
  );
}
