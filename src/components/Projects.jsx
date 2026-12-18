import { useState } from "react";
import { PROJECT_FILTERS, PROJECTS } from "../data/portfolioData";
import { ExternalLinkIcon, GitHubIcon } from "./Icons";
import { ProjectArtwork } from "./ProjectArtwork";

export function Projects() {
  const [activeFilter, setActiveFilter] = useState("all");
  const [flippedCards, setFlippedCards] = useState({});

  const handleFilterChange = (filterKey) => {
    setActiveFilter(filterKey);
    setFlippedCards({});
  };

  const toggleFlip = (projectId, event) => {
    if (event.target.closest("a")) return;
    setFlippedCards((prev) => ({
      ...prev,
      [projectId]: !prev[projectId],
    }));
  };

  const handleKeyDown = (projectId, event) => {
    if (event.key === "Enter" || event.key === " ") {
      if (event.target.closest("a")) return;
      event.preventDefault();
      setFlippedCards((prev) => ({
        ...prev,
        [projectId]: !prev[projectId],
      }));
    }
  };

  return (
    <section id="projects" className="section">
      <div className="container">
        <div className="section-header reveal">
          <h2 className="section-title">
            MY <span className="accent">PROJECTS</span>
          </h2>
          <p className="section-subtitle">
            Hover over (or tap) any card to flip and explore source code &amp;
            live demos
          </p>
        </div>

        <div
          className="filter-bar reveal"
          role="group"
          aria-label="Filter projects by category"
        >
          {PROJECT_FILTERS.map((filter) => (
            <button
              key={filter.key}
              className={`filter-btn${
                activeFilter === filter.key ? " active" : ""
              }`}
              type="button"
              onClick={() => handleFilterChange(filter.key)}
            >
              {filter.label}
            </button>
          ))}
        </div>

        <div className="projects-grid">
          {PROJECTS.map((project) => {
            const isMatch =
              activeFilter === "all" ||
              project.categories.includes(activeFilter);
            const isFlipped = Boolean(flippedCards[project.id]);

            return (
              <article
                key={project.id}
                className={`flip-card reveal${isMatch ? "" : " is-hidden"}${
                  isFlipped ? " is-flipped" : ""
                }`}
                tabIndex={0}
                onClick={(e) => toggleFlip(project.id, e)}
                onKeyDown={(e) => handleKeyDown(project.id, e)}
              >
                <div className="flip-card-inner">
                  <div className="flip-card-front">
                    <div className={`project-banner ${project.bannerClass}`}>
                      <ProjectArtwork id={project.id} />
                      <span className="project-tag">{project.tag}</span>
                    </div>
                    <div className="project-front-body">
                      <h3>{project.title}</h3>
                      <p>{project.shortDesc}</p>
                      <div className="tech-pills">
                        {project.tech.map((item) => (
                          <span key={item}>{item}</span>
                        ))}
                      </div>
                      <span className="flip-hint">Hover to flip &rarr;</span>
                    </div>
                  </div>

                  <div className="flip-card-back">
                    <span className="back-badge">{project.backBadge}</span>
                    <h3>{project.title}</h3>
                    <p>{project.backDesc}</p>
                    <div className="project-icon-links">
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="icon-circle-link"
                        aria-label={project.ariaLabelGithub}
                        title="GitHub Code"
                      >
                        <GitHubIcon />
                      </a>
                      <a
                        href={project.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="icon-circle-link"
                        aria-label={project.ariaLabelDemo}
                        title="Live Demo"
                      >
                        <ExternalLinkIcon />
                      </a>
                    </div>
                    <div className="project-action-buttons">
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-card-action"
                      >
                        GitHub Code
                      </a>
                      <a
                        href={project.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-card-action btn-card-primary"
                      >
                        Live Demo
                      </a>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
