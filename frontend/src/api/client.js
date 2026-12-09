const LIVE_PRIMARY_API =
  import.meta.env.VITE_API_URL || "https://unfazed-backend-noms.onrender.com/api";
const LIVE_FALLBACK_API = "https://unfazedbackend.vercel.app/api";

function isLocalEnvironment() {
  if (typeof window === "undefined") return false;
  const host = window.location.hostname;
  return host === "localhost" || host === "127.0.0.1";
}

function getApiCandidates() {
  if (isLocalEnvironment()) {
    return [import.meta.env.VITE_LOCAL_API_URL || "/api"];
  }

  const primary = LIVE_PRIMARY_API.replace(/\/+$/, "");
  if (primary === LIVE_FALLBACK_API) {
    return [primary];
  }
  return [primary, LIVE_FALLBACK_API];
}

export function getStoredToken() {
  return localStorage.getItem("unfazed_token") || "";
}

export function setStoredToken(token) {
  if (token) {
    localStorage.setItem("unfazed_token", token);
  } else {
    localStorage.removeItem("unfazed_token");
  }
}

async function fetchWithTimeout(url, options, timeoutMs = 45000) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, { ...options, signal: controller.signal });
  } finally {
    clearTimeout(timer);
  }
}

export async function apiRequest(path, options = {}) {
  const token = getStoredToken();
  const method = (options.method || "GET").toUpperCase();
  const headers = {
    "Content-Type": "application/json",
    ...(options.headers || {})
  };

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const candidates = getApiCandidates();
  let lastError = "Unable to reach the server. Please try again.";

  for (let i = 0; i < candidates.length; i++) {
    const base = candidates[i];
    const hasFallback = i < candidates.length - 1;

    try {
      const response = await fetchWithTimeout(`${base}${path}`, {
        ...options,
        credentials: "include",
        headers
      });

      const contentType = response.headers.get("content-type") || "";
      if (!contentType.includes("application/json")) {
        if (hasFallback) continue;
        return {
          ok: false,
          status: response.status,
          error: "Unexpected response from server."
        };
      }

      const data = await response.json().catch(() => ({
        ok: false,
        error: "Unexpected server response."
      }));

      if (!response.ok) {
        if (response.status >= 500 && hasFallback) {
          continue;
        }
        return {
          ok: false,
          status: response.status,
          error: data.error || "Request failed."
        };
      }

      return data;
    } catch (err) {
      const isTimeout = err?.name === "AbortError";
      lastError = isTimeout
        ? "Server took too long to respond. Please try again."
        : "Network error. Please check your connection.";

      // Only retry idempotent GETs on timeout to avoid duplicate writes
      if (hasFallback && (!isTimeout || method === "GET")) {
        continue;
      }
      return { ok: false, error: lastError };
    }
  }

  return { ok: false, error: lastError };
}
