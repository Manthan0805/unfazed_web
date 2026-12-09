import React, { useState } from "react";
import { apiRequest } from "../api/client.js";
import { useAuth } from "../context/AuthContext.jsx";

export default function ContactPage() {
  const { user } = useAuth();
  const [form, setForm] = useState({
    name: user?.name || "",
    email: user?.email || "",
    phone: user?.phone || "",
    topic: "Help Choosing a Therapist",
    message: ""
  });
  const [status, setStatus] = useState({ text: "", isError: false });
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus({ text: "", isError: false });
    setSubmitting(true);

    const res = await apiRequest("/contact", {
      method: "POST",
      body: JSON.stringify(form)
    });
    setSubmitting(false);

    if (res.ok) {
      setStatus({
        text: "Thank you for reaching out. Our care team has received your message.",
        isError: false
      });
      setForm((prev) => ({ ...prev, message: "" }));
    } else {
      setStatus({
        text: res.error || "Could not send message. Please try again.",
        isError: true
      });
    }
  }

  return (
    <main className="uf-info-page">
      <div className="uf-info-inner">
        <p className="uf-info-eyebrow">GET IN TOUCH</p>
        <h1>We&apos;re here to help you take the first step.</h1>
        <p className="uf-info-lead">
          Not sure which therapist fits your needs, or have a question about
          sessions? Write to us and we&apos;ll help guide you.
        </p>

        <div className="uf-panel">
          <form className="uf-form-stack" onSubmit={handleSubmit}>
            <label>
              Full Name *
              <input
                type="text"
                value={form.name}
                onChange={(e) =>
                  setForm((f) => ({ ...f, name: e.target.value }))
                }
                placeholder="Enter your name"
                required
              />
            </label>

            <label>
              Email Address *
              <input
                type="email"
                value={form.email}
                onChange={(e) =>
                  setForm((f) => ({ ...f, email: e.target.value }))
                }
                placeholder="you@example.com"
                required
              />
            </label>

            <label>
              Phone Number (optional)
              <input
                type="tel"
                value={form.phone}
                onChange={(e) =>
                  setForm((f) => ({ ...f, phone: e.target.value }))
                }
                placeholder="+91 98765 43210"
              />
            </label>

            <label>
              Topic
              <select
                value={form.topic}
                onChange={(e) =>
                  setForm((f) => ({ ...f, topic: e.target.value }))
                }
              >
                <option value="Help Choosing a Therapist">
                  Help Choosing a Therapist
                </option>
                <option value="Booking & Scheduling">
                  Booking &amp; Scheduling
                </option>
                <option value="General Inquiry">General Inquiry</option>
                <option value="Feedback">Feedback</option>
              </select>
            </label>

            <label>
              Message *
              <textarea
                rows={4}
                value={form.message}
                onChange={(e) =>
                  setForm((f) => ({ ...f, message: e.target.value }))
                }
                placeholder="Share a little about what you're looking for..."
                minLength={10}
                required
              />
            </label>

            {status.text && (
              <p
                className={`uf-status-msg ${
                  status.isError ? "uf-status-error" : "uf-status-success"
                }`}
              >
                {status.text}
              </p>
            )}

            <button
              type="submit"
              className="uf-primary-btn"
              disabled={submitting}
            >
              {submitting ? "Sending..." : "Send Message →"}
            </button>
          </form>
        </div>
      </div>
    </main>
  );
}
