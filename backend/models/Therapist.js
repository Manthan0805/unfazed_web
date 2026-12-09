import mongoose from "mongoose";

const therapistSchema = new mongoose.Schema(
  {
    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true
    },
    name: {
      type: String,
      required: true,
      trim: true
    },
    shortName: {
      type: String,
      trim: true,
      default: ""
    },
    role: {
      type: String,
      required: true,
      trim: true
    },
    description: {
      type: String,
      required: true
    },
    moreDetails: {
      type: String,
      default: ""
    },
    footerTag: {
      type: String,
      default: "Personalized support"
    },
    photoLabel: {
      type: String,
      default: "UNFAZED THERAPIST"
    },
    image: {
      type: String,
      required: true
    },
    fallbackImage: {
      type: String,
      default: "/photo-pending.svg"
    },
    specialties: {
      type: [String],
      default: []
    },
    concerns: {
      type: [String],
      default: []
    },
    languages: {
      type: [String],
      default: []
    },
    experience: {
      type: String,
      default: ""
    },
    rating: {
      type: Number,
      default: 4.9
    },
    featuredOnHome: {
      type: Boolean,
      default: false
    },
    isAvailable: {
      type: Boolean,
      default: true
    },
    order: {
      type: Number,
      default: 0
    }
  },
  { timestamps: true }
);

export default mongoose.model("Therapist", therapistSchema);
