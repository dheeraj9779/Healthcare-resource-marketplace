"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Top, Wizard } from "@/components/Ui";
import { useDemo } from "@/lib/store";
import { TESTS } from "@/lib/seed";

const PROVIDERS = [
  { name: "Northside Balance Diagnostics", note: "Next open day Fri 22 Jan. Balance center and mobile days." },
  { name: "Peachtree Vestibular Mobile", note: "Next open day Mon 25 Jan. Testing in your office." },
];

export default function NewOrder() {
  const { placeOrder, toast } = useDemo();
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [f, setF] = useState({ first: "", last: "", dob: "", payer: "Aetna", member: "", test: TESTS[0].name, clinician: "Clinician 1", dx: "H81.10 Benign paroxysmal vertigo, unspecified ear", provider: PROVIDERS[0].name, notes: "" });
  const [check, setCheck] = useState(null); // null | "running" | result
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  const runCheck = () => {
    setCheck("running");
    setTimeout(() => setCheck({ active: true, needsAuth: f.payer === "UnitedHealthcare", copay: f.payer === "Medicare" ? "20% after deductible" : "$40 specialist copay" }), 1400);
  };
  const place = () => {
    const id = placeOrder({ patient: `${f.first || "New"} ${f.last ? f.last[0] + "." : "patient"}`.trim(), test: f.test, provider: f.provider, needsAuth: check.needsAuth });
    toast(check.needsAuth ? `${id} placed. Add the prior authorization number to send it to the provider.` : `${id} placed and sent to ${f.provider}`);
    router.push(`/clinic/orders/view/?id=${id}`);
  };
  const patientOk = f.first && f.last && f.dob && f.member;

  return (
    <>
      <Top title="New order" sub="Most clinics order from their EHR. Use this form when that isn't possible." />
      <Wizard steps={["Patient", "Test", "Coverage", "Review"]} at={step} />
      <div className="grid g3">
        <section className="clay pad-lg span2 stack">
          {step === 0 && (<>
            <h2>Patient</h2>
            <p className="faint">Only the details needed for the test and the coverage check are collected.</p>
            <div className="grid g2" style={{ gap: 16 }}>
              <label className="field"><span>First name</span><input className="input" value={f.first} onChange={set("first")} /></label>
              <label className="field"><span>Last name</span><input className="input" value={f.last} onChange={set("last")} /></label>
              <label className="field"><span>Date of birth</span><input className="input" type="date" value={f.dob} onChange={set("dob")} /></label>
              <label className="field"><span>Insurance</span><select className="select" value={f.payer} onChange={set("payer")}><option>Aetna</option><option>Medicare</option><option>UnitedHealthcare</option><option>Blue Cross Blue Shield</option></select></label>
              <label className="field"><span>Member ID</span><input className="input" value={f.member} onChange={set("member")} placeholder="As shown on the insurance card" /></label>
            </div>
            <div className="row" style={{ marginTop: 8 }}>
              <button className="btn btn-primary" disabled={!patientOk} onClick={() => setStep(1)} style={{ opacity: patientOk ? 1 : 0.5 }}>Continue to test</button>
              {!patientOk && <span className="faint">Fill in all patient fields to continue.</span>}
            </div>
          </>)}
          {step === 1 && (<>
            <h2>Test and provider</h2>
            <div className="grid g2" style={{ gap: 16 }}>
              <label className="field"><span>Test</span><select className="select" value={f.test} onChange={set("test")}>{TESTS.map((t) => <option key={t.code}>{t.name}</option>)}</select></label>
              <label className="field"><span>Ordering clinician</span><select className="select" value={f.clinician} onChange={set("clinician")}><option>Clinician 1</option><option>Clinician 2</option></select></label>
            </div>
            <label className="field"><span>Diagnosis code</span><input className="input" value={f.dx} onChange={set("dx")} /></label>
            <p className="field"><span>Provider</span></p>
            <div className="radio-cards">
              {PROVIDERS.map((p) => (
                <label key={p.name} className={`radio-card ${f.provider === p.name ? "on" : ""}`}>
                  <input type="radio" name="provider" checked={f.provider === p.name} onChange={() => setF({ ...f, provider: p.name })} />
                  <span><strong>{p.name}</strong><br /><span className="faint">{p.note}</span></span>
                </label>
              ))}
            </div>
            <label className="field"><span>Notes for the technician</span><textarea className="textarea" style={{ minHeight: 80 }} value={f.notes} onChange={set("notes")} placeholder="Medication to stop before the test, mobility needs" /></label>
            <div className="row"><button className="btn" onClick={() => setStep(0)}>Back</button><button className="btn btn-primary" onClick={() => { setStep(2); runCheck(); }}>Check coverage</button></div>
          </>)}
          {step === 2 && (<>
            <h2>Coverage check</h2>
            {check === "running" ? (
              <div className="row"><span className="spinner" aria-hidden="true" /><span className="muted">Checking {f.payer} eligibility through the clearinghouse…</span></div>
            ) : (<>
              <div className="well" style={{ padding: 16 }}>
                <p className="check"><span className="ic">✓</span>Coverage is active with {f.payer}</p>
                <p className="faint" style={{ marginTop: 6 }}>Patient cost: {check.copay}</p>
              </div>
              {check.needsAuth ? (
                <div className="well" style={{ padding: 16, background: "var(--block-bg)" }}>
                  <p><strong>Prior authorization required.</strong></p>
                  <p className="muted">{f.payer} needs authorization for this test. You can place the order now; it goes to the provider once you add the authorization number.</p>
                </div>
              ) : <p className="check"><span className="ic">✓</span>No prior authorization needed</p>}
              <div className="row"><button className="btn" onClick={() => setStep(1)}>Back</button><button className="btn btn-primary" onClick={() => setStep(3)}>Review order</button></div>
            </>)}
          </>)}
          {step === 3 && (<>
            <h2>Review</h2>
            <dl className="kv">
              <dt>Patient</dt><dd>{f.first} {f.last}, born {f.dob}</dd>
              <dt>Insurance</dt><dd>{f.payer}, member {f.member}</dd>
              <dt>Test</dt><dd>{f.test}</dd>
              <dt>Diagnosis</dt><dd>{f.dx}</dd>
              <dt>Ordering clinician</dt><dd>{f.clinician}</dd>
              <dt>Provider</dt><dd>{f.provider}</dd>
              <dt>Prior authorization</dt><dd>{check.needsAuth ? "Required, add the number after placing the order" : "Not required"}</dd>
            </dl>
            <div className="row"><button className="btn" onClick={() => setStep(1)}>Edit</button><button className="btn btn-primary" onClick={place}>Place order</button></div>
          </>)}
        </section>
        <aside className="clay pad stack">
          <h2>What happens next</h2>
          <p className="muted">We check coverage and tell you if the payer needs prior authorization.</p>
          <p className="muted">The provider you chose accepts the job and books a technician and equipment.</p>
          <p className="muted">The patient gets reminders and preparation instructions by text.</p>
          <p className="muted">The signed report appears in Reports and in your EHR.</p>
          <p className="faint">Tip for the demo: choose UnitedHealthcare to see the prior authorization path.</p>
        </aside>
      </div>
    </>
  );
}
