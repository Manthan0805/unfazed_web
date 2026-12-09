import mongoose from "mongoose";

const bookingSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null
    },
    therapistSlug: {
      type: String,
      required: true,
      lowercase: true,
      trim: true
    },
    therapistName: {
      type: String,
      required: true,
      trim: true
    },
    sessionMode: {
      type: String,
      enum: ["video", "audio"],
      default: "video"
    },
    date: {
      type: String,
      required: true
    },
    dateLabel: {
      type: String,
      required: true
    },
    time: {
      type: String,
      required: true
    },
    fullName: {
      type: String,
      required: true,
      trim: true
    },
    email: {
      type: String,
      required: true,
      lowercase: true,
      trim: true
    },
    phone: {
      type: String,
      trim: true,
      default: ""
    },
    status: {
      type: String,
      enum: ["confirmed", "cancelled", "completed"],
      default: "confirmed"
    }
  },
  { timestamps: true }
);

export default mongoose.model("Booking", bookingSchema);
