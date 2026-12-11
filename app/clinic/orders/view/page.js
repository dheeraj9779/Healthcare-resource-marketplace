"use client";
import Link from "next/link";
import { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Badge, Empty, Journey, Modal, Top } from "@/components/Ui";
import ReportDoc from "@/components/ReportDoc";
import { statusOf, useDemo } from "@/lib/store";

function OrderView() {
  const id = useSearchParams().get("id");
  const { data, addAuth, cancelOrder } = useDemo();
  const [authOpen, setAuthOpen] = useState(false);
  const [reportOpen, setReportOpen] = useState(false);
  const [cancelOpen, setCancelOpen] = useState(false);
  const [num, setNum] = useState("");
  const o = data.orders.find((x) => x.id === id);
  if (!o) return <Empty title="Order not found">It may have been cancelled. <Link className="link" href="/clinic/orders/">Back to orders</Link></Empty>;
  const job = data.jobs.find((j) => j.orderId === o.id && j.status !== "Declined");
  const needsAuth = o.priorAuth === "required" && o.step <= 1;
  const events = data.audit.filter((a) => a.action.includes(o.id)).slice().reverse();

  return (
    <>
      <p className="faint" style={{ marginBottom: 8 }}><Link className="link" href="/clinic/orders/">Orders</Link> / {o.id}</p>
      <Top title={o.test} sub={`${o.id} for ${o.patient}, ordered ${o.created}`}>
        <Badge s={statusOf(o)} />
        {o.step < 4 && <button className="btn btn-small" onClick={() => setCancelOpen(true)}>Cancel order</button>}
      </Top>
      {needsAuth && (
        <div className="clay pad row between wrap" style={{ marginBottom: 16, borderColor: "#f2c4c7", background: "var(--block-bg)" }}>
          <p><strong>Prior authorization needed.</strong> Submit the request on the payer portal, then add the authorization number here.</p>
          <button className="btn btn-primary" onClick={() => setAuthOpen(true)}>Add authorization number</button>
        </div>
      )}
      <section className="clay pad-lg"><Journey at={o.step} /></section>

      <div className="grid g3" style={{ marginTop: 16 }}>
        <section className="clay pad stack">
          <h2>Coverage</h2>
          <p className="check"><span className="ic">✓</span>Eligibility active</p>
          <p className={`check`}><span className={`ic ${needsAuth ? "no" : ""}`}>{needsAuth ? "!" : "✓"}</span>
            {o.priorAuth === "required" ? (needsAuth ? "Prior authorization waiting" : "") : o.priorAuth === "approved" ? `Authorized, ${o.authNo}` : "No prior authorization needed"}
          </p>
        </section>
        <section className="clay pad stack">
          <h2>Appointment</h2>
          {job && o.step >= 3 ? (<>
            <p><strong>{o.date}</strong></p>
            <p className="muted">{o.provider}</p>
            <p className="muted">{job.tech} with {job.equipment}</p>
            <p className="faint">Reminders go to the patient 48 and 24 hours before.</p>
          </>) : <p className="muted">{o.step === 2 ? `Waiting for ${o.provider} to accept and book a technician.` : "Booked once coverage is confirmed."}</p>}
        </section>
        <section className="clay pad stack">
          <h2>Report</h2>
          {o.step === 8 ? (<>
            <p className="muted">Signed by {o.interpreter} on {o.signed}. Filed to your EHR.</p>
            <button className="btn btn-primary" onClick={() => setReportOpen(true)}>View report</button>
          </>) : <p className="muted">Appears here and in your EHR as soon as the interpreting clinician signs it.</p>}
        </section>
      </div>

      <section className="clay pad" style={{ marginTop: 16 }}>
        <h2>Activity</h2>
        <table className="ctable">
          <tbody>
            <tr><td>{o.created}</td><td>Order received from {o.source === "EHR" ? "the EHR" : "the portal"}</td><td className="faint">{o.source === "EHR" ? "Interface" : "Practice admin"}</td></tr>
            {o.step >= 1 && <tr><td>{o.created}</td><td>Eligibility check passed</td><td className="faint">Clearinghouse</td></tr>}
            {events.map((e, i) => <tr key={i}><td>{e.at}</td><td>{e.action}</td><td className="faint">{e.actor}</td></tr>)}
          </tbody>
        </table>
      </section>

      <Modal open={authOpen} title="Add prior authorization" onClose={() => setAuthOpen(false)} footer={<>
        <button className="btn" onClick={() => setAuthOpen(false)}>Cancel</button>
        <button className="btn btn-primary" disabled={!num} style={{ opacity: num ? 1 : 0.5 }} onClick={() => { addAuth(o.id, num); setAuthOpen(false); }}>Save and send to provider</button>
      </>}>
        <p className="muted">Enter the number the payer gave you. The order then goes to {o.provider}.</p>
        <label className="field"><span>Authorization number</span><input className="input" value={num} onChange={(e) => setNum(e.target.value)} placeholder="For the demo, type anything" autoFocus /></label>
        <label className="field"><span>Valid until</span><input className="input" type="date" /></label>
      </Modal>
      <Modal open={reportOpen} title={`Report for ${o.id}`} onClose={() => setReportOpen(false)} wide footer={<button className="btn btn-primary" onClick={() => setReportOpen(false)}>Close</button>}>
        <ReportDoc o={o} />
      </Modal>
      <Modal open={cancelOpen} title={`Cancel ${o.id}?`} onClose={() => setCancelOpen(false)} footer={<>
        <button className="btn" onClick={() => setCancelOpen(false)}>Keep order</button>
        <Link href="/clinic/orders/" className="btn btn-primary" style={{ background: "var(--block)", borderColor: "var(--block)" }} onClick={() => cancelOrder(o.id)}>Cancel order</Link>
      </>}>
        <p>The provider is told straight away and any booked technician time is released.</p>
      </Modal>
    </>
  );
}
export default function Page() { return <Suspense><OrderView /></Suspense>; }
