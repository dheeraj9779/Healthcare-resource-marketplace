"use client";
import { useState } from "react";
import { Badge, Modal, Top } from "@/components/Ui";
import { useDemo } from "@/lib/store";

export default function Services() {
  const { data, toast } = useDemo();
  const [open, setOpen] = useState(false);
  return (
    <>
      <Top title="Services and rates" sub="Rates must have fair market value approval before clinics can book them.">
        <button className="btn btn-primary" onClick={() => setOpen(true)}>Add a service</button>
      </Top>
      <section className="clay pad">
        <table className="ctable">
          <thead><tr><th>Service</th><th>Pricing model</th><th>Price</th><th>FMV approval</th><th>Bookable</th></tr></thead>
          <tbody>
            {data.rates.map((r) => (
              <tr key={r.service}><td><strong>{r.service}</strong></td><td>{r.model}</td><td>{r.price}</td><td><Badge s={[r.fmv, r.fmv === "Approved" ? "b-ok" : "b-block"]} /></td><td>{r.fmv === "Approved" ? "Yes" : <span className="muted">Blocked until approved</span>}</td></tr>
            ))}
          </tbody>
        </table>
      </section>
      <div className="grid g2" style={{ marginTop: 16 }}>
        <section className="clay pad stack">
          <h2>Coverage area</h2>
          <p className="muted">Georgia and South Carolina. Mobile days within 60 miles of the balance center.</p>
          <div className="row wrap" style={{ gap: 6 }}><span className="badge b-info">GA</span><span className="badge b-info">SC</span></div>
        </section>
        <section className="clay pad stack">
          <h2>Why per-test pricing is flagged</h2>
          <p className="muted">Per-use prices between parties that refer to each other carry extra legal risk. Plumbline defaults to fixed or block pricing and holds per-test rates until counsel approves them.</p>
        </section>
      </div>
      <Modal open={open} title="Add a service" onClose={() => setOpen(false)} footer={<>
        <button className="btn" onClick={() => setOpen(false)}>Cancel</button>
        <button className="btn btn-primary" onClick={() => { setOpen(false); toast("Service submitted for fair market value review", "info"); }}>Submit for review</button>
      </>}>
        <label className="field"><span>Service</span><select className="select"><option>VEMP</option><option>ECochG</option><option>Video head impulse test</option></select></label>
        <label className="field"><span>Pricing model</span><select className="select"><option>Monthly block</option><option>Fixed monthly service fee</option><option>Per test (needs legal review)</option></select></label>
        <label className="field"><span>Price</span><input className="input" placeholder="$0.00" /></label>
      </Modal>
    </>
  );
}
