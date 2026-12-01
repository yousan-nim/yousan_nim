import { ArrowUpRight } from "@/components/site/Icons";
import { process, technologies } from "@/data/site";

export function ProcessAbout() {
  return (
    <>
      <section className="section" id="process">
        <div className="container process-layout">
          <div className="process-intro">
            <p className="kicker">03 / Delivery process</p>
            <h2>Clarity first. Working software early.</h2>
            <p>No black box and no long wait for a grand reveal. Every phase has a concrete output, a visible decision, and an accountable owner.</p>
            <a className="text-link process-link" href="/process">See the full delivery standard <ArrowUpRight className="icon" /></a>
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
          <div className="about-label"><p className="kicker">04 / The company</p><span aria-hidden="true">Y</span></div>
          <div className="about-copy">
            <h2>Founder-led. Senior ownership. Fewer handoffs.</h2>
            <p className="about-lead">Yousan is a software development company led by Pongchanok Nuamteam, a senior full-stack and AI engineer based in Thailand.</p>
            <div className="about-details">
              <div><p>Each engagement is led directly by the person responsible for the technical outcome. When scope requires more capacity, Yousan assembles a focused group of trusted design and engineering collaborators.</p><a className="about-link" href="/about">Meet the founder <ArrowUpRight className="icon" /></a></div>
              <dl>
                <div><dt>Focus</dt><dd>Web / Mobile / AI / Cloud</dd></div>
                <div><dt>Based</dt><dd>Samut Prakan, Thailand</dd></div>
                <div><dt>Serving</dt><dd>Thailand / Worldwide</dd></div>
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
