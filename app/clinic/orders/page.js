"use client";
import Link from "next/link";
import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Badge, Empty, Tabs, Top } from "@/components/Ui";
import { statusOf, useDemo } from "@/lib/store";
import { CLINIC } from "@/lib/seed";

const FILTERS = {
  all: () => true,
  action: (o) => o.priorAuth === "required" && o.step <= 1,
  progress: (o) => o.step >= 2 && o.step < 8 && !(o.priorAuth === "required" && o.step <= 1),
  ready: (o) => o.step === 8,
};

function Orders() {
  const { data } = useDemo();
  const params = useSearchParams();
  const [tab, setTab] = useState("all");
  const [q, setQ] = useState("");
  useEffect(() => { setQ(params.get("q") || ""); }, [params]);
  const mine = data.orders.filter((o) => o.clinic === CLINIC);
  const count = (k) => mine.filter(FILTERS[k]).length;
  const rows = mine.filter(FILTERS[tab]).filter((o) => !q || `${o.id} ${o.patient} ${o.test} ${o.provider}`.toLowerCase().includes(q.toLowerCase()));
  return (
    <>
      <Top title="Orders" sub="Orders from your EHR and from this portal.">
        <input className="input" style={{ width: 260 }} placeholder="Filter by order, patient, test" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Filter orders" />
        <Link href="/clinic/orders/new/" className="btn btn-primary">New order</Link>
      </Top>
      <Tabs value={tab} onChange={setTab} items={[["all", "All", count("all")], ["action", "Needs action", count("action")], ["progress", "In progress", count("progress")], ["ready", "Report ready", count("ready")]]} />
      <section className="clay pad">
        {rows.length === 0 ? <Empty title="No orders match">Try another filter or clear the search box.</Empty> : (
          <table className="ctable">
            <thead><tr><th>Order</th><th>Patient</th><th>Test</th><th>Provider</th><th>Appointment</th><th>Source</th><th>Status</th></tr></thead>
            <tbody>
              {rows.map((o) => (
                <tr key={o.id}><td><Link className="link" href={`/clinic/orders/view/?id=${o.id}`}>{o.id}</Link></td><td>{o.patient}</td><td>{o.test}</td><td>{o.provider}</td><td>{o.date}</td><td>{o.source}</td><td><Badge s={statusOf(o)} /></td></tr>
              ))}
            </tbody>
          </table>
        )}
      </section>
    </>
  );
}
export default function Page() { return <Suspense><Orders /></Suspense>; }
