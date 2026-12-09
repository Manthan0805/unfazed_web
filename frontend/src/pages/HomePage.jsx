import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { apiRequest } from "../api/client.js";
import { FALLBACK_REVIEWS, FALLBACK_THERAPISTS } from "../data/fallbackData.js";

function AnimatedStat({ target, suffix, isDecimal }) {
  const [value, setValue] = useState(target);
  const [hasAnimated, setHasAnimated] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || hasAnimated) return;

    let frameId;
    function runAnimation() {
      setHasAnimated(true);
      const duration = 900;
      const start = performance.now();

      function step(now) {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        setValue(target * eased);
        if (progress < 1) {
          frameId = requestAnimationFrame(step);
        }
      }

      frameId = requestAnimationFrame(step);
    }

    if (typeof IntersectionObserver === "undefined") {
      runAnimation();
      return () => cancelAnimationFrame(frameId);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          observer.disconnect();
          runAnimation();
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frameId);
    };
  }, [target, hasAnimated]);

  const formatted = isDecimal ? value.toFixed(1) : Math.round(value);
  return (
    <h2 className="counter" ref={ref}>
      {formatted}
      {suffix}
    </h2>
  );
}

export default function HomePage() {
  const [featuredTherapists, setFeaturedTherapists] = useState(
    FALLBACK_THERAPISTS.filter((t) => t.featuredOnHome)
  );
  const [reviews, setReviews] = useState(FALLBACK_REVIEWS);

  useEffect(() => {
    let active = true;

    async function loadHomeData() {
      const [therapistsRes, reviewsRes] = await Promise.all([
        apiRequest("/therapists?featured=true"),
        apiRequest("/reviews")
      ]);

      if (!active) return;

      if (therapistsRes.ok && Array.isArray(therapistsRes.therapists) && therapistsRes.therapists.length > 0) {
        setFeaturedTherapists(therapistsRes.therapists);
      }
      if (reviewsRes.ok && Array.isArray(reviewsRes.reviews) && reviewsRes.reviews.length > 0) {
        setReviews(reviewsRes.reviews);
      }
    }

    loadHomeData();
    return () => {
      active = false;
    };
  }, []);

  const heroTherapist = featuredTherapists[0] || FALLBACK_THERAPISTS[0];

  function handleImgError(e, fallback) {
    if (e.currentTarget.dataset.fallbackUsed) return;
    e.currentTarget.dataset.fallbackUsed = "1";
    e.currentTarget.src = fallback || "/photo-pending.svg";
  }

  return (
    <main>
      <section className="hero-section">
        <div className="hero-content">
          <p className="hero-label">YOUR MENTAL WELLNESS PARTNER</p>

          <h1>
            Feel Calm.
            <br />
            Live <span>Better.</span>
          </h1>

          <p className="hero-description">
            Talk. Heal. Grow. — with Unfazed, your safe space for mental peace
            and professional therapy.
          </p>

          <div className="hero-buttons">
            <Link to="/therapists" className="hero-primary-btn">
              Find A Therapist <span>→</span>
            </Link>

            <Link to="/about" className="hero-secondary-btn">
              <span className="play-icon">▶</span>
              Learn More
            </Link>
          </div>

          <div className="hero-trust">
            <p>
              Trusted by 10,000+ people
              <br />
              for better mental health
            </p>
          </div>
        </div>

        <div className="hero-therapist">
          <div className="therapist-card">
            <div className="therapist-image">
              <img
                src={heroTherapist.image}
                alt={heroTherapist.name}
                onError={(e) => handleImgError(e, heroTherapist.fallbackImage)}
              />

              <div className="available-status">
                <span />
                Available
              </div>
            </div>

            <div className="therapist-info">
              <h3>{heroTherapist.name}</h3>
              <p>{heroTherapist.role}</p>

              <div className="therapist-rating">
                <span>★</span> {heroTherapist.rating || 4.9}{" "}
                <small>Professional Therapist</small>
              </div>

              <div className="therapist-bottom">
                <span>Unfazed Therapist</span>
                <Link to="/therapists">View Profile →</Link>
              </div>
            </div>
          </div>

          <div className="hero-note">
            Your journey towards
            <br />a healthier mind starts here.
          </div>
        </div>
      </section>

      <section className="stats-section">
        <div className="stats-container">
          <div className="stat-box">
            <AnimatedStat target={8000} suffix="+" isDecimal={false} />
            <p>
              Clients across India, USA, Canada, Australia,
              <br />
              Singapore, UAE, UK, Europe
            </p>
          </div>

          <div className="stat-box">
            <AnimatedStat target={4.9} suffix="/5" isDecimal={true} />
            <p>Average therapist</p>
          </div>

          <div className="stat-box">
            <AnimatedStat target={30000} suffix="+" isDecimal={false} />
            <p>Sessions completed</p>
          </div>
        </div>
      </section>

      <section>
        <div className="how" />

        <section className="unfazed-how-section">
          <div className="unfazed-how-layout">
            <div className="unfazed-how-intro">
              <span className="unfazed-how-subtitle">HOW IT WORKS</span>
              <h2>How It Works</h2>
              <p>
                Unfazed is a platform that connects you with professional
                therapists for online therapy sessions.
              </p>
              <p>Here&apos;s how it works:</p>
            </div>

            <div className="unfazed-how-cards">
              <div className="unfazed-how-card">
                <div className="unfazed-how-icon">💭</div>
                <h3>Understand Your Feelings</h3>
                <p>
                  Explore what&apos;s been on your mind, what feels
                  overwhelming, and what you wish you could change. Every
                  feeling deserves to be understood.
                </p>
              </div>

              <div className="unfazed-how-card">
                <div className="unfazed-how-icon">🤝</div>
                <h3>Find Your Right Support</h3>
                <p>
                  Connect with a professional who considers your experiences,
                  concerns, and personal needs to help you feel comfortable
                  opening up.
                </p>
              </div>

              <div className="unfazed-how-card">
                <div className="unfazed-how-icon">☀️</div>
                <h3>Make Time For Yourself</h3>
                <p>
                  Choose a session that fits your routine and take a step
                  towards prioritising yourself, without putting everything else
                  on hold.
                </p>
              </div>

              <div className="unfazed-how-card">
                <div className="unfazed-how-icon">🌱</div>
                <h3>Grow At Your Own Pace</h3>
                <p>
                  Build healthier perspectives, recognise your patterns, and
                  develop ways to navigate life&apos;s challenges with greater
                  confidence.
                </p>
              </div>
            </div>
          </div>
        </section>
      </section>

      <section className="unfazed-therapists-card">
        <div className="therapist-grid">
          {featuredTherapists.map((t) => (
            <div className="therapist-card" key={t.slug}>
              <div className="therapist-image">
                <img
                  src={t.image}
                  alt={t.name}
                  onError={(e) => handleImgError(e, t.fallbackImage)}
                />

                <div className="available-status">
                  <span />
                  Available
                </div>
              </div>

              <div className="therapist-info">
                <h3>{t.name}</h3>
                <p>Clinical Psychologist</p>

                <div className="therapist-rating">
                  <span>★</span> {t.rating || 4.9}{" "}
                  <small>Professional Therapist</small>
                </div>

                <div className="therapist-bottom">
                  <span>Unfazed Therapist</span>
                  <Link to={`/book?therapist=${t.slug}`}>View Profile →</Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="unfazed-impact">
        <div className="impact-heading">
          <span>OUR IMPACT</span>
          <h2>Trusted by Thousands</h2>
          <p>Real people. Real stories. A healthier, happier you.</p>
        </div>

        <div className="impact-container">
          <div className="impact-card">
            <div className="impact-icon">♟</div>
            <h3>10K+</h3>
            <p>Happy Clients</p>
          </div>

          <div className="impact-card">
            <div className="impact-icon">★</div>
            <h3>4.8/5</h3>
            <p>Average Rating</p>
          </div>

          <div className="impact-card">
            <div className="impact-icon">♡</div>
            <h3>95%</h3>
            <p>Client Satisfaction</p>
          </div>

          <div className="impact-card">
            <div className="impact-icon">♧</div>
            <h3>100%</h3>
            <p>Confidential &amp; Secure</p>
          </div>
        </div>
      </section>

      <section className="unfazed-reviews">
        <div className="reviews-heading">
          <span>CLIENT TESTIMONIALS</span>
          <h2>Stories That Inspire Us</h2>
          <p>
            Hear from people who took the first step towards a healthier mind.
          </p>
        </div>

        <div className="reviews-grid">
          {reviews.map((rev) => {
            const stars = "★".repeat(rev.rating) + "☆".repeat(5 - rev.rating);
            return (
              <div className="review-card" key={rev._id || rev.author}>
                <div className="review-user">
                  <div className="review-avatar">{rev.avatarInitial}</div>
                  <div>
                    <h3>{rev.author}</h3>
                    <p>{rev.service}</p>
                  </div>
                </div>

                <div className="review-content">
                  <span className="quote-icon">“</span>
                  <p>{rev.comment}</p>
                  <div className="review-stars">{stars}</div>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </main>
  );
}
