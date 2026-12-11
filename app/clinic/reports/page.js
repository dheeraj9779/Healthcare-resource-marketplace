"use client";
import { useState } from "react";
import { Badge, Empty, Modal, Top } from "@/components/Ui";
import ReportDoc from "@/components/ReportDoc";
import { useDemo } from "@/lib/store";
import { CLINIC } from "@/lib/seed";

export default function Reports() {
  const { data, ackReport } = useDemo();
  const [open, setOpen] = useState(null);
  const rows = data.orders.filter((o) => o.clinic === CLINIC && o.step === 8);
  return (
    <>
      <Top title="Reports" sub="Signed reports are also filed to your EHR automatically." />
      <section className="clay pad">
        {rows.length === 0 ? <Empty title="No reports yet">Reports appear here when interpreting clinicians sign them.</Empty> : (
          <table className="ctable">
            <thead><tr><th>Order</th><th>Patient</th><th>Test</th><th>Signed</th><th>Interpreter</th><th>EHR</th><th></th></tr></thead>
            <tbody>
              {rows.map((o) => (
                <tr key={o.id}><td><strong>{o.id}</strong></td><td>{o.patient}</td><td>{o.test}</td><td>{o.signed}</td><td>{o.interpreter}</td><td><Badge s={["Filed to EHR", "b-ok"]} /></td>
                  <td><div className="row"><button className="btn btn-small" onClick={() => setOpen(o)}>View</button>{o.acked ? <span className="faint">Acknowledged</span> : <button className="btn btn-small btn-primary" onClick={() => ackReport(o.id)}>Acknowledge</button>}</div></td></tr>
              ))}
            </tbody>
          </table>
        )}
      </section>
      <Modal open={!!open} title={open ? `Report for ${open.id}` : ""} onClose={() => setOpen(null)} wide footer={<>
        <button className="btn" onClick={() => window.print()}>Print</button>
        {open && !open.acked && <button className="btn btn-primary" onClick={() => { ackReport(open.id); setOpen(null); }}>Acknowledge</button>}
      </>}>
        {open && <ReportDoc o={open} />}
      </Modal>
    </>
  );
}
