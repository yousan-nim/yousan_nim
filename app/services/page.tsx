import { ContactCta } from "@/components/site/ContactCta";
import { Engagements } from "@/components/site/Engagements";
import { ArrowUpRight } from "@/components/site/Icons";
import { PageHero } from "@/components/site/PageHero";
import { services } from "@/data/site";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Software Development Services",
  description: "Product discovery, web application development, mobile and IoT products, AI systems, cloud delivery, and ongoing software support from Yousan.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <PageHero eyebrow="Software development services" title={<>One engineering partner from <em>idea to operation.</em></>} intro="Yousan combines product thinking, full-stack engineering, applied AI, and production delivery so teams can move from an unclear problem to software that is ready to run." />
      <section className="content-section">
        <div className="container service-directory">
          {services.map((service) => (
            <article key={service.slug}>
              <div><span>{service.index}</span><p>{service.tags.join(" / ")}</p></div>
              <div><h2>{service.title}</h2><p>{service.copy}</p><ul>{service.outcomes.map((outcome) => <li key={outcome}>{outcome}</li>)}</ul></div>
              <a href={`/services/${service.slug}`} aria-label={`Explore ${service.title}`}>Explore <ArrowUpRight className="icon" /></a>
            </article>
          ))}
        </div>
      </section>
      <Engagements />
      <ContactCta />
    </>
  );
}
