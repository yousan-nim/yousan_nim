import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/seo/JsonLd";
import { ContactCta } from "@/components/site/ContactCta";
import { ArrowUpRight } from "@/components/site/Icons";
import { PageHero } from "@/components/site/PageHero";
import { ProjectCard } from "@/components/site/Work";
import { localizeService } from "@/data/i18n-content";
import { getService, projects, services, site } from "@/data/site";
import { createPageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const rawService = getService((await params).slug);
  if (!rawService) return {};
  const service = localizeService(rawService, "th");
  return createPageMetadata({ title: `${service.seoTitle} ในประเทศไทย`, description: service.intro, path: `/th/services/${service.slug}`, locale: "th" });
}

export default async function ThaiServicePage({ params }: Props) {
  const rawService = getService((await params).slug);
  if (!rawService) notFound();
  const service = localizeService(rawService, "th");
  const relatedProjects = projects.filter((project) => rawService.relatedProjectSlugs.includes(project.slug as never));
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.seoTitle,
    description: service.intro,
    url: `${site.url}/th/services/${service.slug}`,
    provider: { "@id": `${site.url}/#organization` },
    areaServed: ["ประเทศไทย", "ทั่วโลก"],
    serviceType: service.title,
    inLanguage: "th",
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <nav className="container breadcrumb" aria-label="เส้นทางนำทาง"><a href="/th">หน้าแรก</a><span>/</span><a href="/th/services">บริการ</a><span>/</span><span aria-current="page">{service.title}</span></nav>
      <PageHero eyebrow={`บริการ ${service.index}`} title={<>{service.title} <em>เพื่อการส่งมอบจริง</em></>} intro={service.intro}>
        <div className="page-hero-actions"><a className="button button-primary" href="/th/contact">พูดคุยเกี่ยวกับบริการนี้ <ArrowUpRight className="icon" /></a></div>
      </PageHero>
      <section className="content-section detail-section">
        <div className="container outcome-strip">
          {service.outcomes.map((outcome, index) => <div key={outcome}><span>0{index + 1}</span><strong>{outcome}</strong></div>)}
        </div>
        <div className="container two-column-detail">
          <section><p className="kicker">เหมาะกับเมื่อ</p><h2>เลือกบริการนี้เมื่อ…</h2><ul className="check-list">{service.fit.map((item) => <li key={item}>{item}</li>)}</ul></section>
          <section><p className="kicker">สิ่งที่จะได้รับ</p><h2>ผลลัพธ์ที่ชัดเจน ไม่ใช่กิจกรรมที่คลุมเครือ</h2><ol className="number-list">{service.deliverables.map((item, index) => <li key={item}><span>0{index + 1}</span>{item}</li>)}</ol></section>
        </div>
      </section>
      {relatedProjects.length > 0 && <section className="section work-section"><div className="container"><div className="section-heading work-heading"><p className="kicker">หลักฐานจากผลงาน</p><div><h2>ประสบการณ์ที่อยู่เบื้องหลังบริการ</h2><p>ตัวอย่างการส่งมอบที่เชื่อมโยงกับความสามารถด้านนี้</p></div></div><div className="projects-grid compact-projects">{relatedProjects.map((project) => <ProjectCard key={project.slug} project={project} locale="th" />)}</div></div></section>}
      <ContactCta locale="th" />
    </>
  );
}
