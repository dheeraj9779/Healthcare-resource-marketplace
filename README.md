# Plumbline: static UI skeleton

A clickable, static skeleton of the healthcare resource marketplace, built with Next.js 15 (App Router) and plain CSS. "Plumbline" is a placeholder product name.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # static export to ./out
npm start          # serves ./out
```

## What you can do

The demo shares one set of data across all portals, saved in your browser. Actions in one portal show up in the others, so you can follow an order end to end:

1. **Clinic** places an order (New order wizard with a simulated coverage check). Choose UnitedHealthcare to see the prior authorization path.
2. **Provider** accepts the job and assigns a technician and equipment.
3. **Technician** checks in, uploads test files and finishes the test (assign Technician 1 to see it under Today).
4. **Interpreter** writes and signs the report.
5. **Clinic** sees the report in Reports and acknowledges it.
6. **Operations** sees every step in the audit log.

Use **Reset demo data** at the bottom of the sidebar to start again.

## Screens

| Route | Screen |
|---|---|
| `/` | Landing page with sign-up links, FAQ and working waitlist form |
| `/login/` | Demo sign-in: pick which user you want to be |
| `/signup/` | Sign-up wizard: organization, verification, documents, agreement |
| `/clinic/` | Overview: live numbers, active order, items needing attention |
| `/clinic/orders/` | Orders with tabs and filtering |
| `/clinic/orders/new/` | New order wizard: patient, test, coverage check, review |
| `/clinic/orders/view/?id=ORD-1042` | Order detail: progress, coverage, appointment, report, activity, prior authorization, cancel |
| `/clinic/catalog/` | Find providers by test and state, view details, request a contract |
| `/clinic/reports/` | View, print and acknowledge signed reports |
| `/clinic/contracts/` | Review and e-sign contracts |
| `/clinic/billing/` | Invoices and paying by ACH |
| `/clinic/settings/` | Users and roles (invite), EHR connection, practice details |
| `/provider/` | Job inbox (accept with technician and equipment, decline) and weekly schedule |
| `/provider/services/` | Services and rate cards with fair market value approval |
| `/provider/team/` | Technicians and interpreters, license status, invite |
| `/provider/equipment/` | Equipment, calibration status, maintenance log |
| `/provider/payouts/` | Payouts and how a payment is split |
| `/technician/` | Today's jobs on a phone: check in, upload files, finish |
| `/interpreter/` | Queue, test files, report editor, sign |
| `/ops/` | Operations overview |
| `/ops/organizations/` | Approve or reject new organizations based on their checks |
| `/ops/screening/` | Clear or confirm exclusion and license alerts |
| `/ops/audit/` | Searchable audit log of everything done in the demo |

Every portal has a search box (order numbers, in the clinic portal) and a notifications menu that reflects the current data.

## Structure

```
app/
  globals.css        design tokens and styles
  layout.js          fonts, root layout, demo data provider
  page.js            landing page
  login/ signup/     sign-in and sign-up
  clinic/ provider/ technician/ interpreter/ ops/   one folder per portal
components/
  Shell.js           sidebar, portal switcher, search, notifications
  Ui.js              Badge, Top, Stat, Journey, Modal, Tabs, Wizard, Empty
  ReportDoc.js       report layout used in viewers
  Waitlist.js        landing page waitlist form
lib/
  seed.js            starting demo data
  store.js           shared demo store, actions and toasts (saved in localStorage)
```

## Design system

A plain, flat style: white surfaces on a light grey page, 1px borders, 10px corners, no decorative shadows. One accent colour for actions; other colours appear only in status labels.

| Token | Hex | Use |
|---|---|---|
| `--bg` | #F6F7F9 | Page background |
| `--surface` | #FFFFFF | Panels and the sidebar |
| `--line` | #E3E6EB | Borders and table dividers |
| `--ink` | #1C2433 | Text |
| `--accent` | #1F8A7A | Primary buttons, active navigation, completed steps |
| status colours | see `globals.css` | Ready, waiting, blocked, scheduled, idle |

Font: Lexend for everything (bundled via Fontsource, no external requests). Class names such as `.clay` and `.well` were kept from the first version so the pages didn't need rewriting; they now mean "panel" and "light grey box".

## Notes

- There is no backend. All actions run in the browser and are saved in localStorage; replace the actions in `lib/store.js` with calls to the API described in the architecture document.
- Patients are shown as "Patient A", "Patient B" and so on. No realistic patient, claim or provider identifiers (such as NPIs) are used in the mock data.
- Responsive down to phone width, with visible focus outlines.
