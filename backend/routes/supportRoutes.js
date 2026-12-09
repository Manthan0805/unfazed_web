import express from "express";
import Newsletter from "../models/Newsletter.js";
import ContactMessage from "../models/ContactMessage.js";

const router = express.Router();
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

router.post("/newsletter", async (req, res) => {
  try {
    const email = (req.body.email || "").trim().toLowerCase();
    if (!EMAIL_RE.test(email)) {
      return res.status(400).json({ ok: false, error: "Please enter a valid email address." });
    }

    const existing = await Newsletter.findOne({ email });
    if (existing) {
      return res.json({ ok: true, message: "You are already subscribed to Unfazed updates." });
    }

    await Newsletter.create({ email });
    res.status(201).json({ ok: true, message: "Subscribed! Thank you for joining Unfazed updates." });
  } catch (err) {
    console.error("Newsletter error:", err);
    res.status(500).json({ ok: false, error: "Subscription failed. Please try again." });
  }
});

router.post("/contact", async (req, res) => {
  try {
    const name = (req.body.name || "").trim();
    const email = (req.body.email || "").trim().toLowerCase();
    const phone = (req.body.phone || "").trim();
    const topic = (req.body.topic || "General Inquiry").trim();
    const message = (req.body.message || "").trim();

    if (name.length < 2) {
      return res.status(400).json({ ok: false, error: "Please enter your name." });
    }
    if (!EMAIL_RE.test(email)) {
      return res.status(400).json({ ok: false, error: "Please enter a valid email address." });
    }
    if (message.length < 10) {
      return res.status(400).json({ ok: false, error: "Please enter a short message (at least 10 characters)." });
    }

    const saved = await ContactMessage.create({ name, email, phone, topic, message });
    res.status(201).json({ ok: true, inquiry: saved });
  } catch (err) {
    console.error("Contact submission error:", err);
    res.status(500).json({ ok: false, error: "Could not send message. Please try again." });
  }
});

export default router;
