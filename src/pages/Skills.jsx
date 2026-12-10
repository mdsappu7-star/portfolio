// src/pages/Skills.jsx
import { Link } from "react-router-dom";
import usePortfolioEffects from "../usePortfolioEffects";
import ProfilePhoto from "../ProfilePhoto";

export default function Skills() {
  usePortfolioEffects();
  return (
    <>
      <title>Skills | Mohammed Afsal</title>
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
              TECHNICAL <span>ID</span>
            </div>

            <nav className="header-label" aria-label="Page navigation">
              <Link to="/about">ABOUT</Link>

              <span>|</span>

              <Link to="/education">EDUCATION</Link>

              <span>|</span>

              <Link to="/projects">PROJECTS</Link>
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
              <p className="eyebrow">SKILL DETAILS</p>

              <h1 className="name">
                MOHAMMED <span>AFSAL</span>
              </h1>

              <p className="role">FULL STACK DEVELOPER</p>

              <div className="details">
                <div className="detail">
                  <span className="detail-label">Training</span>
                  <span className="detail-separator">:</span>
                  <span className="detail-value">Full Stack Developer</span>
                </div>

                <div className="detail">
                  <span className="detail-label">Web </span>
                  <span className="detail-separator">:</span>
                  <span className="detail-value">HTML5, CSS3</span>
                </div>

                <div className="detail">
                  <span className="detail-label">Frameworks</span>
                  <span className="detail-separator">:</span>
                  <span className="detail-value">Django, Qt 6, Bootstrap</span>
                </div>

                <div className="detail">
                  <span className="detail-label">Database</span>
                  <span className="detail-separator">:</span>
                  <span className="detail-value">PostgreSQL, MySQL</span>
                </div>

                <div className="detail">
                  <span className="detail-label">Languages</span>
                  <span className="detail-separator">:</span>
                  <span className="detail-value">
                    Python, C++, Java, JavaScript
                  </span>
                </div>

                <div className="detail">
                  <span className="detail-label">Tools</span>
                  <span className="detail-separator">:</span>
                  <span className="detail-value">Git, GitHub, CMake</span>
                </div>

                <div className="detail">
                  <span className="detail-label">AI & Workflow</span>
                  <span className="detail-separator">:</span>
                  <span className="detail-value">
                    Prompt Engineering, Prompt Design, AI-Assisted Development
                  </span>
                </div>

                {/* <div className="detail">
                  <span className="detail-label">Backend</span>
                  <span className="detail-separator">:</span>
                  <span className="detail-value">Django</span>
                </div> */}
              </div>
            </div>
          </section>

          <footer className="footer">
            <div className="actions">
              <a
                href="/assets/my.pdf"
                download="Mohammed_Afsal_CV.pdf"
                className="btn btn-primary"
              >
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
