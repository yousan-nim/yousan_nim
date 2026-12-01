import { ContactCta } from "@/components/site/ContactCta";
import { Engagements } from "@/components/site/Engagements";
import { ArrowUpRight } from "@/components/site/Icons";
import { PageHero } from "@/components/site/PageHero";
import { services } from "@/data/site";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Software Consulting & Development Services",
  description: "Technology consulting and development for web applications, CRM, CMS, PMS, mobile, IoT, AI products, chatbots, cloud, servers, and DevOps.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <PageHero eyebrow="Technology consulting & software development" title={<>From business challenge to <em>technology that works.</em></>} intro="Yousan helps organizations understand where technology can create value, select an approach that fits, and deliver the solution—from web and mobile applications to IoT, AI, business platforms, cloud, and servers." />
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
