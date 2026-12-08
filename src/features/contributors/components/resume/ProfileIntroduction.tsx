import type { Profile } from "../../types/resume-types";

import { GithubIcon } from "../../../../assets/icons/social/GithubIcon";
import { EmailIcon } from "../../../../assets/icons/social/EmailIcon";
import { LinkedInIcon } from "../../../../assets/icons/social/LinkedInIcon";
import { LocationIcon } from "../../../../assets/icons/social/LocationIcon";
import { PortfolioIcon } from "../../../../assets/icons/social/PortfolioIcon";

import { useMediaQuery } from "../../../../hooks/useMediaQuery";

interface ProfileIntroductionProps {
  profile: Profile;
  image?: string;
  interestImage?: string;
}

const socialIcons = {
  github: GithubIcon,
  linkedin: LinkedInIcon,
  email: EmailIcon,
  portfolio: PortfolioIcon
};

export function ProfileIntroduction({
  profile,
  image,
  interestImage,
}: ProfileIntroductionProps) {

  const isMobile = useMediaQuery("(max-width: 760px)");

  return (
    <section className="introduction">
      {image && (
        <img
          src={image}
          alt={profile.name}
          className="person-image"
        />
      )}

      <div className="person-title">
        <h2>{profile.name}</h2>
        <p>{profile.role}</p>
      </div>

      <div className="social-links">
        {profile.links.map((link) => {
          const key = link.label.toLowerCase();
          const Icon = socialIcons[
            key as keyof typeof socialIcons
          ];

          if (!link.url) return null;

          return (
            <a
              key={link.label}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className={`${key}-link`}
            >
              {Icon && <Icon />}
              {link.label}
            </a>
          );
        })}

        {profile.email && (
          <a
            href={`mailto:${profile.email}`}
            className="email-link"
          >
            <EmailIcon />
            Email
          </a>
        )}

        {profile.location && (
          <div className="location-link">
            <LocationIcon />
            {profile.location}
          </div>
        )}
      </div>

      {interestImage && !isMobile && (
        <img
          className="interest"
          src={interestImage}
          alt={`Personal interest of ${profile.name}`}
        />
      )}
    </section>
  );
}
