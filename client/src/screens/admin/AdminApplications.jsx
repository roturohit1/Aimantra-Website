"use client";

import { useEffect, useState } from "react";
import { API_BASE_URL, deleteApplication, fetchApplications } from "../../axios";
import AdminShell from "./AdminShell";

function resumeUrl(path) {
  if (!path) return "";
  if (path.startsWith("http")) return path;
  // Media is served from Django root /media/, not under /mantra/
  const origin = API_BASE_URL.replace(/\/mantra$/, "");
  return path.startsWith("/") ? `${origin}${path}` : `${origin}/media/${path}`;
}

export default function AdminApplications() {
  const [rows, setRows] = useState([]);
  const [error, setError] = useState("");

  const load = () =>
    fetchApplications()
      .then(setRows)
      .catch((e) => setError(e.message));

  useEffect(() => {
    load();
  }, []);

  const onDelete = async (id) => {
    if (!window.confirm("Delete this application?")) return;
    try {
      await deleteApplication(id);
      await load();
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <AdminShell title="Applications" subtitle="Role applications with resumes.">
      {error && <p className="portal__msg portal__msg--err">{error}</p>}
      <div className="portal__table-wrap">
        <table className="portal__table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Role</th>
              <th>Phone</th>
              <th>Date</th>
              <th />
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.id}>
                <td>{row.full_name}</td>
                <td>
                  <a href={`mailto:${row.email}`}>{row.email}</a>
                </td>
                <td>{row.job_title || row.job}</td>
                <td>{row.phone}</td>
                <td>{row.created_at ? new Date(row.created_at).toLocaleString() : ""}</td>
                <td>
                  <div className="portal__actions">
                    {row.resume && (
                      <a className="btn btn--ghost btn--sm" href={resumeUrl(row.resume)} target="_blank" rel="noreferrer">
                        Resume
                      </a>
                    )}
                    <button type="button" className="btn btn--ghost btn--sm" onClick={() => onDelete(row.id)}>
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {rows.length === 0 && <p className="portal__empty">No applications yet.</p>}
      </div>
    </AdminShell>
  );
}
