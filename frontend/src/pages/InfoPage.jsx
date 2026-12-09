import React, { useState } from "react";
import { Link } from "react-router-dom";
import { apiRequest } from "../api/client.js";

const PAGE_CONTENT = {
  services: {
    eyebrow: "OUR SERVICES",
    title: "Care tailored to your life.",
    lead: "Explore online therapy options designed for individuals, couples, and teens looking for compassionate, qualified guidance.",
    cards: [
      {
        title: "Individual Therapy",
        text: "One-on-one sessions focused on anxiety, stress, self-esteem, life transitions, and emotional balance."
      },
      {
        title: "Couples Therapy",
        text: "Guided conversations to strengthen communication, rebuild trust, and navigate relationship patterns together."
      },
      {
        title: "Teen Therapy",
        text: "A supportive, non-judgmental space for young people dealing with academic pressure, identity, and everyday stress."
      }
    ]
  },
  "individual-therapy": {
    eyebrow: "OUR SERVICES",
    title: "Individual Therapy",
    lead: "Work one-on-one with a psychologist or therapist in a safe, confidential space at your own pace.",
    cards: [
      {
        title: "What it covers",
        text: "Anxiety, overthinking, burnout, low confidence, grief, and navigating personal changes."
      },
      {
        title: "Session format",
        text: "Available via video or audio sessions scheduled around your daily routine."
      }
    ]
  },
  "couples-therapy": {
    eyebrow: "OUR SERVICES",
    title: "Couples Therapy",
    lead: "Build clearer communication and healthier emotional understanding in your relationship.",
    cards: [
      {
        title: "Communication & Trust",
        text: "Address recurring misunderstandings and develop practical ways to listen and respond with empathy."
      },
      {
        title: "Shared Growth",
        text: "Navigate life transitions, boundaries, and expectations together with structured guidance."
      }
    ]
  },
  "teen-therapy": {
    eyebrow: "OUR SERVICES",
    title: "Teen Therapy",
    lead: "Thoughtful emotional support for adolescents and young adults navigating school, friendships, and change.",
    cards: [
      {
        title: "Comfortable Environment",
        text: "Age-appropriate conversations where young people feel heard without pressure or judgement."
      },
      {
        title: "Practical Coping Skills",
        text: "Tools for exam stress, emotional regulation, and building self-confidence."
      }
    ]
  },
  "mental-wellness": {
    eyebrow: "WELLNESS RESOURCES",
    title: "Mental Wellness Resources",
    lead: "Simple, grounded perspectives to help you understand stress, boundaries, and emotional health.",
    cards: [
      {
        title: "Understanding Stress",
        text: "Recognising early signs of burnout helps you slow down and ask for support before things pile up."
      },
      {
        title: "Preparing for Therapy",
        text: "Jotting down two or three feelings from your week is enough to start a meaningful first session."
      }
    ]
  },
  "self-care": {
    eyebrow: "SELF-CARE TIPS",
    title: "Small habits for steadier days.",
    lead: "Self-care doesn't have to be complicated. Consistent small pauses make space for calmer thinking.",
    cards: [
      {
        title: "Protect Quiet Time",
        text: "Even 15 minutes away from screens and notifications lets your mind settle."
      },
      {
        title: "Healthy Boundaries",
        text: "Saying no when your energy is low is an important part of looking after your wellbeing."
      }
    ]
  },
  blog: {
    eyebrow: "WELLNESS BLOG",
    title: "Reflections on calm and healing.",
    lead: "Short reads from our care philosophy on starting therapy, managing overthinking, and moving at your own pace.",
    cards: [
      {
        title: "Why Starting Feels Hardest",
        text: "You do not need to wait for a crisis or have all your words ready before talking to a therapist."
      },
      {
        title: "Making Online Sessions Comfortable",
        text: "Pick a quiet corner, grab water, and give yourself five minutes afterward before jumping back into work."
      }
    ]
  },
  "privacy-policy": {
    eyebrow: "LEGAL",
    title: "Privacy Policy",
    lead: "Your privacy and personal comfort matter deeply to us at Unfazed Therapy Hub.",
    cards: [
      {
        title: "Information We Collect",
        text: "We store only the account and booking details you provide so you can manage your sessions smoothly."
      },
      {
        title: "Confidentiality",
        text: "Your personal details are never sold or shared for advertising. Passwords are stored securely hashed."
      }
    ]
  },
  terms: {
    eyebrow: "LEGAL",
    title: "Terms & Conditions",
    lead: "Guidelines for using the Unfazed Therapy Hub platform responsibly.",
    cards: [
      {
        title: "Appointments & Cancellations",
        text: "Please cancel or reschedule in advance from your account page if you cannot attend a booked slot."
      },
      {
        title: "Respectful Conduct",
        text: "All users and therapists are expected to maintain respectful, ethical communication."
      }
    ]
  },
  disclaimer: {
    eyebrow: "IMPORTANT NOTICE",
    title: "Disclaimer",
    lead: "Unfazed Therapy Hub connects you with therapy professionals for scheduled sessions and wellness support.",
    cards: [
      {
        title: "Not for Emergencies",
        text: "Scheduled therapy sessions are not a substitute for emergency medical or crisis services. If you are in immediate danger, please contact local emergency services right away."
      }
    ]
  }
};

export function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [status, setStatus] = useState({ text: "", isError: false });
  const [loading, setLoading] = useState(false);

  async function handleReset(e) {
    e.preventDefault();
    setStatus({ text: "", isError: false });
    setLoading(true);

    const res = await apiRequest("/auth/reset-password", {
      method: "POST",
      body: JSON.stringify({ email, newPassword })
    });
    setLoading(false);

    if (res.ok) {
      setStatus({
        text: res.message || "Password updated successfully.",
        isError: false
      });
      setNewPassword("");
    } else {
      setStatus({
        text: res.error || "Could not update password.",
        isError: true
      });
    }
  }

  return (
    <main className="uf-info-page">
      <div className="uf-info-inner" style={{ maxWidth: "560px" }}>
        <p className="uf-info-eyebrow">ACCOUNT RECOVERY</p>
        <h1>Reset your password.</h1>
        <p className="uf-info-lead">
          Enter your registered email address and choose a new password.
        </p>

        <div className="uf-panel">
          <form className="uf-form-stack" onSubmit={handleReset}>
            <label>
              Email Address
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                required
              />
            </label>

            <label>
              New Password (min 8 characters)
              <input
                type="password"
                minLength={8}
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                placeholder="Enter new password"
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

            <button type="submit" className="uf-primary-btn" disabled={loading}>
              {loading ? "Updating..." : "Update Password"}
            </button>
          </form>

          <p style={{ marginTop: "18px", fontSize: "14px" }}>
            <Link to="/login" style={{ color: "#2e4a3b", fontWeight: 600 }}>
              ← Back to Log In
            </Link>
          </p>
        </div>
      </div>
    </main>
  );
}

export default function InfoPage({ pageKey }) {
  const data = PAGE_CONTENT[pageKey] || PAGE_CONTENT.services;

  return (
    <main className="uf-info-page">
      <div className="uf-info-inner">
        <p className="uf-info-eyebrow">{data.eyebrow}</p>
        <h1>{data.title}</h1>
        <p className="uf-info-lead">{data.lead}</p>

        <div className="uf-info-cards">
          {data.cards.map((card) => (
            <article className="uf-info-card" key={card.title}>
              <h2>{card.title}</h2>
              <p>{card.text}</p>
            </article>
          ))}
        </div>

        <div style={{ marginTop: "36px", display: "flex", gap: "14px", flexWrap: "wrap" }}>
          <Link to="/therapists" className="uf-primary-btn">
            Explore Therapists ↗
          </Link>
          <Link to="/book" className="about-btn-secondary" style={{
            padding: "13px 24px",
            borderRadius: "30px",
            border: "1px solid #A7C4A0",
            color: "#1F2937",
            textDecoration: "none",
            fontSize: "14px",
            fontWeight: 600
          }}>
            Book a Session
          </Link>
        </div>
      </div>
    </main>
  );
}
