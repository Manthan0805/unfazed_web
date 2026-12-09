import React, { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { apiRequest } from "../api/client.js";
import { FALLBACK_THERAPISTS } from "../data/fallbackData.js";

export default function TherapistsPage() {
  const [therapists, setTherapists] = useState(FALLBACK_THERAPISTS);
  const [search, setSearch] = useState("");
  const [concern, setConcern] = useState("all");
  const [language, setLanguage] = useState("all");

  useEffect(() => {
    let active = true;

    async function loadTherapists() {
      const res = await apiRequest("/therapists");
      if (active && res.ok && Array.isArray(res.therapists) && res.therapists.length > 0) {
        setTherapists(res.therapists);
      }
    }

    loadTherapists();
    return () => {
      active = false;
    };
  }, []);

  const filteredTherapists = useMemo(() => {
    const query = search.trim().toLowerCase();

    return therapists.filter((t) => {
      const matchesConcern =
        concern === "all" || (t.concerns || []).includes(concern);
      const matchesLanguage =
        language === "all" || (t.languages || []).includes(language);
      const haystack = [
        t.name,
        t.shortName,
        t.role,
        t.description,
        ...(t.specialties || []),
        ...(t.concerns || [])
      ]
        .join(" ")
        .toLowerCase();
      const matchesSearch = !query || haystack.includes(query);

      return matchesConcern && matchesLanguage && matchesSearch;
    });
  }, [therapists, search, concern, language]);

  function resetFilters() {
    setSearch("");
    setConcern("all");
    setLanguage("all");
  }

  function handleImgError(e, fallback) {
    if (e.currentTarget.dataset.fallbackUsed) return;
    e.currentTarget.dataset.fallbackUsed = "1";
    e.currentTarget.src = fallback || "/photo-pending.svg";
  }

  return (
    <main className="uft-page">
      <section className="uft-hero">
        <div className="uft-hero-left">
          <p className="uft-small-title">PERSONALIZED MENTAL HEALTH SUPPORT</p>

          <h1>
            Find someone who
            <span>understands you.</span>
          </h1>

          <p className="uft-hero-description">
            The right therapist can make a meaningful difference. Explore
            professionals who can help you understand your emotions, navigate
            challenges, and move towards a healthier, more balanced life.
          </p>

          <div className="uft-hero-note">
            <span className="uft-note-icon">✳</span>A safe space begins with
            the right conversation.
          </div>
        </div>

        <div className="uft-hero-right">
          <div className="uft-message-card">
            <span className="uft-message-label">A GENTLE REMINDER</span>

            <h3>
              You don&apos;t have to figure everything out on your own.
            </h3>

            <p>
              Take your time. Explore your options. Choose the support that
              feels right for you.
            </p>

            <div className="uft-message-bottom">
              <span>YOUR JOURNEY, YOUR PACE</span>
              <span>↗</span>
            </div>
          </div>
        </div>
      </section>

      <section className="uft-directory">
        <div className="uft-directory-heading">
          <div>
            <p className="uft-small-title">EXPLORE OUR PROFESSIONALS</p>
            <h2>
              Therapists for <em>your journey.</em>
            </h2>
          </div>

          <p>
            Different people need different kinds of support. Discover someone
            you feel comfortable talking to.
          </p>
        </div>

        <div className="uft-search-bar">
          <div className="uft-search-field">
            <label htmlFor="uft-search">Search Therapist</label>
            <input
              type="text"
              id="uft-search"
              placeholder="Search by name or concern"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="uft-filter-field">
            <label htmlFor="uft-concern">What brings you here?</label>
            <select
              id="uft-concern"
              value={concern}
              onChange={(e) => setConcern(e.target.value)}
            >
              <option value="all">All concerns</option>
              <option value="anxiety">Anxiety</option>
              <option value="stress">Stress</option>
              <option value="relationships">Relationships</option>
              <option value="self-esteem">Self-esteem</option>
            </select>
          </div>

          <div className="uft-filter-field">
            <label htmlFor="uft-language">Language</label>
            <select
              id="uft-language"
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
            >
              <option value="all">Any language</option>
              <option value="english">English</option>
              <option value="hindi">Hindi</option>
            </select>
          </div>

          <button
            className="uft-reset-button"
            id="uft-reset"
            type="button"
            onClick={resetFilters}
          >
            Reset Filters
          </button>
        </div>

        <div className="uft-results-heading">
          <h3>
            Meet your potential therapist{" "}
            <span className="uf-results-count">
              ({filteredTherapists.length})
            </span>
          </h3>
        </div>

        <div className="uft-therapist-grid" id="uft-therapist-grid">
          {filteredTherapists.map((t) => (
            <article className="uft-therapist-card" key={t.slug}>
              <div className="uft-photo">
                <img
                  src={t.image}
                  alt={t.name}
                  onError={(e) => handleImgError(e, t.fallbackImage)}
                />
                <span className="uft-photo-label">
                  {t.photoLabel || "UNFAZED THERAPIST"}
                </span>
              </div>

              <div className="uft-card-content">
                <p className="uft-card-eyebrow">MEET YOUR THERAPIST</p>

                <h3>{t.shortName || t.name}</h3>
                <p className="uft-profession">{t.role}</p>

                <p className="uft-card-description">{t.description}</p>

                <div className="uft-specialties">
                  {(t.specialties || []).map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>

                <details className="uft-more-details">
                  <summary>More about this therapist</summary>
                  <p>{t.moreDetails}</p>
                </details>

                <div className="uft-card-bottom">
                  <span>{t.footerTag || "Personalized support"}</span>
                  <Link to={`/book?therapist=${t.slug}`}>Book Session ↗</Link>
                </div>
              </div>
            </article>
          ))}
        </div>

        {filteredTherapists.length === 0 && (
          <p className="uft-empty-message" id="uft-empty">
            No therapists match your search. Try changing your filters.
          </p>
        )}
      </section>

      <section className="uft-help-section">
        <div className="uft-help-content">
          <p className="uft-small-title">NOT SURE WHERE TO BEGIN?</p>

          <h2>Finding support doesn&apos;t have to feel complicated.</h2>

          <p>
            You don&apos;t need to have all the answers before starting therapy.
            Taking the first step is enough.
          </p>

          <Link to="/contact" className="uft-help-button">
            Let us help you decide ↗
          </Link>
        </div>

        <div className="uft-help-symbol">
          <span>“</span>
          <p>Small steps can lead to meaningful change.</p>
        </div>
      </section>
    </main>
  );
}
