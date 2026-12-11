"use client";
import { Badge, Top } from "@/components/Ui";
import { useDemo } from "@/lib/store";

export default function Screening() {
  const { data, resolveScreening } = useDemo();
  return (
    <>
      <Top title="Screening" sub="Everyone is checked against the OIG and SAM exclusion lists at onboarding and every month. License and insurance expiry dates are tracked too." />
      <section className="clay pad">
        <table className="ctable">
          <thead><tr><th>Who</th><th>Alert</th><th>Raised</th><th>Status</th><th></th></tr></thead>
          <tbody>
            {data.screening.map((s) => (
              <tr key={s.id}><td><strong>{s.who}</strong></td><td>{s.what}</td><td>{s.when}</td><td><Badge s={[s.status, s.status === "Open" ? "b-block" : s.status === "Confirmed, access suspended" ? "b-idle" : "b-ok"]} /></td>
                <td>{s.status === "Open" && <div className="row"><button className="btn btn-small" onClick={() => resolveScreening(s.id, "Cleared")}>Clear</button>{s.what.includes("exclusion") && <button className="btn btn-small btn-primary" style={{ background: "var(--block)", borderColor: "var(--block)" }} onClick={() => resolveScreening(s.id, "Confirmed, access suspended")}>Confirm and suspend</button>}</div>}</td></tr>
            ))}
          </tbody>
        </table>
      </section>
      <section className="clay pad" style={{ marginTop: 16 }}>
        <h2>Schedule</h2>
        <dl className="kv" style={{ marginTop: 10 }}><dt>Last full re-screen</dt><dd>Today, 07:00. 212 people and 48 organizations checked.</dd><dt>Next re-screen</dt><dd>1 February 2027</dd><dt>Sources</dt><dd>OIG exclusion list (monthly file), SAM.gov exclusions, state Medicaid lists</dd></dl>
      </section>
    </>
  );
}
