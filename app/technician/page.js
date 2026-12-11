"use client";
import { Badge, Empty, Top } from "@/components/Ui";
import { useDemo } from "@/lib/store";
import { TECH } from "@/lib/seed";

const PREP = { "VNG with caloric": "No vestibular suppressants or alcohol for 48 hours. Light meal only.", "Rotary chair": "No vestibular suppressants for 48 hours.", "vHIT and VEMP": "No special preparation.", "Posturography": "Wear flat shoes." };

export default function Technician() {
  const { data, checkIn, uploadFiles, completeJob } = useDemo();
  const today = data.jobs
    .filter((j) => j.tech === TECH && (j.when.startsWith("Today") || j.status === "In progress"))
    .map((j) => ({ ...j, o: data.orders.find((o) => o.id === j.orderId) }))
    .filter((j) => j.o)
    .sort((a, b) => a.when.localeCompare(b.when));
  const done = today.filter((j) => j.status === "Completed").length;
  return (
    <>
      <Top title="Today" sub="The technician view is built for a phone. It is shown here inside a phone frame." />
      <div className="phone clay">
        <div className="phone-screen well stack">
          <div className="row between"><strong>Your day</strong><span className="faint">{done} of {today.length} done</span></div>
          <div className="bar"><span style={{ width: today.length ? `${(done / today.length) * 100}%` : 0 }} /></div>
          {today.length === 0 && <Empty title="No jobs today">Jobs you're assigned to appear here.</Empty>}
          {today.map((j, idx) => {
            const st = j.status === "Completed" ? ["Done", "b-ok"] : j.status === "In progress" ? ["In progress", "b-info"] : idx === today.findIndex((x) => x.status !== "Completed") ? ["Next", "b-wait"] : ["Later", "b-idle"];
            return (
              <article key={j.id} className="clay-sm" style={{ padding: 14 }}>
                <div className="row between"><strong>{j.when.replace("Today, ", "")}</strong><Badge s={st} /></div>
                <h3 style={{ marginTop: 6 }}>{j.o.test}</h3>
                <p className="muted">{j.o.clinic}</p>
                {j.status !== "Completed" && (<>
                  <p className="faint">{j.o.patient}. {PREP[j.o.test]}</p>
                  <div className="well" style={{ padding: 10, marginTop: 10 }}>
                    <p className="faint">Equipment</p>
                    <p><strong>{j.equipment}</strong></p>
                  </div>
                  {j.files && <div className="stack" style={{ marginTop: 10 }}>{j.files.map((f) => <div key={f} className="file"><span>{f}</span><span className="faint">Uploaded</span></div>)}</div>}
                  <div className="stack" style={{ marginTop: 12 }}>
                    {j.status === "Accepted" && <button className="btn btn-primary" style={{ width: "100%" }} onClick={() => checkIn(j.id)}>Check in at clinic</button>}
                    {j.status === "In progress" && !j.files && <button className="btn btn-primary" style={{ width: "100%" }} onClick={() => uploadFiles(j.id)}>Upload test files</button>}
                    {j.status === "In progress" && j.files && <button className="btn btn-primary" style={{ width: "100%" }} onClick={() => completeJob(j.id)}>Finish and send for interpretation</button>}
                  </div>
                </>)}
              </article>
            );
          })}
        </div>
      </div>
    </>
  );
}
