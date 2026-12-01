import { services } from "@/data/site";
import { ArrowUpRight } from "@/components/site/Icons";

export function Services() {
  return (
    <section className="section" id="services">
      <div className="container">
        <div className="section-heading">
          <p className="kicker">01 / Capabilities</p>
          <div>
            <h2>One partner from first question to production.</h2>
            <p>Product thinking and hands-on engineering stay connected, so the result is useful, maintainable, and ready for real users.</p>
          </div>
        </div>
        <div className="services-grid">
          {services.map((service) => (
            <article className="service-card" key={service.index}>
              <span>{service.index}</span>
              <div><h3>{service.title}</h3><p>{service.copy}</p></div>
              <ul aria-label={`${service.title} capabilities`}>
                {service.tags.map((tag) => <li key={tag}>{tag}</li>)}
              </ul>
              <a className="card-link" href={`/services/${service.slug}`}>Explore service <ArrowUpRight className="icon" /></a>
            </article>
          ))}
        </div>
        <div className="section-end"><a className="text-link" href="/services">View all software services <ArrowUpRight className="icon" /></a></div>
      </div>
    </section>
  );
}
