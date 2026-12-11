"use client";
import { useState } from "react";

export default function Waitlist() {
  const [email, setEmail] = useState("");
  const [state, setState] = useState("");
  const [done, setDone] = useState(false);
  if (done) return (
    <div className="stack">
      <h3>You're on the list</h3>
      <p className="muted">We'll email {email} when a provider covers {state}.</p>
      <button className="btn" onClick={() => { setDone(false); setEmail(""); setState(""); }}>Add another clinic</button>
    </div>
  );
  const ok = /.+@.+\..+/.test(email) && state;
  return (
    <form className="stack" aria-label="Join the waitlist" onSubmit={(e) => { e.preventDefault(); if (ok) setDone(true); }}>
      <label className="field"><span>Work email</span><input className="input" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@yourpractice.com" required /></label>
      <label className="field"><span>State</span>
        <select className="select" value={state} onChange={(e) => setState(e.target.value)} required><option value="" disabled>Choose a state</option><option>Georgia</option><option>Florida</option><option>South Carolina</option><option>Another state</option></select>
      </label>
      <button type="submit" className="btn btn-primary" disabled={!ok} style={{ opacity: ok ? 1 : 0.5 }}>Join the waitlist</button>
    </form>
  );
}
