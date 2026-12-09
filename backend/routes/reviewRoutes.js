import express from "express";
import Review from "../models/Review.js";
import { requireAuth } from "../middleware/auth.js";

const router = express.Router();

router.get("/", async (_req, res) => {
  try {
    const reviews = await Review.find().sort({ order: 1, createdAt: -1 });
    res.json({ ok: true, reviews });
  } catch (err) {
    console.error("Fetch reviews error:", err);
    res.status(500).json({ ok: false, error: "Could not load testimonials." });
  }
});

router.post("/", requireAuth, async (req, res) => {
  try {
    const comment = (req.body.comment || "").trim();
    const rating = Number(req.body.rating) || 5;
    if (comment.length < 10) {
      return res.status(400).json({ ok: false, error: "Please write at least 10 characters." });
    }

    const review = await Review.create({
      author: req.user.name,
      avatarInitial: req.user.name.charAt(0).toUpperCase(),
      service: "Therapy",
      comment,
      rating: Math.min(5, Math.max(1, rating)),
      order: 99
    });

    res.status(201).json({ ok: true, review });
  } catch (err) {
    console.error("Create review error:", err);
    res.status(500).json({ ok: false, error: "Could not submit review." });
  }
});

export default router;
