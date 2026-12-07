import { Link } from "react-router-dom";
import { RightLineArrowIcon } from "../../../../assets/icons/arrows/RightArrowsIcon.tsx";
import { DownloadIcon } from "../../../../assets/icons/pages/ContributorsPage/DownloadIcon.tsx";
import image from "../../../../assets/images/Elina.webp";
import { GithubIcon } from "../../../../assets/icons/social/GithubIcon.tsx";
import { EmailIcon } from "../../../../assets/icons/social/EmailIcon.tsx";
import { LinkedInIcon } from "../../../../assets/icons/social/LinkedInIcon.tsx";
import { LocationIcon } from "../../../../assets/icons/social/LocationIcon.tsx";
import project from "../../../../assets/images/Elina.webp";
import piano from "../../../../assets/images/Resume/Piano.webp";

export function HeaderActions() {
  return (
    <>
      <div className="header-actions" style={{ marginTop: "100px" }}>
        <Link to="/" className="back-button">
          <RightLineArrowIcon className="back-button-icon" />
          <span className="back-button-link">Back to Contributors</span>
        </Link>
        <button type="button">
          <p>
            Download Resume
            <DownloadIcon className="download-icon" />
          </p>
        </button>
      </div>
      <section className="introduction">
        <img
          src={image}
          alt="eleena-image"
          className="person-image"
          style={{ width: "50px", height: "50px" }}
        />
        <div className="person-title">
          <h2>Eleena Hozhabri</h2>
          <p>Frontend Developer</p>
        </div>
        <div className="social-links">
          <a href="https://github.com" className="github-link">
            <GithubIcon className="github-icon" />
            Github
          </a>
          <a href="https://gmail.com" className="email-link">
            <EmailIcon className="email-icon" />
            Email
          </a>
          <a href="https://linkedin.com" className="linkedin-link">
            <LinkedInIcon className="linkedin-icon" />
            linkedin
          </a>
          <div>
            <LocationIcon className="location-icon" />
            Tehran, Iran
          </div>
        </div>
        <img
          className="interest"
          src={piano}
          alt="interest of eleena"
          style={{ width: "50px", height: "50px" }}
        />
      </section>
      <section className="about-me">
        <h2>About Me</h2>
        <p>text of about me</p>
      </section>
      <section className="experience-section">
        <h2>Experience & Learning</h2>
        <ul className="experience-title">
          <h3>Frontend Bootcamp - MCI Academy</h3>
          <time className="experience-date">Jun 2025</time>
          <p className="experience-description">texts here</p>
        </ul>
      </section>
      <section className="devlogs-section">
        <h2>DevLogs</h2>
        <ul className="devlogs-list">
          <li>
            <a href="" className="devlogs-title">
              Frontend Bootcamp - MCI Academy
            </a>
            <time className="devlogs-date">Jun 2025</time>
          </li>
          <li>
            <a href="" className="devlogs-title">
              Frontend Bootcamp - MCI Academy
            </a>
            <time className="devlogs-date">Jun 2025</time>
          </li>
        </ul>
      </section>
      <section className="skills-section">
        <h2>Skills</h2>
        <ul className="skills-list">
          <li>
            <p className="skill-title">
              Frontend:
              <span className="skill-description">
                JavaScript, TypeScript, React, Next.js, HTML, Tailwind CSS, REST
                API, Responsive Design
              </span>
            </p>
          </li>
          <li>
            <p className="skill-title">
              Frontend:
              <span className="skill-description">
                JavaScript, TypeScript, React, Next.js, HTML, Tailwind CSS, REST
                API, Responsive Design
              </span>
            </p>
          </li>
        </ul>
      </section>
      <section className="education-section">
        <h2>Educaation</h2>
        <article className="education-title">
          <h3>B.Sc. in Computer Engineering</h3>
          <time className="education-date">Jun 2025</time>
          <p className="education-description">name of university</p>
        </article>
      </section>
      <section className="projects-section">
        <h2>Projects</h2>
        <div className="projects-carousel-button">
          <button className="projects-carousel-button-left">
            <RightLineArrowIcon className="left-arrow-carousel" />
          </button>
          <button className="projects-carousel-button-right">
            <RightLineArrowIcon className="right-arrow-carousel" />
          </button>
        </div>
        <ol className="projects-carousel">
          <li className="project-card">
            <img
              className="project-card-img"
              src={project}
              alt="project-image"
              style={{ width: "50px", height: "50px" }}
            />
            <h3 className="project-card-title">project title</h3>
            <time className="project-card-data">Jun 2025 - Dec 2025</time>
            <span className="project-card-with">with:</span>
            <ul className="project-card-tags">
              <li>individually</li>
              <li>with</li>
            </ul>
          </li>
        </ol>
      </section>
    </>
  );
}
