import { MoonIcon, SunIcon } from "./Icons";

export function ThemeToggle({ theme, onToggle }) {
  return (
    <button
      id="theme-toggle"
      className="theme-toggle"
      type="button"
      onClick={onToggle}
      aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
      title="Switch Light / Dark Mode"
    >
      <SunIcon />
      <MoonIcon />
    </button>
  );
}
