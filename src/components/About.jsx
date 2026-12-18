import { STATS } from "../data/portfolioData";
import { DownloadIcon } from "./Icons";

export function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <div className="section-header reveal">
          <h2 className="section-title">
            ABOUT <span className="accent">ME</span>
          </h2>
        </div>

        <div className="about-grid">
          <div className="about-text reveal">
            <h3>INFORMATION ABOUT ME</h3>
            <p>
              I&rsquo;m passionate about applying hands-on learning to
              real-world engineering challenges&mdash;from designing and
              deploying full-stack cloud applications to automating
              multi-environment infrastructure with Terraform and building
              zero-downtime CI/CD pipelines.
            </p>
            <p>
              With a strong foundation in AWS, Kubernetes, Docker, and modern
              JavaScript frameworks, I bridge the gap between software
              development and reliable cloud operations.
            </p>
            <a href="/assets/cv1.pdf" download="cv1.pdf" className="btn-pill">
              <span className="btn-pill-text">Download CV</span>
              <span className="btn-pill-icon" aria-hidden="true">
                <DownloadIcon />
              </span>
            </a>
          </div>

          <div className="stats-grid reveal">
            {STATS.map((stat) => (
              <article key={stat.label} className="stat-card">
                <p className="stat-number">{stat.number}</p>
                <div className="stat-label">
                  <span className="stat-line" aria-hidden="true" />
                  <span>{stat.label}</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
