import { ArrowDown, ArrowUpRight } from "@/components/site/Icons";

const deliveryPath = [
  ["01", "Discover", "Signal"],
  ["02", "Design", "System"],
  ["03", "Deliver", "Product"],
] as const;

export function Hero() {
  return (
    <section className="hero" id="top">
      <div className="site-container hero-grid">
        <div className="hero-copy">
          <p className="eyebrow">
            <span className="status-dot" aria-hidden="true" />
            Independent product engineering studio
          </p>
          <h1>
            Software that moves
            <span>business forward.</span>
          </h1>
          <p className="hero-intro">
            Strategy, design, and engineering for ambitious web platforms,
            mobile products, and AI experiences.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="mailto:pongchanok.nt@gmail.com">
              Build with Yousan
              <ArrowUpRight className="icon" />
            </a>
            <a className="text-link" href="#work">
              Explore selected work
              <ArrowDown className="icon" />
            </a>
          </div>
        </div>

        <div className="hero-system" aria-label="From signal to shipped product">
          <div className="system-topline">
            <span>Delivery system</span>
            <span className="system-live">
              <span aria-hidden="true" /> Active
            </span>
          </div>

          <div className="system-map" aria-hidden="true">
            <div className="map-orbit map-orbit-one" />
            <div className="map-orbit map-orbit-two" />
            <div className="map-core">
              <span>Y</span>
            </div>
            <span className="map-node map-node-one" />
            <span className="map-node map-node-two" />
            <span className="map-node map-node-three" />
          </div>

          <ol className="delivery-path">
            {deliveryPath.map(([number, label, output]) => (
              <li key={number}>
                <span>{number}</span>
                <strong>{label}</strong>
                <small>{output}</small>
              </li>
            ))}
          </ol>
        </div>
      </div>

      <div className="site-container proof-strip" aria-label="Studio highlights">
        <p>Bangkok / Working worldwide</p>
        <dl>
          <div>
            <dt>10+</dt>
            <dd>Products across web, AI &amp; research</dd>
          </div>
          <div>
            <dt>75%</dt>
            <dd>API response time improvement</dd>
          </div>
          <div>
            <dt>End-to-end</dt>
            <dd>From product thinking to production</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
