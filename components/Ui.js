"use client";
import { useEffect } from "react";
import { STEPS } from "@/lib/seed";

export function Badge({ s }) {
  return <span className={`badge ${s[1]}`}>{s[0]}</span>;
}

export function Top({ title, sub, children }) {
  return (
    <div className="topbar">
      <div>
        <h1>{title}</h1>
        {sub && <p className="muted">{sub}</p>}
      </div>
      {children && <div className="row wrap">{children}</div>}
    </div>
  );
}

export function Stat({ label, value, note }) {
  return (
    <div className="clay pad stat">
      <p className="muted">{label}</p>
      <p className="num">{value}</p>
      {note && <p className="faint">{note}</p>}
    </div>
  );
}

// Order progress. `at` is the index of the step in progress; 8 means every step is done.
export function Journey({ at }) {
  return (
    <ol className="journey" aria-label="Order progress" style={{ listStyle: "none", margin: 0 }}>
      {STEPS.map((s, i) => {
        const state = i < at ? "done" : i === at ? "now" : "";
        return (
          <li key={s} className={`step ${state}`} aria-current={state === "now" ? "step" : undefined}>
            <span className="bead">{i < at ? "✓" : i + 1}</span>
            <span className="lbl">{s}</span>
          </li>
        );
      })}
    </ol>
  );
}

export function Modal({ open, title, onClose, children, footer, wide }) {
  useEffect(() => {
    if (!open) return;
    const k = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [open, onClose]);
  if (!open) return null;
  return (
    <div className="overlay" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className={`modal ${wide ? "modal-wide" : ""}`} role="dialog" aria-modal="true" aria-label={title}>
        <div className="modal-head"><h2>{title}</h2><button className="icon-btn" onClick={onClose} aria-label="Close">✕</button></div>
        <div className="modal-body">{children}</div>
        {footer && <div className="modal-foot">{footer}</div>}
      </div>
    </div>
  );
}

export function Tabs({ items, value, onChange }) {
  return (
    <div className="tabs" role="tablist">
      {items.map(([key, label, count]) => (
        <button key={key} role="tab" aria-selected={value === key} className={`tab ${value === key ? "on" : ""}`} onClick={() => onChange(key)}>
          {label}{count !== undefined && <span className="count">{count}</span>}
        </button>
      ))}
    </div>
  );
}

export function Empty({ title, children }) {
  return (
    <div className="empty">
      <h3>{title}</h3>
      {children && <div className="muted" style={{ marginTop: 6 }}>{children}</div>}
    </div>
  );
}

export function Wizard({ steps, at }) {
  return (
    <ol className="wizard" aria-label="Progress">
      {steps.map((s, i) => (
        <li key={s} className={i < at ? "done" : i === at ? "now" : ""} aria-current={i === at ? "step" : undefined}>
          <span className="wnum">{i < at ? "✓" : i + 1}</span>{s}
        </li>
      ))}
    </ol>
  );
}
