import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/seo/JsonLd";
import { ContactCta } from "@/components/site/ContactCta";
import { IrisCaseStudyMedia } from "@/components/site/IrisCaseStudyMedia";
import { PageHero } from "@/components/site/PageHero";
import { ProjectLinks } from "@/components/site/ProjectLinks";
import { ProjectVisual } from "@/components/site/ProjectVisual";
import { localizeProject } from "@/data/i18n-content";
import { getProject, projects, site } from "@/data/site";
import { createPageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const rawProject = getProject((await params).slug);
  if (!rawProject) return {};
  const project = localizeProject(rawProject, "th");
  return createPageMetadata({ title: `กรณีศึกษา ${project.title}`, description: project.copy, path: `/th/work/${project.slug}`, locale: "th" });
}

export default async function ThaiProjectPage({ params }: Props) {
  const rawProject = getProject((await params).slug);
  if (!rawProject) notFound();
  const project = localizeProject(rawProject, "th");
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.title,
    description: project.copy,
    url: `${site.url}/th/work/${project.slug}`,
    creator: { "@id": `${site.url}/#organization` },
    about: project.category,
    inLanguage: "th",
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <nav className="container breadcrumb" aria-label="เส้นทางนำทาง"><a href="/th">หน้าแรก</a><span>/</span><a href="/th/work">ผลงาน</a><span>/</span><span aria-current="page">{project.title}</span></nav>
      <PageHero eyebrow={project.category} title={<>{project.title}: <em>{project.outcome}</em></>} intro={project.copy}>
        <ProjectLinks links={project.links} locale="th" />
      </PageHero>
      <section className="case-study">
        <div className="container"><ProjectVisual title={project.title} visual={project.visual} className="case-visual" /></div>
        <div className="container case-meta"><div><span>บริบท</span><strong>{project.context}</strong></div><div><span>ความรับผิดชอบ</span><strong>{project.role}</strong></div></div>
        <div className="container metric-grid">{project.metrics.map(([value, label]) => <div key={label}><strong>{value}</strong><span>{label}</span></div>)}</div>
        {project.slug === "iris-line-commerce-assistant" ? <IrisCaseStudyMedia locale="th" /> : null}
        <div className="container case-narrative">
          <section><p className="kicker">01 / ความท้าทาย</p><h2>สิ่งที่ต้องเปลี่ยนแปลง</h2><p>{project.challenge}</p></section>
          <section><p className="kicker">02 / แนวทาง</p><h2>วิธีพางานไปข้างหน้า</h2><ol className="number-list">{project.approach.map((item, index) => <li key={item}><span>0{index + 1}</span>{item}</li>)}</ol></section>
          <section><p className="kicker">03 / ผลลัพธ์</p><h2>สิ่งที่การส่งมอบทำได้</h2><p>{project.result}</p><ul className="tech-list" aria-label="เทคโนโลยีที่ใช้">{project.stack.map((item) => <li key={item}>{item}</li>)}</ul></section>
        </div>
      </section>
      <ContactCta locale="th" />
    </>
  );
}
