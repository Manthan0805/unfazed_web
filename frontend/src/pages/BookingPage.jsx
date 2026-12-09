import React, { useEffect, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { apiRequest } from "../api/client.js";
import { useAuth } from "../context/AuthContext.jsx";
import { FALLBACK_THERAPISTS } from "../data/fallbackData.js";

const TIME_SLOTS = ["09:30 AM", "11:00 AM", "01:00 PM", "03:30 PM", "06:00 PM"];

function upcomingDates() {
  const days = [];
  const now = new Date();
  for (let offset = 1; offset <= 7; offset++) {
    const day = new Date(
      now.getFullYear(),
      now.getMonth(),
      now.getDate() + offset
    );
    const yyyy = day.getFullYear();
    const mm = String(day.getMonth() + 1).padStart(2, "0");
    const dd = String(day.getDate()).padStart(2, "0");
    days.push({
      value: `${yyyy}-${mm}-${dd}`,
      weekday: day.toLocaleDateString("en-IN", { weekday: "short" }),
      day: day.getDate(),
      month: day.toLocaleDateString("en-IN", { month: "short" }),
      label: day.toLocaleDateString("en-IN", {
        day: "numeric",
        month: "long",
        year: "numeric"
      })
    });
  }
  return days;
}

export default function BookingPage() {
  const { user } = useAuth();
  const [searchParams, setSearchParams] = useSearchParams();
  const [therapistList, setTherapistList] = useState(FALLBACK_THERAPISTS);
  const [failedImage, setFailedImage] = useState("");
  const [mode, setMode] = useState("video");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [bookedTimes, setBookedTimes] = useState([]);
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phone: ""
  });
  const [agreed, setAgreed] = useState(false);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState(null);

  const dates = useMemo(upcomingDates, []);
  const selectedDate = dates.find((d) => d.value === date);

  useEffect(() => {
    let active = true;
    apiRequest("/therapists").then((res) => {
      if (active && res.ok && Array.isArray(res.therapists) && res.therapists.length > 0) {
        setTherapistList(res.therapists);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (user) {
      setForm((prev) => ({
        fullName: prev.fullName || user.name || "",
        email: prev.email || user.email || "",
        phone: prev.phone || user.phone || ""
      }));
    }
  }, [user]);

  const rawId = (searchParams.get("therapist") || "ashmita").toLowerCase().trim();
  const therapist =
    therapistList.find((t) => t.slug === rawId) || therapistList[0];
  const therapistId = therapist.slug;

  useEffect(() => {
    let active = true;
    if (!date) {
      setBookedTimes([]);
      return;
    }

    apiRequest(`/bookings/slots?therapist=${therapistId}&date=${date}`).then(
      (res) => {
        if (active && res.ok) {
          setBookedTimes(res.bookedTimes || []);
        }
      }
    );

    return () => {
      active = false;
    };
  }, [therapistId, date]);

  function chooseTherapist(event) {
    const id = event.target.value;
    setSearchParams({ therapist: id });
    setFailedImage("");
    setTime("");
    setError("");
    setResult(null);
  }

  async function submit(event) {
    event.preventDefault();
    setError("");

    if (!date || !time) {
      setError("Please select a date and a time slot.");
      return;
    }
    if (form.fullName.trim().length < 2) {
      setError("Please enter your full name.");
      return;
    }
    if (!agreed) {
      setError("Please confirm your booking request details.");
      return;
    }

    setSubmitting(true);
    const res = await apiRequest("/bookings", {
      method: "POST",
      body: JSON.stringify({
        therapistSlug: therapistId,
        sessionMode: mode,
        date,
        dateLabel: selectedDate.label,
        time,
        fullName: form.fullName.trim(),
        email: form.email.trim(),
        phone: form.phone.trim()
      })
    });
    setSubmitting(false);

    if (!res.ok) {
      setError(res.error || "Could not complete booking.");
      return;
    }

    setBookedTimes((prev) => [...prev, time]);
    setResult({
      id: res.booking._id,
      fullName: res.booking.fullName,
      therapist: res.booking.therapistName,
      mode: res.booking.sessionMode === "video" ? "Video Session" : "Audio Session",
      date: res.booking.dateLabel,
      time: res.booking.time
    });
  }

  return (
    <main className="ubk-page" id="ubk-booking">
      <div className="ubk-container">
        <div className="ubk-topline">
          <Link to="/therapists" className="ubk-back">
            ← Back to Therapists
          </Link>
          <span className="ubk-top-label">YOUR WELLNESS JOURNEY</span>
        </div>

        <div className="ubk-heading">
          <div>
            <p className="ubk-eyebrow">BOOK YOUR SESSION</p>
            <h1>
              A little step towards <em>feeling better.</em>
            </h1>
            <p>
              Choose your therapist, select an open session slot and confirm
              your appointment request.
            </p>
          </div>
          <div className="ubk-heading-tag">
            <span className="ubk-dot" /> Personalized mental wellness
          </div>
        </div>

        <div className="ubk-layout">
          <form className="ubk-form" onSubmit={submit}>
            <section className="ubk-panel">
              <div className="ubk-panel-heading">
                <span className="ubk-step">01</span>
                <div>
                  <h2>Choose your therapist</h2>
                  <p>Find someone you feel comfortable talking to.</p>
                </div>
              </div>

              <div className="ubk-profile-preview">
                <div className="ubk-profile-photo">
                  {failedImage === therapistId || !therapist.image ? (
                    <span>{therapist.name.replace("Dr. ", "").charAt(0)}</span>
                  ) : (
                    <img
                      key={therapistId}
                      src={therapist.image}
                      alt={therapist.name}
                      onError={(e) => {
                        if (
                          therapist.fallbackImage &&
                          !e.currentTarget.dataset.fallbackUsed
                        ) {
                          e.currentTarget.dataset.fallbackUsed = "1";
                          e.currentTarget.src = therapist.fallbackImage;
                        } else {
                          setFailedImage(therapistId);
                        }
                      }}
                    />
                  )}
                </div>

                <div className="ubk-profile-info">
                  <p>YOUR SELECTED THERAPIST</p>
                  <h3>{therapist.name}</h3>
                  <span>{therapist.role}</span>
                </div>
              </div>

              <label className="ubk-field">
                <span>Change therapist</span>
                <select value={therapistId} onChange={chooseTherapist}>
                  {therapistList.map((item) => (
                    <option key={item.slug} value={item.slug}>
                      {item.name}
                    </option>
                  ))}
                </select>
              </label>
            </section>

            <section className="ubk-panel">
              <div className="ubk-panel-heading">
                <span className="ubk-step">02</span>
                <div>
                  <h2>Choose your session</h2>
                  <p>Select how and when you would prefer to connect.</p>
                </div>
              </div>

              <h3 className="ubk-small-heading">Session format</h3>
              <div className="ubk-mode-grid">
                {[
                  {
                    id: "video",
                    icon: "▣",
                    title: "Video Session",
                    hint: "Meet online, face to face"
                  },
                  {
                    id: "audio",
                    icon: "◉",
                    title: "Audio Session",
                    hint: "Connect through voice"
                  }
                ].map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    aria-pressed={mode === m.id}
                    className={`ubk-mode ${
                      mode === m.id ? "ubk-mode-active" : ""
                    }`}
                    onClick={() => {
                      setMode(m.id);
                      setResult(null);
                    }}
                  >
                    <span className="ubk-mode-icon">{m.icon}</span>
                    <strong>{m.title}</strong>
                    <small>{m.hint}</small>
                  </button>
                ))}
              </div>

              <div className="ubk-date-heading">
                <h3 className="ubk-small-heading">Select a date</h3>
                <span>Next 7 days</span>
              </div>

              <div className="ubk-date-grid">
                {dates.map((d) => (
                  <button
                    type="button"
                    key={d.value}
                    aria-pressed={date === d.value}
                    className={`ubk-date ${
                      date === d.value ? "ubk-selected" : ""
                    }`}
                    onClick={() => {
                      setDate(d.value);
                      setTime("");
                      setResult(null);
                      setError("");
                    }}
                  >
                    <span>{d.weekday}</span>
                    <strong>{d.day}</strong>
                    <small>{d.month}</small>
                  </button>
                ))}
              </div>

              <h3 className="ubk-small-heading ubk-time-title">
                Choose a time
              </h3>
              <div className="ubk-time-grid">
                {TIME_SLOTS.map((t) => {
                  const isBooked = bookedTimes.includes(t);
                  return (
                    <button
                      type="button"
                      key={t}
                      disabled={isBooked}
                      aria-pressed={time === t}
                      className={`ubk-time ${
                        time === t ? "ubk-selected" : ""
                      } ${isBooked ? "ubk-time-booked" : ""}`}
                      onClick={() => {
                        setTime(t);
                        setResult(null);
                        setError("");
                      }}
                    >
                      {isBooked ? `${t} (Booked)` : t}
                    </button>
                  );
                })}
              </div>

              <p className="ubk-slot-note">
                Available slots update in real time based on existing bookings.
              </p>
            </section>

            <section className="ubk-panel">
              <div className="ubk-panel-heading">
                <span className="ubk-step">03</span>
                <div>
                  <h2>Your information</h2>
                  <p>Enter your contact details to confirm your session.</p>
                </div>
              </div>

              <div className="ubk-input-grid">
                <label className="ubk-field">
                  <span>Full name *</span>
                  <input
                    type="text"
                    required
                    minLength={2}
                    maxLength={80}
                    autoComplete="name"
                    value={form.fullName}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, fullName: e.target.value }))
                    }
                    placeholder="Enter your full name"
                  />
                </label>

                <label className="ubk-field">
                  <span>Email address *</span>
                  <input
                    type="email"
                    required
                    autoComplete="email"
                    value={form.email}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, email: e.target.value }))
                    }
                    placeholder="you@example.com"
                  />
                </label>
              </div>

              <label className="ubk-field">
                <span>Phone number (optional)</span>
                <input
                  type="tel"
                  maxLength={20}
                  autoComplete="tel"
                  value={form.phone}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, phone: e.target.value }))
                  }
                  placeholder="Enter your phone number"
                />
              </label>

              <div className="ubk-privacy">
                <span>♡</span>
                <p>
                  Your details are kept confidential and used only to manage
                  your therapy session booking.
                </p>
              </div>

              <label className="ubk-consent">
                <input
                  type="checkbox"
                  checked={agreed}
                  onChange={(e) => setAgreed(e.target.checked)}
                  required
                />
                <span>
                  I confirm that the selected therapist, date, and session
                  format are accurate.
                </span>
              </label>

              {error && (
                <p className="ubk-error" role="alert">
                  {error}
                </p>
              )}

              <button
                type="submit"
                className="ubk-submit"
                disabled={submitting}
              >
                {submitting ? "Confirming Booking..." : "Confirm Session Booking"}{" "}
                <span>→</span>
              </button>
            </section>
          </form>

          <aside className="ubk-summary">
            <div className="ubk-summary-top">
              <span>YOUR SESSION</span>
              <span>✳</span>
            </div>

            <h2>Booking Summary</h2>
            <p className="ubk-summary-subtitle">
              Your selected preferences, all in one place.
            </p>

            <div className="ubk-summary-divider" />

            <div className="ubk-summary-item">
              <span>Therapist</span>
              <strong>{therapist.name}</strong>
            </div>

            <div className="ubk-summary-item">
              <span>Session type</span>
              <strong>
                {mode === "video" ? "Video Session" : "Audio Session"}
              </strong>
            </div>

            <div className="ubk-summary-item">
              <span>Date</span>
              <strong>{selectedDate?.label || "Select a date"}</strong>
            </div>

            <div className="ubk-summary-item">
              <span>Time</span>
              <strong>{time || "Select a time"}</strong>
            </div>

            <div className="ubk-summary-divider" />

            <div className="ubk-summary-notice">
              <span>♡</span>
              <p>Taking the first step is something to feel good about.</p>
            </div>

            <div className="ubk-summary-footer">
              <span>UNFAZED</span>
              <span>Talk. Heal. Grow.</span>
            </div>
          </aside>
        </div>

        {result && (
          <div className="ubk-confirmation" role="status" aria-live="polite">
            <div className="ubk-confirm-icon">✓</div>
            <h2>Your session is confirmed!</h2>
            <p>
              {result.fullName}, your {result.mode.toLowerCase()} with{" "}
              {result.therapist} is scheduled for {result.date} at{" "}
              {result.time}.
            </p>
            <p className="ubk-confirm-disclaimer">
              Booking Reference: {result.id}
            </p>
            <div style={{ display: "flex", gap: "12px", justifyContent: "center", flexWrap: "wrap" }}>
              <button type="button" onClick={() => setResult(null)}>
                Book another session
              </button>
              {user && (
                <Link
                  to="/account"
                  className="uf-primary-btn"
                  style={{ marginTop: "25px" }}
                >
                  View My Bookings
                </Link>
              )}
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
