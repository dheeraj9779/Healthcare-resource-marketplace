"use client";
import Link from "next/link";
import { Badge, Stat, Top } from "@/components/Ui";
import { useDemo } from "@/lib/store";

export default function Ops() {
  const { data } = useDemo();
  const waiting = data.orgQueue.filter((o) => o.status === "Waiting");
  const alerts = data.screening.filter((s) => s.status === "Open");
  const blocked = data.audit.filter((a) => a.action.startsWith("Blocked")).length;
  return (
    <>
      <Top title="Operations overview" sub="Onboarding, screening and compliance across the platform." />
      <div className="grid g4">
        <Stat label="Organizations waiting" value={waiting.length} note="For approval" />
        <Stat label="Open screening alerts" value={alerts.length} note="Monthly re-screen ran today" />
        <Stat label="Orders in progress" value={data.orders.filter((o) => o.step < 8).length} note="Across all clinics" />
        <Stat label="Actions blocked by rules" value={blocked + 8} note="This week" />
      </div>
      <div className="grid g2" style={{ marginTop: 16 }}>
        <section className="clay pad">
          <div className="row between"><h2>Waiting for approval</h2><Link className="link" href="/ops/organizations/">Review</Link></div>
          <table className="ctable"><tbody>{data.orgQueue.map((o) => <tr key={o.id}><td><strong>{o.name}</strong><p className="faint">{o.type}, {o.state}</p></td><td><Badge s={[o.status, o.status === "Approved" ? "b-ok" : o.status === "Rejected" ? "b-idle" : "b-wait"]} /></td></tr>)}</tbody></table>
        </section>
        <section className="clay pad">
          <div className="row between"><h2>Screening alerts</h2><Link className="link" href="/ops/screening/">Review</Link></div>
          <table className="ctable"><tbody>{data.screening.map((s) => <tr key={s.id}><td><strong>{s.who}</strong><p className="faint">{s.what}</p></td><td><Badge s={[s.status, s.status === "Open" ? "b-block" : "b-ok"]} /></td></tr>)}</tbody></table>
        </section>
      </div>
      <section className="clay pad" style={{ marginTop: 16 }}>
        <div className="row between"><h2>Latest activity</h2><Link className="link" href="/ops/audit/">Full audit log</Link></div>
        <table className="ctable"><tbody>{data.audit.slice(0, 6).map((a, i) => <tr key={i}><td>{a.at}</td><td>{a.action}</td><td className="faint">{a.actor}</td></tr>)}</tbody></table>
      </section>
    </>
  );
}
