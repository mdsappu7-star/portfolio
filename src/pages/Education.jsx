// src/pages/Educatiion.jsx
import { Link } from "react-router-dom";
import usePortfolioEffects from "../usePortfolioEffects";
import ProfilePhoto from "../ProfilePhoto";

export default function Education() {
  usePortfolioEffects();
  return (
    <>
      <title>Education | Mohammed Afsal</title>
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
              EDUCATION <span>ID</span>
            </div>

            <nav className="header-label" aria-label="Page navigation">
              <Link to="/about">ABOUT</Link>
              <span>|</span>
              <Link to="/skills">SKILLS</Link>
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
              <p className="eyebrow">STUDENT DETAILS</p>
              <h1 className="name">
                MOHAMMED <span>AFSAL</span>
              </h1>
              <p className="role">EDUCATIONAL PROFILE</p>
              <div className="details">
                <div className="detail">
                  <span className="detail-label">Qualification</span>
                  <span className="detail-separator">:</span>
                  <span className="detail-value">
                    Diploma of Electrical and Electronics Engineering
                  </span>
                </div>
                <div className="detail">
                  <span className="detail-label">Institution</span>
                  <span className="detail-separator">:</span>
                  <span className="detail-value">
                    Nandha Polytechnic College
                  </span>
                </div>
                <div className="detail">
                  <span className="detail-label">Study Period</span>
                  <span className="detail-separator">:</span>
                  <span className="detail-value">2019 - 2021</span>
                </div>
                <div className="detail">
                  <span className="detail-label">Status</span>
                  <span className="detail-separator">:</span>
                  <span className="detail-value">Completed</span>
                </div>
                <div className="detail">
                  <span className="detail-label">Location</span>
                  <span className="detail-separator">:</span>
                  <span className="detail-value">Erode, India</span>
                </div>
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
