"use client";

import { useEffect, useState } from "react";
import { deleteLead, fetchLeads } from "../../axios";
import AdminShell from "./AdminShell";

export default function AdminLeads() {
  const [rows, setRows] = useState([]);
  const [error, setError] = useState("");

  const load = () =>
    fetchLeads()
      .then(setRows)
      .catch((e) => setError(e.message));

  useEffect(() => {
    load();
  }, []);

  const onDelete = async (id) => {
    if (!window.confirm("Delete this lead?")) return;
    try {
      await deleteLead(id);
      await load();
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <AdminShell title="Contact leads" subtitle="Messages from the contact form and related enquiries.">
      {error && <p className="portal__msg portal__msg--err">{error}</p>}
      <div className="portal__table-wrap">
        <table className="portal__table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Type</th>
              <th>Company</th>
              <th>Message</th>
              <th>Date</th>
              <th />
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.id}>
                <td>{row.name}</td>
                <td>
                  <a href={`mailto:${row.email}`}>{row.email}</a>
                </td>
                <td>{row.type}</td>
                <td>{row.company}</td>
                <td style={{ maxWidth: 280 }}>{row.message}</td>
                <td>{row.created_at ? new Date(row.created_at).toLocaleString() : ""}</td>
                <td>
                  <button type="button" className="btn btn--ghost btn--sm" onClick={() => onDelete(row.id)}>
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {rows.length === 0 && <p className="portal__empty">No leads yet.</p>}
      </div>
    </AdminShell>
  );
}
