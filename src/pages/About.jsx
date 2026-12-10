// src/pages/About.jsx

import { Link } from "react-router-dom";
import usePortfolioEffects from "../usePortfolioEffects";
import ProfilePhoto from "../ProfilePhoto";

export default function About() {
  usePortfolioEffects();
  return (
    <>
      <title>About | Mohammed Afsal</title>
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
              DEVELOPER <span>ID</span>
            </div>

            <nav className="header-label" aria-label="Page navigation">
              <Link to="/education">EDUCATION</Link>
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
              <p className="eyebrow">PERSONAL DEVELOPER PROFILE</p>
              <h1 className="name">
                MOHAMMED <span>AFSAL</span>
              </h1>
              <p className="role">FULL STACK DEVELOPER</p>
              <p className="bio">
                I build web applications using frontend and backend
                technologies, focusing on clean interfaces, practical solutions
                and continuous learning.
              </p>

              <div className="details">
                <div className="detail">
                  <span className="detail-label">Name</span>
                  <span className="detail-separator">:</span>
                  <span className="detail-value">Mohammed Afsal</span>
                </div>
                <div className="detail">
                  <span className="detail-label">Location</span>
                  <span className="detail-separator">:</span>
                  <span className="detail-value">Tiruppur, India</span>
                </div>
                <div className="detail">
                  <span className="detail-label">Email</span>
                  <span className="detail-separator">:</span>
                  <span className="detail-value">mdsappu7@gmail.com</span>
                </div>
                <div className="detail">
                  <span className="detail-label">Speciality</span>
                  <span className="detail-separator">:</span>
                  <span className="detail-value">Web Development</span>
                </div>
                <div className="detail">
                  <span className="detail-label">Interests</span>
                  <span className="detail-separator">:</span>
                  <span className="detail-value">
                    Web Apps &amp; Problem Solving
                  </span>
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
