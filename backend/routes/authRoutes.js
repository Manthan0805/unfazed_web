import express from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/User.js";
import { requireAuth } from "../middleware/auth.js";

const router = express.Router();
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function signToken(userId, rememberMe = false) {
  return jwt.sign({ userId }, process.env.JWT_SECRET, {
    expiresIn: rememberMe ? "30d" : "7d"
  });
}

function setTokenCookie(res, token, rememberMe = false) {
  const isProd = process.env.NODE_ENV === "production";
  res.cookie("unfazed_token", token, {
    httpOnly: true,
    sameSite: isProd ? "none" : "lax",
    secure: isProd,
    maxAge: (rememberMe ? 30 : 7) * 24 * 60 * 60 * 1000
  });
}

function publicUser(user) {
  return {
    id: user._id,
    name: user.name,
    firstName: user.firstName,
    lastName: user.lastName,
    email: user.email,
    phone: user.phone,
    createdAt: user.createdAt
  };
}

router.post("/signup", async (req, res) => {
  try {
    const { name, firstName, lastName, email, phone, password } = req.body;
    const cleanEmail = (email || "").trim().toLowerCase();
    const fullName = (name || `${firstName || ""} ${lastName || ""}`).trim();

    if (fullName.length < 2) {
      return res.status(400).json({ ok: false, error: "Please enter your full name." });
    }
    if (!EMAIL_RE.test(cleanEmail)) {
      return res.status(400).json({ ok: false, error: "Please enter a valid email address." });
    }
    if (!password || password.length < 8) {
      return res.status(400).json({ ok: false, error: "Password must be at least 8 characters." });
    }

    const existing = await User.findOne({ email: cleanEmail });
    if (existing) {
      return res.status(409).json({ ok: false, error: "An account with this email already exists." });
    }

    const passwordHash = await bcrypt.hash(password, 10);
    const parts = fullName.split(/\s+/);

    const user = await User.create({
      name: fullName,
      firstName: (firstName || parts[0] || "").trim(),
      lastName: (lastName || parts.slice(1).join(" ") || "").trim(),
      email: cleanEmail,
      phone: (phone || "").trim(),
      passwordHash
    });

    const token = signToken(user._id);
    setTokenCookie(res, token);

    res.status(201).json({
      ok: true,
      token,
      user: publicUser(user)
    });
  } catch (err) {
    console.error("Signup error:", err);
    res.status(500).json({ ok: false, error: "Could not create account. Please try again." });
  }
});

router.post("/login", async (req, res) => {
  try {
    const { email, password, rememberMe } = req.body;
    const cleanEmail = (email || "").trim().toLowerCase();

    if (!EMAIL_RE.test(cleanEmail) || !password) {
      return res.status(400).json({ ok: false, error: "Please enter your email and password." });
    }

    const user = await User.findOne({ email: cleanEmail });
    if (!user) {
      return res.status(401).json({ ok: false, error: "Invalid email or password." });
    }

    const valid = await bcrypt.compare(password, user.passwordHash);
    if (!valid) {
      return res.status(401).json({ ok: false, error: "Invalid email or password." });
    }

    const token = signToken(user._id, Boolean(rememberMe));
    setTokenCookie(res, token, Boolean(rememberMe));

    res.json({
      ok: true,
      token,
      user: publicUser(user)
    });
  } catch (err) {
    console.error("Login error:", err);
    res.status(500).json({ ok: false, error: "Login failed. Please try again." });
  }
});

router.post("/logout", (_req, res) => {
  const isProd = process.env.NODE_ENV === "production";
  res.clearCookie("unfazed_token", {
    httpOnly: true,
    sameSite: isProd ? "none" : "lax",
    secure: isProd
  });
  res.json({ ok: true });
});

router.get("/me", requireAuth, (req, res) => {
  res.json({ ok: true, user: publicUser(req.user) });
});

router.patch("/me", requireAuth, async (req, res) => {
  try {
    const name = (req.body.name || "").trim();
    const phone = (req.body.phone || "").trim();

    if (name.length < 2) {
      return res.status(400).json({ ok: false, error: "Name must be at least 2 characters." });
    }

    const parts = name.split(/\s+/);
    req.user.name = name;
    req.user.firstName = parts[0] || "";
    req.user.lastName = parts.slice(1).join(" ");
    req.user.phone = phone;
    await req.user.save();

    res.json({ ok: true, user: publicUser(req.user) });
  } catch (err) {
    console.error("Profile update error:", err);
    res.status(500).json({ ok: false, error: "Could not update profile." });
  }
});

router.post("/reset-password", async (req, res) => {
  try {
    const cleanEmail = (req.body.email || "").trim().toLowerCase();
    const newPassword = req.body.newPassword || "";

    if (!EMAIL_RE.test(cleanEmail)) {
      return res.status(400).json({ ok: false, error: "Please enter a valid email address." });
    }
    if (newPassword.length < 8) {
      return res.status(400).json({ ok: false, error: "New password must be at least 8 characters." });
    }

    const user = await User.findOne({ email: cleanEmail });
    if (!user) {
      return res.status(404).json({ ok: false, error: "No account found with that email address." });
    }

    user.passwordHash = await bcrypt.hash(newPassword, 10);
    await user.save();

    res.json({ ok: true, message: "Password updated. You can now sign in with your new password." });
  } catch (err) {
    console.error("Password reset error:", err);
    res.status(500).json({ ok: false, error: "Could not reset password. Please try again." });
  }
});

export default router;
