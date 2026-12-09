import dotenv from "dotenv";
import { fileURLToPath } from "url";
import { connectDB } from "../config/db.js";
import Therapist from "../models/Therapist.js";
import Review from "../models/Review.js";

dotenv.config();

const therapistsSeed = [
  {
    slug: "ashmita",
    name: "Dr. Ashmita Singh",
    shortName: "Dr. Ashmita Singh",
    role: "Clinical Psychologist",
    description:
      "Explore a supportive space to talk through personal challenges and take meaningful steps towards emotional wellbeing.",
    moreDetails:
      "A conversation can help you explore your concerns and understand what support may suit you.",
    footerTag: "Personalized support",
    photoLabel: "UNFAZED THERAPIST",
    image:
      "https://www.unfazed.in/api/image?url=https%3A%2F%2Fapi.unfazed.in%2Fimages%2Ftherapists%2Fashmita.singh%2F1774176818011-profileImage.jpg",
    fallbackImage: "/ashmita.jpg",
    specialties: ["Anxiety", "Stress", "Self-esteem"],
    concerns: ["anxiety", "stress", "self-esteem"],
    languages: ["english", "hindi"],
    experience: "4 years experience",
    rating: 4.9,
    featuredOnHome: true,
    isAvailable: true,
    order: 1
  },
  {
    slug: "sanskriti",
    name: "Sanskriti",
    shortName: "Sanskriti",
    role: "Therapy Professional",
    description:
      "Build a better understanding of your emotions, relationships, and everyday challenges with a compassionate approach to support.",
    moreDetails:
      "Learn about the therapeutic approach and discuss whether it matches your needs.",
    footerTag: "Personalized support",
    photoLabel: "UNFAZED THERAPIST",
    image:
      "https://www.unfazed.in/api/image?url=https%3A%2F%2Fapi.unfazed.in%2Fimages%2Ftherapists%2Fsanskriti125846%2F1779782410589-profileImage.jpg",
    fallbackImage: "/sanskriti.jpg",
    specialties: ["Relationships", "Stress", "Anxiety"],
    concerns: ["stress", "relationships", "anxiety"],
    languages: ["english", "hindi"],
    experience: "2 years experience",
    rating: 4.9,
    featuredOnHome: true,
    isAvailable: true,
    order: 2
  },
  {
    slug: "aadya",
    name: "Aadya Mehrotra",
    shortName: "Aadya",
    role: "Therapy Professional",
    description:
      "Find space to reflect on your experiences, reconnect with your strengths and understand yourself with greater compassion.",
    moreDetails:
      "Explore your goals and discover how a supportive therapeutic conversation may help.",
    footerTag: "Personalized support",
    photoLabel: "UNFAZED THERAPIST",
    image:
      "https://unfazed.in/api/image?url=https%3A%2F%2Funfazed2026.s3.ap-south-1.amazonaws.com%2Fdev%2Ftherapists%2Faadyamehrotra%2F1788015007832-0ecb1baa-9963-46d2-afe9-ddf2e30a7536.jpg",
    fallbackImage: "/aadya.jpg",
    specialties: ["Self-esteem", "Relationships", "Stress"],
    concerns: ["self-esteem", "relationships", "stress"],
    languages: ["english"],
    experience: "4 years experience",
    rating: 4.9,
    featuredOnHome: true,
    isAvailable: true,
    order: 3
  },
  {
    slug: "simran",
    name: "Simran Mili",
    shortName: "Simran",
    role: "Therapist",
    description:
      "Simran focuses on creating a welcoming environment where clients can discuss their thoughts openly and explore personal challenges without judgment.",
    moreDetails:
      "Listed on Unfazed's homepage with 3 years of experience.",
    footerTag: "3 years experience",
    photoLabel: "UNFAZED THERAPIST",
    image:
      "https://unfazed.in/api/image?url=https://api.unfazed.in/images/therapists/simran.mili/1774176863800-profileImage.png",
    fallbackImage: "/simran.jpg",
    specialties: ["Emotional wellbeing", "Supportive conversations"],
    concerns: ["stress", "anxiety"],
    languages: ["english", "hindi"],
    experience: "3 years experience",
    rating: 4.9,
    featuredOnHome: true,
    isAvailable: true,
    order: 4
  },
  {
    slug: "atul",
    name: "Atul",
    shortName: "Atul",
    role: "Therapist",
    description:
      "Explore a comfortable space to discuss personal concerns, understand emotional challenges and take meaningful steps towards self-awareness and personal growth.",
    moreDetails:
      "Learn more about Atul's professional background, therapeutic approach and availability through the Unfazed platform.",
    footerTag: "Personalized support",
    photoLabel: "UNFAZED THERAPIST",
    image:
      "https://unfazed.in/api/image?url=https%3A%2F%2Funfazed2026.s3.ap-south-1.amazonaws.com%2Fdev%2Ftherapists%2Fmratul7247%2F1785469106280-2eea4a2a-9102-4ac3-adc6-fe8167cf9b22.png",
    fallbackImage: "/photo-pending.svg",
    specialties: ["Emotional wellbeing", "Personal growth"],
    concerns: ["stress", "self-esteem"],
    languages: ["english", "hindi"],
    experience: "Connect to know more",
    rating: 4.8,
    featuredOnHome: false,
    isAvailable: true,
    order: 5
  },
  {
    slug: "vanshika",
    name: "Vanshika",
    shortName: "Vanshika",
    role: "Psychotherapy Professional",
    description:
      "Vanshika's Unfazed profile highlights experience with psychotherapy techniques, including Cognitive Behavioural Therapy.",
    moreDetails:
      "Experienced in CBT and supportive individual therapy sessions.",
    footerTag: "5 years experience",
    photoLabel: "UNFAZED TEAM PROFILE",
    image:
      "https://unfazed.in/api/image?url=https://unfazed2026.s3.ap-south-1.amazonaws.com/dev/therapists/vanshikashukla25/1788260731303-33c364c2-246e-48f5-a365-7e6c226ca430.jpg",
    fallbackImage: "/photo-pending.svg",
    specialties: ["Psychotherapy", "CBT"],
    concerns: ["anxiety", "relationships", "self-esteem"],
    languages: ["english", "hindi"],
    experience: "5 years experience",
    rating: 4.9,
    featuredOnHome: false,
    isAvailable: true,
    order: 6
  }
];

const reviewsSeed = [
  {
    author: "Aman Agarwal",
    avatarInitial: "A",
    service: "Therapy",
    comment:
      "Vanshika is the finest therapist I've met. She is so helpful, and is available to me when I need her the most.",
    rating: 4,
    order: 1
  },
  {
    author: "Shailly Singhvi",
    avatarInitial: "S",
    service: "Therapy",
    comment:
      "It was a nice chat with Sanskriti. It was a discovery call but the way she acknowledged my emotions was a great feeling. Thanks a lot.",
    rating: 5,
    order: 2
  },
  {
    author: "Poorvee Alla",
    avatarInitial: "P",
    service: "Therapy",
    comment:
      "Had an excellent experience, Sanskriti heard and understood my issues in a very short conversation and had given me an overview of how therapy works with immense clarity. Looking forward to more sessions with her.",
    rating: 5,
    order: 3
  },
  {
    author: "Divya Sushil",
    avatarInitial: "D",
    service: "Therapy",
    comment:
      "Vanshika is an outstanding therapist. She is an active listener and also has a non-judgmental attitude. I was quite comfortable as well. Can't recommend her enough.",
    rating: 5,
    order: 4
  }
];

export async function seedIfEmpty() {
  const therapistCount = await Therapist.countDocuments();
  if (therapistCount === 0) {
    await Therapist.insertMany(therapistsSeed);
    console.log("Seeded therapists collection");
  }

  const reviewCount = await Review.countDocuments();
  if (reviewCount === 0) {
    await Review.insertMany(reviewsSeed);
    console.log("Seeded reviews collection");
  }
}

const isDirectRun = process.argv[1] === fileURLToPath(import.meta.url);
if (isDirectRun) {
  connectDB()
    .then(() => seedIfEmpty())
    .then(() => {
      console.log("Database seed check complete.");
      process.exit(0);
    })
    .catch((err) => {
      console.error("Seed failed:", err);
      process.exit(1);
    });
}
