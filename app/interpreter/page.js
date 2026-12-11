"use client";
import { useEffect, useState } from "react";
import { Badge, Empty, Modal, Top } from "@/components/Ui";
import { useDemo } from "@/lib/store";

export default function Interpreter() {
  const { data, signReport } = useDemo();
  const queue = data.orders.filter((o) => o.step === 5);
  const signed = data.orders.filter((o) => o.step === 8 && o.interpreter === "Interpreter 1");
  const [sel, setSel] = useState(null);
  const [findings, setFindings] = useState("");
  const [impression, setImpression] = useState("");
  const [confirm, setConfirm] = useState(false);
  const [file, setFile] = useState(null);
  useEffect(() => { if (!sel || !queue.find((q) => q.id === sel)) setSel(queue[0]?.id || null); }, [queue.length]); // eslint-disable-line
  const o = queue.find((q) => q.id === sel);
  useEffect(() => { setFindings(""); setImpression(""); }, [sel]);
  return (
    <>
      <Top title="Interpretation queue" sub="Only orders from states where you hold a license appear here." />
      <div className="grid g3">
        <section className="clay pad stack">
          <h2>Waiting for you ({queue.length})</h2>
          {queue.length === 0 && <Empty title="Queue is empty">New tests appear here when technicians finish them.</Empty>}
          {queue.map((q, i) => (
            <button key={q.id} onClick={() => setSel(q.id)} className={q.id === sel ? "radio-card on" : "radio-card"} style={{ width: "100%", textAlign: "left", background: q.id === sel ? "var(--accent-tint)" : "var(--surface)", font: "inherit" }}>
              <span style={{ flex: 1 }}>
                <span className="row between"><strong>{q.id}</strong><Badge s={i === 0 ? ["Due in 18 hours", "b-wait"] : ["Due in 2 days", "b-idle"]} /></span>
                <span style={{ display: "block" }}>{q.test}</span>
                <span className="faint">{q.clinic}, GA</span>
              </span>
            </button>
          ))}
          {signed.length > 0 && <><h3 style={{ marginTop: 18 }}>Signed recently</h3>{signed.slice(0, 3).map((s) => <p key={s.id} className="faint">{s.id}, {s.test}</p>)}</>}
        </section>
        <section className="clay pad-lg span2 stack">
          {!o ? <Empty title="Pick a test from the queue" /> : (<>
            <div className="row between"><h2>{o.id}: {o.test}</h2><span className="faint">{o.patient}, {o.clinic}</span></div>
            <div className="row wrap">
              {["Oculomotor tracings.pdf", "Caloric results.pdf", "Technician notes"].map((f) => <button key={f} className="btn btn-small" onClick={() => setFile(f)}>{f}</button>)}
            </div>
            <label className="field"><span>Findings</span><textarea className="textarea" value={findings} onChange={(e) => setFindings(e.target.value)} placeholder="Oculomotor, positional and caloric findings" /></label>
            <label className="field"><span>Impression</span><textarea className="textarea" style={{ minHeight: 90 }} value={impression} onChange={(e) => setImpression(e.target.value)} placeholder="Summary for the ordering clinician" /></label>
            <div className="row">
              <button className="btn btn-primary" disabled={!findings || !impression} style={{ opacity: findings && impression ? 1 : 0.5 }} onClick={() => setConfirm(true)}>Sign report</button>
              <button className="btn" onClick={() => { setFindings("Oculomotor testing within normal limits. Positional testing negative. Caloric testing shows a 32% right unilateral weakness."); setImpression("Consistent with right peripheral vestibular hypofunction. Clinical correlation recommended."); }}>Use sample text</button>
            </div>
            <p className="faint">Signing locks this version. Corrections are added later as a signed addendum.</p>
          </>)}
        </section>
      </div>
      <Modal open={confirm} title="Sign this report?" onClose={() => setConfirm(false)} footer={<>
        <button className="btn" onClick={() => setConfirm(false)}>Keep editing</button>
        <button className="btn btn-primary" onClick={() => { signReport(o.id, { findings, impression }); setConfirm(false); }}>Sign and send</button>
      </>}>
        <p>Your electronic signature and the time are added, and the report goes to {o?.clinic}'s EHR.</p>
      </Modal>
      <Modal open={!!file} title={file || ""} onClose={() => setFile(null)} wide footer={<button className="btn" onClick={() => setFile(null)}>Close</button>}>
        <div className="report-doc" style={{ height: 260, display: "grid", placeItems: "center" }}>
          <svg width="100%" height="160" viewBox="0 0 600 160" aria-label="Sample tracing">
            <polyline fill="none" stroke="var(--accent)" strokeWidth="2" points={Array.from({ length: 60 }, (_, i) => `${i * 10},${80 + Math.sin(i / 2) * 40 * (i % 7 === 0 ? 1.4 : 1)}`).join(" ")} />
            <line x1="0" y1="80" x2="600" y2="80" stroke="var(--line)" />
          </svg>
          <p className="faint">Sample device output for the demo</p>
        </div>
      </Modal>
    </>
  );
}
