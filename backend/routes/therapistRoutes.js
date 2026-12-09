import express from "express";
import Therapist from "../models/Therapist.js";

const router = express.Router();

router.get("/", async (req, res) => {
  try {
    const { search = "", concern = "all", language = "all", featured } = req.query;
    const query = {};

    if (featured === "true") {
      query.featuredOnHome = true;
    }

    if (concern && concern !== "all") {
      query.concerns = concern.toLowerCase();
    }

    if (language && language !== "all") {
      query.languages = language.toLowerCase();
    }

    if (search.trim()) {
      const term = new RegExp(search.trim().replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "i");
      query.$or = [
        { name: term },
        { role: term },
        { description: term },
        { specialties: term },
        { concerns: term }
      ];
    }

    const therapists = await Therapist.find(query).sort({ order: 1, name: 1 });
    res.json({ ok: true, therapists });
  } catch (err) {
    console.error("Fetch therapists error:", err);
    res.status(500).json({ ok: false, error: "Failed to load therapists." });
  }
});

router.get("/:slug", async (req, res) => {
  try {
    const therapist = await Therapist.findOne({ slug: req.params.slug.toLowerCase() });
    if (!therapist) {
      return res.status(404).json({ ok: false, error: "Therapist not found." });
    }
    res.json({ ok: true, therapist });
  } catch (err) {
    console.error("Fetch therapist error:", err);
    res.status(500).json({ ok: false, error: "Failed to load therapist." });
  }
});

export default router;
