"use client";
import { useState } from "react";
import { Badge, Modal, Tabs, Top } from "@/components/Ui";
import { useDemo } from "@/lib/store";

export default function Settings() {
  const { data, inviteUser, toast } = useDemo();
  const [tab, setTab] = useState("users");
  const [open, setOpen] = useState(false);
  const [u, setU] = useState({ name: "", email: "", role: "Clinician" });
  return (
    <>
      <Top title="Settings" sub="Manage who can use Plumbline and how it connects to your systems." />
      <Tabs value={tab} onChange={setTab} items={[["users", "Users and roles"], ["ehr", "EHR connection"], ["practice", "Practice details"]]} />
      {tab === "users" && (
        <section className="clay pad">
          <div className="row between"><h2>Users</h2><button className="btn btn-primary btn-small" onClick={() => setOpen(true)}>Invite user</button></div>
          <table className="ctable">
            <thead><tr><th>Name</th><th>Email</th><th>Role</th><th>Sign-in</th><th>Status</th></tr></thead>
            <tbody>{data.users.map((x) => <tr key={x.email}><td><strong>{x.name}</strong></td><td>{x.email}</td><td>{x.role}</td><td className="muted">Single sign-on with MFA</td><td><Badge s={[x.status, x.status === "Active" ? "b-ok" : "b-wait"]} /></td></tr>)}</tbody>
          </table>
        </section>
      )}
      {tab === "ehr" && (
        <div className="grid g2">
          <section className="clay pad stack">
            <div className="row between"><h2>Orders and results interface</h2><Badge s={["Connected", "b-ok"]} /></div>
            <dl className="kv"><dt>EHR</dt><dd>Sample EHR (HL7 v2 over VPN)</dd><dt>Orders in</dt><dd>Last message 08:40 today</dd><dt>Results out</dt><dd>Last report filed yesterday</dd><dt>Messages this month</dt><dd>186 sent, 0 failed</dd></dl>
            <button className="btn btn-small" onClick={() => toast("Test message sent and acknowledged by the EHR")}>Send a test message</button>
          </section>
          <section className="clay pad stack">
            <h2>Open Plumbline inside the EHR</h2>
            <p className="muted">Clinicians can open orders and reports from the patient's chart once SMART on FHIR launch is switched on for your EHR.</p>
            <button className="btn btn-small" onClick={() => toast("Request sent to your EHR administrator", "info")}>Request setup</button>
          </section>
        </div>
      )}
      {tab === "practice" && (
        <section className="clay pad-lg stack" style={{ maxWidth: 640 }}>
          <label className="field"><span>Practice name</span><input className="input" defaultValue="Midtown ENT Associates" /></label>
          <label className="field"><span>Main site address</span><input className="input" defaultValue="100 Example Avenue, Atlanta, GA" /></label>
          <label className="field"><span>Billing contact email</span><input className="input" defaultValue="billing@midtown-ent.example" /></label>
          <div><button className="btn btn-primary" onClick={() => toast("Practice details saved")}>Save changes</button></div>
        </section>
      )}
      <Modal open={open} title="Invite a user" onClose={() => setOpen(false)} footer={<>
        <button className="btn" onClick={() => setOpen(false)}>Cancel</button>
        <button className="btn btn-primary" disabled={!u.email} style={{ opacity: u.email ? 1 : 0.5 }} onClick={() => { inviteUser({ ...u, name: u.name || u.email.split("@")[0] }); setOpen(false); setU({ name: "", email: "", role: "Clinician" }); }}>Send invitation</button>
      </>}>
        <label className="field"><span>Name</span><input className="input" value={u.name} onChange={(e) => setU({ ...u, name: e.target.value })} /></label>
        <label className="field"><span>Work email</span><input className="input" type="email" value={u.email} onChange={(e) => setU({ ...u, email: e.target.value })} /></label>
        <label className="field"><span>Role</span><select className="select" value={u.role} onChange={(e) => setU({ ...u, role: e.target.value })}><option>Admin</option><option>Clinician</option><option>Front desk</option></select></label>
        <p className="faint">Clinicians can order and view reports. Front desk can schedule and track orders. Admins also manage users, contracts and billing.</p>
      </Modal>
    </>
  );
}
