import app, { ensureReady } from "./app.js";

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Unfazed server running on http://localhost:${PORT}`);
  ensureReady().catch((err) => {
    console.error("Initial MongoDB connection failed:", err.message);
  });
});
