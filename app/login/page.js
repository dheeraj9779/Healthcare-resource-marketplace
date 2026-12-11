"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Journey } from "@/components/Ui";

const ROLES = [
  ["/clinic/", "Clinic staff", "Midtown ENT Associates: order tests and get reports"],
  ["/provider/", "Provider", "Northside Balance Diagnostics: accept jobs, manage team and equipment"],
  ["/technician/", "Technician", "Run today's tests and upload results"],
  ["/interpreter/", "Interpreting clinician", "Read tests and sign reports"],
  ["/ops/", "Plumbline operations", "Approve organizations and review screening"],
];

export default function Login() {
  const router = useRouter();
  const [role, setRole] = useState(ROLES[0][0]);
  const [busy, setBusy] = useState(false);
  return (
    <div className="auth">
      <aside className="auth-side">
        <Link href="/" className="brand" style={{ padding: 0 }}><span className="level" aria-hidden="true" />Plumbline</Link>
        <div className="stack">
          <h2 style={{ fontSize: "1.5rem" }}>Follow every test from order to report</h2>
          <div className="clay pad"><Journey at={5} /></div>
        </div>
        <p className="faint">Demo environment with placeholder data. No real patient information.</p>
      </aside>
      <main className="auth-main stack">
        <h1>Sign in</h1>
        <p className="muted">In the real product you'd sign in with your organization's single sign-on. For the demo, choose who you want to be.</p>
        <label className="field"><span>Work email</span><input className="input" defaultValue="demo@plumbline.example" /></label>
        <div className="radio-cards">
          {ROLES.map(([href, label, note]) => (
            <label key={href} className={`radio-card ${role === href ? "on" : ""}`}>
              <input type="radio" name="role" checked={role === href} onChange={() => setRole(href)} />
              <span><strong>{label}</strong><br /><span className="faint">{note}</span></span>
            </label>
          ))}
        </div>
        <button className="btn btn-primary" onClick={() => { setBusy(true); setTimeout(() => router.push(role), 600); }}>{busy ? "Signing in…" : "Sign in with single sign-on"}</button>
        <p className="faint">New to Plumbline? <Link className="link" href="/signup/">Create an account</Link></p>
      </main>
    </div>
  );
}
