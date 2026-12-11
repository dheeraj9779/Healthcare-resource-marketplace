"use client";
import Link from "next/link";
import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Wizard } from "@/components/Ui";

const STEPS = ["Organization", "Verification", "Documents", "Agreement", "Done"];

function Signup() {
  const params = useSearchParams();
  const [type, setType] = useState("Clinic");
  const [step, setStep] = useState(0);
  const [f, setF] = useState({ name: "", ein: "", npi: "", state: "Georgia", email: "" });
  const [checks, setChecks] = useState([]);
  const [docs, setDocs] = useState({});
  const [agree, setAgree] = useState(false);
  useEffect(() => { if (params.get("type") === "provider") setType("Provider"); }, [params]);
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  useEffect(() => {
    if (step !== 1) return;
    setChecks([]);
    const items = ["Business details match public records", "NPI found in the national registry", "Not on the OIG exclusion list", "Not on the SAM.gov exclusion list"];
    items.forEach((t, i) => setTimeout(() => setChecks((c) => [...c, t]), 600 * (i + 1)));
  }, [step]);

  const DOCS = type === "Clinic" ? ["W-9 form"] : ["W-9 form", "Liability insurance certificate", "Ownership and referral questionnaire"];
  const basicsOk = f.name && f.ein && f.npi && f.email;

  return (
    <div className="auth">
      <aside className="auth-side">
        <Link href="/" className="brand" style={{ padding: 0 }}><span className="level" aria-hidden="true" />Plumbline</Link>
        <div className="stack">
          <h2 style={{ fontSize: "1.5rem" }}>{type === "Clinic" ? "Offer vestibular testing without buying the lab" : "Fill idle equipment and technician days"}</h2>
          <p className="muted">Setting up takes about ten minutes. We verify every organization before it can sign a contract.</p>
        </div>
        <p className="faint">Demo: nothing you enter is sent anywhere.</p>
      </aside>
      <main className="auth-main stack">
        <h1>Create your account</h1>
        <Wizard steps={STEPS} at={step} />
        {step === 0 && (<>
          <div className="row">
            {["Clinic", "Provider"].map((t) => <button key={t} className={`btn ${type === t ? "btn-primary" : ""}`} onClick={() => setType(t)}>{t === "Clinic" ? "We're a clinic" : "We're a provider"}</button>)}
          </div>
          <label className="field"><span>Legal name</span><input className="input" value={f.name} onChange={set("name")} placeholder={type === "Clinic" ? "Your practice's legal name" : "Your company's legal name"} /></label>
          <div className="grid g2" style={{ gap: 14 }}>
            <label className="field"><span>Tax ID (EIN)</span><input className="input" value={f.ein} onChange={set("ein")} placeholder="For the demo, type anything" /></label>
            <label className="field"><span>Organization NPI</span><input className="input" value={f.npi} onChange={set("npi")} placeholder="For the demo, type anything" /></label>
            <label className="field"><span>State</span><select className="select" value={f.state} onChange={set("state")}><option>Georgia</option><option>Florida</option><option>South Carolina</option></select></label>
            <label className="field"><span>Admin email</span><input className="input" type="email" value={f.email} onChange={set("email")} /></label>
          </div>
          <div><button className="btn btn-primary" disabled={!basicsOk} style={{ opacity: basicsOk ? 1 : 0.5 }} onClick={() => setStep(1)}>Verify my organization</button></div>
        </>)}
        {step === 1 && (<>
          <div className="clay pad stack">
            {["Business details match public records", "NPI found in the national registry", "Not on the OIG exclusion list", "Not on the SAM.gov exclusion list"].map((t) => (
              <p key={t} className="check">{checks.includes(t) ? <span className="ic">✓</span> : <span className="spinner" aria-hidden="true" />}{t}</p>
            ))}
          </div>
          <div><button className="btn btn-primary" disabled={checks.length < 4} style={{ opacity: checks.length < 4 ? 0.5 : 1 }} onClick={() => setStep(2)}>Continue</button></div>
        </>)}
        {step === 2 && (<>
          <p className="muted">Upload these documents. They're stored encrypted and only our compliance team can see them.</p>
          {DOCS.map((d) => (
            <div key={d} className="file"><span>{d}</span>{docs[d] ? <span className="badge b-ok">Uploaded</span> : <button className="btn btn-small" onClick={() => setDocs({ ...docs, [d]: true })}>Upload</button>}</div>
          ))}
          <div><button className="btn btn-primary" disabled={DOCS.some((d) => !docs[d])} style={{ opacity: DOCS.some((d) => !docs[d]) ? 0.5 : 1 }} onClick={() => setStep(3)}>Continue</button></div>
        </>)}
        {step === 3 && (<>
          <div className="report-doc" style={{ maxHeight: 220, overflow: "auto" }}>
            <h3 style={{ marginTop: 0 }}>{type === "Clinic" ? "Subscription agreement" : "Provider participation agreement"}</h3>
            <p>Sets out how you use Plumbline, service standards and fees.</p>
            <h3>Business associate agreement</h3>
            <p>Covers how Plumbline protects patient information on your behalf, as HIPAA requires.</p>
            <p className="faint" style={{ marginTop: 10 }}>Sample terms for the demo.</p>
          </div>
          <label className="check" style={{ cursor: "pointer" }}><input type="checkbox" checked={agree} onChange={(e) => setAgree(e.target.checked)} style={{ accentColor: "var(--accent)" }} />I agree and am authorized to sign for {f.name || "my organization"}</label>
          <div><button className="btn btn-primary" disabled={!agree} style={{ opacity: agree ? 1 : 0.5 }} onClick={() => setStep(4)}>Sign electronically</button></div>
        </>)}
        {step === 4 && (<>
          <div className="clay pad stack">
            <h2>Application received</h2>
            <p className="muted">Our compliance team reviews new {type === "Clinic" ? "clinics" : "providers"} within one business day. We'll email {f.email} when you can {type === "Clinic" ? "contract with providers and place orders" : "publish services and accept jobs"}.</p>
          </div>
          <div className="row"><Link href={type === "Clinic" ? "/clinic/" : "/provider/"} className="btn btn-primary">Explore the demo portal</Link><Link href="/ops/organizations/" className="btn">See the approval queue</Link></div>
        </>)}
      </main>
    </div>
  );
}
export default function Page() { return <Suspense><Signup /></Suspense>; }
