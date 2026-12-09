import jwt from "jsonwebtoken";
import User from "../models/User.js";

function extractToken(req) {
  const authHeader = req.headers.authorization;
  if (authHeader && authHeader.startsWith("Bearer ")) {
    return authHeader.slice(7).trim();
  }
  if (req.cookies && req.cookies.unfazed_token) {
    return req.cookies.unfazed_token;
  }
  return null;
}

export async function requireAuth(req, res, next) {
  const token = extractToken(req);
  if (!token) {
    return res.status(401).json({ ok: false, error: "Please log in to continue." });
  }

  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(payload.userId).select("-passwordHash");
    if (!user) {
      return res.status(401).json({ ok: false, error: "Session expired. Please log in again." });
    }
    req.user = user;
    next();
  } catch {
    return res.status(401).json({ ok: false, error: "Invalid session. Please log in again." });
  }
}

export async function optionalAuth(req, res, next) {
  const token = extractToken(req);
  if (!token) {
    req.user = null;
    return next();
  }

  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET);
    req.user = await User.findById(payload.userId).select("-passwordHash");
  } catch {
    req.user = null;
  }
  next();
}
