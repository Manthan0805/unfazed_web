import app, { ensureReady } from "../backend/app.js";

export default async function handler(req, res) {
  try {
    await ensureReady();
    return app(req, res);
  } catch (err) {
    console.error("Serverless API error:", err);
    return res.status(500).json({ ok: false, error: "Database connection failed." });
  }
}
