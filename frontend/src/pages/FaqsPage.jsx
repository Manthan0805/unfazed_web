import React from "react";
import { Link } from "react-router-dom";
import { FAQ_SECTIONS, FAQ_TOPICS } from "../data/faqData.js";

function TopicIcon({ id }) {
  switch (id) {
    case "ufx-started":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
          <path d="M7 20h10M12 20v-9" />
          <path d="M12 15C5 15 3 10 3 5c6 0 9 3 9 10Z" />
          <path d="M12 11c0-6 4-8 9-8 0 6-4 8-9 8Z" />
        </svg>
      );
    case "ufx-sessions":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
          <path d="M21 11.5a8.5 8.5 0 0 1-8.5 8.5 H5l-3 2 1-5a8.5 8.5 0 1 1 18-5.5Z" />
          <path d="M7 9h10M7 13h7" />
        </svg>
      );
    case "ufx-booking":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
          <rect x="3" y="5" width="18" height="16" rx="3" />
          <path d="M7 2v6M17 2v6M3 10h18" />
          <path d="m8 15 3 3 5-5" />
        </svg>
      );
    case "ufx-privacy":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
          <path d="M12 2 3 6v6c0 5 5 9 9 10 4-1 9-5 9-10V6L12 2Z" />
          <path d="m8 12 3 3 5-6" />
        </svg>
      );
    case "ufx-wellness":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
          <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0 L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8 L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8Z" />
        </svg>
      );
    case "ufx-online":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
          <rect x="2" y="5" width="15" height="14" rx="3" />
          <path d="m17 10 5-4v12l-5-4" />
        </svg>
      );
    case "ufx-therapists":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
          <circle cx="12" cy="7" r="4" />
          <path d="M4 22v-3a8 8 0 0 1 16 0v3" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
          <circle cx="12" cy="12" r="9" />
          <path d="M9 9a3 3 0 1 1 5 2.2 c-2 1-2 2-2 3" />
          <path d="M12 18h.01" />
        </svg>
      );
  }
}

export default function FaqsPage() {
  function scrollToSection(e, id) {
    e.preventDefault();
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <main className="ufx-help-page">
      <section className="ufx-help-hero">
        <div className="ufx-help-heroinner">
          <div className="ufx-help-herotext">
            <span className="ufx-help-eyebrow">
              <span className="ufx-help-dot" />
              THE UNFAZED HELP CENTER
            </span>

            <h1>
              A little clarity.
              <br />
              <span>A lot of comfort.</span>
            </h1>

            <p>
              Taking the first step towards mental wellness can bring many
              questions. We&apos;re here to make your journey a little easier,
              one answer at a time. Explore everything you need to know about
              therapy, emotional well-being and finding the right support.
            </p>

            <a
              href="#ufx-topics"
              onClick={(e) => scrollToSection(e, "ufx-topics")}
              className="ufx-help-explore"
            >
              Explore Questions <span>↘</span>
            </a>

            <div className="ufx-help-note">
              <span>✳</span>
              Your questions are always welcome here.
            </div>
          </div>

          <div className="ufx-help-visual">
            <img
              src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1000&auto=format&fit=crop&q=85"
              alt="A calm and welcoming therapy space"
            />

            <div className="ufx-help-imagecard">
              <span>YOUR SAFE SPACE</span>
              <h3>It&apos;s okay to ask.</h3>
              <p>
                Every question is a step towards understanding yourself better.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="ufx-help-statbar">
        <div className="ufx-help-statinner">
          <div className="ufx-help-stat">
            <h2>50+</h2>
            <p>Questions &amp; Answers</p>
          </div>
          <div className="ufx-help-stat">
            <h2>08</h2>
            <p>Help Categories</p>
          </div>
          <div className="ufx-help-stat">
            <h2>100%</h2>
            <p>Free Information</p>
          </div>
        </div>
      </section>

      <section className="ufx-help-topics" id="ufx-topics">
        <div className="ufx-help-heading">
          <span>EXPLORE BY TOPIC</span>
          <h2>What can we help you with?</h2>
          <p>Find the answers you&apos;re looking for, at your own pace.</p>
        </div>

        <div className="ufx-help-topicgrid">
          {FAQ_TOPICS.map((topic) => (
            <a
              key={topic.id}
              href={`#${topic.id}`}
              onClick={(e) => scrollToSection(e, topic.id)}
              className="ufx-help-topic"
            >
              <div className="ufx-help-topicicon">
                <TopicIcon id={topic.id} />
              </div>
              <span className="ufx-help-arrow">↗</span>
              <h3>{topic.title}</h3>
              <p>{topic.desc}</p>
              <span className="ufx-help-count">{topic.count}</span>
            </a>
          ))}
        </div>
      </section>

      <section className="ufx-help-faqarea">
        <div className="ufx-help-faqinner">
          <div className="ufx-help-heading ufx-help-mainheading">
            <span>ANSWERS FOR EVERY STEP</span>
            <h2>Frequently Asked Questions.</h2>
            <p>
              Explore our collection of questions to better understand therapy
              and your wellness journey.
            </p>
          </div>

          {FAQ_SECTIONS.map((sec) => (
            <div className="ufx-help-faqrow" id={sec.id} key={sec.id}>
              <div className="ufx-help-intro">
                <span className="ufx-help-index">{sec.index}</span>
                <h2>
                  {sec.heading} <span>{sec.headingSpan}</span>
                </h2>
                <p>{sec.intro}</p>
                <div className="ufx-help-line" />
                <span className="ufx-help-sectioncount">{sec.count}</span>
              </div>

              <div className="ufx-help-accordion">
                {sec.questions.map((item) => (
                  <details
                    className="ufx-help-question"
                    key={item.q}
                    open={Boolean(item.open)}
                  >
                    <summary>{item.q}</summary>
                    <p>{item.a}</p>
                  </details>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="ufx-help-prepare">
        <div className="ufx-help-heading">
          <span>A LITTLE PREPARATION GOES A LONG WAY</span>
          <h2>Before Your First Session.</h2>
          <p>You don&apos;t need to have all the answers. Just come as you are.</p>
        </div>

        <div className="ufx-help-preparegrid">
          <div className="ufx-help-preparecard">
            <div className="ufx-help-preparetop">
              <div className="ufx-help-prepareicon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <rect x="4" y="3" width="16" height="18" rx="3" />
                  <path d="M8 8h8M8 12h8M8 16h5" />
                </svg>
              </div>
              <span>01</span>
            </div>
            <h3>Gather Your Thoughts</h3>
            <p>
              Take a few moments to reflect on what has been on your mind.
              Writing down your concerns or questions can help you begin the
              conversation.
            </p>
          </div>

          <div className="ufx-help-preparecard">
            <div className="ufx-help-preparetop">
              <div className="ufx-help-prepareicon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="m3 10 9-7 9 7v11H3Z" />
                  <path d="M9 21v-7h6v7" />
                </svg>
              </div>
              <span>02</span>
            </div>
            <h3>Create Your Safe Space</h3>
            <p>
              Choose a quiet and private environment where you feel comfortable
              speaking openly without unnecessary distractions.
            </p>
          </div>

          <div className="ufx-help-preparecard">
            <div className="ufx-help-preparetop">
              <div className="ufx-help-prepareicon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0 L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8 L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8Z" />
                </svg>
              </div>
              <span>03</span>
            </div>
            <h3>Come As You Are</h3>
            <p>
              You do not need to find the perfect words or explain everything at
              once. Allow yourself to take the process one step at a time.
            </p>
          </div>
        </div>
      </section>

      <section className="ufx-help-awareness">
        <div className="ufx-help-awarenessinner">
          <div className="ufx-help-awarenessimage">
            <img
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRsgJdEeeXA4D7_eEgNGou-X1li6mUmGqkDucLmxFmdeg&s=10"
              alt="Taking time for personal wellness"
              loading="lazy"
            />
            <div className="ufx-help-awarenessbadge">
              <span>✳</span>
              Small steps. Meaningful change.
            </div>
          </div>

          <div className="ufx-help-awarenesstext">
            <span>YOUR WELL-BEING MATTERS</span>
            <h2>
              Mental wellness is a journey,
              <i>not a destination.</i>
            </h2>
            <p>
              Taking care of your mental health is an important part of taking
              care of yourself. Small, meaningful changes in everyday life can
              support emotional well-being and personal growth.
            </p>

            <div className="ufx-help-awarenesslist">
              <div>
                <span>✓</span> Make time for yourself.
              </div>
              <div>
                <span>✓</span> Recognise and respect your emotions.
              </div>
              <div>
                <span>✓</span> Build healthy personal boundaries.
              </div>
              <div>
                <span>✓</span> Reach out when you need support.
              </div>
              <div>
                <span>✓</span> Celebrate small steps of progress.
              </div>
            </div>

            <Link to="/therapists" className="ufx-help-explore">
              Begin Your Journey <span>↗</span>
            </Link>
          </div>
        </div>
      </section>

      <section className="ufx-help-contact">
        <div className="ufx-help-contactinner">
          <div className="ufx-help-contacttext">
            <span>A HUMAN CONNECTION</span>
            <h2>
              Some questions need
              <br />
              <i>a conversation.</i>
            </h2>
            <p>
              Couldn&apos;t find the answer you were looking for? We&apos;re
              here to help you feel supported, understood and confident about
              your next step.
            </p>

            <div className="ufx-help-contactlinks">
              <Link to="/contact" className="ufx-help-solidbtn">
                Get in Touch ↗
              </Link>
              <Link to="/therapists" className="ufx-help-borderbtn">
                Find A Therapist
              </Link>
            </div>
          </div>

          <div className="ufx-help-contactcard">
            <div className="ufx-help-contacticon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
                <path d="M21 11a8 8 0 0 1-8 8H6l-4 3 1-6a8 8 0 1 1 18-5Z" />
                <path d="M7 9h10M7 13h7" />
              </svg>
            </div>
            <h3>We&apos;re here for you.</h3>
            <p>No question is too small. Your wellness journey matters.</p>
            <span>Talk. Heal. Grow.</span>
          </div>
        </div>
      </section>

      <div className="ufx-help-bottomnote">
        <span>✳</span>
        Healing takes time. Every small step counts.
        <a href="#ufx-topics" onClick={(e) => scrollToSection(e, "ufx-topics")}>
          Back to Topics ↑
        </a>
      </div>
    </main>
  );
}
