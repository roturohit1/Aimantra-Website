const TOKEN_KEY = "aimantra_admin_token";
const USER_KEY = "aimantra_admin_user";

export function getToken() {
  try {
    return localStorage.getItem(TOKEN_KEY) || "";
  } catch {
    return "";
  }
}

export function setAuth(token, username = "") {
  try {
    localStorage.setItem(TOKEN_KEY, token);
    if (username) localStorage.setItem(USER_KEY, username);
  } catch {
    /* storage unavailable */
  }
}

export function clearAuth() {
  try {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
  } catch {
    /* storage unavailable */
  }
}

export function getUsername() {
  try {
    return localStorage.getItem(USER_KEY) || "";
  } catch {
    return "";
  }
}

/** True when a portal token is stored locally (verify with auth/me on mount). */
export function isAdmin() {
  return Boolean(getToken());
}

export const loginAdmin = (token, username) => setAuth(token, username);
export const logoutAdmin = () => clearAuth();
