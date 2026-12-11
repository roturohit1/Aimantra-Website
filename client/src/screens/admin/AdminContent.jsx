"use client";

import { useEffect, useState } from "react";
import { fetchContentBlocks, updateContentBlock } from "../../axios";
import AdminShell from "./AdminShell";

const KEYS = ["industries", "process", "principles", "strengths", "difference"];

export default function AdminContent() {
  const [blocks, setBlocks] = useState({});
  const [active, setActive] = useState("industries");
  const [text, setText] = useState("[]");
  const [msg, setMsg] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    fetchContentBlocks()
      .then((rows) => {
        const map = {};
        rows.forEach((b) => {
          map[b.key] = b;
        });
        setBlocks(map);
        const first = map[active] || rows[0];
        if (first) {
          setActive(first.key);
          setText(JSON.stringify(first.payload ?? [], null, 2));
        }
      })
      .catch((e) => setError(e.message));
  }, []);

  const select = (key) => {
    setActive(key);
    setMsg("");
    setError("");
    const block = blocks[key];
    setText(JSON.stringify(block?.payload ?? [], null, 2));
  };

  const onSave = async () => {
    setMsg("");
    setError("");
    let payload;
    try {
      payload = JSON.parse(text);
    } catch {
      setError("Invalid JSON.");
      return;
    }
    try {
      const updated = await updateContentBlock(active, { payload });
      setBlocks((p) => ({ ...p, [active]: updated }));
      setMsg(`Saved “${active}”.`);
    } catch (err) {
      setError(err.response?.data ? JSON.stringify(err.response.data) : err.message);
    }
  };

  return (
    <AdminShell
      title="Content blocks"
      subtitle="Home / about section JSON: industries, process, principles, strengths, difference."
    >
      {msg && <p className="portal__msg portal__msg--ok">{msg}</p>}
      {error && <p className="portal__msg portal__msg--err">{error}</p>}

      <div className="portal__toolbar">
        <div className="portal__actions">
          {KEYS.map((key) => (
            <button
              key={key}
              type="button"
              className={`btn btn--sm ${active === key ? "btn--brand" : "btn--ghost"}`}
              onClick={() => select(key)}
            >
              {key}
            </button>
          ))}
        </div>
        <button type="button" className="btn btn--brand" onClick={onSave}>
          Save {active}
        </button>
      </div>

      <label className="field" style={{ display: "grid", gap: 8 }}>
        <span className="field__label">Payload JSON for “{active}”</span>
        <textarea className="input portal__json" value={text} onChange={(e) => setText(e.target.value)} rows={22} />
      </label>
    </AdminShell>
  );
}
