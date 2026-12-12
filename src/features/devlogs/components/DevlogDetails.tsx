import { Link } from "react-router-dom";
import { RightArrowIcon } from "../../../assets/icons/arrows/RightArrowsIcon.tsx";
import type { DevlogDetail } from "../types/DevlogDetail";
import ElinaImage from "../../../assets/images/Elina.webp";
import MahsaImage from "../../../assets/images/Mahsa.webp";
import SaraImage from "../../../assets/images/Sara.webp";
import YasamanImage from "../../../assets/images/Yasaman.webp";

const authorImages: Record<string, string> = {
  "Eleena Hozhabri": ElinaImage,
  "Mahsa Mousavinia": MahsaImage,
  "Sara MoradKhani": SaraImage,
  "Yasaman Nasiri": YasamanImage,
};

type DevlogDetailsProps = {
  devlog: DevlogDetail;
};

export function DevlogDetails({ devlog }: DevlogDetailsProps) {
  const authorImage = authorImages[devlog.author.name];

  return (
    <div className="grid">
      <div className="devlog-details">
        <Link className="devlog-details__back" to="/devlogs">
          <span className="devlog-details__back-icon" aria-hidden="true">
            <RightArrowIcon />
          </span>
          <span>Back to DevLogs</span>
        </Link>

        <article className="devlog-details__article">
          <header className="devlog-details__header">
            <span className="devlog-details__category">{devlog.category}</span>
            <time dateTime={devlog.dateTime}>
              {devlog.dateTime.replace(/-/g, "/")}
            </time>
          </header>

          <h1 className="devlog-details__title">{devlog.title}</h1>

          <div className="devlog-details__author">
            {authorImage && <img src={authorImage} alt="" />}
            <div>
              <p>{devlog.author.name}</p>
              <p>{devlog.author.role}</p>
            </div>
          </div>

          <div className="devlog-details__content">
            {devlog.introduction.map((paragraph, index) => (
              <p key={`${devlog.slug}-introduction-${index}`}>{paragraph}</p>
            ))}

            {devlog.sections.map((section, sectionIndex) => (
              <div
                className="devlog-details__section"
                key={`${devlog.slug}-section-${sectionIndex}`}
              >
                {section.heading && <h2>{section.heading}</h2>}

                {section.paragraphs.map((paragraph, paragraphIndex) => (
                  <p key={`${devlog.slug}-${sectionIndex}-${paragraphIndex}`}>
                    {paragraph}
                  </p>
                ))}

                {section.codeBlocks?.map((block, codeIndex) => (
                  <div
                    className="devlog-details__code-window"
                    key={`${devlog.slug}-${sectionIndex}-code-${codeIndex}`}
                  >
                    <div className="devlog-details__code-header">
                      <div className="devlog-details__code-dots">
                        <span className="devlog-details__code-dot devlog-details__code-dot--red" />
                        <span className="devlog-details__code-dot devlog-details__code-dot--yellow" />
                        <span className="devlog-details__code-dot devlog-details__code-dot--green" />
                      </div>

                      <span className="devlog-details__code-language">
                        {block.language}
                      </span>
                    </div>

                    <pre className="devlog-details__code">
                      <code>{block.code}</code>
                    </pre>
                  </div>
                ))}

                {section.paragraphsAfterCode?.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}

                {section.callout && (
                  <div className="devlog-details__callout">
                    <h3>{section.callout.title}</h3>
                    <p>{section.callout.body}</p>
                  </div>
                )}
              </div>
            ))}
          </div>

          <footer className="devlog-details__footer">
            <p>Want to know more about the author?</p>
            <Link to={`/contributors/${devlog.author.slug}`}>
              View {devlog.author.name}'s resume
            </Link>
          </footer>
        </article>
      </div>
    </div>
  );
}
