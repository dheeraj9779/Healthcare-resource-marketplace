"use client";
import { useState } from "react";
import { Badge, Modal, Top } from "@/components/Ui";
import { useDemo } from "@/lib/store";

const TONE = { ok: ["Calibrated", "b-ok"], soon: ["Due soon", "b-wait"], overdue: ["Overdue, can't be booked", "b-block"] };

export default function Equipment() {
  const { data, logMaintenance } = useDemo();
  const [open, setOpen] = useState(null);
  const [note, setNote] = useState("");
  const [cal, setCal] = useState(true);
  return (
    <>
      <Top title="Equipment" sub="Jobs can't be booked on equipment that is past its calibration date." />
      <div className="grid g2">
        {data.equipment.map((e) => (
          <article key={e.id} className="clay pad stack">
            <div className="row between"><h2>{e.name}</h2><Badge s={TONE[e.state]} /></div>
            <p className="muted">{e.where}</p>
            <dl className="kv"><dt>Calibration due</dt><dd><strong>{e.due}</strong></dd><dt>Latest entry</dt><dd>{e.log[0]}</dd></dl>
            <div className="row"><button className="btn btn-small btn-primary" onClick={() => { setOpen(e); setNote(""); setCal(e.state !== "ok"); }}>Log maintenance</button></div>
          </article>
        ))}
      </div>
      <Modal open={!!open} title={open ? `Log maintenance: ${open.name}` : ""} onClose={() => setOpen(null)} footer={<>
        <button className="btn" onClick={() => setOpen(null)}>Cancel</button>
        <button className="btn btn-primary" onClick={() => { logMaintenance(open.id, note || (cal ? "Calibrated today" : "Maintenance today"), cal); setOpen(null); }}>Save</button>
      </>}>
        {open && (<>
          <label className="field"><span>What was done</span><input className="input" value={note} onChange={(e) => setNote(e.target.value)} placeholder="Calibrated by manufacturer service" /></label>
          <label className="check" style={{ cursor: "pointer" }}><input type="checkbox" checked={cal} onChange={(e) => setCal(e.target.checked)} style={{ accentColor: "var(--accent)" }} />This was a calibration (resets the due date)</label>
          <label className="field"><span>Certificate</span><input className="input" type="file" /></label>
          <h3>History</h3>
          {open.log.map((l, i) => <p key={i} className="faint">{l}</p>)}
        </>)}
      </Modal>
    </>
  );
}
