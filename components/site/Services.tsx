import { services } from "@/data/site";
import { ArrowUpRight } from "@/components/site/Icons";
import { commonCopy, type Locale } from "@/data/i18n-common";
import { localizeService } from "@/data/i18n-content";

export function Services({ locale = "en" }: { locale?: Locale }) {
  const copy = commonCopy[locale].home.services;
  const prefix = locale === "th" ? "/th" : "";
  return (
    <section className="section" id="services">
      <div className="container">
        <div className="section-heading">
          <p className="kicker">{copy.kicker}</p>
          <div>
            <h2>{copy.title}</h2>
            <p>{copy.intro}</p>
          </div>
        </div>
        <div className="services-grid">
          {services.map((rawService) => {
            const service = localizeService(rawService, locale);
            return <article className="service-card" key={service.index}>
              <span>{service.index}</span>
              <div><h3>{service.title}</h3><p>{service.copy}</p></div>
              <ul aria-label={`${service.title} capabilities`}>{service.tags.map((tag) => <li key={tag}>{tag}</li>)}</ul>
              <a className="card-link" href={`${prefix}/services/${service.slug}`}>{copy.explore} <ArrowUpRight className="icon" /></a>
            </article>;
          })}
        </div>
        <div className="section-end"><a className="text-link" href={`${prefix}/services`}>{copy.viewAll} <ArrowUpRight className="icon" /></a></div>
      </div>
    </section>
  );
}
