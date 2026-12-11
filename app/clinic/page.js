"use client";
import Link from "next/link";
import { Badge, Journey, Stat, Top } from "@/components/Ui";
import { statusOf, useDemo } from "@/lib/store";
import { CLINIC } from "@/lib/seed";

export default function ClinicHome() {
  const { data } = useDemo();
  const mine = data.orders.filter((o) => o.clinic === CLINIC);
  const open = mine.filter((o) => o.step < 8);
  const ready = mine.filter((o) => o.step === 8 && !o.acked);
  const auth = mine.filter((o) => o.priorAuth === "required" && o.step <= 1);
  const active = mine.find((o) => o.step >= 3 && o.step < 8) || mine[0];
  const contractsToSign = data.contracts.filter((c) => c.status === "Waiting for signature");
  const todo = [
    ...auth.map((o) => ({ s: ["Prior auth needed", "b-block"], t: `${o.id} for ${o.patient}. Submit the request on the payer portal, then add the authorization number.`, h: `/clinic/orders/view/?id=${o.id}`, cta: "Add number" })),
    ...ready.map((o) => ({ s: ["Report ready", "b-ok"], t: `${o.test} for ${o.patient} (${o.id}) is signed and filed to your EHR.`, h: "/clinic/reports/", cta: "View report" })),
    ...contractsToSign.map((c) => ({ s: ["Contract to sign", "b-info"], t: `Your agreement with ${c.with} is ready.`, h: "/clinic/contracts/", cta: "Review and sign" })),
  ];
  return (
    <>
      <Top title="Good morning, Midtown ENT" sub={todo.length ? `${todo.length} item${todo.length > 1 ? "s need" : " needs"} your attention.` : "Nothing needs your attention right now."}>
        <Link href="/clinic/orders/new/" className="btn btn-primary">New order</Link>
      </Top>

      <div className="grid g4">
        <Stat label="Open orders" value={open.length} note={`${open.filter((o) => o.step === 3).length} scheduled`} />
        <Stat label="Reports to review" value={ready.length} note="Signed, not yet acknowledged" />
        <Stat label="Average turnaround" value="4.2 days" note="Order to signed report" />
        <Stat label="Patients kept in-house" value={31 + mine.filter((o) => o.source === "Portal" && o.created.startsWith("Today")).length} note="Since you joined" />
      </div>

      <div className="grid g3" style={{ marginTop: 16 }}>
        {active && (
          <section className="clay pad span2">
            <div className="row between">
              <div><h2>{active.test} for {active.patient}</h2><p className="faint">{active.id} with {active.provider}</p></div>
              <Badge s={statusOf(active)} />
            </div>
            <div style={{ marginTop: 18 }}><Journey at={active.step} /></div>
            <div className="grid g3" style={{ gap: 12, marginTop: 18 }}>
              <div className="well" style={{ padding: 12 }}><p className="faint">Appointment</p><p><strong>{active.date}</strong></p></div>
              <div className="well" style={{ padding: 12 }}><p className="faint">Ordered</p><p><strong>{active.created}</strong></p></div>
              <div className="well" style={{ padding: 12 }}><p className="faint">Source</p><p><strong>{active.source}</strong></p></div>
            </div>
            <div className="row" style={{ marginTop: 16 }}><Link href={`/clinic/orders/view/?id=${active.id}`} className="btn btn-small">Open order</Link></div>
          </section>
        )}
        <section className="clay pad stack">
          <h2>Needs your attention</h2>
          {todo.length === 0 && <p className="muted">You're all caught up.</p>}
          {todo.slice(0, 4).map((x, i) => (
            <div key={i} className="well" style={{ padding: 14 }}>
              <Badge s={x.s} />
              <p style={{ marginTop: 8 }}>{x.t}</p>
              <Link href={x.h} className="link" style={{ display: "inline-block", marginTop: 6 }}>{x.cta}</Link>
            </div>
          ))}
        </section>
      </div>

      <section className="clay pad" style={{ marginTop: 16 }}>
        <div className="row between"><h2>Recent orders</h2><Link href="/clinic/orders/" className="link">See all orders</Link></div>
        <table className="ctable">
          <thead><tr><th>Order</th><th>Patient</th><th>Test</th><th>Provider</th><th>Appointment</th><th>Status</th></tr></thead>
          <tbody>
            {mine.slice(0, 5).map((o) => (
              <tr key={o.id}><td><Link className="link" href={`/clinic/orders/view/?id=${o.id}`}>{o.id}</Link></td><td>{o.patient}</td><td>{o.test}</td><td>{o.provider}</td><td>{o.date}</td><td><Badge s={statusOf(o)} /></td></tr>
            ))}
          </tbody>
        </table>
      </section>
    </>
  );
}
