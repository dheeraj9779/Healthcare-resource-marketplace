"use client";
import { useState } from "react";
import { Badge, Modal, Top } from "@/components/Ui";
import { useDemo } from "@/lib/store";

export default function Contracts() {
  const { data, signContract } = useDemo();
  const [open, setOpen] = useState(null);
  const [agree, setAgree] = useState(false);
  const tone = (s) => (s === "Active" ? "b-ok" : "b-wait");
  return (
    <>
      <Top title="Contracts" sub="Every agreement uses a standard template reviewed by healthcare counsel, with prices set in advance." />
      <section className="clay pad">
        <table className="ctable">
          <thead><tr><th>Contract</th><th>With</th><th>Type</th><th>Term</th><th>Status</th><th></th></tr></thead>
          <tbody>
            {data.contracts.map((c) => (
              <tr key={c.id}><td><strong>{c.id}</strong></td><td>{c.with}</td><td>{c.type}</td><td>{c.term}</td><td><Badge s={[c.status, tone(c.status)]} /></td>
                <td>{c.status === "Active" ? <button className="btn btn-small" onClick={() => setOpen(c)}>View</button> : <button className="btn btn-small btn-primary" onClick={() => { setAgree(false); setOpen(c); }}>Review and sign</button>}</td></tr>
            ))}
          </tbody>
        </table>
      </section>
      <Modal open={!!open} wide title={open ? `${open.type}: ${open.with}` : ""} onClose={() => setOpen(null)} footer={open && open.status !== "Active" ? <>
        <button className="btn" onClick={() => setOpen(null)}>Not now</button>
        <button className="btn btn-primary" disabled={!agree} style={{ opacity: agree ? 1 : 0.5 }} onClick={() => { signContract(open.id); setOpen(null); }}>Sign electronically</button>
      </> : <button className="btn" onClick={() => setOpen(null)}>Close</button>}>
        {open && (<>
          <div className="report-doc" style={{ maxHeight: 280, overflow: "auto" }}>
            <h3 style={{ marginTop: 0 }}>Summary of terms</h3>
            <p>Services: vestibular testing, technician time and interpretation, as listed in the attached rate card.</p>
            <h3>Pricing</h3>
            <p>Fixed monthly block fees set in advance and supported by a fair market value opinion. Fees do not vary with the number of patients referred.</p>
            <h3>Term</h3>
            <p>12 months, renewing for further 12-month terms unless either party gives 60 days' notice.</p>
            <h3>Privacy</h3>
            <p>A business associate agreement covers patient information shared under this contract.</p>
            <p className="faint" style={{ marginTop: 12 }}>Sample terms for the demo.</p>
          </div>
          {open.status !== "Active" && <label className="check" style={{ cursor: "pointer" }}><input type="checkbox" checked={agree} onChange={(e) => setAgree(e.target.checked)} style={{ accentColor: "var(--accent)" }} />I have read the agreement and the business associate agreement</label>}
        </>)}
      </Modal>
    </>
  );
}
