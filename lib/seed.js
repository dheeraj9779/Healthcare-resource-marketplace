// Placeholder data for the demo. Patients are "Patient A", "Patient B" and so on,
// and no realistic patient, claim or provider identifiers (such as NPIs) are used.

export const CLINIC = "Midtown ENT Associates";
export const PROVIDER = "Northside Balance Diagnostics";
export const TECH = "Technician 1";
export const INTERPRETER = "Interpreter 1";

export const STEPS = ["Ordered", "Coverage checked", "Provider matched", "Scheduled", "Tested", "Interpreted", "Report signed", "In your EHR"];

// status label shown for an order at each step (step = index of the step in progress; 8 = finished)
export const STATUS = {
  priorAuth: ["Prior auth needed", "b-block"],
  0: ["Checking coverage", "b-wait"],
  1: ["Checking coverage", "b-wait"],
  2: ["Waiting for provider", "b-wait"],
  3: ["Scheduled", "b-info"],
  4: ["Testing", "b-info"],
  5: ["Interpreting", "b-wait"],
  6: ["Signing", "b-wait"],
  7: ["Report ready", "b-ok"],
  8: ["Report ready", "b-ok"],
};

export const TESTS = [
  { code: "VNG", name: "VNG with caloric", minutes: 90 },
  { code: "RC", name: "Rotary chair", minutes: 60 },
  { code: "VHIT", name: "vHIT and VEMP", minutes: 60 },
  { code: "CDP", name: "Posturography", minutes: 45 },
];

export const seed = () => ({
  orders: [
    { id: "ORD-1044", clinic: CLINIC, patient: "Patient G", test: "VNG with caloric", provider: PROVIDER, step: 2, date: "Not booked", source: "EHR", priorAuth: "not required", created: "Today, 08:40" },
    { id: "ORD-1042", clinic: CLINIC, patient: "Patient A", test: "VNG with caloric", provider: PROVIDER, step: 5, date: "14 Jan 2027", source: "EHR", priorAuth: "not required", created: "12 Jan, 09:14" },
    { id: "ORD-1041", clinic: CLINIC, patient: "Patient B", test: "Rotary chair", provider: PROVIDER, step: 3, date: "Today, 10:00", source: "Portal", priorAuth: "approved", authNo: "PA-DEMO-0001", created: "11 Jan, 15:02" },
    { id: "ORD-1040", clinic: "Lakeside Neurology", patient: "Patient H", test: "vHIT and VEMP", provider: PROVIDER, step: 3, date: "Today, 13:30", source: "EHR", priorAuth: "not required", created: "11 Jan, 10:20" },
    { id: "ORD-1039", clinic: CLINIC, patient: "Patient C", test: "vHIT and VEMP", provider: "Peachtree Vestibular Mobile", step: 1, date: "Not booked", source: "EHR", priorAuth: "required", created: "10 Jan, 16:45" },
    { id: "ORD-1037", clinic: "Lakeside Neurology", patient: "Patient J", test: "Rotary chair", provider: PROVIDER, step: 5, date: "13 Jan 2027", source: "EHR", priorAuth: "not required", created: "8 Jan, 11:10" },
    { id: "ORD-1036", clinic: CLINIC, patient: "Patient D", test: "VNG with caloric", provider: "Peachtree Vestibular Mobile", step: 8, date: "9 Jan 2027", source: "Portal", priorAuth: "not required", created: "6 Jan, 09:30", signed: "10 Jan 2027", interpreter: "Interpreter 2" },
    { id: "ORD-1033", clinic: CLINIC, patient: "Patient E", test: "Posturography", provider: PROVIDER, step: 8, date: "7 Jan 2027", source: "EHR", priorAuth: "not required", created: "4 Jan, 14:00", signed: "8 Jan 2027", interpreter: INTERPRETER, acked: true },
  ],
  jobs: [
    { id: "JOB-552", orderId: "ORD-1044", when: "Thu 21 Jan, 9:00", tech: null, equipment: null, status: "Offered" },
    { id: "JOB-551", orderId: "ORD-1040", when: "Today, 13:30", tech: "Technician 2", equipment: "Portable vHIT kit", status: "Accepted" },
    { id: "JOB-548", orderId: "ORD-1041", when: "Today, 10:00", tech: TECH, equipment: "Rotary chair", status: "Accepted" },
    { id: "JOB-547", orderId: "ORD-1042", when: "14 Jan, 11:00", tech: TECH, equipment: "VNG system, unit 1", status: "Completed" },
  ],
  equipment: [
    { id: "EQ-1", name: "VNG system, unit 1", where: "Balance center", due: "12 Mar 2027", state: "ok", log: ["Calibrated 12 Sep 2026"] },
    { id: "EQ-2", name: "Rotary chair", where: "Balance center", due: "2 Feb 2027", state: "soon", log: ["Calibrated 2 Aug 2026"] },
    { id: "EQ-3", name: "Portable vHIT kit", where: "Mobile van 1", due: "20 Jan 2027", state: "soon", log: ["Calibrated 20 Jul 2026", "Lens replaced 3 Nov 2026"] },
    { id: "EQ-4", name: "Posturography platform", where: "Balance center", due: "Overdue since 5 Jan", state: "overdue", log: ["Calibrated 5 Jul 2026"] },
  ],
  team: [
    { name: "Technician 1", role: "Vestibular technician", states: "GA, SC", license: "Valid until Aug 2027", status: "ok" },
    { name: "Technician 2", role: "Vestibular technician", states: "GA", license: "Valid until Mar 2027", status: "ok" },
    { name: "Technician 3", role: "Vestibular technician", states: "GA, FL", license: "Expires in 18 days", status: "soon" },
    { name: "Interpreter 1", role: "Audiologist (interpreting)", states: "GA, SC, FL", license: "Valid until Jan 2028", status: "ok" },
    { name: "Interpreter 2", role: "Audiologist (interpreting)", states: "GA", license: "Valid until Oct 2027", status: "ok" },
  ],
  rates: [
    { service: "VNG with caloric", model: "Monthly block, 8 test days", price: "$9,600 a month", fmv: "Approved" },
    { service: "Rotary chair", model: "Monthly block, 4 test days", price: "$4,800 a month", fmv: "Approved" },
    { service: "vHIT and VEMP", model: "Fixed monthly service fee", price: "$3,200 a month", fmv: "Approved" },
    { service: "Posturography", model: "Per test", price: "$140 a test", fmv: "Needs review" },
  ],
  contracts: [
    { id: "CT-201", with: PROVIDER, type: "Clinic and provider services", status: "Active", term: "1 Jan 2027 to 31 Dec 2027" },
    { id: "CT-198", with: "Peachtree Vestibular Mobile", type: "Clinic and provider services", status: "Active", term: "1 Dec 2026 to 30 Nov 2027" },
    { id: "CT-150", with: "Plumbline", type: "Subscription and BAA", status: "Active", term: "Renews 1 Nov 2027" },
  ],
  invoices: [
    { id: "INV-3012", period: "January 2027", lines: "Northside block (VNG, rotary chair), Plumbline subscription", total: "$15,150", due: "1 Feb 2027", status: "Open" },
    { id: "INV-2987", period: "December 2026", lines: "Northside block, Peachtree vHIT fee, Plumbline subscription", total: "$17,350", due: "1 Jan 2027", status: "Paid" },
    { id: "INV-2941", period: "November 2026", lines: "Peachtree vHIT fee, Plumbline subscription", total: "$3,950", due: "1 Dec 2026", status: "Paid" },
  ],
  users: [
    { name: "Practice admin", email: "admin@midtown-ent.example", role: "Admin", status: "Active" },
    { name: "Clinician 1", email: "clinician1@midtown-ent.example", role: "Clinician", status: "Active" },
    { name: "Clinician 2", email: "clinician2@midtown-ent.example", role: "Clinician", status: "Active" },
    { name: "Front desk", email: "frontdesk@midtown-ent.example", role: "Front desk", status: "Active" },
  ],
  orgQueue: [
    { id: "ORG-77", name: "Coastal Hearing and Balance Group", type: "Provider", state: "FL", checks: { business: true, npi: true, exclusion: true, insurance: false, ownership: true }, status: "Waiting" },
    { id: "ORG-78", name: "Riverbend Audiology", type: "Clinic", state: "GA", checks: { business: true, npi: true, exclusion: true, insurance: true, ownership: true }, status: "Waiting" },
    { id: "ORG-79", name: "Summit Neurology Partners", type: "Clinic", state: "SC", checks: { business: true, npi: false, exclusion: true, insurance: true, ownership: true }, status: "Waiting" },
  ],
  screening: [
    { id: "SC-1", who: "Technician 4, Coastal Hearing and Balance Group", what: "Possible match on the OIG exclusion list (name and state)", when: "Today", status: "Open" },
    { id: "SC-2", who: "Technician 3, Northside Balance Diagnostics", what: "Georgia license expires in 18 days", when: "Yesterday", status: "Open" },
    { id: "SC-3", who: "Peachtree Vestibular Mobile", what: "Liability insurance certificate renewed", when: "3 days ago", status: "Cleared" },
  ],
  audit: [
    { at: "Today, 08:40", actor: "Interface", action: "Order ORD-1044 received from EHR", area: "Orders" },
    { at: "Today, 08:41", actor: "Rule engine", action: "ORD-1044 passed: active contract, provider screened", area: "Rules" },
    { at: "Today, 07:00", actor: "Screening job", action: "Monthly OIG and SAM re-screen finished: 212 people, 1 possible match", area: "Screening" },
    { at: "Yesterday, 17:20", actor: "Rule engine", action: "Blocked booking on Posturography platform: calibration overdue", area: "Rules" },
    { at: "Yesterday, 16:02", actor: "Practice admin", action: "Viewed report for ORD-1033", area: "PHI access" },
  ],
  acks: {},
  notes: {},
});
