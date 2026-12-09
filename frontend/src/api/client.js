const API_BASE = import.meta.env.VITE_API_URL || "/api";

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

export async function apiRequest(path, options = {}) {
  const token = getStoredToken();
  const headers = {
    "Content-Type": "application/json",
    ...(options.headers || {})
  };

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const response = await fetch(`${API_BASE}${path}`, {
    ...options,
    credentials: "include",
    headers
  });

  const data = await response.json().catch(() => ({
    ok: false,
    error: "Unexpected server response."
  }));

  if (!response.ok) {
    return {
      ok: false,
      status: response.status,
      error: data.error || "Request failed."
    };
  }

  return data;
}
