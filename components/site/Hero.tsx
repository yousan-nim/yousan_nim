import { ArrowDown, ArrowUpRight } from "@/components/site/Icons";

export function Hero() {
  return (
    <section className="hero" id="top">
      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="eyebrow"><span aria-hidden="true" /> Software development company · Thailand</p>
          <h1>Web, mobile &amp; AI <em>software that works.</em></h1>
          <p className="hero-intro">Yousan designs and builds production software for startups and growing businesses—from product discovery and architecture to launch and ongoing support.</p>
          <div className="hero-actions"><a className="button button-primary" href="/contact">Start a project <ArrowUpRight className="icon" /></a><a className="text-link" href="/work">Explore selected work <ArrowDown className="icon" /></a></div>
        </div>
        <div className="hero-system" aria-label="Yousan product delivery system">
          <div className="system-label"><span>Delivery system</span><span>● Active</span></div>
          <div className="system-orbit" aria-hidden="true"><i /><i /><strong>Y</strong><b /><b /><b /></div>
          <ol><li><span>01</span><strong>Discover</strong><small>Signal</small></li><li><span>02</span><strong>Design</strong><small>System</small></li><li><span>03</span><strong>Deliver</strong><small>Product</small></li></ol>
        </div>
      </div>
      <div className="container proof-strip"><p>Founder-led / Working worldwide</p><dl><div><dt>Since 2021</dt><dd>Software engineering and applied AI experience</dd></div><div><dt>~8s → ~2s</dt><dd>Measured worst-case API latency improvement</dd></div><div><dt>iOS + Android</dt><dd>Connected healthcare product shipped to both stores</dd></div></dl></div>
    </section>
  );
}
