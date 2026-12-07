import { Link } from "react-router-dom";
import { RightLineArrowIcon } from "../../../assets/icons/arrows/RightArrowsIcon.tsx";
import { DownloadIcon } from "../../../assets/icons/pages/ContributorsPage/DownloadIcon.tsx";
import image from "../../../assets/images/Elina.webp";
import { GithubIcon } from "../../../assets/icons/social/GithubIcon.tsx";
import { EmailIcon } from "../../../assets/icons/social/EmailIcon.tsx";
import { LinkedInIcon } from "../../../assets/icons/social/LinkedInIcon.tsx";
import { LocationIcon } from "../../../assets/icons/social/LocationIcon.tsx";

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
      </section>
    </>
  );
}
