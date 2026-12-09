import React, { useEffect } from "react";
import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";
import ScrollToTop from "./components/ScrollToTop.jsx";
import HomePage from "./pages/HomePage.jsx";
import AboutPage from "./pages/AboutPage.jsx";
import TherapistsPage from "./pages/TherapistsPage.jsx";
import BookingPage from "./pages/BookingPage.jsx";
import FaqsPage from "./pages/FaqsPage.jsx";
import LoginPage from "./pages/LoginPage.jsx";
import SignupPage from "./pages/SignupPage.jsx";
import AccountPage from "./pages/AccountPage.jsx";
import ContactPage from "./pages/ContactPage.jsx";
import InfoPage, { ForgotPasswordPage } from "./pages/InfoPage.jsx";

const PAGE_TITLES = {
  "/": "Unfazed Therapy Hub",
  "/about": "Know More about Unfazed Therapy Hub",
  "/therapists": "Explore Therapists - Unfazed Therapy Hub",
  "/book": "Book a Session - Unfazed Therapy Hub",
  "/faqs": "FAQs - Unfazed Therapy Hub",
  "/login": "Login - Unfazed Therapy Hub",
  "/signup": "Sign up - Unfazed Therapy Hub",
  "/account": "My Account - Unfazed Therapy Hub",
  "/contact": "Contact Us - Unfazed Therapy Hub",
  "/forgot-password": "Reset Password - Unfazed Therapy Hub"
};

function RouteTitleManager() {
  const { pathname } = useLocation();

  useEffect(() => {
    document.title = PAGE_TITLES[pathname] || "Unfazed Therapy Hub";
  }, [pathname]);

  return null;
}

export default function App() {
  return (
    <>
      <RouteTitleManager />
      <ScrollToTop />
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/therapists" element={<TherapistsPage />} />
        <Route path="/book" element={<BookingPage />} />
        <Route path="/faqs" element={<FaqsPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignupPage />} />
        <Route path="/account" element={<AccountPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/forgot-password" element={<ForgotPasswordPage />} />

        <Route path="/services" element={<InfoPage pageKey="services" />} />
        <Route
          path="/services/individual-therapy"
          element={<InfoPage pageKey="individual-therapy" />}
        />
        <Route
          path="/services/couples-therapy"
          element={<InfoPage pageKey="couples-therapy" />}
        />
        <Route
          path="/services/teen-therapy"
          element={<InfoPage pageKey="teen-therapy" />}
        />
        <Route
          path="/resources/mental-wellness"
          element={<InfoPage pageKey="mental-wellness" />}
        />
        <Route
          path="/resources/self-care"
          element={<InfoPage pageKey="self-care" />}
        />
        <Route path="/blog" element={<InfoPage pageKey="blog" />} />
        <Route
          path="/privacy-policy"
          element={<InfoPage pageKey="privacy-policy" />}
        />
        <Route path="/terms" element={<InfoPage pageKey="terms" />} />
        <Route
          path="/disclaimer"
          element={<InfoPage pageKey="disclaimer" />}
        />

        <Route path="/index.html" element={<Navigate to="/" replace />} />
        <Route path="/about.html" element={<Navigate to="/about" replace />} />
        <Route
          path="/therapists.html"
          element={<Navigate to="/therapists" replace />}
        />
        <Route path="/faqs.html" element={<Navigate to="/faqs" replace />} />
        <Route path="/login.html" element={<Navigate to="/login" replace />} />
        <Route path="/signup.html" element={<Navigate to="/signup" replace />} />
        <Route path="/book.html" element={<Navigate to="/book" replace />} />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <Footer />
    </>
  );
}
