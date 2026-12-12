import { authClient } from "./auth-client";

const API_BASE_URL = (
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000"
)
  .trim()
  .replace(/\/+$/, "");

let cachedToken = null;
let cachedTokenAt = 0;
const TOKEN_TTL_MS = 10 * 60 * 1000;

export function clearCachedToken() {
  cachedToken = null;
  cachedTokenAt = 0;
}

export async function getJwtToken(forceRefresh = false) {
  const now = Date.now();
  if (!forceRefresh && cachedToken && now - cachedTokenAt < TOKEN_TTL_MS) {
    return cachedToken;
  }

  try {
    const res = await fetch("/api/auth/token", {
      method: "GET",
      credentials: "include",
      cache: "no-store",
    });

    if (!res.ok) {
      // Fallback via authClient if available
      if (typeof authClient?.token === "function") {
        const result = await authClient.token();
        if (result?.data?.token) {
          cachedToken = result.data.token;
          cachedTokenAt = now;
          return cachedToken;
        }
      }
      clearCachedToken();
      return null;
    }

    const data = await res.json();
    if (data?.token) {
      cachedToken = data.token;
      cachedTokenAt = now;
      return cachedToken;
    }
  } catch {
    clearCachedToken();
  }

  return null;
}

export async function apiFetch(path, options = {}) {
  const { auth = false, headers = {}, body, ...rest } = options;
  const requestHeaders = { ...headers };

  if (body && !(body instanceof FormData) && !requestHeaders["Content-Type"]) {
    requestHeaders["Content-Type"] = "application/json";
  }

  if (auth) {
    const token = await getJwtToken();
    if (!token) {
      throw new Error("Please sign in to continue.");
    }
    requestHeaders.Authorization = `Bearer ${token}`;
  }

  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...rest,
    headers: requestHeaders,
    body:
      body && !(body instanceof FormData) && typeof body !== "string"
        ? JSON.stringify(body)
        : body,
  });

  // Retry once with a fresh JWT if token expired
  if (response.status === 401 && auth) {
    const freshToken = await getJwtToken(true);
    if (freshToken) {
      requestHeaders.Authorization = `Bearer ${freshToken}`;
      const retryResponse = await fetch(`${API_BASE_URL}${path}`, {
        ...rest,
        headers: requestHeaders,
        body:
          body && !(body instanceof FormData) && typeof body !== "string"
            ? JSON.stringify(body)
            : body,
      });
      const retryData = await retryResponse.json().catch(() => ({}));
      if (!retryResponse.ok) {
        throw new Error(retryData.message || "Request failed.");
      }
      return retryData;
    }
  }

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.message || `Request failed (${response.status})`);
  }

  return data;
}

export function fileToBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(new Error("Failed to read selected image."));
    reader.readAsDataURL(file);
  });
}

export async function uploadImage(file) {
  if (!file) throw new Error("No image file selected.");
  if (file.size > 5 * 1024 * 1024) {
    throw new Error("Image size must be under 5 MB.");
  }

  const base64 = await fileToBase64(file);
  const res = await apiFetch("/api/upload", {
    method: "POST",
    auth: true,
    body: { image: base64 },
  });

  if (!res?.url) {
    throw new Error("Image upload did not return a URL.");
  }

  return res.url;
}
