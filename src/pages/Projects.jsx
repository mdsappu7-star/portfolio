// src/pages/Projects.jsx
import { Link } from "react-router-dom";
import usePortfolioEffects from "../usePortfolioEffects";
import ProfilePhoto from "../ProfilePhoto";

export default function Projects() {
  usePortfolioEffects();
  return (
    <>
      <title>Projects | Mohammed Afsal</title>
      <div className="background" aria-hidden="true">
        <canvas id="particles"></canvas>
        <div className="grid-floor"></div>
        <div className="orb orb-one"></div>
        <div className="orb orb-two"></div>
        <div className="light-beam"></div>
      </div>
      <main className="portfolio flip-hidden" id="portfolio">
        <div className="card-inner">
          <header className="header">
            <div className="brand">
              PROJECT <span>ID</span>
            </div>

            <nav className="header-label" aria-label="Page navigation">
              <Link to="/about">ABOUT</Link>
              <span>|</span>
              <Link to="/education">EDUCATION</Link>
              <span>|</span>
              <Link to="/skills">SKILLS</Link>
            </nav>
          </header>

          <section className="profile">
            <div className="photo-frame">
              <div className="photo">
                <img
                  src="assets/profile.jpg"
                  alt="Mohammed Afsal"
                  onerror="
                  this.style.display = 'none';
                  this.parentElement.textContent = 'ADD YOUR PROFILE PHOTO';
                "
                />
              </div>
            </div>

            <div className="profile-content">
              <p className="eyebrow">FEATURE PROJECTS</p>
              <h1 className="name">
                MOHAMMED <span>AFSAL</span>
              </h1>
              <p className="role">FULL STACK DEVELOPER</p>
              <p className="bio">
                I build web applications using frontend and backend
                technologies, focusing on clean interfaces, practical solutions
                and continuous learning.
              </p>

              <div
                className="project-scroll"
                id="projects"
                aria-label="Scrollable project cards"
                tabindex={0}
              >
                <article
                  className="project-item"
                  aria-label="Timer App project card"
                >
                  <div className="project-heading">
                    <div className="project-icon" aria-hidden="true">
                      T
                    </div>
                    <div>
                      <p className="project-number">PROJECT 01 / 02</p>
                      <h2 className="project-name">
                        Timer <span className="gold">App</span>
                      </h2>
                      <p className="project-description">
                        Countdown timer interface
                      </p>
                    </div>
                  </div>
                  <div className="project-meta">
                    <span className="project-meta-label">Category</span>
                    <span className="project-meta-separator">:</span>
                    <span className="project-meta-value">Frontend UI</span>
                  </div>
                  <div className="project-meta">
                    <span className="project-meta-label">Focus</span>
                    <span className="project-meta-separator">:</span>
                    <span className="project-meta-value">
                      Timer interactions and clear visual hierarchy
                    </span>
                  </div>
                  <div className="project-meta">
                    <span className="project-meta-label">Interface</span>
                    <span className="project-meta-separator">:</span>
                    <span className="project-meta-value">Responsive web page</span>
                  </div>
                  <a className="project-action" href="timer.html">
                    VIEW TIMER APP ↗
                  </a>
                </article>

                <article className="project-item" aria-label="Truscko project card">
                  <div className="project-heading">
                    <div className="project-icon" aria-hidden="true">
                      T
                    </div>
                    <div>
                      <p className="project-number">PROJECT 02 / 02</p>
                      <h2 className="project-name">Truscko</h2>
                      <p className="project-description">
                        Product request management platform
                      </p>
                    </div>
                  </div>
                  <div className="project-meta">
                    <span className="project-meta-label">Category</span>
                    <span className="project-meta-separator">:</span>
                    <span className="project-meta-value">
                      Full Stack Web Application
                    </span>
                  </div>
                  <div className="project-meta">
                    <span className="project-meta-label">Stack</span>
                    <span className="project-meta-separator">:</span>
                    <span className="project-meta-value">Django, Bootstrap</span>
                  </div>
                  <div className="project-meta">
                    <span className="project-meta-label">Workflow</span>
                    <span className="project-meta-separator">:</span>
                    <span className="project-meta-value">
                      Quote Ready → Customer Approval → Payment
                    </span>
                  </div>
                  <a className="project-action" href="truscko.html">
                    VIEW TRUSCKO ↗
                  </a>
                </article>
              </div>
            </div>
          </section>

          <footer className="footer">
            <div className="actions">
              <a href="/public/assets/my.pdf" className="btn btn-primary">
                SEE MY CV
              </a>
              <Link to="/contact" className="btn btn-outline">
                CONTACT ME
              </Link>
            </div>
            <p className="footer-note">MOHAMMED AFSAL · DEVELOPER PORTFOLIO</p>
          </footer>
        </div>
      </main>
    </>
  );
}
