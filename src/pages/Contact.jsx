// src/pages/Contact.jsx
import { useState } from "react";
import { Link } from "react-router-dom";
import usePortfolioEffects from "../usePortfolioEffects";

// Get a free access key at https://web3forms.com (it is emailed to you).
// Messages from this form are delivered to that email address.
// The key is safe to keep in public code.
const ACCESS_KEY = "4b713375-cd4e-4088-a8ca-7db93bab8b9b";

const FIELDS = ["name", "email", "subject", "message"];
const EMPTY = { name: "", email: "", subject: "", message: "" };
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function isFieldValid(field, value) {
  const v = value.trim();
  return field === "email" ? EMAIL_RE.test(v) : v.length > 0;
}

export default function Contact() {
  usePortfolioEffects();

  const [values, setValues] = useState(EMPTY);
  // A field only shows its validation state after it was left or submitted.
  const [touched, setTouched] = useState({});
  // idle | sending | success | error
  const [status, setStatus] = useState("idle");

  const valid = (field) => isFieldValid(field, values[field]);
  const showError = (field) => Boolean(touched[field]) && !valid(field);
  const fieldClass = (field) =>
    touched[field] ? (valid(field) ? "valid" : "invalid") : "";

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    if (status !== "idle" && status !== "sending") setStatus("idle");
  };

  const handleBlur = (e) => {
    const { name } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Show every error at once if something is missing.
    setTouched(Object.fromEntries(FIELDS.map((f) => [f, true])));
    if (!FIELDS.every((f) => valid(f))) return;

    setStatus("sending");
    try {
      const formData = new FormData();
      formData.append("access_key", ACCESS_KEY);
      FIELDS.forEach((f) => formData.append(f, values[f].trim()));

      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();

      if (data.success) {
        setValues(EMPTY);
        setTouched({});
        setStatus("success");
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  const sending = status === "sending";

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

              <form id="contactForm" onSubmit={handleSubmit} noValidate>
                <div className="input-row">
                  <div className="form-group">
                    <label htmlFor="name">NAME</label>

                    <input
                      type="text"
                      id="name"
                      name="name"
                      placeholder="Your name"
                      autoComplete="name"
                      value={values.name}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      className={fieldClass("name")}
                      aria-invalid={showError("name")}
                    />

                    <small
                      id="nameError"
                      className="error"
                      style={{ display: showError("name") ? "block" : "none" }}
                    >
                      Enter your name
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
                      value={values.email}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      className={fieldClass("email")}
                      aria-invalid={showError("email")}
                    />

                    <small
                      id="emailError"
                      className="error"
                      style={{ display: showError("email") ? "block" : "none" }}
                    >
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
                    value={values.subject}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    className={fieldClass("subject")}
                    aria-invalid={showError("subject")}
                  />

                  <small
                    id="subjectError"
                    className="error"
                    style={{ display: showError("subject") ? "block" : "none" }}
                  >
                    Enter a subject
                  </small>
                </div>

                <div className="form-group">
                  <label htmlFor="message">MESSAGE</label>

                  <textarea
                    id="message"
                    name="message"
                    rows="4"
                    placeholder="Tell me about your idea..."
                    value={values.message}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    className={fieldClass("message")}
                    aria-invalid={showError("message")}
                  ></textarea>

                  <small
                    id="messageError"
                    className="error"
                    style={{ display: showError("message") ? "block" : "none" }}
                  >
                    Enter your message
                  </small>
                </div>

                <div className="submit-area">
                  <button
                    type="submit"
                    className="send-btn"
                    disabled={sending}
                    style={
                      sending ? { opacity: 0.7, cursor: "wait" } : undefined
                    }
                  >
                    {sending ? "SENDING..." : "SEND MESSAGE"}
                  </button>

                  <p
                    id="successMessage"
                    className="success-message"
                    role="status"
                    style={{ display: status === "success" ? "block" : "none" }}
                  >
                    Message sent. I will reply soon.
                  </p>

                  <p
                    className="error"
                    role="alert"
                    style={{
                      display: status === "error" ? "block" : "none",
                      textAlign: "center",
                    }}
                  >
                    Message not sent. Check your connection and try again.
                  </p>
                </div>
              </form>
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
