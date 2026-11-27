import axios from "axios";
import { SITE } from "./config";

// Backend base URL. Set REACT_APP_API_BASE_URL in .env for staging/production.
export const API_BASE_URL = (
  process.env.REACT_APP_API_BASE_URL ||
  "https://6nqjdb5p-8000.inc1.devtunnels.ms/mantra"
).replace(/\/+$/, "");

export const ENDPOINTS = {
  career: `${API_BASE_URL}/career/`,
  jobApplication: `${API_BASE_URL}/jobapplication/`,
  // Optional: set these to a backend route or a form service (Formspree, etc.).
  contact: process.env.REACT_APP_CONTACT_ENDPOINT || "",
  newsletter: process.env.REACT_APP_NEWSLETTER_ENDPOINT || "",
};

const api = axios.create({
  timeout: 10000,
  headers: { Accept: "application/json" },
});

/**
 * Sends a lead (contact form / footer message) to the configured endpoint.
 * When no endpoint is configured, falls back to opening the visitor's mail
 * client with the message pre-filled, so a submission is never silently lost.
 *
 * @returns {Promise<{mode: "api" | "mailto"}>}
 */
export async function sendLead(kind, data) {
  const url = ENDPOINTS[kind] || ENDPOINTS.contact;

  if (url) {
    await api.post(url, { type: kind, ...data });
    return { mode: "api" };
  }

  const subject = encodeURIComponent(
    `Website enquiry from ${data.name || "a visitor"}${data.company ? ` (${data.company})` : ""}`
  );
  const body = encodeURIComponent(
    [
      `Name: ${data.name || ""}`,
      `Email: ${data.email || ""}`,
      data.company ? `Company: ${data.company}` : "",
      data.source ? `Found us via: ${data.source}` : "",
      "",
      data.message || "",
    ]
      .filter((l, i) => l !== "" || i > 3)
      .join("\n")
  );
  window.location.href = `mailto:${SITE.email}?subject=${subject}&body=${body}`;
  return { mode: "mailto" };
}

export default api;
