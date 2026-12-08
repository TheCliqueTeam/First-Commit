import { Link } from "react-router-dom";
import { EmailIcon } from "../../assets/icons/social/EmailIcon";
import { GithubIcon } from "../../assets/icons/social/GithubIcon";
import { useThemeStore } from "../../hooks/useThemeStore";
import "../../styles/layout/footer.css";

export default function Footer() {
  const theme = useThemeStore((state) => state.theme);

  return (
    <footer className="site-footer" data-theme={theme}>
      <div className="site-footer__links" aria-label="Contact and social links">
        <Link
          className="site-footer__item site-footer__email"
          to="/email"
          onClick={(event) => event.preventDefault()}
        >
          <EmailIcon className="site-footer__icon" />
          <span>email</span>
        </Link>

        <span className="site-footer__separator" aria-hidden="true">
          ·
        </span>

        <a
          className="site-footer__item site-footer__github"
          href="https://github.com/TheCliqueTeam/First-Commit"
          target="_blank"
          rel="noreferrer"
        >
          <GithubIcon className="site-footer__icon" />
          <span>github</span>
        </a>
      </div>

      <p className="site-footer__copyright">
        <span aria-hidden="true">©</span> The Clique 2026
      </p>
    </footer>
  );
}
