import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/seo/JsonLd";
import { ContactCta } from "@/components/site/ContactCta";
import { ArrowUpRight } from "@/components/site/Icons";
import { PageHero } from "@/components/site/PageHero";
import { ProjectCard } from "@/components/site/Work";
import { getService, projects, services, site } from "@/data/site";
import { createPageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const service = getService((await params).slug);
  if (!service) return {};
  return createPageMetadata({ title: `${service.seoTitle} in Thailand`, description: service.intro, path: `/services/${service.slug}` });
}

export default async function ServicePage({ params }: Props) {
  const service = getService((await params).slug);
  if (!service) notFound();
  const relatedProjects = projects.filter((project) => service.relatedProjectSlugs.includes(project.slug as never));
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.seoTitle,
    description: service.intro,
    url: `${site.url}/services/${service.slug}`,
    provider: { "@id": `${site.url}/#organization` },
    areaServed: ["Thailand", "Worldwide"],
    serviceType: service.title,
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <nav className="container breadcrumb" aria-label="Breadcrumb"><a href="/">Home</a><span>/</span><a href="/services">Services</a><span>/</span><span aria-current="page">{service.title}</span></nav>
      <PageHero eyebrow={`Service ${service.index}`} title={<>{service.title} <em>for real delivery.</em></>} intro={service.intro}>
        <div className="page-hero-actions"><a className="button button-primary" href="/contact">Discuss this service <ArrowUpRight className="icon" /></a></div>
      </PageHero>
      <section className="content-section detail-section">
        <div className="container outcome-strip">
          {service.outcomes.map((outcome, index) => <div key={outcome}><span>0{index + 1}</span><strong>{outcome}</strong></div>)}
        </div>
        <div className="container two-column-detail">
          <section><p className="kicker">When it fits</p><h2>Use this service when…</h2><ul className="check-list">{service.fit.map((item) => <li key={item}>{item}</li>)}</ul></section>
          <section><p className="kicker">What is delivered</p><h2>Concrete outputs, not vague activity.</h2><ol className="number-list">{service.deliverables.map((item, index) => <li key={item}><span>0{index + 1}</span>{item}</li>)}</ol></section>
        </div>
      </section>
      {relatedProjects.length > 0 && <section className="section work-section"><div className="container"><div className="section-heading work-heading"><p className="kicker">Related evidence</p><div><h2>Experience behind the service.</h2><p>Selected delivery examples connected to this capability.</p></div></div><div className="projects-grid compact-projects">{relatedProjects.map((project) => <ProjectCard key={project.slug} project={project} />)}</div></div></section>}
      <ContactCta />
    </>
  );
}
