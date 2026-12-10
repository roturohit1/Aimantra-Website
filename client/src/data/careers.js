/**
 * Careers page data.
 *
 * Live openings come from GET /mantra/career/ (admin portal). OPENINGS is only
 * a static fallback when the API is unreachable. Leave it empty in normal use:
 * the Careers page then shows "no current openings" until the API returns roles.
 *
 * Shape used by JobCard (mapped from the API in mapCareerFromApi):
 *
 *   {
 *     id: "frontend-engineer",
 *     title: "Frontend Engineer",
 *     department: "Engineering",
 *     experience: "2–4 years",
 *     type: "Full-time · Hybrid",
 *     location: "Gurugram (on-site)",
 *     salary: "₹12L - ₹20L PA",
 *     description: "One or two sentences about the work.",
 *   },
 */
export const OPENINGS = [];

/** Map a Django Career row to the JobCard / apply-form shape. */
export function mapCareerFromApi(row) {
  if (!row) return null;
  const modes = Array.isArray(row.work_mode) ? row.work_mode.filter(Boolean) : [];
  const typeParts = [row.employment_type, ...modes].filter(Boolean);
  return {
    id: String(row.id),
    title: row.designation || "Open role",
    department: row.department || "",
    experience: row.experience_required || "",
    type: typeParts.join(" · "),
    location: row.location || "",
    salary: row.salary || "",
    description: row.description || "",
    vacancies: row.vacancies,
  };
}

/** Choices for "Position of interest" in the general application. */
export const POSITION_OPTIONS = [
  "Frontend development",
  "Backend development",
  "Full-stack development",
  "Mobile app development",
  "UI/UX design",
  "Applied AI / data",
  "Quality assurance",
  "Project / product management",
  "Internship",
  "Other",
];

/** Choices for "Experience" in the general application. */
export const EXPERIENCE_OPTIONS = [
  "Student / fresher",
  "Less than 1 year",
  "1–3 years",
  "3–5 years",
  "5–8 years",
  "8+ years",
];
