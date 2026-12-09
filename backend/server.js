import app, { ensureReady } from "./app.js";

const PORT = process.env.PORT || 5000;

async function startServer() {
  try {
    await ensureReady();
    app.listen(PORT, () => {
      console.log(`Unfazed server running on http://localhost:${PORT}`);
    });
  } catch (err) {
    console.error("Failed to start server:", err.message);
    process.exit(1);
  }
}

startServer();
