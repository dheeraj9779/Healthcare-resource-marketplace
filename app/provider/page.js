"use client";
import { useState } from "react";
import { Badge, Empty, Modal, Stat, Tabs, Top } from "@/components/Ui";
import { useDemo } from "@/lib/store";
import { PROVIDER } from "@/lib/seed";

const days = ["Mon 18", "Tue 19", "Wed 20", "Thu 21", "Fri 22"];
const TONE = { Offered: "b-wait", Accepted: "b-ok", "In progress": "b-info", Completed: "b-idle", Declined: "b-idle" };

export default function ProviderHome() {
  const { data, acceptJob, declineJob } = useDemo();
  const [tab, setTab] = useState("open");
  const [acc, setAcc] = useState(null);
  const [tech, setTech] = useState("Technician 1");
  const [eq, setEq] = useState("");
  const jobs = data.jobs.map((j) => ({ ...j, o: data.orders.find((o) => o.id === j.orderId) })).filter((j) => j.o && j.o.provider === PROVIDER);
  const offered = jobs.filter((j) => j.status === "Offered");
  const shown = tab === "open" ? jobs.filter((j) => j.status === "Offered" || j.status === "Accepted" || j.status === "In progress") : jobs.filter((j) => j.status === "Completed" || j.status === "Declined");
  const usable = data.equipment.filter((e) => e.state !== "overdue");
  const techs = data.team.filter((t) => t.role.includes("technician"));
  const load = (name, i) => {
    const j = jobs.find((x) => x.tech === name && x.status !== "Declined" && ((i === 1 && x.when.startsWith("Today")) || x.when.startsWith(["Mon", "Tue", "Wed", "Thu", "Fri"][i] + " " + days[i].split(" ")[1])));
    return j ? `${j.o.test}, ${j.o.clinic.split(" ")[0]}` : (name === "Technician 2" && i === 0) || (name === "Technician 3" && i % 2 === 0) ? "" : "Open";
  };
  return (
    <>
      <Top title="Jobs and schedule" sub={offered.length ? `${offered.length} job${offered.length > 1 ? "s are" : " is"} waiting for you to accept.` : "No new jobs waiting."} />
      <div className="grid g4">
        <Stat label="Jobs this week" value={jobs.filter((j) => j.status !== "Declined").length + 8} note={`${jobs.filter((j) => j.status === "Accepted").length + 6} accepted`} />
        <Stat label="Technician days used" value="78%" note="Of days you made available" />
        <Stat label="Clinics served" value="6" note="2 new this month" />
        <Stat label="Next payout" value="$18,400" note="16 Jan 2027 by ACH" />
      </div>
      <section className="clay pad" style={{ marginTop: 16 }}>
        <h2 style={{ marginBottom: 8 }}>Job inbox</h2>
        <Tabs value={tab} onChange={setTab} items={[["open", "Open", jobs.filter((j) => ["Offered", "Accepted", "In progress"].includes(j.status)).length], ["done", "Completed and declined"]]} />
        {shown.length === 0 ? <Empty title="Nothing here" /> : (
          <table className="ctable">
            <thead><tr><th>Job</th><th>Clinic</th><th>Test</th><th>When</th><th>Technician</th><th>Status</th><th></th></tr></thead>
            <tbody>
              {shown.map((j) => (
                <tr key={j.id}><td><strong>{j.id}</strong><p className="faint">{j.orderId}</p></td><td>{j.o.clinic}</td><td>{j.o.test}</td><td>{j.when}</td><td>{j.tech || <span className="faint">Not assigned</span>}</td><td><Badge s={[j.status, TONE[j.status]]} /></td>
                  <td>{j.status === "Offered" ? <div className="row"><button className="btn btn-small btn-primary" onClick={() => { setAcc(j); setEq(usable[0].name); }}>Accept</button><button className="btn btn-small" onClick={() => declineJob(j.id)}>Decline</button></div> : null}</td></tr>
              ))}
            </tbody>
          </table>
        )}
      </section>
      <section className="clay pad" style={{ marginTop: 16 }}>
        <div className="row between"><h2>This week</h2><span className="faint">18 to 22 January 2027</span></div>
        <div style={{ overflowX: "auto" }}>
          <table className="ctable" style={{ minWidth: 720 }}>
            <thead><tr><th>Technician</th>{days.map((d) => <th key={d}>{d}</th>)}</tr></thead>
            <tbody>
              {techs.map((t) => (
                <tr key={t.name}><td><strong>{t.name}</strong></td>
                  {days.map((_, i) => { const l = load(t.name, i); return <td key={i}>{l === "" ? <span className="faint">Off</span> : l === "Open" ? <span className="badge b-idle">Open</span> : <span className="badge b-info">{l}</span>}</td>; })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
      <Modal open={!!acc} title={acc ? `Accept ${acc.id}` : ""} onClose={() => setAcc(null)} footer={<>
        <button className="btn" onClick={() => setAcc(null)}>Cancel</button>
        <button className="btn btn-primary" onClick={() => { acceptJob(acc.id, tech, eq); setAcc(null); }}>Accept and assign</button>
      </>}>
        {acc && (<>
          <dl className="kv"><dt>Clinic</dt><dd>{acc.o.clinic}</dd><dt>Test</dt><dd>{acc.o.test}</dd><dt>When</dt><dd>{acc.when}</dd><dt>Contract</dt><dd>Active, monthly block (approved pricing)</dd></dl>
          <label className="field"><span>Technician</span><select className="select" value={tech} onChange={(e) => setTech(e.target.value)}>{techs.map((t) => <option key={t.name}>{t.name}</option>)}</select></label>
          <label className="field"><span>Equipment</span><select className="select" value={eq} onChange={(e) => setEq(e.target.value)}>{usable.map((e) => <option key={e.id}>{e.name}</option>)}</select></label>
          <p className="check"><span className="ic">✓</span>{tech} is licensed in Georgia</p>
          <p className="faint">Equipment past its calibration date can't be selected.</p>
        </>)}
      </Modal>
    </>
  );
}
