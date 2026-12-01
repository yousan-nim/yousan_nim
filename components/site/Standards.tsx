import { engineeringStandards } from "@/data/site";

export function Standards() {
  return (
    <section className="section standards-section">
      <div className="container standards-layout">
        <div className="standards-intro">
          <p className="kicker">06 / Engineering standard</p>
          <h2>Built to be operated, understood, and improved.</h2>
          <p>Reliable software is more than a feature list. The delivery system covers quality, security, deployment, documentation, and ownership from the start.</p>
        </div>
        <dl className="standards-list">
          {engineeringStandards.map(([title, copy], index) => (
            <div key={title}><dt><span>0{index + 1}</span>{title}</dt><dd>{copy}</dd></div>
          ))}
        </dl>
      </div>
    </section>
  );
}
