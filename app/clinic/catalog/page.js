"use client";
import { useState } from "react";
import Link from "next/link";
import { Badge, Modal, Top } from "@/components/Ui";
import { useDemo } from "@/lib/store";

const PROVIDERS = [
  { name: "Northside Balance Diagnostics", kind: "Balance center and mobile days", tests: ["VNG", "Rotary chair", "vHIT", "Posturography"], next: "Fri 22 Jan", states: ["GA", "SC"], rating: "Average turnaround 3.8 days", about: "Balance center in the city with two mobile vans. Five technicians and two interpreting audiologists." },
  { name: "Peachtree Vestibular Mobile", kind: "Mobile testing in your office", tests: ["VNG", "vHIT", "VEMP"], next: "Mon 25 Jan", states: ["GA"], rating: "Average turnaround 4.5 days", about: "Brings equipment and a technician to your office on booked days." },
  { name: "Coastal Hearing and Balance Group", kind: "Technician days only", tests: ["VNG", "ECochG"], next: "Wed 27 Jan", states: ["GA", "FL"], rating: "New on Plumbline", about: "Supplies trained technicians to clinics that already own equipment." },
  { name: "Lowcountry Vestibular Lab", kind: "Balance center", tests: ["VNG", "Rotary chair", "Posturography"], next: "Tue 26 Jan", states: ["SC"], rating: "Average turnaround 4.1 days", about: "Full balance lab accepting referrals under contract." },
];

export default function Catalog() {
  const { data, requestContract } = useDemo();
  const [test, setTest] = useState("All tests");
  const [state, setState] = useState("All states");
  const [view, setView] = useState(null);
  const contractOf = (n) => data.contracts.find((c) => c.with === n);
  const list = PROVIDERS.filter((p) => (test === "All tests" || p.tests.includes(test)) && (state === "All states" || p.states.includes(state)));
  return (
    <>
      <Top title="Find providers" sub="Every provider has passed business verification and exclusion screening.">
        <select className="select" style={{ width: 170 }} value={test} onChange={(e) => setTest(e.target.value)} aria-label="Test"><option>All tests</option><option>VNG</option><option>Rotary chair</option><option>vHIT</option><option>Posturography</option></select>
        <select className="select" style={{ width: 150 }} value={state} onChange={(e) => setState(e.target.value)} aria-label="State"><option>All states</option><option>GA</option><option>SC</option><option>FL</option></select>
      </Top>
      <p className="faint" style={{ marginBottom: 12 }}>{list.length} provider{list.length === 1 ? "" : "s"}</p>
      <div className="grid g2">
        {list.map((p) => {
          const c = contractOf(p.name);
          const s = !c ? ["Not contracted", "b-idle"] : c.status === "Active" ? ["Contract active", "b-ok"] : ["Contract waiting for signature", "b-wait"];
          return (
            <article key={p.name} className="clay pad stack">
              <div className="row between"><Badge s={s} /><span className="faint">{p.states.join(", ")}</span></div>
              <h2>{p.name}</h2>
              <p className="muted">{p.kind}. {p.rating}.</p>
              <div className="row wrap" style={{ gap: 6 }}>{p.tests.map((t) => <span key={t} className="badge b-idle">{t}</span>)}</div>
              <p className="faint">Next open day: <strong style={{ color: "var(--ink)" }}>{p.next}</strong></p>
              <div className="row">
                {c?.status === "Active" ? <Link href="/clinic/orders/new/" className="btn btn-primary btn-small">Order from this provider</Link>
                  : c ? <Link href="/clinic/contracts/" className="btn btn-small">Go to contract</Link>
                  : <button className="btn btn-lilac btn-small" onClick={() => requestContract(p.name)}>Request a contract</button>}
                <button className="btn btn-small" onClick={() => setView(p)}>Details</button>
              </div>
            </article>
          );
        })}
      </div>
      <Modal open={!!view} title={view?.name} onClose={() => setView(null)} footer={<button className="btn" onClick={() => setView(null)}>Close</button>}>
        {view && (<>
          <p>{view.about}</p>
          <dl className="kv">
            <dt>Tests</dt><dd>{view.tests.join(", ")}</dd>
            <dt>States served</dt><dd>{view.states.join(", ")}</dd>
            <dt>Next open day</dt><dd>{view.next}</dd>
            <dt>Turnaround</dt><dd>{view.rating}</dd>
          </dl>
          <div className="well" style={{ padding: 14 }}>
            <p className="check"><span className="ic">✓</span>Business verified</p>
            <p className="check" style={{ marginTop: 6 }}><span className="ic">✓</span>OIG and SAM exclusion screening passed this month</p>
            <p className="check" style={{ marginTop: 6 }}><span className="ic">✓</span>Liability insurance on file</p>
            <p className="check" style={{ marginTop: 6 }}><span className="ic">✓</span>Pricing approved as fair market value</p>
          </div>
        </>)}
      </Modal>
    </>
  );
}
