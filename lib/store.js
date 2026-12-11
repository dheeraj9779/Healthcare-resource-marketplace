"use client";
// In-browser demo store. Every portal reads and writes the same data, so an action
// in one portal shows up in the others. Data is saved in localStorage; "Reset demo"
// restores the starting data.
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { seed, STATUS, PROVIDER, INTERPRETER } from "./seed";

const KEY = "plumbline-demo-v2";
const Ctx = createContext(null);

const now = () => {
  const d = new Date();
  return `Today, ${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
};

export function statusOf(o) {
  if (o.priorAuth === "required" && o.step <= 1) return STATUS.priorAuth;
  return STATUS[o.step];
}

export function DemoProvider({ children }) {
  const [data, setData] = useState(seed);
  const [toasts, setToasts] = useState([]);
  const loaded = useRef(false);
  const dataRef = useRef(data);
  dataRef.current = data;

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) setData(JSON.parse(raw));
    } catch {}
    loaded.current = true;
  }, []);
  useEffect(() => {
    if (!loaded.current) return;
    try { localStorage.setItem(KEY, JSON.stringify(data)); } catch {}
  }, [data]);

  const toast = useCallback((text, tone = "ok") => {
    const id = Math.random().toString(36).slice(2);
    setToasts((t) => [...t, { id, text, tone }]);
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 3800);
  }, []);

  // helpers to change one collection and add an audit entry in one go
  const change = useCallback((fn, audit) => {
    setData((d) => {
      const next = fn(structuredClone(d));
      if (audit) next.audit = [{ at: now(), ...audit }, ...next.audit];
      return next;
    });
  }, []);

  const nextId = (list, prefix) => {
    const n = Math.max(...list.map((x) => parseInt(x.id.split("-")[1], 10))) + 1;
    return `${prefix}-${n}`;
  };

  const actions = useMemo(() => ({
    reset() { setData(seed()); try { localStorage.removeItem(KEY); } catch {} toast("Demo data reset"); },

    placeOrder({ patient, test, provider, needsAuth }) {
      const id = nextId(dataRef.current.orders, "ORD");
      change((d) => {
        d.orders.unshift({ id, clinic: "Midtown ENT Associates", patient, test, provider, step: needsAuth ? 1 : 2, date: "Not booked", source: "Portal", priorAuth: needsAuth ? "required" : "not required", created: now() });
        if (!needsAuth) d.jobs.unshift({ id: nextId(d.jobs, "JOB"), orderId: id, when: "Fri 22 Jan, 9:00", tech: null, equipment: null, status: "Offered" });
        return d;
      }, { actor: "Practice admin", action: `Placed ${id} in the portal`, area: "Orders" });
      return id;
    },

    addAuth(orderId, authNo) {
      change((d) => {
        const o = d.orders.find((x) => x.id === orderId);
        o.priorAuth = "approved"; o.authNo = authNo; o.step = 2;
        d.jobs.unshift({ id: nextId(d.jobs, "JOB"), orderId, when: "Mon 25 Jan, 11:00", tech: null, equipment: null, status: "Offered" });
        return d;
      }, { actor: "Practice admin", action: `Added prior authorization for ${orderId}; job offered to the provider`, area: "Orders" });
      toast("Authorization saved. The order went to the provider.");
    },

    cancelOrder(orderId) {
      change((d) => {
        d.orders = d.orders.filter((x) => x.id !== orderId);
        d.jobs = d.jobs.filter((j) => j.orderId !== orderId);
        return d;
      }, { actor: "Practice admin", action: `Cancelled ${orderId}`, area: "Orders" });
      toast(`${orderId} cancelled`, "info");
    },

    acceptJob(jobId, tech, equipment) {
      change((d) => {
        const j = d.jobs.find((x) => x.id === jobId);
        j.status = "Accepted"; j.tech = tech; j.equipment = equipment;
        if (tech === "Technician 1") j.when = j.when.replace(/^[A-Za-z]{3} \d+ [A-Za-z]{3}/, "Today");
        const o = d.orders.find((x) => x.id === j.orderId);
        o.step = 3; o.date = j.when;
        return d;
      }, { actor: PROVIDER, action: `Accepted ${jobId} and assigned ${tech} with ${equipment}`, area: "Jobs" });
      toast(`${jobId} accepted and assigned to ${tech}`);
    },

    declineJob(jobId) {
      change((d) => {
        const j = d.jobs.find((x) => x.id === jobId);
        j.status = "Declined";
        return d;
      }, { actor: PROVIDER, action: `Declined ${jobId}; order returned for matching`, area: "Jobs" });
      toast(`${jobId} declined`, "info");
    },

    checkIn(jobId) {
      change((d) => {
        const j = d.jobs.find((x) => x.id === jobId); j.status = "In progress";
        d.orders.find((x) => x.id === j.orderId).step = 4;
        return d;
      }, { actor: "Technician 1", action: `Checked in for ${jobId}`, area: "Jobs" });
      toast("Checked in. The clinic can see the test has started.");
    },

    uploadFiles(jobId) {
      change((d) => { d.jobs.find((x) => x.id === jobId).files = ["Oculomotor tracings.pdf", "Caloric results.pdf"]; return d; },
        { actor: "Technician 1", action: `Uploaded 2 test files for ${jobId}`, area: "Results" });
      toast("2 files uploaded");
    },

    completeJob(jobId) {
      change((d) => {
        const j = d.jobs.find((x) => x.id === jobId); j.status = "Completed";
        d.orders.find((x) => x.id === j.orderId).step = 5;
        return d;
      }, { actor: "Technician 1", action: `Completed ${jobId}; sent for interpretation`, area: "Jobs" });
      toast("Test complete. Sent to the interpretation queue.");
    },

    signReport(orderId, text) {
      change((d) => {
        const o = d.orders.find((x) => x.id === orderId);
        o.step = 8; o.signed = "Today"; o.interpreter = INTERPRETER; o.findings = text.findings; o.impression = text.impression;
        return d;
      }, { actor: INTERPRETER, action: `Signed report for ${orderId}; delivered to clinic EHR`, area: "Results" });
      toast("Report signed and delivered to the clinic's EHR");
    },

    ackReport(orderId) {
      change((d) => { d.orders.find((x) => x.id === orderId).acked = true; return d; },
        { actor: "Clinician 1", action: `Acknowledged report for ${orderId}`, area: "PHI access" });
      toast("Report acknowledged");
    },

    requestContract(provider) {
      change((d) => {
        d.contracts.unshift({ id: nextId(d.contracts, "CT"), with: provider, type: "Clinic and provider services", status: "Waiting for signature", term: "12 months from signing" });
        return d;
      }, { actor: "Practice admin", action: `Requested a contract with ${provider}`, area: "Contracts" });
      toast("Contract request sent. You'll sign it from Contracts.");
    },

    signContract(id) {
      change((d) => { const c = d.contracts.find((x) => x.id === id); c.status = "Active"; c.term = "Today to 12 months from today"; return d; },
        { actor: "Practice admin", action: `Signed contract ${id}`, area: "Contracts" });
      toast("Contract signed");
    },

    payInvoice(id) {
      change((d) => { d.invoices.find((x) => x.id === id).status = "Paid"; return d; },
        { actor: "Practice admin", action: `Paid ${id} by ACH`, area: "Billing" });
      toast("Payment sent by ACH");
    },

    inviteUser(user) {
      change((d) => { d.users.push({ ...user, status: "Invited" }); return d; },
        { actor: "Practice admin", action: `Invited ${user.email} as ${user.role}`, area: "Users" });
      toast(`Invitation sent to ${user.email}`);
    },

    inviteTeam(member) {
      change((d) => { d.team.push({ ...member, license: "Verification pending", status: "pending" }); return d; },
        { actor: PROVIDER, action: `Invited ${member.name} as a subprovider`, area: "Team" });
      toast(`${member.name} invited. Licenses will be verified before their first job.`);
    },

    logMaintenance(eqId, note, calibrated) {
      change((d) => {
        const e = d.equipment.find((x) => x.id === eqId);
        e.log.unshift(note);
        if (calibrated) { e.state = "ok"; e.due = "In 6 months"; }
        return d;
      }, { actor: PROVIDER, action: `Logged maintenance on ${eqId}${calibrated ? " (calibrated)" : ""}`, area: "Equipment" });
      toast(calibrated ? "Calibration recorded. The equipment can be booked again." : "Maintenance logged");
    },

    decideOrg(id, approve) {
      change((d) => { d.orgQueue.find((x) => x.id === id).status = approve ? "Approved" : "Rejected"; return d; },
        { actor: "Compliance team", action: `${approve ? "Approved" : "Rejected"} organization ${id}`, area: "Onboarding" });
      toast(approve ? "Organization approved" : "Organization rejected", approve ? "ok" : "info");
    },

    resolveScreening(id, outcome) {
      change((d) => { d.screening.find((x) => x.id === id).status = outcome; return d; },
        { actor: "Compliance team", action: `Screening ${id} marked ${outcome.toLowerCase()}`, area: "Screening" });
      toast(`Marked ${outcome.toLowerCase()}`);
    },
  }), [change, toast]);

  const value = useMemo(() => ({ data, ...actions, toast }), [data, actions, toast]);
  return (
    <Ctx.Provider value={value}>
      {children}
      <div className="toasts" aria-live="polite">
        {toasts.map((t) => <div key={t.id} className={`toast toast-${t.tone}`}>{t.text}</div>)}
      </div>
    </Ctx.Provider>
  );
}

export const useDemo = () => useContext(Ctx);
