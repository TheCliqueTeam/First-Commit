import { useEffect, useState, type ReactNode } from "react";
import { MenuIcon, CloseIcon } from "../../../assets/icons/layout/header/NavIcon";
import { navigationLinks } from "./navigationLinks";

type MobileNavProps = {
  active: string;
  children: ReactNode;
};

export default function MobileNav({ active, children }: MobileNavProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <>
      {menuOpen && (
        <nav
          id="primary-nav"
          className="header-nav header-nav--panel"
          aria-label="Primary"
        >
          <div className="nav-terminal" aria-hidden="true">
            <span>&gt;_ ~/navigation</span>
            <span className="nav-branch">
              <span className="nav-dot" />
              main
            </span>
          </div>

          <ul>
            {navigationLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  aria-current={active === link.href ? "location" : undefined}
                  onClick={() => setMenuOpen(false)}
                >
                  <span className="nav-label">
                    <span className="nav-dot" />
                    {link.label}
                  </span>
                  <span className="nav-path" aria-hidden="true">
                    {link.path}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}

      <div className="header-actions">
        {children}
        <button
          className="menu-toggle"
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          aria-expanded={menuOpen}
          aria-controls="primary-nav"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
        >
          {menuOpen ? <CloseIcon /> : <MenuIcon />}
        </button>
      </div>
    </>
  );
}
