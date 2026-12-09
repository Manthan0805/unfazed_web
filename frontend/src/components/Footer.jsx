import React, { useState } from "react";
import { Link } from "react-router-dom";
import { apiRequest } from "../api/client.js";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState({ text: "", isError: false });
  const [submitting, setSubmitting] = useState(false);

  async function handleSubscribe(e) {
    e.preventDefault();
    setStatus({ text: "", isError: false });
    setSubmitting(true);

    const res = await apiRequest("/newsletter", {
      method: "POST",
      body: JSON.stringify({ email })
    });

    setSubmitting(false);
    if (res.ok) {
      setStatus({ text: res.message || "Subscribed!", isError: false });
      setEmail("");
    } else {
      setStatus({ text: res.error || "Could not subscribe.", isError: true });
    }
  }

  function scrollTop(e) {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <footer className="unfazed-footer">
      <div className="unfazed-footer-container">
        <div className="unfazed-footer-brand">
          <Link to="/" className="unfazed-footer-logo">
            <span className="footer-logo-icon">✿</span>
            <span>
              <strong>Unfazed</strong>
              <small>Therapy Hub</small>
            </span>
          </Link>

          <p className="unfazed-footer-description">
            Your mental health matters. At Unfazed, we&apos;re here to support
            you with professional therapy and a safe, judgment-free space.
          </p>

          <div className="unfazed-social-links">
            <a
              href="https://www.instagram.com/unfazedtherapist/"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
            >
              ◎
            </a>

            <a
              href="https://www.linkedin.com/search/results/all/?keywords=Unfazed&origin=RICH_QUERY_SUGGESTION&heroEntityKey=urn%3Ali%3Aorganization%3A99891447&position=0"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
            >
              in
            </a>

            <a
              href="https://www.youtube.com/@unfazedtherapy"
              target="_blank"
              rel="noreferrer"
              aria-label="YouTube"
            >
              ▶
            </a>

            <a
              href="https://www.whatsapp.com/"
              target="_blank"
              rel="noreferrer"
              aria-label="WhatsApp"
            >
              ◉
            </a>
          </div>
        </div>

        <div className="unfazed-footer-column">
          <h3>Quick Links</h3>
          <ul>
            <li>
              <Link to="/">
                Home <span>›</span>
              </Link>
            </li>
            <li>
              <Link to="/about">
                About Us <span>›</span>
              </Link>
            </li>
            <li>
              <Link to="/therapists">
                Find A Therapist <span>›</span>
              </Link>
            </li>
            <li>
              <Link to="/faqs">
                FAQs <span>›</span>
              </Link>
            </li>
            <li>
              <Link to="/blog">
                Blog <span>›</span>
              </Link>
            </li>
            <li>
              <Link to="/contact">
                Contact Us <span>›</span>
              </Link>
            </li>
          </ul>
        </div>

        <div className="unfazed-footer-column">
          <h3>Our Services</h3>
          <ul>
            <li>
              <Link to="/services/individual-therapy">
                Individual Therapy <span>›</span>
              </Link>
            </li>
            <li>
              <Link to="/services/couples-therapy">
                Couples Therapy <span>›</span>
              </Link>
            </li>
            <li>
              <Link to="/services/teen-therapy">
                Teen Therapy <span>›</span>
              </Link>
            </li>
            <li>
              <Link to="/resources/mental-wellness">
                Mental Wellness Resources <span>›</span>
              </Link>
            </li>
            <li>
              <Link to="/resources/self-care">
                Self-Care Tips <span>›</span>
              </Link>
            </li>
            <li>
              <Link to="/blog">
                Wellness Blog <span>›</span>
              </Link>
            </li>
          </ul>
        </div>

        <div className="unfazed-footer-column unfazed-contact-column">
          <h3>Contact Us</h3>

          <div className="unfazed-contact-item">
            <span className="contact-icon">☎</span>
            <a href="tel:+919876543210">+91 98765 43210</a>
          </div>

          <div className="unfazed-contact-item">
            <span className="contact-icon">✉</span>
            <a href="mailto:hello@unfazed.in">hello@unfazed.in</a>
          </div>

          <div className="unfazed-contact-item">
            <span className="contact-icon">⌖</span>
            <a
              href="https://www.google.com/maps/place/Unfazed+Therapy/@26.5031382,80.3069279,17z/data=!3m1!4b1!4m6!3m5!1s0x6a2a5990d760113d:0xad47719769e44fe6!8m2!3d26.5031382!4d80.3095028!16s%2Fg%2F11y3hxttj4?entry=ttu&g_ep=EgoyMDI2MTExOC4xIKXMDSoASAFQAw%3D%3D"
              target="_blank"
              rel="noreferrer"
            >
              Visit Our Location
            </a>
          </div>

          <h3 className="unfazed-follow-title">Follow Us</h3>

          <div className="unfazed-follow-links">
            <a
              href="https://www.instagram.com/unfazedtherapist/"
              target="_blank"
              rel="noreferrer"
            >
              ◎
            </a>
            <a
              href="https://www.linkedin.com/search/results/all/?keywords=Unfazed&origin=RICH_QUERY_SUGGESTION&heroEntityKey=urn%3Ali%3Aorganization%3A99891447&position=0"
              target="_blank"
              rel="noreferrer"
            >
              in
            </a>
            <a
              href="https://www.youtube.com/@unfazedtherapy"
              target="_blank"
              rel="noreferrer"
            >
              ▶
            </a>
            <a
              href="https://www.whatsapp.com/"
              target="_blank"
              rel="noreferrer"
            >
              ◉
            </a>
          </div>
        </div>

        <div className="unfazed-footer-column unfazed-newsletter">
          <h3>Stay Updated</h3>
          <p>Get helpful mental health tips, updates and resources.</p>

          <form className="unfazed-newsletter-form" onSubmit={handleSubscribe}>
            <input
              type="email"
              name="email"
              placeholder="Your Email Address"
              aria-label="Your Email Address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <button type="submit" aria-label="Subscribe" disabled={submitting}>
              ➤
            </button>
          </form>

          {status.text && (
            <p
              className={`uf-newsletter-feedback ${
                status.isError ? "is-error" : ""
              }`}
            >
              {status.text}
            </p>
          )}

          <div className="unfazed-privacy-box">
            <span className="privacy-icon">♢</span>
            <p>Your privacy is our priority. Always.</p>
          </div>
        </div>
      </div>

      <div className="unfazed-footer-bottom">
        <p>
          © 2026 Unfazed. All rights reserved. <span>|</span> Designed with
          care for a kinder, healthier mind.
        </p>

        <div className="unfazed-legal-links">
          <Link to="/privacy-policy">Privacy Policy</Link>
          <span>|</span>
          <Link to="/terms">Terms &amp; Conditions</Link>
          <span>|</span>
          <Link to="/disclaimer">Disclaimer</Link>
        </div>

        <a
          href="#top"
          onClick={scrollTop}
          className="unfazed-back-top"
          aria-label="Back to top"
        >
          ↑
        </a>
      </div>
    </footer>
  );
}
