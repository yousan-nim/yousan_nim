import { process, technologies } from "@/data/site";

export function ProcessAbout() {
  return (
    <>
      <section className="section" id="process">
        <div className="container process-layout">
          <div className="process-intro">
            <p className="kicker">03 / The process</p>
            <h2>Clarity first. Working software early.</h2>
            <p>No black box and no long wait for a grand reveal. Every phase has a concrete output and a visible decision.</p>
          </div>
          <ol className="process-list">
            {process.map(([number, title, copy]) => (
              <li key={number}><span>{number}</span><h3>{title}</h3><p>{copy}</p></li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section about-section" id="about">
        <div className="container about-layout">
          <div className="about-label"><p className="kicker">04 / The studio</p><span aria-hidden="true">Y</span></div>
          <div className="about-copy">
            <h2>Small studio. Senior ownership. Fewer handoffs.</h2>
            <p className="about-lead">Yousan is an independent product engineering studio led by Pongchanok Nuamteam, a full-stack developer and AI engineer based in Bangkok.</p>
            <div className="about-details">
              <p>I work directly with founders and product teams—from shaping the first version to building the production system behind it. When a project needs more hands, I bring in a focused network of trusted collaborators.</p>
              <dl>
                <div><dt>Focus</dt><dd>Web / Mobile / AI</dd></div>
                <div><dt>Based</dt><dd>Bangkok, Thailand</dd></div>
                <div><dt>Working</dt><dd>Worldwide / Remote</dd></div>
              </dl>
            </div>
          </div>
        </div>
        <div className="tech-rail" aria-label="Core technology">
          <div>{[...technologies, ...technologies].map((item, index) => <span key={`${item}-${index}`}>{item}</span>)}</div>
        </div>
      </section>
    </>
  );
}
