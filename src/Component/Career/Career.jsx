"use client";

import React, { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MapPin, Briefcase, Clock, Wallet, ArrowRight, X, Sparkles, Users, Rocket } from "lucide-react";
import { ENDPOINTS } from "../../axios";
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

const Career = () => {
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

  const activeJobs = jobs.filter((job) => job.is_active);
  const departments = useMemo(() => {
    const names = jobs.filter((job) => job.is_active).map((job) => job.department).filter(Boolean);
    return ["All", ...Array.from(new Set(names))];
  }, [jobs]);
  const visibleJobs = activeJobs.filter((job) => department === "All" || job.department === department);

  const fieldClass = "w-full rounded-xl border border-slate-200 bg-white px-3.5 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-[#0E6BA8] focus:ring-2 focus:ring-[#0E6BA8]/20";

  return (
    <section className="relative min-h-screen overflow-hidden bg-[#F7F8FB] text-slate-900">
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: "linear-gradient(rgba(14,107,168,1) 1px, transparent 1px), linear-gradient(90deg, rgba(124,58,237,1) 1px, transparent 1px)",
          backgroundSize: "72px 72px",
        }}
      />
      <div className="pointer-events-none absolute left-1/4 top-0 h-72 w-[28rem] rounded-full bg-[#38BDF8] opacity-[0.08] blur-[120px]" />
      <div className="pointer-events-none absolute bottom-0 right-0 h-72 w-[28rem] rounded-full bg-[#A78BFA] opacity-[0.08] blur-[120px]" />

      <div className="relative z-10 mx-auto max-w-6xl px-6 pb-24 pt-16">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-3xl text-center"
        >
          <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#0E6BA8]/20 bg-[#0E6BA8]/8 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#0E6BA8]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#38BDF8]" />
            Careers
          </span>
          <h1 className="text-4xl font-semibold leading-[1.05] tracking-tight text-[#0b1224] sm:text-6xl">
            Come build the systems
            <br />
            <span className="text-[#0E6BA8]">people rely on.</span>
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
            Engineers, designers, and product people shipping AI platforms from Gurugram — remote welcome.
          </p>
        </motion.div>

        <div className="mt-12 grid gap-4 sm:grid-cols-3">
          {[
            { Icon: Sparkles, title: "Real products", text: "HRMS, analytics, and AI tools that are already in production." },
            { Icon: Users, title: "Small team", text: "You sit close to the work. No layers between you and the user." },
            { Icon: Rocket, title: "Room to grow", text: "Own a surface, ship it, and take the next one." },
          ].map(({ Icon, title, text }) => (
            <div key={title} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-[0_10px_30px_rgba(15,23,42,0.04)]">
              <span className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-[#0E6BA8]/10 text-[#0E6BA8]">
                <Icon size={18} />
              </span>
              <h2 className="text-lg font-semibold text-[#0b1224]">{title}</h2>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-500">{text}</p>
            </div>
          ))}
        </div>

        {/* Demo Mode Banner */}
        {/* {usingFallback && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-yellow-500/20 backdrop-blur-lg border border-yellow-500/50 rounded-lg p-4 mb-8 text-center"
          >
            <p className="text-yellow-400">
              ⚠️ Demo Mode - Using sample job data. The application will work normally with demo data until API connection is established.
            </p>
          </motion.div>
        )} */}

        {/* Error Banner */}
        {error && !usingFallback && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-red-500/20 backdrop-blur-lg border border-red-500/50 rounded-lg p-4 mb-8 text-center"
          >
            <p className="text-red-400">{error}</p>
            <button 
              onClick={fetchJobs}
              className="mt-2 text-sm font-semibold text-[#0E6BA8] underline"
            >
              Retry Connection
            </button>
          </motion.div>
        )}

        {/* Admin Panel */}
        {isAdmin && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
          >
            <form onSubmit={handleSubmit} className="mb-16 space-y-6 rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
              <h3 className="flex items-center gap-2 text-2xl font-semibold text-[#0b1224]">
                Add a role
                {usingFallback && <span className="text-sm font-normal text-amber-600">(Demo mode)</span>}
              </h3>

              <div className="grid md:grid-cols-3 gap-4">
                <input
                  name="designation"
                  value={form.designation}
                  onChange={handleChange}
                  placeholder="Job Title *"
                  required
                  className="p-3 bg-white border border-slate-200 rounded-lg text-slate-900 placeholder-slate-400 focus:ring-2 focus:ring-[#0E6BA8] focus:outline-none"
                />
                <input
                  name="department"
                  value={form.department}
                  onChange={handleChange}
                  placeholder="Department"
                  className="p-3 bg-white border border-slate-200 rounded-lg text-slate-900 placeholder-slate-400 focus:ring-2 focus:ring-[#0E6BA8] focus:outline-none"
                />
                <input
                  name="employment_type"
                  value={form.employment_type}
                  onChange={handleChange}
                  placeholder="Employment Type (Full-time/Part-time)"
                  className="p-3 bg-white border border-slate-200 rounded-lg text-slate-900 placeholder-slate-400 focus:ring-2 focus:ring-[#0E6BA8] focus:outline-none"
                />
                <input
                  name="work_mode"
                  value={form.work_mode}
                  onChange={handleChange}
                  placeholder="Work Mode (Remote, Hybrid, Onsite)"
                  className="p-3 bg-white border border-slate-200 rounded-lg text-slate-900 placeholder-slate-400 focus:ring-2 focus:ring-[#0E6BA8] focus:outline-none"
                />
                <input
                  name="location"
                  value={form.location}
                  onChange={handleChange}
                  placeholder="Location"
                  className="p-3 bg-white border border-slate-200 rounded-lg text-slate-900 placeholder-slate-400 focus:ring-2 focus:ring-[#0E6BA8] focus:outline-none"
                />
                <input
                  name="salary"
                  value={form.salary}
                  onChange={handleChange}
                  placeholder="Salary Range"
                  className="p-3 bg-white border border-slate-200 rounded-lg text-slate-900 placeholder-slate-400 focus:ring-2 focus:ring-[#0E6BA8] focus:outline-none"
                />
                <input
                  name="experience_required"
                  value={form.experience_required}
                  onChange={handleChange}
                  placeholder="Experience Required"
                  className="p-3 bg-white border border-slate-200 rounded-lg text-slate-900 placeholder-slate-400 focus:ring-2 focus:ring-[#0E6BA8] focus:outline-none"
                />
                <input
                  name="vacancies"
                  value={form.vacancies}
                  onChange={handleChange}
                  type="number"
                  placeholder="Number of Vacancies"
                  className="p-3 bg-white border border-slate-200 rounded-lg text-slate-900 placeholder-slate-400 focus:ring-2 focus:ring-[#0E6BA8] focus:outline-none"
                />
                <textarea
                  name="description"
                  value={form.description}
                  onChange={handleChange}
                  placeholder="Job Description"
                  rows="1"
                  className="p-3 bg-white border border-slate-200 rounded-lg text-slate-900 placeholder-slate-400 focus:ring-2 focus:ring-[#0E6BA8] focus:outline-none"
                />
              </div>

              <button 
                type="submit"
                className="rounded-full bg-[#0E6BA8] px-8 py-3 font-semibold text-white transition hover:bg-[#0b1224]"
              >
                + Add Job Posting
              </button>
            </form>
          </motion.div>
        )}

        <div className="mt-20">
          <div className="mb-8 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#0E6BA8]">Open roles</p>
              <h2 className="mt-2 text-3xl font-semibold tracking-tight text-[#0b1224] sm:text-4xl">
                {loading ? "Looking for open roles" : `${activeJobs.length} role${activeJobs.length === 1 ? "" : "s"} open`}
              </h2>
            </div>
            {!loading && departments.length > 1 && (
              <div className="flex flex-wrap gap-2">
                {departments.map((name) => (
                  <button
                    key={name}
                    type="button"
                    onClick={() => setDepartment(name)}
                    className={`rounded-full px-4 py-1.5 text-sm transition ${department === name ? "bg-[#0c1730] text-white" : "border border-slate-200 bg-white text-slate-600 hover:border-slate-300"}`}
                  >
                    {name}
                  </button>
                ))}
              </div>
            )}
          </div>

        {loading ? (
          <div className="grid gap-4">
            {[0, 1, 2].map((n) => (
              <div key={n} className="h-40 animate-pulse rounded-3xl border border-slate-200 bg-white" />
            ))}
          </div>
        ) : activeJobs.length === 0 ? (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20"
          >
            <p className="text-lg text-slate-600">No open roles right now.</p>
            <p className="mt-2 text-slate-500">Send a note anyway — we read every one.</p>
          </motion.div>
        ) : visibleJobs.length === 0 ? (
          <p className="py-16 text-center text-slate-500">Nothing in {department} at the moment.</p>
        ) : (
          <div className="grid gap-4">
            {visibleJobs.map((job, index) => (
              <motion.article
                key={job.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: index * 0.05 }}
                viewport={{ once: true }}
                className="rounded-3xl border border-slate-200 bg-white p-6 shadow-[0_12px_32px_rgba(15,23,42,0.04)] sm:p-7"
              >
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#0E6BA8]">
                      {job.department || "General"}
                    </p>
                    <h3 className="mt-1 text-2xl font-semibold tracking-tight text-[#0b1224]">{job.designation}</h3>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-semibold text-[#0b1224]">{job.salary || "Salary on request"}</p>
                    {job.vacancies ? (
                      <p className="mt-1 text-xs text-slate-500">{`${job.vacancies} opening${job.vacancies > 1 ? "s" : ""}`}</p>
                    ) : null}
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap gap-2 text-sm text-slate-600">
                  {job.location && <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-50 px-3 py-1"><MapPin size={13} /> {job.location}</span>}
                  {job.employment_type && <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-50 px-3 py-1"><Briefcase size={13} /> {job.employment_type}</span>}
                  {job.experience_required && <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-50 px-3 py-1"><Clock size={13} /> {job.experience_required}</span>}
                  {job.work_mode && job.work_mode.length > 0 && (
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-50 px-3 py-1">
                      <Wallet size={13} /> {Array.isArray(job.work_mode) ? job.work_mode.join(", ") : job.work_mode}
                    </span>
                  )}
                </div>

                <p className="mt-4 max-w-3xl text-sm leading-relaxed text-slate-600">{job.description}</p>

                <button
                  type="button"
                  onClick={() => setSelectedJob(job)}
                  className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#0c1730] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#0E6BA8]"
                >
                  Apply
                  <ArrowRight size={15} />
                </button>
              </motion.article>
            ))}
          </div>
        )}
        </div>

        {/* Application Modal */}
        <AnimatePresence>
        {selectedJob && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0c1730]/60 p-6 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-3xl border border-slate-200 bg-white p-7 shadow-2xl"
            >
              <div className="mb-6 flex items-start justify-between gap-4">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#0E6BA8]">Application</p>
                  <h2 className="mt-1 text-2xl font-semibold text-[#0b1224]">{selectedJob.designation}</h2>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedJob(null)}
                  aria-label="Close"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 text-slate-500 hover:text-slate-900"
                >
                  <X size={16} />
                </button>
              </div>

              {/* {usingFallback && (
                <div className="bg-yellow-500/20 backdrop-blur-sm border border-yellow-500/50 rounded-lg p-4 mb-6">
                  <p className="text-yellow-400 text-sm">
                    ℹ️ Demo Mode: Your application will be simulated. In production, this will be sent to our recruitment team.
                  </p>
                </div>
              )} */}

              <form onSubmit={handleApplicationSubmit} className="space-y-5">
                <div>
                  <label className="block text-sm font-medium text-slate-600 mb-2">Full Name *</label>
                  <input
                    type="text"
                    name="full_name"
                    value={applicationForm.full_name}
                    onChange={handleApplicationChange}
                    required
                    className={fieldClass}
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-slate-600 mb-2">Email Address *</label>
                  <input
                    type="email"
                    name="email"
                    value={applicationForm.email}
                    onChange={handleApplicationChange}
                    required
                    className={fieldClass}
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-slate-600 mb-2">Phone Number *</label>
                  <input
                    type="tel"
                    name="phone"
                    value={applicationForm.phone}
                    onChange={handleApplicationChange}
                    required
                    className={fieldClass}
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-slate-600 mb-2">Years of Experience</label>
                  <input
                    type="text"
                    name="experience"
                    value={applicationForm.experience}
                    onChange={handleApplicationChange}
                    placeholder="e.g., 3-5 years"
                    className={fieldClass}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-600 mb-2">Resume/CV *</label>
                  <input
                    type="file"
                    name="resume"
                    onChange={handleApplicationChange}
                    accept=".pdf,.doc,.docx"
                    required={!usingFallback}
                    className="w-full cursor-pointer rounded-xl border border-slate-200 bg-white p-3 text-sm text-slate-900 file:mr-4 file:rounded-full file:border-0 file:bg-[#0c1730] file:px-4 file:py-2 file:text-sm file:font-semibold file:text-white"
                  />
                  <p className="text-gray-500 text-xs mt-1">Accepted formats: PDF, DOC, DOCX (Max 5MB)</p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-600 mb-2">Cover Letter</label>
                  <textarea
                    name="cover_letter"
                    value={applicationForm.cover_letter}
                    onChange={handleApplicationChange}
                    placeholder="Tell us why you're interested in this position..."
                    rows="4"
                    className={fieldClass}
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full rounded-full bg-[#0c1730] py-3 font-semibold text-white transition hover:bg-[#0E6BA8] disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {submitting ? "Submitting..." : "Submit Application →"}
                </button>
              </form>
            </motion.div>
          </div>
        )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default Career;