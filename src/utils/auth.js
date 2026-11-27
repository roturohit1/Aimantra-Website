const KEY = "admin";

export const isAdmin = () => {
  try {
    return localStorage.getItem(KEY) === "true";
  } catch {
    return false;
  }
};
export const loginAdmin = () => {
  try { localStorage.setItem(KEY, "true"); } catch { /* storage unavailable */ }
};
export const logoutAdmin = () => {
  try { localStorage.removeItem(KEY); } catch { /* storage unavailable */ }
};
