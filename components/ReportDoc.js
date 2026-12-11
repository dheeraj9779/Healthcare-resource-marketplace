export default function ReportDoc({ o }) {
  return (
    <div className="report-doc">
      <div className="row between"><strong>{o.provider}</strong><span className="faint">Vestibular diagnostic summary</span></div>
      <dl className="kv" style={{ marginTop: 14 }}>
        <dt>Patient</dt><dd>{o.patient}</dd>
        <dt>Test</dt><dd>{o.test}, {o.date}</dd>
        <dt>Ordering clinic</dt><dd>{o.clinic}</dd>
        <dt>Interpreted by</dt><dd>{o.interpreter}, signed {o.signed}</dd>
      </dl>
      <h3>Findings</h3>
      <p>{o.findings || "Oculomotor testing within normal limits. Positional testing negative. Caloric testing shows a 32% right unilateral weakness."}</p>
      <h3>Impression</h3>
      <p>{o.impression || "Findings are consistent with a right peripheral vestibular hypofunction. Clinical correlation recommended."}</p>
      <p className="faint" style={{ marginTop: 16 }}>Sample report text for the demo.</p>
    </div>
  );
}
