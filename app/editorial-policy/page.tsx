export const metadata = {
  title: "Editorial Policy | AI Intelligence Hub",
  description: "How AI Intelligence Hub sources, checks, labels, and updates reporting."
};

const standards = [
  ["Source attribution", "Every item links to the originating publisher or official advisory. Headlines are not presented as original reporting."],
  ["Confirmed versus alleged", "A claim is not treated as confirmed merely because it appears in a news feed. Security incidents should be checked against affected organisations, regulators, official advisories, or multiple credible independent reports."],
  ["AI involvement", "We do not label an incident as AI-related unless a reliable source establishes a meaningful connection. AI-generated phishing, AI-assisted intrusion, and an ordinary breach are different claims."],
  ["Dates and updates", "Publication dates are shown when supplied by the source. Updates should distinguish the original report date from later developments."],
  ["Corrections", "Material errors should be corrected transparently. A source feed being available does not mean its claims have been independently verified."],
  ["Practical impact", "Coverage should explain who may be affected, what is known, what remains unknown, and where readers can find official mitigation guidance."]
];

export default function EditorialPolicy() {
  return <main className="policy-page shell">
    <a className="back-link" href="/">← Back to Intelligence Hub</a>
    <div className="eyebrow">HOW WE WORK / EDITORIAL STANDARD</div>
    <h1>Trust is a <em>process.</em></h1>
    <p className="policy-lead">AI Intelligence Hub is designed to help readers understand technology developments without confusing speed with certainty.</p>
    <div className="policy-list">{standards.map(([title, body], index) => <section key={title}>
      <span>0{index + 1}</span><div><h2>{title}</h2><p>{body}</p></div>
    </section>)}</div>
    <p className="policy-foot">This site is an information service, not an emergency response channel or a substitute for official security guidance.</p>
  </main>;
}
