import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { apiRequest } from "../api/client.js";
import { useAuth } from "../context/AuthContext.jsx";

export default function AccountPage() {
  const { user, authLoading, updateProfile } = useAuth();
  const navigate = useNavigate();

  const [bookings, setBookings] = useState([]);
  const [loadingBookings, setLoadingBookings] = useState(true);
  const [profile, setProfile] = useState({ name: "", phone: "" });
  const [profileStatus, setProfileStatus] = useState({ text: "", isError: false });
  const [savingProfile, setSavingProfile] = useState(false);

  useEffect(() => {
    if (!authLoading && !user) {
      navigate("/login", { replace: true });
    }
  }, [authLoading, user, navigate]);

  useEffect(() => {
    if (!user) return;
    setProfile({ name: user.name || "", phone: user.phone || "" });

    let active = true;
    apiRequest("/bookings/my").then((res) => {
      if (!active) return;
      if (res.ok) {
        setBookings(res.bookings || []);
      }
      setLoadingBookings(false);
    });

    return () => {
      active = false;
    };
  }, [user]);

  async function handleCancel(bookingId) {
    const res = await apiRequest(`/bookings/${bookingId}/cancel`, {
      method: "PATCH"
    });
    if (res.ok && res.booking) {
      setBookings((prev) =>
        prev.map((b) => (b._id === bookingId ? res.booking : b))
      );
    }
  }

  async function handleProfileSave(e) {
    e.preventDefault();
    setProfileStatus({ text: "", isError: false });
    setSavingProfile(true);
    const res = await updateProfile({
      name: profile.name.trim(),
      phone: profile.phone.trim()
    });
    setSavingProfile(false);

    if (res.ok) {
      setProfileStatus({ text: "Profile updated.", isError: false });
    } else {
      setProfileStatus({
        text: res.error || "Could not update profile.",
        isError: true
      });
    }
  }

  if (authLoading || !user) {
    return (
      <main className="uf-dashboard">
        <div className="uf-dashboard-inner">
          <p>Loading your account...</p>
        </div>
      </main>
    );
  }

  return (
    <main className="uf-dashboard">
      <div className="uf-dashboard-inner">
        <div className="uf-dashboard-header">
          <div>
            <p className="uf-info-eyebrow">MY WELLNESS SPACE</p>
            <h1>Welcome back, {user.firstName || user.name}</h1>
          </div>

          <Link to="/book" className="uf-primary-btn">
            Book a New Session →
          </Link>
        </div>

        <div className="uf-dashboard-grid">
          <section className="uf-panel">
            <h2>Your Sessions</h2>

            {loadingBookings ? (
              <p>Loading your booked sessions...</p>
            ) : bookings.length === 0 ? (
              <div>
                <p style={{ color: "#555b57", marginBottom: "18px", lineHeight: 1.7 }}>
                  You haven&apos;t booked a therapy session yet. Explore our
                  therapists to find someone who feels right for you.
                </p>
                <Link to="/therapists" className="uf-primary-btn">
                  Find A Therapist ↗
                </Link>
              </div>
            ) : (
              <div className="uf-booking-list">
                {bookings.map((b) => (
                  <div className="uf-booking-card" key={b._id}>
                    <div className="uf-booking-meta">
                      <h3>{b.therapistName}</h3>
                      <p>
                        {b.sessionMode === "video"
                          ? "Video Session"
                          : "Audio Session"}{" "}
                        • {b.dateLabel} at {b.time}
                      </p>
                    </div>

                    <div className="uf-booking-actions">
                      <span
                        className={`uf-badge ${
                          b.status === "cancelled"
                            ? "uf-badge-cancelled"
                            : "uf-badge-confirmed"
                        }`}
                      >
                        {b.status}
                      </span>

                      {b.status === "confirmed" && (
                        <button
                          type="button"
                          className="uf-cancel-btn"
                          onClick={() => handleCancel(b._id)}
                        >
                          Cancel
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>

          <section className="uf-panel">
            <h2>Account Details</h2>
            <form className="uf-form-stack" onSubmit={handleProfileSave}>
              <label>
                Full Name
                <input
                  type="text"
                  value={profile.name}
                  onChange={(e) =>
                    setProfile((p) => ({ ...p, name: e.target.value }))
                  }
                  minLength={2}
                  required
                />
              </label>

              <label>
                Email Address
                <input type="email" value={user.email} disabled />
              </label>

              <label>
                Phone Number
                <input
                  type="tel"
                  value={profile.phone}
                  onChange={(e) =>
                    setProfile((p) => ({ ...p, phone: e.target.value }))
                  }
                  placeholder="Enter your phone number"
                />
              </label>

              {profileStatus.text && (
                <p
                  className={`uf-status-msg ${
                    profileStatus.isError
                      ? "uf-status-error"
                      : "uf-status-success"
                  }`}
                >
                  {profileStatus.text}
                </p>
              )}

              <button
                type="submit"
                className="uf-primary-btn"
                disabled={savingProfile}
              >
                {savingProfile ? "Saving..." : "Save Changes"}
              </button>
            </form>
          </section>
        </div>
      </div>
    </main>
  );
}
