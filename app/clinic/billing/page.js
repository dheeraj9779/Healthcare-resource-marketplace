"use client";
import { useState } from "react";
import { Badge, Modal, Stat, Top } from "@/components/Ui";
import { useDemo } from "@/lib/store";

export default function Billing() {
  const { data, payInvoice } = useDemo();
  const [pay, setPay] = useState(null);
  const open = data.invoices.filter((i) => i.status === "Open");
  return (
    <>
      <Top title="Billing" sub="One monthly invoice covers your providers and your Plumbline subscription." />
      <div className="grid g3">
        <Stat label="Amount due" value={open.length ? open[0].total : "$0"} note={open.length ? `Due ${open[0].due}` : "Nothing due"} />
        <Stat label="Subscription" value="Practice plan" note="Up to 3 sites and 20 users" />
        <Stat label="Payment method" value="ACH" note="Business checking ending in ••48" />
      </div>
      <section className="clay pad" style={{ marginTop: 16 }}>
        <h2>Invoices</h2>
        <table className="ctable">
          <thead><tr><th>Invoice</th><th>Period</th><th>Includes</th><th>Total</th><th>Due</th><th>Status</th><th></th></tr></thead>
          <tbody>
            {data.invoices.map((i) => (
              <tr key={i.id}><td><strong>{i.id}</strong></td><td>{i.period}</td><td className="muted">{i.lines}</td><td><strong>{i.total}</strong></td><td>{i.due}</td><td><Badge s={[i.status, i.status === "Paid" ? "b-ok" : "b-wait"]} /></td>
                <td>{i.status === "Open" ? <button className="btn btn-small btn-primary" onClick={() => setPay(i)}>Pay now</button> : <button className="btn btn-small">Download</button>}</td></tr>
            ))}
          </tbody>
        </table>
      </section>
      <Modal open={!!pay} title={pay ? `Pay ${pay.id}` : ""} onClose={() => setPay(null)} footer={<>
        <button className="btn" onClick={() => setPay(null)}>Cancel</button>
        <button className="btn btn-primary" onClick={() => { payInvoice(pay.id); setPay(null); }}>Pay {pay?.total}</button>
      </>}>
        {pay && <dl className="kv"><dt>Invoice</dt><dd>{pay.id}, {pay.period}</dd><dt>Amount</dt><dd>{pay.total}</dd><dt>From</dt><dd>Business checking ending in ••48 (ACH)</dd><dt>Arrives</dt><dd>1 to 2 business days</dd></dl>}
      </Modal>
    </>
  );
}
