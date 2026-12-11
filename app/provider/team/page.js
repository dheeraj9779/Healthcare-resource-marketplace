"use client";
import { useState } from "react";
import { Badge, Modal, Top } from "@/components/Ui";
import { useDemo } from "@/lib/store";

const TONE = { ok: ["Verified", "b-ok"], soon: ["Renew soon", "b-wait"], pending: ["Verification pending", "b-info"] };

export default function Team() {
  const { data, inviteTeam } = useDemo();
  const [open, setOpen] = useState(false);
  const [m, setM] = useState({ name: "", role: "Vestibular technician", states: "GA" });
  return (
    <>
      <Top title="Team" sub="Technicians and interpreting clinicians who work under your organization.">
        <button className="btn btn-primary" onClick={() => setOpen(true)}>Invite team member</button>
      </Top>
      <section className="clay pad">
        <table className="ctable">
          <thead><tr><th>Name</th><th>Role</th><th>Licensed in</th><th>License</th><th>Screening</th><th>Status</th></tr></thead>
          <tbody>
            {data.team.map((t) => (
              <tr key={t.name}><td><strong>{t.name}</strong></td><td>{t.role}</td><td>{t.states}</td><td>{t.license}</td><td>{t.status === "pending" ? <span className="muted">Waiting</span> : "Passed this month"}</td><td><Badge s={TONE[t.status]} /></td></tr>
            ))}
          </tbody>
        </table>
      </section>
      <Modal open={open} title="Invite a team member" onClose={() => setOpen(false)} footer={<>
        <button className="btn" onClick={() => setOpen(false)}>Cancel</button>
        <button className="btn btn-primary" disabled={!m.name} style={{ opacity: m.name ? 1 : 0.5 }} onClick={() => { inviteTeam(m); setOpen(false); setM({ name: "", role: "Vestibular technician", states: "GA" }); }}>Send invitation</button>
      </>}>
        <label className="field"><span>Name</span><input className="input" value={m.name} onChange={(e) => setM({ ...m, name: e.target.value })} placeholder="For example, Technician 4" /></label>
        <label className="field"><span>Role</span><select className="select" value={m.role} onChange={(e) => setM({ ...m, role: e.target.value })}><option>Vestibular technician</option><option>Audiologist (interpreting)</option></select></label>
        <label className="field"><span>States</span><input className="input" value={m.states} onChange={(e) => setM({ ...m, states: e.target.value })} /></label>
        <p className="faint">They'll upload licenses and sign a subcontractor agreement and BAA. Licenses and exclusion lists are checked before their first job.</p>
      </Modal>
    </>
  );
}
