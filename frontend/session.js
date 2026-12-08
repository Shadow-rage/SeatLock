const sessionKey = "seatlock-session";

export function saveSession(token) {
  sessionStorage.setItem(sessionKey, token);
}

export function clearSession() {
  sessionStorage.removeItem(sessionKey);
}

export function sessionFetch(path, options = {}) {
  const headers = new Headers(options.headers);
  const token = sessionStorage.getItem(sessionKey);
  if (token) headers.set("Authorization", `Bearer ${token}`);
  return fetch(path, { ...options, headers, credentials: "omit", mode: "same-origin" });
}
