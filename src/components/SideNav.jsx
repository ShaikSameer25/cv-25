import { NAV_ITEMS } from "../data/portfolioData";
import { NavIcon } from "./Icons";

export function SideNav({ activeSection }) {
  return (
    <nav className="side-nav" aria-label="Primary section navigation">
      {NAV_ITEMS.map((item) => (
        <a
          key={item.id}
          href={item.href}
          className={`nav-btn${activeSection === item.id ? " active" : ""}`}
          data-section={item.id}
          aria-label={item.label}
          data-tooltip={item.tooltip}
        >
          <NavIcon id={item.id} />
        </a>
      ))}
    </nav>
  );
}
