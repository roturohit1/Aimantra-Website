"use client";

import { useEffect, useState } from "react";
import {
  createCareer,
  deleteCareer,
  fetchCareers,
  updateCareer,
} from "../../axios";
import AdminShell from "./AdminShell";

const EMPTY = {
  designation: "",
  department: "",
  employment_type: "Full-time",
  work_mode: "",
  location: "",
  salary: "",
  experience_required: "",
  vacancies: 1,
  description: "",
  is_active: true,
};

export default function AdminCareers() {
  const [jobs, setJobs] = useState([]);
  const [form, setForm] = useState(EMPTY);
  const [editingId, setEditingId] = useState(null);
  const [msg, setMsg] = useState("");
  const [error, setError] = useState("");

  const load = () =>
    fetchCareers({ all: true })
      .then(setJobs)
      .catch((e) => setError(e.message));

  useEffect(() => {
    load();
  }, []);

  const onChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((p) => ({ ...p, [name]: type === "checkbox" ? checked : value }));
  };

  const reset = () => {
    setForm(EMPTY);
    setEditingId(null);
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    setMsg("");
    setError("");
    const payload = {
      ...form,
      vacancies: Number(form.vacancies) || 1,
      work_mode: form.work_mode
        ? String(form.work_mode)
            .split(",")
            .map((s) => s.trim())
            .filter(Boolean)
        : [],
    };
    try {
      if (editingId) await updateCareer(editingId, payload);
      else await createCareer(payload);
      setMsg(editingId ? "Career updated." : "Career created.");
      reset();
      await load();
    } catch (err) {
      setError(err.response?.data ? JSON.stringify(err.response.data) : err.message);
    }
  };

  const onEdit = (job) => {
    setEditingId(job.id);
    setForm({
      designation: job.designation || "",
      department: job.department || "",
      employment_type: job.employment_type || "",
      work_mode: Array.isArray(job.work_mode) ? job.work_mode.join(", ") : "",
      location: job.location || "",
      salary: job.salary || "",
      experience_required: job.experience_required || "",
      vacancies: job.vacancies || 1,
      description: job.description || "",
      is_active: Boolean(job.is_active),
    });
  };

  const onDelete = async (id) => {
    if (!window.confirm("Delete this career?")) return;
    try {
      await deleteCareer(id);
      if (editingId === id) reset();
      await load();
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <AdminShell title="Careers" subtitle="Create, edit or deactivate open roles.">
      {msg && <p className="portal__msg portal__msg--ok">{msg}</p>}
      {error && <p className="portal__msg portal__msg--err">{error}</p>}

      <form className="portal__form" onSubmit={onSubmit}>
        <h2 className="t-h3">{editingId ? "Edit role" : "Add role"}</h2>
        <div className="portal__form-grid">
          {[
            ["designation", "Title *", true],
            ["department", "Department"],
            ["employment_type", "Employment type"],
            ["work_mode", "Work mode (comma-separated)"],
            ["location", "Location"],
            ["salary", "Salary"],
            ["experience_required", "Experience"],
            ["vacancies", "Vacancies", false, "number"],
          ].map(([name, label, required, type]) => (
            <label className="field" key={name}>
              <span className="field__label">{label}</span>
              <input
                className="input"
                name={name}
                type={type || "text"}
                value={form[name]}
                onChange={onChange}
                required={required}
                min={type === "number" ? 1 : undefined}
              />
            </label>
          ))}
          <label className="field field--full">
            <span className="field__label">Description</span>
            <textarea className="input" name="description" rows={4} value={form.description} onChange={onChange} />
          </label>
          <label className="field">
            <span className="field__label">
              <input type="checkbox" name="is_active" checked={form.is_active} onChange={onChange} /> Active
            </span>
          </label>
        </div>
        <div className="portal__actions">
          <button type="submit" className="btn btn--brand">
            {editingId ? "Save changes" : "Create role"}
          </button>
          {editingId && (
            <button type="button" className="btn btn--ghost" onClick={reset}>
              Cancel
            </button>
          )}
        </div>
      </form>

      <div className="portal__table-wrap">
        <table className="portal__table">
          <thead>
            <tr>
              <th>Title</th>
              <th>Dept</th>
              <th>Location</th>
              <th>Active</th>
              <th />
            </tr>
          </thead>
          <tbody>
            {jobs.map((job) => (
              <tr key={job.id}>
                <td>{job.designation}</td>
                <td>{job.department}</td>
                <td>{job.location}</td>
                <td>{job.is_active ? "Yes" : "No"}</td>
                <td>
                  <div className="portal__actions">
                    <button type="button" className="btn btn--ghost btn--sm" onClick={() => onEdit(job)}>
                      Edit
                    </button>
                    <button type="button" className="btn btn--ghost btn--sm" onClick={() => onDelete(job.id)}>
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {jobs.length === 0 && <p className="portal__empty">No careers yet.</p>}
      </div>
    </AdminShell>
  );
}
