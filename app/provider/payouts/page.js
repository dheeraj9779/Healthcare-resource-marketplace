"use client";
import { Badge, Stat, Top } from "@/components/Ui";

const payouts = [
  { period: "1 to 15 Jan 2027", to: "Northside Balance Diagnostics", amount: "$18,400", status: ["Scheduled", "b-info"] },
  { period: "1 to 15 Jan 2027", to: "Technician 1 (subprovider)", amount: "$2,100", status: ["Scheduled", "b-info"] },
  { period: "1 to 15 Jan 2027", to: "Interpreter 1 (subprovider)", amount: "$1,450", status: ["Scheduled", "b-info"] },
  { period: "16 to 31 Dec 2026", to: "Northside Balance Diagnostics", amount: "$16,950", status: ["Paid", "b-ok"] },
  { period: "16 to 31 Dec 2026", to: "Technician 1 (subprovider)", amount: "$1,980", status: ["Paid", "b-ok"] },
];

export default function Payouts() {
  return (
    <>
      <Top title="Payouts" sub="Clinic payments are split automatically between you and your subproviders." />
      <div className="grid g3">
        <Stat label="Paid this year" value="$34,930" />
        <Stat label="Scheduled" value="$21,950" note="Arrives 16 Jan 2027 by ACH" />
        <Stat label="Payout account" value="Verified" note="Bank account ending in ••12" />
      </div>
      <section className="clay pad" style={{ marginTop: 16 }}>
        <h2>How January's split works</h2>
        <p className="muted" style={{ margin: "6px 0 12px" }}>Midtown ENT's monthly block fee of $9,600 for VNG days</p>
        <div className="bar" aria-hidden="true"><span style={{ width: "100%", background: "linear-gradient(90deg, var(--accent) 0 72%, #7fc4b8 72% 86%, #b9ddd6 86% 94%, #d9dde4 94%)" }} /></div>
        <div className="row wrap" style={{ marginTop: 10, gap: 18 }}>
          <span className="faint">Northside 72%</span><span className="faint">Technician 14%</span><span className="faint">Interpreter 8%</span><span className="faint">Plumbline fee 6%</span>
        </div>
      </section>
      <section className="clay pad" style={{ marginTop: 16 }}>
        <h2>Payout history</h2>
        <table className="ctable">
          <thead><tr><th>Period</th><th>Paid to</th><th>Amount</th><th>Status</th></tr></thead>
          <tbody>{payouts.map((p, i) => <tr key={i}><td>{p.period}</td><td>{p.to}</td><td><strong>{p.amount}</strong></td><td><Badge s={p.status} /></td></tr>)}</tbody>
        </table>
      </section>
    </>
  );
}
