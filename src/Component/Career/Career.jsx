"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { MapPin, Briefcase, Clock, Laptop, X } from "lucide-react";
import { ENDPOINTS } from "../../axios";
import { SITE } from "../../config";
import { Arrow, Eyebrow, TextLink, usePageMeta } from "../../ui/kit";
import Reveal from "../../ui/Reveal";
import { pub } from "../../ui/Media";
import { byId } from "../../data/work";
import "./career.css";
import { isAdmin as checkAdmin } from "../../utils/auth";

// API Endpoints
const APPLY_API = ENDPOINTS.jobApplication;
const API_URL = ENDPOINTS.career;

// Fallback data in case API fails
const FALLBACK_JOBS = [
  {
    id: 1,
    designation: "Senior AI/ML Engineer",
    location: "Remote / India",
    salary: "₹25L - ₹40L PA",
    description: "Lead development of cutting-edge AI models and production-grade ML systems. Experience with LLMs, PyTorch, and cloud infrastructure required.",
    is_active: true,
    department: "Engineering",
    employment_type: "Full-time",
    work_mode: ["Remote"],
    experience_required: "5+ years",
    vacancies: 2
  },
  {
    id: 2,
    designation: "Full Stack Developer",
    location: "Bangalore, India",
    salary: "₹15L - ₹25L PA",
    description: "Build responsive web applications and scalable backend services. Strong expertise in React, Node.js, and PostgreSQL required.",
    is_active: true,
    department: "Engineering",
    employment_type: "Full-time",
    work_mode: ["Hybrid"],
    experience_required: "3+ years",
    vacancies: 3
  },
  {
    id: 3,
    designation: "Product Manager - AI Products",
    location: "Mumbai, India",
    salary: "₹20L - ₹35L PA",
    description: "Drive product strategy for our AI product suite. Need experience in B2B SaaS and understanding of ML workflows.",
    is_active: true,
    department: "Product",
    employment_type: "Full-time",
    work_mode: ["Hybrid"],
    experience_required: "4+ years",
    vacancies: 1
  },
  {
    id: 4,
    designation: "DevOps Engineer",
    location: "Remote / India",
    salary: "₹18L - ₹30L PA",
    description: "Manage cloud infrastructure and CI/CD pipelines. Expertise in AWS, Kubernetes, and Terraform required.",
    is_active: true,
    department: "Engineering",
    employment_type: "Full-time",
    work_mode: ["Remote"],
    experience_required: "3+ years",
    vacancies: 2
  },
  {
    id: 5,
    designation: "UI/UX Designer",
    location: "Bangalore, India",
    salary: "₹12L - ₹20L PA",
    description: "Design beautiful and intuitive interfaces for AI products. Strong portfolio in web applications required.",
    is_active: true,
    department: "Design",
    employment_type: "Full-time",
    work_mode: ["Hybrid"],
    experience_required: "2+ years",
    vacancies: 1
  }
];

const ADMIN_FIELDS = [
  { name: "designation", label: "Job title", required: true },
  { name: "department", label: "Department" },
  { name: "employment_type", label: "Employment type", placeholder: "Full-time / Part-time" },
  { name: "work_mode", label: "Work mode", placeholder: "Remote, Hybrid, Onsite" },
  { name: "location", label: "Location" },
  { name: "salary", label: "Salary range" },
  { name: "experience_required", label: "Experience required" },
  { name: "vacancies", label: "Vacancies", type: "number", min: 1 },
];

const REASONS = [
  { title: "Real products", text: "HRMS, analytics and AI tools that are already in production, used by real teams." },
  { title: "Small team", text: "You sit close to the work. No layers between you and the people who use it." },
  { title: "Room to grow", text: "Own a surface, ship it, and take the next one." },
];

function ApplyDialog({ job, form, onChange, onSubmit, onClose, submitting, usingFallback }) {
  const panel = useRef(null);
  useEffect(() => {
    const prev = document.activeElement;
    const html = document.documentElement;
    const before = html.style.overflow;
    html.style.overflow = "hidden";
    const first = panel.current?.querySelector("input, textarea, button");
    first?.focus();
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "Tab" && panel.current) {
        const items = panel.current.querySelectorAll("button, input, textarea, a[href]");
        const list = Array.from(items).filter((el) => !el.disabled);
        if (!list.length) return;
        const a = list[0];
        const z = list[list.length - 1];
        if (e.shiftKey && document.activeElement === a) {
          e.preventDefault();
          z.focus();
        } else if (!e.shiftKey && document.activeElement === z) {
          e.preventDefault();
          a.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      html.style.overflow = before;
      if (prev && prev.focus) prev.focus();
    };
  }, [onClose]);

  return (
    <div className="cr-modal" role="presentation" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className="cr-modal__panel" role="dialog" aria-modal="true" aria-labelledby="cr-apply-title" ref={panel}>
        <div className="cr-modal__head">
          <div>
            <p className="eyebrow">Application</p>
            <h2 id="cr-apply-title" className="t-h3">
              {job.designation}
            </h2>
          </div>
          <button type="button" className="cr-modal__close" onClick={onClose} aria-label="Close">
            <X size={18} />
          </button>
        </div>
        <form onSubmit={onSubmit} className="cr-form">
          <div className="cr-form__row">
            <label className="field">
              <span className="field__label">Full name *</span>
              <input className="input" type="text" name="full_name" value={form.full_name} onChange={onChange} required autoComplete="name" />
            </label>
            <label className="field">
              <span className="field__label">Email *</span>
              <input className="input" type="email" name="email" value={form.email} onChange={onChange} required autoComplete="email" />
            </label>
          </div>
          <div className="cr-form__row">
            <label className="field">
              <span className="field__label">Phone *</span>
              <input className="input" type="tel" name="phone" value={form.phone} onChange={onChange} required autoComplete="tel" />
            </label>
            <label className="field">
              <span className="field__label">Experience</span>
              <input className="input" type="text" name="experience" value={form.experience} onChange={onChange} placeholder="e.g., 3-5 years" />
            </label>
          </div>
          <label className="field">
            <span className="field__label">Resume (PDF, DOC, DOCX){usingFallback ? "" : " *"}</span>
            <input className="input" type="file" name="resume" onChange={onChange} accept=".pdf,.doc,.docx" required={!usingFallback} />
          </label>
          <label className="field">
            <span className="field__label">Cover letter</span>
            <textarea
              className="input"
              name="cover_letter"
              value={form.cover_letter}
              onChange={onChange}
              rows={4}
              placeholder="Tell us why you're interested in this position..."
            />
          </label>
          {usingFallback && (
            <p className="cr-form__note">
              You can also email your CV to <a href={`mailto:${SITE.email}?subject=${encodeURIComponent(`Application: ${job.designation}`)}`}>{SITE.email}</a>.
            </p>
          )}
          <div className="cr-form__actions">
            <button type="button" className="btn btn--ghost" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn btn--brand" disabled={submitting}>
              {submitting ? (
                <>
                  <span className="spinner" aria-hidden="true" /> Submitting…
                </>
              ) : (
                <>
                  Submit application <Arrow />
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

const Career = () => {
  usePageMeta("Career", "Careers at AiMantra, Gurugram: engineers, designers and product people building software that is already in production.");
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedJob, setSelectedJob] = useState(null);
  const [usingFallback, setUsingFallback] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [department, setDepartment] = useState("All");

  const [form, setForm] = useState({
    designation: "",
    department: "",
    employment_type: "",
    work_mode: "",
    location: "",
    salary: "",
    experience_required: "",
    vacancies: 1,
    description: "",
  });

  const [applicationForm, setApplicationForm] = useState({
    full_name: "",
    email: "",
    phone: "",
    experience: "",
    resume: null,
    cover_letter: "",
  });

  const isAdmin = checkAdmin();

  // Fetch jobs from API. If the backend is down, show the local demo list.
  const fetchJobs = async () => {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 10000);

    try {
      setLoading(true);
      setError(null);
      setUsingFallback(false);

      const response = await fetch(API_URL, {
        method: "GET",
        headers: { Accept: "application/json" },
        signal: controller.signal,
        mode: "cors",
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}: ${response.statusText}`);
      }

      const data = await response.json();
      const jobsArray = Array.isArray(data) ? data : [];

      if (jobsArray.length === 0) {
        setJobs(FALLBACK_JOBS);
        setUsingFallback(true);
        setError(null);
      } else {
        setJobs(jobsArray);
        setUsingFallback(false);
        setError(null);
      }
    } catch {
      setJobs(FALLBACK_JOBS);
      setUsingFallback(true);
      setError(null);
    } finally {
      clearTimeout(timeoutId);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchJobs();
  }, []);

  // Handle admin form changes
  const handleChange = (e) => {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  // Handle admin form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (usingFallback) {
      alert("Demo Mode: Job would be added here when API is connected.");
      return;
    }

    const payload = {
      ...form,
      work_mode: form.work_mode
        ? form.work_mode.split(",").map((item) => item.trim())
        : [],
    };

    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 10000);
      
      const response = await fetch(API_URL, {
        method: "POST",
        headers: { 
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify(payload),
        signal: controller.signal,
        mode: 'cors',
      });
      
      clearTimeout(timeoutId);

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      setForm({
        designation: "",
        department: "",
        employment_type: "",
        work_mode: "",
        location: "",
        salary: "",
        experience_required: "",
        vacancies: 1,
        description: "",
      });

      await fetchJobs();
      alert("Job added successfully!");
      
    } catch (err) {
      console.error("POST Error:", err);
      
      if (err.name === 'AbortError') {
        alert("Request timeout. Please try again.");
      } else if (err.message.includes('Failed to fetch')) {
        alert("Network error. Please check your connection.");
      } else {
        alert(`Failed to add job: ${err.message}`);
      }
    }
  };

  // Handle application form changes
  const handleApplicationChange = (e) => {
    const { name, value, files } = e.target;
    if (name === "resume") {
      setApplicationForm((prev) => ({
        ...prev,
        resume: files[0],
      }));
    } else {
      setApplicationForm((prev) => ({
        ...prev,
        [name]: value,
      }));
    }
  };

  // Handle application submission
  const handleApplicationSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    // If using fallback data, simulate successful submission
    if (usingFallback) {
      setTimeout(() => {
        alert("✓ Application submitted successfully! (Demo Mode)");
        setSelectedJob(null);
        setApplicationForm({
          full_name: "",
          email: "",
          phone: "",
          experience: "",
          resume: null,
          cover_letter: "",
        });
        setSubmitting(false);
      }, 1000);
      return;
    }

    const formData = new FormData();
    formData.append("job", selectedJob.id);
    formData.append("full_name", applicationForm.full_name);
    formData.append("email", applicationForm.email);
    formData.append("phone", applicationForm.phone);
    formData.append("experience", applicationForm.experience);
    formData.append("cover_letter", applicationForm.cover_letter);

    if (applicationForm.resume) {
      formData.append("resume", applicationForm.resume);
    }

    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 15000);
      
      const response = await fetch(APPLY_API, {
        method: "POST",
        body: formData,
        signal: controller.signal,
        mode: 'cors',
      });
      
      clearTimeout(timeoutId);

      if (response.ok) {
        alert("✓ Application Submitted Successfully!");
        setSelectedJob(null);
        setApplicationForm({
          full_name: "",
          email: "",
          phone: "",
          experience: "",
          resume: null,
          cover_letter: "",
        });
      } else {
        const errorData = await response.text();
        alert(`Submission failed: ${errorData}`);
      }
    } catch (err) {
      console.error("Application Error:", err);
      
      if (err.name === 'AbortError') {
        alert("Request timeout. Please try again.");
      } else if (err.message.includes('Failed to fetch')) {
        alert("Network error. Please check your connection.");
      } else {
        alert(`Failed to submit: ${err.message}`);
      }
    } finally {
      setSubmitting(false);
    }
  };

  const closeDialog = React.useCallback(() => setSelectedJob(null), []);

  const activeJobs = jobs.filter((job) => job.is_active);
  const departments = useMemo(() => {
    const names = jobs.filter((job) => job.is_active).map((job) => job.department).filter(Boolean);
    return ["All", ...Array.from(new Set(names))];
  }, [jobs]);
  const visibleJobs = activeJobs.filter((job) => department === "All" || job.department === department);

  return (
    <main id="main" className="career">
      <section className="cr-hero page-top" aria-labelledby="cr-title">
        <div className="wrap cr-hero__grid">
          <div>
            <Reveal>
              <Eyebrow>Careers</Eyebrow>
            </Reveal>
            <Reveal delay={1}>
              <h1 id="cr-title" className="t-h1">
                Come build the systems <span className="t-soft">people rely on.</span>
              </h1>
            </Reveal>
            <Reveal delay={2}>
              <p className="t-lead cr-hero__lead">
                Engineers, designers and product people shipping real platforms from Gurugram. Remote welcome.
              </p>
            </Reveal>
            <Reveal delay={3} className="cr-hero__cta">
              <a href="#roles" className="btn btn--brand">
                See open roles <Arrow />
              </a>
            </Reveal>
          </div>
          <Reveal mask delay={2} className="cr-hero__visual" aria-hidden="true">
            <figure className="cr-collage">
              <img className="cr-collage__a" src={pub(byId.consultai.desktop)} alt="" loading="eager" decoding="async" />
              <img className="cr-collage__b" src={pub(byId.ayurmuni.mobile)} alt="" loading="eager" decoding="async" />
              <figcaption>What you'd work on: Consult AI and AyurMuni, both live.</figcaption>
            </figure>
          </Reveal>
        </div>
        <div className="wrap">
          <ul className="cr-reasons">
            {REASONS.map((r, i) => (
              <Reveal as="li" key={r.title} delay={i} className="cr-reason">
                <span className="cr-reason__n">{String(i + 1).padStart(2, "0")}</span>
                <h2>{r.title}</h2>
                <p>{r.text}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {error && !usingFallback && (
        <div className="wrap">
          <div className="form-error" role="alert">
            <p>{error}</p>
            <button type="button" className="tlink" onClick={fetchJobs}>
              Retry connection
            </button>
          </div>
        </div>
      )}

      {isAdmin && (
        <section className="section cr-admin" aria-labelledby="cr-admin-title">
          <div className="wrap">
            <form onSubmit={handleSubmit} className="cr-admin__form">
              <h2 id="cr-admin-title" className="t-h3">
                Add a role {usingFallback && <span className="cr-admin__demo">(Demo mode)</span>}
              </h2>
              <div className="cr-admin__grid">
                {ADMIN_FIELDS.map((f) => (
                  <label className="field" key={f.name}>
                    <span className="field__label">
                      {f.label}
                      {f.required ? " *" : ""}
                    </span>
                    <input
                      className="input"
                      type={f.type || "text"}
                      name={f.name}
                      value={form[f.name]}
                      onChange={handleChange}
                      placeholder={f.placeholder}
                      required={f.required}
                      min={f.min}
                    />
                  </label>
                ))}
              </div>
              <label className="field">
                <span className="field__label">Job description</span>
                <textarea className="input" name="description" value={form.description} onChange={handleChange} rows={4} />
              </label>
              <button type="submit" className="btn btn--brand">
                + Add job posting
              </button>
            </form>
          </div>
        </section>
      )}

      <section id="roles" className="section cr-roles tone-paper2" aria-labelledby="cr-roles-title">
        <div className="wrap">
          <header className="cr-roles__head">
            <div>
              <Eyebrow index="01">Open roles</Eyebrow>
              <h2 id="cr-roles-title" className="t-h2" aria-live="polite">
                {loading ? "Looking for open roles" : `${activeJobs.length} role${activeJobs.length === 1 ? "" : "s"} open`}
              </h2>
            </div>
            {!loading && departments.length > 1 && (
              <div className="cr-filter" role="group" aria-label="Filter by department">
                {departments.map((name) => (
                  <button key={name} type="button" onClick={() => setDepartment(name)} aria-pressed={department === name} className="cr-filter__btn">
                    {name}
                  </button>
                ))}
              </div>
            )}
          </header>

          {loading ? (
            <div className="cr-list" aria-hidden="true">
              {[0, 1, 2].map((n) => (
                <div key={n} className="cr-skel" />
              ))}
            </div>
          ) : activeJobs.length === 0 ? (
            <div className="cr-empty">
              <p className="t-lead">No open roles right now.</p>
              <p>
                Send a note anyway, we read every one: <TextLink href={`mailto:${SITE.email}`}>{SITE.email}</TextLink>
              </p>
            </div>
          ) : visibleJobs.length === 0 ? (
            <p className="cr-empty">Nothing in {department} at the moment.</p>
          ) : (
            <ul className="cr-list">
              {visibleJobs.map((job) => (
                <li key={job.id} className="cr-job row-fx">
                  <div className="cr-job__main">
                    <p className="cr-job__dept">{job.department || "General"}</p>
                    <h3 className="cr-job__title">{job.designation}</h3>
                    <ul className="cr-job__meta">
                      {job.location && (
                        <li>
                          <MapPin size={14} aria-hidden="true" /> {job.location}
                        </li>
                      )}
                      {job.employment_type && (
                        <li>
                          <Briefcase size={14} aria-hidden="true" /> {job.employment_type}
                        </li>
                      )}
                      {job.experience_required && (
                        <li>
                          <Clock size={14} aria-hidden="true" /> {job.experience_required}
                        </li>
                      )}
                      {job.work_mode && job.work_mode.length > 0 && (
                        <li>
                          <Laptop size={14} aria-hidden="true" /> {Array.isArray(job.work_mode) ? job.work_mode.join(", ") : job.work_mode}
                        </li>
                      )}
                    </ul>
                    {job.description && <p className="cr-job__desc">{job.description}</p>}
                  </div>
                  <div className="cr-job__side">
                    <p className="cr-job__salary">{job.salary || "Salary on request"}</p>
                    {job.vacancies ? <p className="cr-job__open">{`${job.vacancies} opening${job.vacancies > 1 ? "s" : ""}`}</p> : null}
                    <button type="button" className="btn btn--brand btn--sm" onClick={() => setSelectedJob(job)} aria-label={`Apply for ${job.designation}`}>
                      Apply <Arrow />
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>

      <section className="section cr-note tone-crimson grain" data-tone="dark" aria-labelledby="cr-note-title">
        <div className="wrap cr-note__grid">
          <h2 id="cr-note-title" className="t-h2">
            Don't see your role? <span className="t-soft">Write to us anyway.</span>
          </h2>
          <div>
            <p className="t-lead">Tell us what you'd like to build and send a CV or portfolio. We read every note.</p>
            <p className="cr-note__cta">
              <a className="btn" href={`mailto:${SITE.email}?subject=${encodeURIComponent("Careers at AiMantra")}`}>
                {SITE.email} <Arrow />
              </a>
            </p>
          </div>
        </div>
      </section>

      {selectedJob && (
        <ApplyDialog
          job={selectedJob}
          form={applicationForm}
          onChange={handleApplicationChange}
          onSubmit={handleApplicationSubmit}
          onClose={closeDialog}
          submitting={submitting}
          usingFallback={usingFallback}
        />
      )}
    </main>
  );
};

export default Career;
