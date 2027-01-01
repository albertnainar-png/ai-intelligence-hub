const sections = [
  {
    number: "01",
    title: "Artificial Intelligence",
    description: "Research, model releases, tools, policy, and the people shaping AI.",
    tag: "AI WATCH"
  },
  {
    number: "02",
    title: "Cybersecurity & Breaches",
    description: "Confirmed incidents, data exposures, ransomware, and response updates.",
    tag: "THREAT WATCH"
  },
  {
    number: "03",
    title: "Vulnerabilities & Advisories",
    description: "Security flaws, affected products, severity, and mitigation guidance.",
    tag: "SECURITY DESK"
  },
  {
    number: "04",
    title: "Global Technology",
    description: "Digital infrastructure, regulation, privacy, and major technology shifts.",
    tag: "WORLD SIGNAL"
  }
];

const principles = [
  "Confirmed facts are separated from allegations.",
  "Every report links back to its original source.",
  "Dates and updates are shown clearly.",
  "Practical impact matters more than sensational headlines."
];

export default function Home() {
  return (
    <main>
      <div className="topline">
        <div className="shell topbar">
          <a className="brand" href="#" aria-label="AI Intelligence Hub home">
            <span className="brand-mark">AI<span>.</span></span>
            <span className="brand-name">INTELLIGENCE HUB</span>
          </a>
          <span className="topbar-note">INDEPENDENT TECHNOLOGY BRIEFING</span>
        </div>
      </div>

      <section className="hero shell">
        <div className="hero-copy">
          <div className="eyebrow"><span className="pulse" /> SIGNAL OVER NOISE</div>
          <h1>Understand what’s<br /><em>happening next.</em></h1>
          <p className="hero-intro">
            Intelligence on artificial intelligence, cyber threats, data breaches,
            vulnerabilities, and the technology shaping our world.
          </p>
          <div className="hero-actions">
            <a className="primary-link" href="#coverage">Explore coverage <span>↘</span></a>
            <span className="quiet-note">SOURCE-FIRST. IMPACT-FOCUSED.</span>
          </div>
        </div>
        <div className="hero-art" aria-label="Abstract network illustration">
          <div className="orbit orbit-one" />
          <div className="orbit orbit-two" />
          <div className="orbit orbit-three" />
          <div className="core">AI<span>.</span></div>
          <span className="node node-a">01 / INTELLIGENCE</span>
          <span className="node node-b">02 / SECURITY</span>
          <span className="node node-c">03 / THE WORLD</span>
          <span className="art-cross cross-a">+</span>
          <span className="art-cross cross-b">+</span>
        </div>
      </section>

      <section className="ticker" aria-label="Coverage topics">
        <div className="shell ticker-inner">
          <span>WHAT WE TRACK</span>
          <b>ARTIFICIAL INTELLIGENCE</b><i>✳</i>
          <b>CYBERSECURITY</b><i>✳</i>
          <b>DATA BREACHES</b><i>✳</i>
          <b>GLOBAL TECHNOLOGY</b>
        </div>
      </section>

      <section className="coverage shell" id="coverage">
        <div className="section-heading">
          <div>
            <div className="eyebrow">THE INTELLIGENCE DESK / 001</div>
            <h2>Four lenses.<br /><em>One connected world.</em></h2>
          </div>
          <p>Technology does not happen in silos. We connect the developments, risks, and decisions that matter.</p>
        </div>
        <div className="coverage-grid">
          {sections.map((section) => (
            <article className="coverage-card" key={section.number}>
              <div className="card-top"><span>{section.number}</span><span>{section.tag}</span></div>
              <div className="card-symbol">{section.number === "01" ? "⌘" : section.number === "02" ? "◈" : section.number === "03" ? "⌁" : "◎"}</div>
              <h3>{section.title}</h3>
              <p>{section.description}</p>
              <div className="card-bottom"><span>TRACKING CATEGORY</span><span>↗</span></div>
            </article>
          ))}
        </div>
      </section>

      <section className="method">
        <div className="shell method-inner">
          <div>
            <div className="eyebrow">OUR EDITORIAL STANDARD</div>
            <h2>Trust is built<br /><em>into the process.</em></h2>
          </div>
          <div className="principles">
            {principles.map((principle, index) => (
              <div className="principle" key={principle}>
                <span>0{index + 1}</span><p>{principle}</p><b>↗</b>
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer className="shell footer">
        <a className="brand" href="#"><span className="brand-mark">AI<span>.</span></span><span className="brand-name">INTELLIGENCE HUB</span></a>
        <p>Clarity in a world of constant change.</p>
        <span>© {new Date().getFullYear()} AI INTELLIGENCE HUB</span>
      </footer>
    </main>
  );
}
