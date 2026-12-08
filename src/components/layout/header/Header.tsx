import { Logo } from "../../../assets/icons/shared/Logo";
import { useMediaQuery } from "../../../hooks/useMediaQuery";
import DesktopNav from "./DesktopNav";
import MobileNav from "./MobileNav";
import ThemeToggle from "../../ui/ThemeToggle";
import { useActiveHash } from "../../../hooks/useActiveHash";

const MOBILE_QUERY = "(max-width: 768px)";

export default function Header() {
  const isMobile = useMediaQuery(MOBILE_QUERY);
  const active = useActiveHash();
  const Navigation = isMobile ? MobileNav : DesktopNav;

  return (
    <header className={`site-header${isMobile ? " is-mobile" : ""}`}>
      <a href="#root" className="header-logo" aria-label="First Commit Home">
        <Logo className="logo" />
      </a>

      <Navigation active={active}>
        <ThemeToggle />
      </Navigation>
    </header>
  );
}