import React from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  async function handleLogout() {
    await logout();
    navigate("/");
  }

  return (
    <>
      <div className="head" id="top">
        <p>
          Your Mental Health Matters —{" "}
          <span>Take the First Step Towards a Happier You.</span>
        </p>
      </div>

      <header className="navbar">
        <div className="logo">
          <Link to="/">
            <img src="/image.png" alt="Unfazed Logo" />
          </Link>
        </div>

        <nav className="nav-links" aria-label="Primary Navigation">
          <NavLink to="/" end>
            Home
          </NavLink>
          <NavLink to="/about">About Us</NavLink>
          <NavLink to="/therapists">Find A Therapist</NavLink>
          <NavLink to="/faqs">FAQs</NavLink>
        </nav>

        <div className="nav-actions">
          {user ? (
            <>
              <Link to="/account" className="login-btn">
                My Account
              </Link>
              <button
                type="button"
                className="signup-btn"
                onClick={handleLogout}
                style={{ border: "none", cursor: "pointer" }}
              >
                Log Out
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="login-btn">
                Log In
              </Link>
              <Link to="/signup" className="signup-btn">
                Sign Up
              </Link>
            </>
          )}
        </div>
      </header>
    </>
  );
}
