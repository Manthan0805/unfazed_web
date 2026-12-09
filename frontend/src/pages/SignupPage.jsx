import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

export default function SignupPage() {
  const { user, signup } = useAuth();
  const navigate = useNavigate();

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [accepted, setAccepted] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (user) {
      navigate("/account", { replace: true });
    }
  }, [user, navigate]);

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    const fullName = `${firstName.trim()} ${lastName.trim()}`.trim();
    if (fullName.length < 2) {
      setError("Please enter your first and last name.");
      return;
    }
    if (!/^[0-9]{10}$/.test(phone.trim())) {
      setError("Please enter a valid 10-digit mobile number.");
      return;
    }
    if (password.length < 8) {
      setError("Password must be at least 8 characters long.");
      return;
    }
    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }
    if (!accepted) {
      setError("Please agree to the Terms & Conditions and Privacy Policy.");
      return;
    }

    setLoading(true);
    const res = await signup({
      name: fullName,
      firstName: firstName.trim(),
      lastName: lastName.trim(),
      email: email.trim().toLowerCase(),
      phone: phone.trim(),
      password
    });
    setLoading(false);

    if (res.ok) {
      navigate("/account", { replace: true });
    } else {
      setError(res.error || "Account creation failed.");
    }
  }

  return (
    <main className="un-signup-page">
      <section className="un-signup-section">
        <div className="un-signup-container">
          <div className="un-signup-formside">
            <div className="un-signup-formheading">
              <span className="un-signup-label">
                START YOUR WELLNESS JOURNEY
              </span>

              <h1>Create your account.</h1>

              <p>
                A better tomorrow begins with a small step today. Join Unfazed
                and make your mental wellness a priority.
              </p>
            </div>

            <form className="un-signup-form" onSubmit={handleSubmit}>
              <div className="un-signup-namerow">
                <div className="un-signup-field">
                  <label htmlFor="un-firstname">First Name</label>
                  <input
                    type="text"
                    id="un-firstname"
                    name="firstname"
                    placeholder="First name"
                    autoComplete="given-name"
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    required
                  />
                </div>

                <div className="un-signup-field">
                  <label htmlFor="un-lastname">Last Name</label>
                  <input
                    type="text"
                    id="un-lastname"
                    name="lastname"
                    placeholder="Last name"
                    autoComplete="family-name"
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="un-signup-field">
                <label htmlFor="un-signup-email">Email Address</label>
                <div className="un-signup-inputbox">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  >
                    <rect x="3" y="5" width="18" height="14" rx="3" />
                    <path d="m3 7 9 6 9-6" />
                  </svg>
                  <input
                    type="email"
                    id="un-signup-email"
                    name="email"
                    placeholder="Enter your email address"
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="un-signup-field">
                <label htmlFor="un-signup-phone">Phone Number</label>
                <div className="un-signup-inputbox">
                  <span className="un-signup-country">+91</span>
                  <input
                    type="tel"
                    id="un-signup-phone"
                    name="phone"
                    placeholder="Enter your mobile number"
                    autoComplete="tel-national"
                    pattern="[0-9]{10}"
                    maxLength={10}
                    value={phone}
                    onChange={(e) => setPhone(e.target.value.replace(/\D/g, ""))}
                    required
                  />
                </div>
              </div>

              <div className="un-signup-field">
                <label htmlFor="un-signup-password">Password</label>
                <div className="un-signup-inputbox">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  >
                    <rect x="4" y="10" width="16" height="11" rx="3" />
                    <path d="M8 10V6a4 4 0 0 1 8 0v4" />
                    <path d="M12 14v3" />
                  </svg>
                  <input
                    type="password"
                    id="un-signup-password"
                    name="password"
                    placeholder="Create a strong password"
                    autoComplete="new-password"
                    minLength={8}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                </div>
                <small>Use at least 8 characters.</small>
              </div>

              <div className="un-signup-field">
                <label htmlFor="un-signup-confirm">Confirm Password</label>
                <div className="un-signup-inputbox">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  >
                    <path d="M12 2 3 6v6c0 5 5 9 9 10 4-1 9-5 9-10V6L12 2Z" />
                    <path d="m8 12 3 3 5-6" />
                  </svg>
                  <input
                    type="password"
                    id="un-signup-confirm"
                    name="confirm-password"
                    placeholder="Confirm your password"
                    autoComplete="new-password"
                    minLength={8}
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="un-signup-agreement">
                <input
                  type="checkbox"
                  id="un-signup-terms"
                  checked={accepted}
                  onChange={(e) => setAccepted(e.target.checked)}
                  required
                />
                <label htmlFor="un-signup-terms">
                  I agree to the{" "}
                  <Link to="/terms">Terms &amp; Conditions</Link> and{" "}
                  <Link to="/privacy-policy">Privacy Policy.</Link>
                </label>
              </div>

              {error && (
                <p className="uf-status-msg uf-status-error" role="alert">
                  {error}
                </p>
              )}

              <button
                type="submit"
                className="un-signup-button"
                disabled={loading}
              >
                {loading ? "Creating Account..." : "Create Account"}{" "}
                <span>→</span>
              </button>
            </form>

            <div className="un-signup-divider">
              <span />
              <p>ALREADY A MEMBER?</p>
              <span />
            </div>

            <div className="un-signup-login">
              <p>Already have an account?</p>
              <Link to="/login">Log In Here ↗</Link>
            </div>

            <div className="un-signup-help">
              <p>Need help creating your account?</p>
              <Link to="/faqs">Visit our Help Center</Link>
            </div>
          </div>

          <div className="un-signup-aboutside">
            <div className="un-signup-aboutheading">
              <span>A SPACE FOR YOURSELF</span>
              <h2>
                Your mind deserves <i>a little kindness.</i>
              </h2>
              <p>
                Life can sometimes feel overwhelming. At Unfazed, we believe
                that everyone deserves the opportunity to feel heard, understood
                and supported.
              </p>
            </div>

            <div className="un-signup-image">
              <img
                src="https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=1000&auto=format&fit=crop&q=85"
                alt="A peaceful moment of self care"
              />
              <div className="un-signup-imagecaption">
                <span>✳</span>
                <div>
                  <h4>Make time for yourself.</h4>
                  <p>Your wellness matters.</p>
                </div>
              </div>
            </div>

            <div className="un-signup-aboutinfo">
              <span className="un-signup-label">THE UNFAZED EXPERIENCE</span>
              <h3>Why choose Unfazed?</h3>
              <p>
                We aim to make mental wellness support more approachable by
                helping people connect with mental health professionals and
                take meaningful steps towards emotional well-being.
              </p>
            </div>

            <div className="un-signup-benefits">
              <div className="un-signup-benefit">
                <div className="un-signup-benefiticon">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  >
                    <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7 l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21 l8.8-8.6a5.5 5.5 0 0 0 0-7.8Z" />
                  </svg>
                </div>
                <div>
                  <h4>Compassionate Support</h4>
                  <p>A space to feel heard, understood and respected.</p>
                </div>
              </div>

              <div className="un-signup-benefit">
                <div className="un-signup-benefiticon">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  >
                    <path d="M12 2 3 6v6c0 5 5 9 9 10 4-1 9-5 9-10V6L12 2Z" />
                    <path d="m8 12 3 3 5-6" />
                  </svg>
                </div>
                <div>
                  <h4>Privacy &amp; Respect</h4>
                  <p>Your comfort and personal boundaries matter.</p>
                </div>
              </div>

              <div className="un-signup-benefit">
                <div className="un-signup-benefiticon">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  >
                    <path d="M7 21h10M12 21v-10" />
                    <path d="M12 15C5 15 3 10 3 5c6 0 9 3 9 10Z" />
                    <path d="M12 11c0-6 4-8 9-8 0 6-4 8-9 8Z" />
                  </svg>
                </div>
                <div>
                  <h4>Personal Growth</h4>
                  <p>Take meaningful steps forward at your own pace.</p>
                </div>
              </div>

              <div className="un-signup-benefit">
                <div className="un-signup-benefiticon">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  >
                    <circle cx="12" cy="7" r="4" />
                    <path d="M4 22v-3a8 8 0 0 1 16 0v3" />
                  </svg>
                </div>
                <div>
                  <h4>Professional Guidance</h4>
                  <p>Explore mental health support that aligns with your needs.</p>
                </div>
              </div>
            </div>

            <Link to="/about" className="un-signup-aboutbutton">
              Discover More About Us <span>↗</span>
            </Link>

            <div className="un-signup-quote">
              <span>“</span>
              <p>
                You don&apos;t have to see the entire path. Taking the first
                step is enough.
              </p>
              <small>Talk. Heal. Grow.</small>
            </div>
          </div>
        </div>
      </section>

      <section className="un-signup-journey">
        <div className="un-signup-journeyheading">
          <span>THREE SIMPLE STEPS</span>
          <h2>Your journey starts here.</h2>
          <p>
            Getting started with mental wellness doesn&apos;t have to be
            complicated.
          </p>
        </div>

        <div className="un-signup-steps">
          <div className="un-signup-step">
            <span>01</span>
            <h3>Create Your Account</h3>
            <p>Begin by creating your personal account on Unfazed.</p>
          </div>

          <div className="un-signup-step">
            <span>02</span>
            <h3>Find Your Therapist</h3>
            <p>
              Explore therapist profiles and find someone who understands your
              needs.
            </p>
          </div>

          <div className="un-signup-step">
            <span>03</span>
            <h3>Begin Your Journey</h3>
            <p>
              Take your first meaningful step towards emotional well-being.
            </p>
          </div>
        </div>

        <Link to="/therapists" className="un-signup-journeybutton">
          Explore Our Therapists ↗
        </Link>
      </section>

      <div className="un-signup-bottomnote">
        <span>✳</span>
        Small steps today. Meaningful changes tomorrow.
      </div>
    </main>
  );
}
