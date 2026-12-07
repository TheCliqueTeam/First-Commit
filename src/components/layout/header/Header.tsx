import { useLocation } from 'react-router-dom';
import "../../../styles/layout/header.css";
import { Logo } from "../../../assets/icons/shared/Logo";
import { useMediaQuery } from "../../../hooks/useMediaQuery";
import DesktopNav from "./DesktopNav";
import MobileNav from "./MobileNav";
import ThemeToggle from "../../ui/ThemeToggle";
import { useActiveHash } from "../../../hooks/useActiveHash";

const MOBILE_QUERY = "(max-width: 768px)";

export default function Header() {
  const isMobile = useMediaQuery(MOBILE_QUERY);
  const activeHash = useActiveHash();
  const { pathname } = useLocation();
  const active = pathname === "/projects" ? "/projects" : "/" + activeHash;
  const Navigation = isMobile ? MobileNav : DesktopNav;

  return (
    <header className={`site-header${isMobile ? " is-mobile" : ""}${pathname === "/projects" ? " site-header--projects" : ""}`}>
      <a href="/#root" className="header-logo" aria-label="First Commit Home">
        <Logo className="logo" />
      </a>

      <Navigation active={active}>
        <ThemeToggle />
      </Navigation>
    </header>
  );
}