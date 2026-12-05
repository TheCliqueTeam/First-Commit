import { MoonIcon } from "../../assets/icons/layout/header/MoonIcon";
import { SunIcon } from "../../assets/icons/layout/header/SunIcon";
import { useThemeStore } from "../../hooks/useThemeStore";

export default function ThemeToggle() {
  const isDark = useThemeStore((s) => s.theme === "dark");
  const toggle = useThemeStore((s) => s.toggle);
  const ThemeIcon = isDark ? SunIcon : MoonIcon;

  return (
    <button
      className="theme-toggle"
      type="button"
      onClick={toggle}
      aria-label={`Switch to ${isDark ? "light" : "dark"} mode`}
    >
      <ThemeIcon className="toggle-icon" />
    </button>
  );
}