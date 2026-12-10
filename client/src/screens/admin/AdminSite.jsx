"use client";

import { useEffect, useState } from "react";
import { fetchSiteSettings, updateSiteSettings } from "../../axios";
import AdminShell from "./AdminShell";

const EMPTY = {
  email: "",
  phone: "",
  address: "",
  maps_url: "",
  tagline: "",
  facebook_url: "",
  twitter_url: "",
  linkedin_url: "",
  instagram_url: "",
  ceo_name: "",
  ceo_role: "",
  ceo_image: "",
  ceo_quote: "",
  ceo_body: "",
};

export default function AdminSite() {
  const [form, setForm] = useState(EMPTY);
  const [msg, setMsg] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    fetchSiteSettings()
      .then((data) => setForm({ ...EMPTY, ...data }))
      .catch((e) => setError(e.message));
  }, []);

  const onChange = (e) => {
    const { name, value } = e.target;
    setForm((p) => ({ ...p, [name]: value }));
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    setMsg("");
    setError("");
    try {
      const data = await updateSiteSettings(form);
      setForm({ ...EMPTY, ...data });
      setMsg("Site settings saved.");
    } catch (err) {
      setError(err.response?.data ? JSON.stringify(err.response.data) : err.message);
    }
  };

  return (
    <AdminShell title="Site settings" subtitle="Contact details, social links, tagline and leadership.">
      {msg && <p className="portal__msg portal__msg--ok">{msg}</p>}
      {error && <p className="portal__msg portal__msg--err">{error}</p>}

      <form className="portal__form" onSubmit={onSubmit}>
        <div className="portal__form-grid">
          {[
            "email",
            "phone",
            "address",
            "maps_url",
            "tagline",
            "facebook_url",
            "twitter_url",
            "linkedin_url",
            "instagram_url",
            "ceo_name",
            "ceo_role",
            "ceo_image",
          ].map((name) => (
            <label className="field" key={name}>
              <span className="field__label">{name}</span>
              <input className="input" name={name} value={form[name] || ""} onChange={onChange} />
            </label>
          ))}
          <label className="field field--full">
            <span className="field__label">ceo_quote</span>
            <textarea className="input" name="ceo_quote" rows={3} value={form.ceo_quote || ""} onChange={onChange} />
          </label>
          <label className="field field--full">
            <span className="field__label">ceo_body</span>
            <textarea className="input" name="ceo_body" rows={4} value={form.ceo_body || ""} onChange={onChange} />
          </label>
        </div>
        <button type="submit" className="btn btn--brand">
          Save settings
        </button>
      </form>
    </AdminShell>
  );
}
