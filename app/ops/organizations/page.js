"use client";
import { useState } from "react";
import { Badge, Modal, Top } from "@/components/Ui";
import { useDemo } from "@/lib/store";

const CHECKS = [["business", "Business verified"], ["npi", "NPI matches the registry"], ["exclusion", "Not on OIG or SAM exclusion lists"], ["insurance", "Insurance certificate on file"], ["ownership", "Ownership and referral questionnaire complete"]];

export default function Orgs() {
  const { data, decideOrg } = useDemo();
  const [open, setOpen] = useState(null);
  return (
    <>
      <Top title="Organization approvals" sub="Organizations can't sign contracts until every check passes and someone approves them." />
      <div className="grid g3">
        {data.orgQueue.map((o) => {
          const fails = CHECKS.filter(([k]) => !o.checks[k]).length;
          return (
            <article key={o.id} className="clay pad stack">
              <div className="row between"><span className="faint">{o.type}, {o.state}</span><Badge s={[o.status, o.status === "Approved" ? "b-ok" : o.status === "Rejected" ? "b-idle" : "b-wait"]} /></div>
              <h2>{o.name}</h2>
              <p className={fails ? "" : "muted"} style={{ color: fails ? "var(--block)" : undefined }}>{fails ? `${fails} check${fails > 1 ? "s" : ""} not passed` : "All checks passed"}</p>
              <button className="btn btn-small" onClick={() => setOpen(o)}>Review</button>
            </article>
          );
        })}
      </div>
      <Modal open={!!open} title={open?.name} onClose={() => setOpen(null)} footer={open?.status === "Waiting" ? <>
        <button className="btn" onClick={() => { decideOrg(open.id, false); setOpen(null); }}>Reject</button>
        <button className="btn btn-primary" disabled={CHECKS.some(([k]) => !open.checks[k])} style={{ opacity: CHECKS.some(([k]) => !open.checks[k]) ? 0.5 : 1 }} onClick={() => { decideOrg(open.id, true); setOpen(null); }}>Approve</button>
      </> : <button className="btn" onClick={() => setOpen(null)}>Close</button>}>
        {open && (<>
          <dl className="kv"><dt>Type</dt><dd>{open.type}</dd><dt>State</dt><dd>{open.state}</dd><dt>Applied</dt><dd>This week</dd></dl>
          <div className="stack">{CHECKS.map(([k, label]) => <p key={k} className="check"><span className={`ic ${open.checks[k] ? "" : "no"}`}>{open.checks[k] ? "✓" : "!"}</span>{label}</p>)}</div>
          {CHECKS.some(([k]) => !open.checks[k]) && <p className="faint">Approve is available once every check passes. Ask the organization for the missing item, or reject the application.</p>}
        </>)}
      </Modal>
    </>
  );
}
