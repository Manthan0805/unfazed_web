import mongoose from "mongoose";

const contactMessageSchema = new mongoose.Schema(
  {
    name: {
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
    topic: {
      type: String,
      trim: true,
      default: "General Inquiry"
    },
    message: {
      type: String,
      required: true,
      trim: true
    },
    status: {
      type: String,
      enum: ["new", "reviewed"],
      default: "new"
    }
  },
  { timestamps: true }
);

export default mongoose.model("ContactMessage", contactMessageSchema);
