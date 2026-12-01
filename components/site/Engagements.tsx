import { engagements } from "@/data/site";

export function Engagements() {
  return (
    <section className="section engagement-section" id="engagements">
      <div className="container">
        <div className="section-heading">
          <p className="kicker">05 / Ways to work together</p>
          <div>
            <h2>Choose the engagement that matches the decision.</h2>
            <p>Start with clarity, a defined build, or ongoing engineering capacity. Scope, ownership, milestones, and commercial terms are written down before delivery begins.</p>
          </div>
        </div>
        <div className="engagement-grid">
          {engagements.map((engagement, index) => (
            <article key={engagement.title}>
              <span>0{index + 1}</span>
              <h3>{engagement.title}</h3>
              <p>{engagement.copy}</p>
              <small>{engagement.duration}</small>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
