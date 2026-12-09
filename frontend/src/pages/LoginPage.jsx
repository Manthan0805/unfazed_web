import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

export default function LoginPage() {
  const { user, login, signup } = useAuth();
  const navigate = useNavigate();

  const [tab, setTab] = useState("signin");

  const [regForm, setRegForm] = useState({
    fullName: "",
    email: "",
    password: "",
    agreed: false
  });
  const [loginForm, setLoginForm] = useState({
    email: "",
    password: "",
    rememberMe: false
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (user) {
      navigate("/account", { replace: true });
    }
  }, [user, navigate]);

  async function handleRegister(e) {
    e.preventDefault();
    setError("");

    if (regForm.fullName.trim().length < 2) {
      setError("Please enter your full name.");
      return;
    }
    if (regForm.password.length < 8) {
      setError("Your password must contain at least 8 characters.");
      return;
    }
    if (!regForm.agreed) {
      setError("Please agree to the Terms of Service and Privacy Policy.");
      return;
    }

    setLoading(true);
    const res = await signup({
      name: regForm.fullName.trim(),
      email: regForm.email.trim().toLowerCase(),
      password: regForm.password
    });
    setLoading(false);

    if (res.ok) {
      navigate("/account", { replace: true });
    } else {
      setError(res.error || "Could not create account.");
    }
  }

  async function handleSignIn(e) {
    e.preventDefault();
    setError("");
    setLoading(true);

    const res = await login({
      email: loginForm.email.trim().toLowerCase(),
      password: loginForm.password,
      rememberMe: loginForm.rememberMe
    });
    setLoading(false);

    if (res.ok) {
      navigate("/account", { replace: true });
    } else {
      setError(res.error || "Invalid email or password.");
    }
  }

  return (
    <main className="un-account-page">
      <section className="un-account-heading">
        <span>YOUR JOURNEY TO A BETTER YOU</span>
        <h1>
          A new beginning <i>awaits.</i>
        </h1>
        <p>
          A little space for yourself. A meaningful step towards mental
          wellness.
        </p>
      </section>

      <section className="un-account-section">
        <div className="un-account-layout">
          <div className="un-account-about">
            <div className="un-account-photo">
              <img
                src="https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=1000&auto=format&fit=crop&q=85"
                alt="Mental wellness and self care"
              />

              <div className="un-account-phototext">
                <span>THE ART OF FEELING BETTER</span>
                <h3>Make yourself a priority.</h3>
              </div>
            </div>

            <div className="un-account-information">
              <span className="un-account-label">THE UNFAZED EXPERIENCE</span>

              <h2>Here for your mind, heart and everything in between.</h2>

              <p>
                At Unfazed, we believe that taking care of your mental health is
                just as important as taking care of your physical health.
                Everyone deserves a space where they can feel heard and
                understood.
              </p>

              <p>
                Our platform helps you connect with mental health professionals,
                explore your emotions and work towards a healthier, more
                balanced life.
              </p>

              <div className="un-account-benefits">
                <div className="un-account-benefit">
                  <span>✓</span>
                  <div>
                    <h4>Support that feels personal.</h4>
                    <p>
                      Find guidance that aligns with your individual needs.
                    </p>
                  </div>
                </div>

                <div className="un-account-benefit">
                  <span>✓</span>
                  <div>
                    <h4>Growth at your own pace.</h4>
                    <p>
                      Take meaningful steps towards emotional well-being.
                    </p>
                  </div>
                </div>
              </div>

              <Link to="/about" className="un-account-aboutlink">
                More About Unfazed <span>↗</span>
              </Link>
            </div>
          </div>

          <div className="un-account-card">
            <input
              type="radio"
              name="un-account-tab"
              id="un-register-tab"
              className="un-account-radio"
              checked={tab === "register"}
              onChange={() => {
                setTab("register");
                setError("");
              }}
            />

            <input
              type="radio"
              name="un-account-tab"
              id="un-signin-tab"
              className="un-account-radio"
              checked={tab === "signin"}
              onChange={() => {
                setTab("signin");
                setError("");
              }}
            />

            <div className="un-account-tabs">
              <label htmlFor="un-register-tab">Sign Up</label>
              <label htmlFor="un-signin-tab">Log In</label>
            </div>

            <div className="un-register-panel">
              <div className="un-account-formheading">
                <span>START SOMETHING GOOD</span>
                <h2>Let&apos;s get started.</h2>
                <p>
                  Create an account to begin your mental wellness journey.
                </p>
              </div>

              <form className="un-account-form" onSubmit={handleRegister}>
                <div className="un-account-field">
                  <label htmlFor="un-fullname">Full Name</label>
                  <div className="un-account-input">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                    >
                      <circle cx="12" cy="7" r="4" />
                      <path d="M4 22v-3a8 8 0 0 1 16 0v3" />
                    </svg>
                    <input
                      type="text"
                      id="un-fullname"
                      name="fullname"
                      placeholder="Enter your full name"
                      autoComplete="name"
                      value={regForm.fullName}
                      onChange={(e) =>
                        setRegForm((f) => ({ ...f, fullName: e.target.value }))
                      }
                      required
                    />
                  </div>
                </div>

                <div className="un-account-field">
                  <label htmlFor="un-email">Email Address</label>
                  <div className="un-account-input">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                    >
                      <rect x="3" y="5" width="18" height="14" rx="2" />
                      <path d="m3 7 9 6 9-6" />
                    </svg>
                    <input
                      type="email"
                      id="un-email"
                      name="email"
                      placeholder="name@example.com"
                      autoComplete="email"
                      value={regForm.email}
                      onChange={(e) =>
                        setRegForm((f) => ({ ...f, email: e.target.value }))
                      }
                      required
                    />
                  </div>
                </div>

                <div className="un-account-field">
                  <label htmlFor="un-password">Password</label>
                  <div className="un-account-input">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                    >
                      <rect x="4" y="10" width="16" height="11" rx="2" />
                      <path d="M8 10V6a4 4 0 0 1 8 0v4" />
                      <path d="M12 14v3" />
                    </svg>
                    <input
                      type="password"
                      id="un-password"
                      name="password"
                      placeholder="Create your password"
                      autoComplete="new-password"
                      minLength={8}
                      value={regForm.password}
                      onChange={(e) =>
                        setRegForm((f) => ({ ...f, password: e.target.value }))
                      }
                      required
                    />
                  </div>
                  <small>Your password must contain at least 8 characters.</small>
                </div>

                <div className="un-account-terms">
                  <input
                    type="checkbox"
                    id="un-terms"
                    checked={regForm.agreed}
                    onChange={(e) =>
                      setRegForm((f) => ({ ...f, agreed: e.target.checked }))
                    }
                    required
                  />
                  <label htmlFor="un-terms">
                    I agree to the{" "}
                    <Link to="/terms">Terms of Service</Link> and{" "}
                    <Link to="/privacy-policy">Privacy Policy.</Link>
                  </label>
                </div>

                {error && tab === "register" && (
                  <p className="uf-status-msg uf-status-error" role="alert">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  className="un-account-submit"
                  disabled={loading}
                >
                  {loading ? "Creating Account..." : "Create My Account"}{" "}
                  <span>→</span>
                </button>
              </form>

              <div className="un-account-separator">
                <span />
                <p>YOUR WELLNESS STARTS HERE</p>
                <span />
              </div>

              <p className="un-account-switch">
                Already have an account?{" "}
                <label htmlFor="un-signin-tab">Sign In</label>
              </p>
            </div>

            <div className="un-signin-panel">
              <div className="un-account-formheading">
                <span>GOOD TO SEE YOU AGAIN</span>
                <h2>Welcome back.</h2>
                <p>
                  Continue your journey towards a healthier and happier you.
                </p>
              </div>

              <form className="un-account-form" onSubmit={handleSignIn}>
                <div className="un-account-field">
                  <label htmlFor="un-login-email">Email Address</label>
                  <div className="un-account-input">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                    >
                      <rect x="3" y="5" width="18" height="14" rx="2" />
                      <path d="m3 7 9 6 9-6" />
                    </svg>
                    <input
                      type="email"
                      id="un-login-email"
                      name="email"
                      placeholder="Enter your email"
                      autoComplete="email"
                      value={loginForm.email}
                      onChange={(e) =>
                        setLoginForm((f) => ({ ...f, email: e.target.value }))
                      }
                      required
                    />
                  </div>
                </div>

                <div className="un-account-field">
                  <label htmlFor="un-login-password">Password</label>
                  <div className="un-account-input">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                    >
                      <rect x="4" y="10" width="16" height="11" rx="2" />
                      <path d="M8 10V6a4 4 0 0 1 8 0v4" />
                    </svg>
                    <input
                      type="password"
                      id="un-login-password"
                      name="password"
                      placeholder="Enter your password"
                      autoComplete="current-password"
                      value={loginForm.password}
                      onChange={(e) =>
                        setLoginForm((f) => ({ ...f, password: e.target.value }))
                      }
                      required
                    />
                  </div>
                </div>

                <div className="un-account-options">
                  <label>
                    <input
                      type="checkbox"
                      checked={loginForm.rememberMe}
                      onChange={(e) =>
                        setLoginForm((f) => ({
                          ...f,
                          rememberMe: e.target.checked
                        }))
                      }
                    />
                    Remember me
                  </label>

                  <Link to="/forgot-password">Forgot Password?</Link>
                </div>

                {error && tab === "signin" && (
                  <p className="uf-status-msg uf-status-error" role="alert">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  className="un-account-submit"
                  disabled={loading}
                >
                  {loading ? "Signing In..." : "Sign In"} <span>→</span>
                </button>
              </form>

              <div className="un-account-separator">
                <span />
                <p>CONTINUE YOUR JOURNEY</p>
                <span />
              </div>

              <p className="un-account-switch">
                New to Unfazed?{" "}
                <label htmlFor="un-register-tab">Create Account</label>
              </p>
            </div>

            <div className="un-account-privacy">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
              >
                <path d="M12 2 3 6v6c0 5 5 9 9 10 4-1 9-5 9-10V6L12 2Z" />
                <path d="m8 12 3 3 5-6" />
              </svg>
              <p>Your privacy and comfort matter to us.</p>
            </div>

            <div className="un-account-help">
              <h4>Need a little help?</h4>
              <p>
                Have questions about therapy or creating your account?
              </p>
              <Link to="/faqs">Visit our Help Center ↗</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="un-account-trust">
        <div className="un-account-trustgrid">
          <div className="un-account-trustitem">
            <div className="un-account-trusticon">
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
              <h3>Privacy &amp; Respect</h3>
              <p>Your personal boundaries matter.</p>
            </div>
          </div>

          <div className="un-account-trustitem">
            <div className="un-account-trusticon">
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
              <h3>Compassionate Care</h3>
              <p>Understanding comes first.</p>
            </div>
          </div>

          <div className="un-account-trustitem">
            <div className="un-account-trusticon">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
              >
                <path d="M21 11a8 8 0 0 1-8 8H6 l-4 3 1-6a8 8 0 1 1 18-5Z" />
                <path d="M7 9h10M7 13h7" />
              </svg>
            </div>
            <div>
              <h3>Personal Support</h3>
              <p>Find guidance for your journey.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="un-account-message">
        <span>✳</span>
        <h2>
          Becoming a better version of yourself begins with a little kindness.
        </h2>
        <p>Take your time. Trust your journey. Keep growing.</p>
      </section>
    </main>
  );
}
