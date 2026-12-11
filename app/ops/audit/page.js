"use client";
import { useState } from "react";
import { Top } from "@/components/Ui";
import { useDemo } from "@/lib/store";

export default function Audit() {
  const { data, toast } = useDemo();
  const [area, setArea] = useState("All areas");
  const [q, setQ] = useState("");
  const areas = ["All areas", ...Array.from(new Set(data.audit.map((a) => a.area)))];
  const rows = data.audit.filter((a) => (area === "All areas" || a.area === area) && (!q || `${a.action} ${a.actor}`.toLowerCase().includes(q.toLowerCase())));
  return (
    <>
      <Top title="Audit log" sub="Every action and every view of patient information is recorded and can't be edited.">
        <input className="input" style={{ width: 220 }} placeholder="Search the log" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search the log" />
        <select className="select" style={{ width: 170 }} value={area} onChange={(e) => setArea(e.target.value)} aria-label="Area">{areas.map((a) => <option key={a}>{a}</option>)}</select>
        <button className="btn" onClick={() => toast("Export started. You'll get a download link by email.", "info")}>Export</button>
      </Top>
      <section className="clay pad">
        <p className="faint">{rows.length} entries. Actions you take anywhere in this demo are added here.</p>
        <table className="ctable">
          <thead><tr><th>When</th><th>Who</th><th>What happened</th><th>Area</th></tr></thead>
          <tbody>{rows.map((a, i) => <tr key={i}><td>{a.at}</td><td>{a.actor}</td><td>{a.action}</td><td><span className="badge b-idle">{a.area}</span></td></tr>)}</tbody>
        </table>
      </section>
    </>
  );
}
