import express from "express";
import Booking from "../models/Booking.js";
import Therapist from "../models/Therapist.js";
import { optionalAuth, requireAuth } from "../middleware/auth.js";

const router = express.Router();
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

router.get("/slots", async (req, res) => {
  try {
    const therapistSlug = (req.query.therapist || "").toLowerCase().trim();
    const date = (req.query.date || "").trim();

    if (!therapistSlug || !date) {
      return res.json({ ok: true, bookedTimes: [] });
    }

    const activeBookings = await Booking.find({
      therapistSlug,
      date,
      status: "confirmed"
    }).select("time");

    res.json({
      ok: true,
      bookedTimes: activeBookings.map((b) => b.time)
    });
  } catch (err) {
    console.error("Slot check error:", err);
    res.status(500).json({ ok: false, error: "Could not load available slots." });
  }
});

router.post("/", optionalAuth, async (req, res) => {
  try {
    const {
      therapistSlug,
      sessionMode = "video",
      date,
      dateLabel,
      time,
      fullName,
      email,
      phone = ""
    } = req.body;

    const cleanSlug = (therapistSlug || "").toLowerCase().trim();
    const cleanEmail = (email || "").toLowerCase().trim();
    const cleanName = (fullName || "").trim();

    if (!cleanSlug || !date || !time) {
      return res.status(400).json({ ok: false, error: "Please select a therapist, date, and time slot." });
    }
    if (cleanName.length < 2) {
      return res.status(400).json({ ok: false, error: "Please enter your full name." });
    }
    if (!EMAIL_RE.test(cleanEmail)) {
      return res.status(400).json({ ok: false, error: "Please enter a valid email address." });
    }

    const therapist = await Therapist.findOne({ slug: cleanSlug });
    if (!therapist) {
      return res.status(404).json({ ok: false, error: "Selected therapist was not found." });
    }

    const clash = await Booking.findOne({
      therapistSlug: cleanSlug,
      date,
      time,
      status: "confirmed"
    });
    if (clash) {
      return res.status(409).json({
        ok: false,
        error: "This time slot has just been booked. Please pick another time."
      });
    }

    const booking = await Booking.create({
      userId: req.user ? req.user._id : null,
      therapistSlug: therapist.slug,
      therapistName: therapist.name,
      sessionMode: sessionMode === "audio" ? "audio" : "video",
      date,
      dateLabel: dateLabel || date,
      time,
      fullName: cleanName,
      email: cleanEmail,
      phone: phone.trim(),
      status: "confirmed"
    });

    res.status(201).json({ ok: true, booking });
  } catch (err) {
    console.error("Create booking error:", err);
    res.status(500).json({ ok: false, error: "Could not save booking. Please try again." });
  }
});

router.get("/my", requireAuth, async (req, res) => {
  try {
    const bookings = await Booking.find({
      $or: [{ userId: req.user._id }, { email: req.user.email }]
    }).sort({ createdAt: -1 });

    res.json({ ok: true, bookings });
  } catch (err) {
    console.error("Fetch user bookings error:", err);
    res.status(500).json({ ok: false, error: "Could not load your bookings." });
  }
});

router.patch("/:id/cancel", requireAuth, async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);
    if (!booking) {
      return res.status(404).json({ ok: false, error: "Booking not found." });
    }

    const isOwner =
      (booking.userId && booking.userId.equals(req.user._id)) ||
      booking.email === req.user.email;

    if (!isOwner) {
      return res.status(403).json({ ok: false, error: "Not authorized to modify this booking." });
    }

    booking.status = "cancelled";
    await booking.save();

    res.json({ ok: true, booking });
  } catch (err) {
    console.error("Cancel booking error:", err);
    res.status(500).json({ ok: false, error: "Could not cancel booking." });
  }
});

export default router;
