import React from "react";
import { Link } from "react-router-dom";

export default function AboutPage() {
  return (
    <main className="about-page">
      <section className="about-hero">
        <div className="about-hero-content">
          <span className="about-label">OUR STORY</span>

          <h1>
            A space to understand yourself.
            <span>A journey to become unfazed.</span>
          </h1>

          <p>
            Life can feel overwhelming when emotions, relationships and
            expectations become difficult to manage. At Unfazed, we believe that
            understanding yourself is the first step towards meaningful change.
          </p>

          <div className="about-hero-buttons">
            <Link to="/therapists" className="about-btn-primary">
              Meet Our Therapists ↗
            </Link>
            <Link to="/services" className="about-btn-secondary">
              Explore Our Services
            </Link>
          </div>
        </div>

        <div className="about-hero-card">
          <span className="about-card-tag">THE UNFAZED APPROACH</span>
          <h2>Healing is not about becoming someone else.</h2>
          <p>
            It&apos;s about understanding who you are, accepting your journey and
            learning how to move forward with clarity.
          </p>
          <div className="about-card-line" />
          <span className="about-card-bottom">YOUR JOURNEY. YOUR PACE.</span>
        </div>
      </section>

      <section className="about-story">
        <div className="about-section-number">01 / OUR BEGINNING</div>

        <div className="about-story-grid">
          <div>
            <h2>Because everyone deserves to be heard.</h2>
          </div>

          <div className="about-story-text">
            <p>
              Unfazed was built around a simple belief: mental health deserves
              the same care and attention as physical health.
            </p>

            <p>
              Behind every person is a story, an experience and emotions that
              are not always easy to express. Sometimes, all it takes is the
              right support and a safe space to begin understanding them.
            </p>

            <p>
              We aim to make professional mental health support more
              approachable, accessible and meaningful for people navigating
              different phases of life.
            </p>
          </div>
        </div>
      </section>

      <section className="about-purpose">
        <div className="about-purpose-heading">
          <span className="about-label">WHY WE EXIST</span>
          <h2>Not just therapy. A step towards a better you.</h2>
          <p>
            We want to make seeking support feel comfortable, personal and free
            from judgement.
          </p>
        </div>

        <div className="about-purpose-grid">
          <article className="about-purpose-card">
            <span className="about-card-number">01</span>
            <div className="about-purpose-icon">♡</div>
            <h3>A Safe Space</h3>
            <p>
              A welcoming environment where you can express your thoughts
              without fear of being judged.
            </p>
          </article>

          <article className="about-purpose-card">
            <span className="about-card-number">02</span>
            <div className="about-purpose-icon">✳</div>
            <h3>Professional Guidance</h3>
            <p>
              Connect with qualified therapists who understand that every
              person&apos;s journey is different.
            </p>
          </article>

          <article className="about-purpose-card">
            <span className="about-card-number">03</span>
            <div className="about-purpose-icon">↗</div>
            <h3>Meaningful Growth</h3>
            <p>
              Build self-awareness, develop healthier habits and take positive
              steps at your own pace.
            </p>
          </article>
        </div>
      </section>

      <section className="about-philosophy">
        <div className="about-philosophy-inner">
          <span className="about-label">OUR PHILOSOPHY</span>

          <h2>
            You don&apos;t have to have it all figured out.
            <span>You just have to begin.</span>
          </h2>

          <p>
            We believe that asking for help is a sign of strength. Every small
            step towards understanding yourself matters.
          </p>

          <Link to="/therapists" className="about-btn-primary">
            Take Your First Step →
          </Link>
        </div>
      </section>

      <section className="about-values">
        <div className="about-values-heading">
          <span className="about-label">WHAT MATTERS TO US</span>
          <h2>Our values shape every conversation.</h2>
        </div>

        <div className="about-values-list">
          <div className="about-value-item">
            <span>01</span>
            <div>
              <h3>Empathy First</h3>
              <p>
                Every individual deserves to be understood with care and
                compassion.
              </p>
            </div>
          </div>

          <div className="about-value-item">
            <span>02</span>
            <div>
              <h3>Trust &amp; Privacy</h3>
              <p>
                Your comfort, privacy and personal experiences deserve respect.
              </p>
            </div>
          </div>

          <div className="about-value-item">
            <span>03</span>
            <div>
              <h3>Professional Care</h3>
              <p>
                We value responsible, ethical and informed mental health
                support.
              </p>
            </div>
          </div>

          <div className="about-value-item">
            <span>04</span>
            <div>
              <h3>Growth Without Pressure</h3>
              <p>
                Your journey is personal. Progress does not need to look the
                same for everyone.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="about-cta">
        <span className="about-label">YOUR JOURNEY STARTS HERE</span>
        <h2>Give yourself the space to heal and grow.</h2>
        <p>You deserve support, understanding and a chance to feel better.</p>

        <Link to="/therapists" className="about-btn-dark">
          Find Your Therapist ↗
        </Link>
      </section>
    </main>
  );
}
