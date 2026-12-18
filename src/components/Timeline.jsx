import { TIMELINE_ITEMS } from "../data/portfolioData";
import { TimelineIcon } from "./Icons";

export function Timeline() {
  return (
    <section id="timeline" className="section">
      <div className="container">
        <div className="section-header reveal">
          <h2 className="section-title">
            MY <span className="accent">TIMELINE</span>
          </h2>
          <p className="section-subtitle">
            Academic journey and technical experience
          </p>
        </div>

        <div className="timeline-wrapper">
          {TIMELINE_ITEMS.map((item) => (
            <article key={item.id} className="timeline-item reveal">
              <div
                className={`timeline-icon${
                  item.type === "education" ? " timeline-icon-edu" : ""
                }`}
                aria-hidden="true"
              >
                <TimelineIcon type={item.type} />
              </div>
              <div className="timeline-card">
                <span className="timeline-badge">{item.badge}</span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
