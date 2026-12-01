// Hero visual: the Oapostrophe mark laid out like a design handoff, with redlines and a working-looking
// inquiry fragment. Every annotation is a real property of this site's design system.
export default function SpecSheet() {
  return (
    <figure className="spec" aria-label="The Oapostrophe mark drawn as a design specification, with measurements, an 8-point grid and a fragment of the inquiry form">
      <svg viewBox="0 0 400 500" aria-hidden="true">
        {/* crosshair */}
        <path className="spec-dash" d="M200 40V300M70 170H330" />
        {/* the mark */}
        <circle className="spec-ink" cx="200" cy="170" r="104" />
        <circle className="spec-paper" cx="200" cy="170" r="62" />
        <path className="spec-ink" transform="translate(200 170) scale(2.08) translate(-50 -50)" d="M50.5 34.5a8 8 0 0 1 8 8c0 9.6-6.4 18.6-15.2 24.4l-1.8-2.3c5.6-4.6 8.6-9.6 9.3-14.3a8 8 0 1 1-.3-15.8z" />
        {/* width dimension */}
        <path className="spec-line draw" d="M96 40H304M96 34V46M304 34V46" />
        {/* height dimension */}
        <path className="spec-line draw" d="M348 66V274M342 66H354M342 274H354" />
        {/* inner ring callout */}
        <path className="spec-line draw" d="M246 128L300 92H340" />
        {/* leader to the form button */}
        <path className="spec-line draw" d="M60 300V420H80" />
      </svg>
      <span className="spec-label" style={{ left: "50%", top: "5.5%", transform: "translateX(-50%)" }}>Mark · 1:1</span>
      <span className="spec-label" style={{ right: "3%", top: "34%" }}>8pt grid</span>
      <span className="spec-label" style={{ right: "3%", top: "15%" }}>Contrast 17.9:1</span>
      <span className="spec-label" style={{ left: "3%", top: "57%" }}>48px targets</span>
      <div className="spec-card" aria-hidden="true">
        <span className="spec-cap">Project inquiry</span>
        <span className="spec-field"><span>Estimated budget</span><span>$5,000–$10,000 ▾</span></span>
        <span className="spec-btn">Start a project</span>
      </div>
    </figure>
  );
}
