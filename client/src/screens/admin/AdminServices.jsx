"use client";

import { useEffect, useState } from "react";
import {
  createService,
  deleteService,
  fetchServices,
  updateService,
} from "../../axios";
import AdminShell from "./AdminShell";

const EMPTY = {
  id: "",
  num: "",
  title: "",
  line: "",
  text: "",
  points: "",
  proof: "",
  image: "",
  url: "",
  phone: false,
  sort_order: 0,
  is_active: true,
};

export default function AdminServices() {
  const [rows, setRows] = useState([]);
  const [form, setForm] = useState(EMPTY);
  const [editing, setEditing] = useState(false);
  const [msg, setMsg] = useState("");
  const [error, setError] = useState("");

  const load = () =>
    fetchServices({ all: true })
      .then(setRows)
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
    setEditing(false);
  };

  const onEdit = (row) => {
    setEditing(true);
    setForm({
      id: row.id || "",
      num: row.num || "",
      title: row.title || "",
      line: row.line || "",
      text: row.text || "",
      points: Array.isArray(row.points) ? row.points.join("\n") : "",
      proof: row.proof || "",
      image: row.image || "",
      url: row.url || "",
      phone: Boolean(row.phone),
      sort_order: row.sort_order ?? 0,
      is_active: Boolean(row.is_active),
    });
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    setMsg("");
    setError("");
    const payload = {
      ...form,
      points: String(form.points || "")
        .split("\n")
        .map((s) => s.trim())
        .filter(Boolean),
      sort_order: Number(form.sort_order) || 0,
    };
    try {
      if (editing) await updateService(form.id, payload);
      else await createService(payload);
      setMsg(editing ? "Service saved." : "Service created.");
      reset();
      await load();
    } catch (err) {
      setError(err.response?.data ? JSON.stringify(err.response.data) : err.message);
    }
  };

  const onDelete = async (slug) => {
    if (!window.confirm(`Delete service “${slug}”?`)) return;
    try {
      await deleteService(slug);
      if (editing && form.id === slug) reset();
      await load();
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <AdminShell title="Services" subtitle="Service offerings on Services and home.">
      {msg && <p className="portal__msg portal__msg--ok">{msg}</p>}
      {error && <p className="portal__msg portal__msg--err">{error}</p>}

      <form className="portal__form" onSubmit={onSubmit}>
        <h2 className="t-h3">{editing ? "Edit service" : "Add service"}</h2>
        <div className="portal__form-grid">
          <label className="field">
            <span className="field__label">Slug / id *</span>
            <input className="input" name="id" value={form.id} onChange={onChange} required disabled={editing} />
          </label>
          <label className="field">
            <span className="field__label">Title *</span>
            <input className="input" name="title" value={form.title} onChange={onChange} required />
          </label>
          {["num", "line", "proof", "image", "url"].map((name) => (
            <label className="field" key={name}>
              <span className="field__label">{name}</span>
              <input className="input" name={name} value={form[name]} onChange={onChange} />
            </label>
          ))}
          <label className="field field--full">
            <span className="field__label">Text</span>
            <textarea className="input" name="text" rows={3} value={form.text} onChange={onChange} />
          </label>
          <label className="field field--full">
            <span className="field__label">Points (one per line)</span>
            <textarea className="input" name="points" rows={4} value={form.points} onChange={onChange} />
          </label>
          <label className="field">
            <span className="field__label">Sort order</span>
            <input className="input" type="number" name="sort_order" value={form.sort_order} onChange={onChange} />
          </label>
          <label className="field">
            <span className="field__label">
              <input type="checkbox" name="phone" checked={form.phone} onChange={onChange} /> Phone visual
            </span>
          </label>
          <label className="field">
            <span className="field__label">
              <input type="checkbox" name="is_active" checked={form.is_active} onChange={onChange} /> Active
            </span>
          </label>
        </div>
        <div className="portal__actions">
          <button type="submit" className="btn btn--brand">
            {editing ? "Save" : "Create"}
          </button>
          {editing && (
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
              <th>Slug</th>
              <th>Title</th>
              <th>Num</th>
              <th>Active</th>
              <th />
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.id}>
                <td>{row.id}</td>
                <td>{row.title}</td>
                <td>{row.num}</td>
                <td>{row.is_active ? "Yes" : "No"}</td>
                <td>
                  <div className="portal__actions">
                    <button type="button" className="btn btn--ghost btn--sm" onClick={() => onEdit(row)}>
                      Edit
                    </button>
                    <button type="button" className="btn btn--ghost btn--sm" onClick={() => onDelete(row.id)}>
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </AdminShell>
  );
}
