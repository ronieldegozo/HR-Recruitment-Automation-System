"use client";
import { useEffect, useState } from "react";
import { X } from "lucide-react";
import { api } from "../api/client";
import { useResource } from "../hooks/use-resource";
import { ErrorNotice } from "./feedback";
type OptionUser = { userId: string; email: string | null };

export type Field = { name: string; label: string; type?: "text" | "email" | "password" | "select" | "date" | "number"; required?: boolean; options?: { value: string; label: string }[]; minLength?: number };
export type Action = {
  title: string; description?: string; method: "POST" | "PUT" | "DELETE"; path: string;
  fields?: Field[]; initial?: Record<string, string>; optionPath?: string; optionField?: string; danger?: boolean;
};
export function ActionDialog({ action, token, close, done }: { action: Action; token: string; close: () => void; done: () => void }) {
  const [values, setValues] = useState<Record<string, string>>(action.initial || {});
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<unknown>(null);
  const options = useResource<OptionUser[]>(action.optionPath || null, token, 0);
  useEffect(() => {
    function onKey(e: KeyboardEvent) { if (e.key === "Escape" && !busy) close(); }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [close, busy]);
  async function submit(e: React.FormEvent) {
    e.preventDefault(); setBusy(true); setError(null);
    try {
      const path = action.path.replace(/\{(\w+)\}/g, (_, key: string) => {
        if (!values[key]?.trim()) throw new Error("Missing " + key);
        return encodeURIComponent(values[key].trim());
      });
      const body = { ...values };
      for (const key of Object.keys(body)) {
        if (action.path.includes("{" + key + "}")) delete body[key];
        else if (action.fields?.find(f => f.name === key)?.type === "number") body[key] = String(Number(body[key]));
      }
      const payload = Object.fromEntries(Object.entries(body).map(([key, value]) =>
        [key, action.fields?.find(f => f.name === key)?.type === "number" ? Number(value) : value]));
      await api(path, token, action.method, action.method === "DELETE" ? undefined : payload);
      done();
    } catch (err) { setError(err); }
    finally { setBusy(false); }
  }
  return <div className="modal-backdrop" onMouseDown={e => { if (e.target === e.currentTarget && !busy) close(); }}>
    <section className="modal" role="dialog" aria-modal="true" aria-label={action.title}>
      <div className="modal-head"><div><div className="eyebrow">WORKSPACE ACTION</div><h2>{action.title}</h2></div><button className="icon-button" onClick={close} disabled={busy} aria-label="Close dialog"><X size={19}/></button></div>
      {action.description && <p className="muted">{action.description}</p>}
      <form onSubmit={submit} className="dialog-form">
        {action.fields?.map((field, index) => <label key={field.name}>{field.label}
          {field.type === "select" ? <select autoFocus={index === 0} required={field.required} value={values[field.name] || ""} onChange={e => setValues({ ...values, [field.name]: e.target.value })}>
            <option value="">Select {field.label.toLowerCase()}</option>
            {(field.options || (action.optionField === field.name ? (options.data || []).map(u => ({ value: u.userId, label: u.email || u.userId })) : [])).map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
          </select> : <input autoFocus={index === 0} type={field.type || "text"} required={field.required} minLength={field.minLength} min={field.type === "number" ? 0 : undefined} autoComplete={field.type === "password" ? "new-password" : "off"} value={values[field.name] || ""} onChange={e => setValues({ ...values, [field.name]: e.target.value })}/>}
        </label>)}
        {action.optionPath && options.loading && <small className="muted">Loading choices…</small>}
        {options.error !== null && <ErrorNotice error={options.error}/>}
        {error !== null && <ErrorNotice error={error}/>}
        <div className="dialog-actions"><button type="button" className="secondary" onClick={close} disabled={busy}>Cancel</button><button className={action.danger ? "danger" : "primary"} disabled={busy || !!options.error || (!!action.optionPath && options.loading)}>{busy ? "Working…" : action.danger ? "Confirm" : "Save changes"}</button></div>
      </form>
    </section>
  </div>;
}