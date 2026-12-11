import Link from "next/link";
import { Journey } from "@/components/Ui";
import Waitlist from "@/components/Waitlist";

export default function Landing() {
  return (
    <div className="land">
      <header className="land-nav clay">
        <Link href="/" className="brand" style={{ padding: 0 }}><span className="level" aria-hidden="true" />Plumbline</Link>
        <nav className="links" aria-label="Site">
          <a href="#clinics">For clinics</a>
          <a href="#providers">For providers</a>
          <a href="#how">How it works</a>
          <a href="#faq">Questions</a>
          <Link href="/login/">Sign in</Link>
          <Link href="/signup/" className="btn btn-primary btn-small">Get started</Link>
        </nav>
      </header>

      <section className="hero">
        <div>
          <h1>Vestibular testing in your clinic, without buying the lab.</h1>
          <p className="lede">
            Book equipment, trained technicians and interpreting clinicians from verified providers.
            Orders start in your EHR and signed reports come back to it.
          </p>
          <div className="row wrap">
            <Link href="/signup/" className="btn btn-primary">Get started as a clinic</Link>
            <Link href="/signup/?type=provider" className="btn btn-lilac">List your services as a provider</Link>
            <Link href="/login/" className="link" style={{ marginLeft: 6 }}>Try the demo</Link>
          </div>
        </div>
        <div className="clay hero-card">
          <div className="row between" style={{ marginBottom: 6 }}>
            <h2>VNG with caloric for Patient A</h2>
            <span className="badge b-wait">Interpreting</span>
          </div>
          <p className="faint" style={{ marginBottom: 18 }}>Midtown ENT Associates with Northside Balance Diagnostics</p>
          <Journey at={5} />
          <div className="well" style={{ padding: 16, marginTop: 20 }}>
            <p className="muted">Every step is checked: provider screened, technician licensed in the patient's state, coverage confirmed before the visit.</p>
          </div>
        </div>
      </section>

      <section className="who" id="clinics">
        <h2>Built for both sides of the appointment</h2>
        <div className="grid g3">
          <article className="clay pad stack">
            <span className="badge b-ok">Clinics</span>
            <h3>Add a service line without capital spend</h3>
            <p className="muted">Keep dizziness patients in your practice. Choose a provider, sign one standard agreement and order from your EHR.</p>
          </article>
          <article className="clay pad stack" id="providers">
            <span className="badge b-info">Providers</span>
            <h3>Fill idle equipment and technician days</h3>
            <p className="muted">Reach verified clinics in new states, accept jobs from one inbox and get paid on schedule, along with your technicians.</p>
          </article>
          <article className="clay pad stack">
            <span className="badge b-wait">Technicians and interpreters</span>
            <h3>Work across providers with one profile</h3>
            <p className="muted">Credentials are verified once. Your schedule, test checklist and report queue live in one place.</p>
          </article>
        </div>
      </section>

      <section className="how" id="how">
        <h2>How an order moves</h2>
        <ol>
          <li className="clay"><h3>Order</h3><p className="muted">The clinician orders in the EHR or the clinic portal.</p></li>
          <li className="clay"><h3>Check and match</h3><p className="muted">We confirm coverage and match a contracted, screened provider.</p></li>
          <li className="clay"><h3>Test</h3><p className="muted">The provider's technician runs the test in your office or their center.</p></li>
          <li className="clay"><h3>Report</h3><p className="muted">An interpreting clinician signs the report and it lands in your EHR.</p></li>
        </ol>
      </section>


      <section className="how" id="faq">
        <h2>Questions clinics ask</h2>
        <div className="grid g2">
          {[
            ["Who bills the payer for the test?", "In most cases your practice does, as it does today. The provider charges you a fixed monthly fee agreed in your contract."],
            ["Is this kind of arrangement allowed?", "Contracts follow structures reviewed by healthcare counsel, with prices set in advance at fair market value. Plumbline blocks terms outside those structures."],
            ["Do we need our IT team?", "Not to start. You can order and receive reports in the portal on day one, and connect your EHR afterwards."],
            ["How are technicians checked?", "Licenses are verified for each state, and everyone is screened against federal exclusion lists at onboarding and every month."],
          ].map(([q, a]) => (
            <details key={q} className="clay pad faq"><summary><strong>{q}</strong></summary><p className="muted" style={{ marginTop: 10 }}>{a}</p></details>
          ))}
        </div>
      </section>

      <section className="cta clay" id="waitlist">
        <div>
          <h2 style={{ fontSize: "1.8rem" }}>Be one of the first clinics in your state</h2>
          <p className="muted" style={{ marginTop: 10 }}>We are opening in two or three states first. Tell us where you practice and we will reach out when a provider covers your area.</p>
        </div>
        <Waitlist />
      </section>
    </div>
  );
}
