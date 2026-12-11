"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { useDemo } from "@/lib/store";
import { CLINIC, PROVIDER, TECH } from "@/lib/seed";

const ROLES = [
  { key: "clinic", label: "Clinic", home: "/clinic/" },
  { key: "provider", label: "Provider", home: "/provider/" },
  { key: "technician", label: "Technician", home: "/technician/" },
  { key: "interpreter", label: "Interpreter", home: "/interpreter/" },
  { key: "ops", label: "Operations", home: "/ops/" },
];

const NAV = {
  clinic: [["/clinic/", "Overview"], ["/clinic/orders/", "Orders"], ["/clinic/orders/new/", "New order"], ["/clinic/catalog/", "Find providers"], ["/clinic/reports/", "Reports"], ["/clinic/contracts/", "Contracts"], ["/clinic/billing/", "Billing"], ["/clinic/settings/", "Settings"]],
  provider: [["/provider/", "Jobs and schedule"], ["/provider/services/", "Services and rates"], ["/provider/team/", "Team"], ["/provider/equipment/", "Equipment"], ["/provider/payouts/", "Payouts"]],
  technician: [["/technician/", "Today"]],
  interpreter: [["/interpreter/", "Interpretation queue"]],
  ops: [["/ops/", "Overview"], ["/ops/organizations/", "Organization approvals"], ["/ops/screening/", "Screening"], ["/ops/audit/", "Audit log"]],
};

const ORG = { clinic: CLINIC, provider: PROVIDER, technician: `${TECH}, Northside`, interpreter: "Interpreter 1, Northside", ops: "Plumbline operations" };

function useNotifications(role, d) {
  const n = [];
  if (role === "clinic") {
    d.orders.filter((o) => o.clinic === CLINIC && o.priorAuth === "required" && o.step <= 1).forEach((o) => n.push([`${o.id} needs a prior authorization number`, `/clinic/orders/view/?id=${o.id}`]));
    d.orders.filter((o) => o.clinic === CLINIC && o.step === 8 && !o.acked).forEach((o) => n.push([`Report ready for ${o.id}`, "/clinic/reports/"]));
    d.contracts.filter((c) => c.status === "Waiting for signature").forEach((c) => n.push([`Contract with ${c.with} is ready to sign`, "/clinic/contracts/"]));
    d.invoices.filter((i) => i.status === "Open").forEach((i) => n.push([`${i.id} is due ${i.due}`, "/clinic/billing/"]));
  }
  if (role === "provider") {
    d.jobs.filter((j) => j.status === "Offered").forEach((j) => n.push([`${j.id} is waiting for you to accept`, "/provider/"]));
    d.equipment.filter((e) => e.state === "overdue").forEach((e) => n.push([`${e.name} is past its calibration date`, "/provider/equipment/"]));
    d.rates.filter((r) => r.fmv !== "Approved").forEach((r) => n.push([`${r.service} rate needs legal review`, "/provider/services/"]));
    d.team.filter((t) => t.status === "soon").forEach((t) => n.push([`${t.name}'s license expires soon`, "/provider/team/"]));
  }
  if (role === "technician") d.jobs.filter((j) => j.tech === TECH && j.status !== "Completed" && j.status !== "Declined").forEach((j) => n.push([`${j.id} at ${j.when}`, "/technician/"]));
  if (role === "interpreter") d.orders.filter((o) => o.step === 5).forEach((o) => n.push([`${o.id} is waiting for interpretation`, "/interpreter/"]));
  if (role === "ops") {
    d.orgQueue.filter((o) => o.status === "Waiting").forEach((o) => n.push([`${o.name} is waiting for approval`, "/ops/organizations/"]));
    d.screening.filter((s) => s.status === "Open").forEach((s) => n.push([`Screening alert: ${s.who}`, "/ops/screening/"]));
  }
  return n;
}

export default function Shell({ role, children }) {
  const path = usePathname();
  const router = useRouter();
  const demo = useDemo();
  const notes = useNotifications(role, demo.data);
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const ref = useRef(null);

  useEffect(() => {
    const close = (e) => ref.current && !ref.current.contains(e.target) && setOpen(false);
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, []);
  useEffect(() => setOpen(false), [path]);

  const search = (e) => {
    e.preventDefault();
    const hit = demo.data.orders.find((o) => o.id.toLowerCase() === q.trim().toLowerCase() || o.id.toLowerCase().endsWith(q.trim().toLowerCase()));
    if (hit && role === "clinic") router.push(`/clinic/orders/view/?id=${hit.id}`);
    else if (role === "clinic") router.push(`/clinic/orders/?q=${encodeURIComponent(q)}`);
    else demo.toast("Search is available in the clinic portal in this demo", "info");
  };

  return (
    <div className="shell">
      <aside className="rail clay" aria-label="Main navigation">
        <Link href="/" className="brand"><span className="level" aria-hidden="true" />Plumbline</Link>
        <div className="roles well" aria-label="Switch portal">
          {ROLES.map((r) => (
            <Link key={r.key} href={r.home} className={`role ${r.key === role ? "on" : ""}`} aria-current={r.key === role ? "page" : undefined}>{r.label}</Link>
          ))}
        </div>
        <nav className="nav">
          {NAV[role].map(([href, label]) => (
            <Link key={href} href={href} className={path === href ? "on" : ""}>{label}</Link>
          ))}
        </nav>
        <div className="rail-foot">
          <button className="btn btn-small" style={{ width: "100%" }} onClick={demo.reset}>Reset demo data</button>
        </div>
      </aside>
      <div className="main">
        <header className="appbar">
          <form onSubmit={search} className="search">
            <input className="input" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search by order number, for example 1042" aria-label="Search orders" />
          </form>
          <div className="row" ref={ref} style={{ position: "relative" }}>
            <button className="icon-btn bell" onClick={() => setOpen((o) => !o)} aria-label={`Notifications, ${notes.length} new`} aria-expanded={open}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9" /><path d="M13.7 21a2 2 0 0 1-3.4 0" /></svg>
              {notes.length > 0 && <span className="dot">{notes.length}</span>}
            </button>
            {open && (
              <div className="dropdown" role="menu">
                <p className="dropdown-title">Notifications</p>
                {notes.length === 0 && <p className="muted" style={{ padding: "8px 12px" }}>You're all caught up.</p>}
                {notes.map(([t, h], i) => <Link key={i} href={h} className="dropdown-item" role="menuitem">{t}</Link>)}
              </div>
            )}
            <div className="whoami"><span className="avatar" aria-hidden="true">{ORG[role][0]}</span><span className="who-name">{ORG[role]}</span></div>
          </div>
        </header>
        <main>{children}</main>
      </div>
    </div>
  );
}
