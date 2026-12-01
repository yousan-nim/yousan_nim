import { ArrowDown, ArrowUpRight } from "@/components/site/Icons";

export function Hero() {
  return (
    <section className="hero" id="top">
      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="eyebrow"><span aria-hidden="true" /> Independent product engineering studio</p>
          <h1>Software that moves <em>business forward.</em></h1>
          <p className="hero-intro">Strategy, design, and engineering for ambitious web platforms, mobile products, and AI experiences.</p>
          <div className="hero-actions"><a className="button button-primary" href="mailto:pongchanok.nt@gmail.com">Build with Yousan <ArrowUpRight className="icon" /></a><a className="text-link" href="#work">Explore selected work <ArrowDown className="icon" /></a></div>
        </div>
        <div className="hero-system" aria-label="Yousan product delivery system">
          <div className="system-label"><span>Delivery system</span><span>● Active</span></div>
          <div className="system-orbit" aria-hidden="true"><i /><i /><strong>Y</strong><b /><b /><b /></div>
          <ol><li><span>01</span><strong>Discover</strong><small>Signal</small></li><li><span>02</span><strong>Design</strong><small>System</small></li><li><span>03</span><strong>Deliver</strong><small>Product</small></li></ol>
        </div>
      </div>
      <div className="container proof-strip"><p>Bangkok / Working worldwide</p><dl><div><dt>10+</dt><dd>Products across web, AI &amp; research</dd></div><div><dt>~75%</dt><dd>API response time improvement</dd></div><div><dt>End-to-end</dt><dd>Product thinking to production</dd></div></dl></div>
    </section>
  );
}
