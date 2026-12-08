// src/pages/Contact.jsx
import { Link } from "react-router-dom";
import usePortfolioEffects from "../usePortfolioEffects";
import ProfilePhoto from "../ProfilePhoto";

export default function Contact() {
  usePortfolioEffects();
  return (
    <>
      <title>Contact | Mohammed Afsal</title>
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
              <Link to="/skills">SKILL</Link>
              <span>|</span>
              <Link to="/projects">PROJECTS</Link>
              <span>|</span>
              <Link to="/education">EDUCATION</Link>
            </nav>
          </header>

          <section className="contact-section" id="contact">
            <div className="contact-container">
              <div className="contact-heading">
                <h2>
                  Let's <b>Connect.</b>
                </h2>
                <p>Have an idea or opportunity? Drop me a message.</p>
              </div>

              <form id="contactForm">
                <div className="input-row">
                  <div className="form-group">
                    <label htmlFor="name">NAME</label>

                    <input
                      type="text"
                      id="name"
                      name="name"
                      placeholder="Your name"
                      autoComplete="name"
                    />

                    <small id="nameError" className="error">
                      {" "}
                      Enter your name{" "}
                    </small>
                  </div>

                  <div className="form-group">
                    <label htmlFor="email">EMAIL</label>

                    <input
                      type="email"
                      id="email"
                      name="email"
                      placeholder="you@email.com"
                      autoComplete="email"
                    />

                    <small id="emailError" className="error">
                      Enter a valid email
                    </small>
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="subject">SUBJECT</label>

                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    placeholder="What's this about?"
                  />

                  <small id="subjectError" className="error">
                    {" "}
                    Enter a subject{" "}
                  </small>
                </div>

                <div className="form-group">
                  <label htmlFor="message">MESSAGE</label>

                  <textarea
                    id="message"
                    name="message"
                    rows="4"
                    placeholder="Tell me about your idea..."
                  ></textarea>

                  <small id="messageError" className="error">
                    Enter your message
                  </small>
                </div>

                <div className="submit-area">
                  <button type="submit" className="send-btn">
                    SEND MESSAGE
                  </button>

                  <p id="successMessage" className="success-message">
                    Message ready to send
                  </p>
                </div>
              </form>
            </div>
          </section>

          <footer className="footer">
            <div className="actions">
              <a href="/public/assets/my.pdf" className="btn btn-primary">
                SEE MY CV
              </a>
              <Link to="/about" className="btn btn-outline">
                ABOUT
              </Link>
            </div>
            <p className="footer-note">MOHAMMED AFSAL · DEVELOPER PORTFOLIO</p>
          </footer>
        </div>
      </main>
    </>
  );
}
