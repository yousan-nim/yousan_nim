import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/seo/JsonLd";
import { ContactCta } from "@/components/site/ContactCta";
import { IrisCaseStudyMedia } from "@/components/site/IrisCaseStudyMedia";
import { PageHero } from "@/components/site/PageHero";
import { ProjectLinks } from "@/components/site/ProjectLinks";
import { ProjectVisual } from "@/components/site/ProjectVisual";
import { getProject, projects, site } from "@/data/site";
import { createPageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = getProject((await params).slug);
  if (!project) return {};
  return createPageMetadata({ title: `${project.title} Case Study`, description: project.copy, path: `/work/${project.slug}` });
}

export default async function ProjectPage({ params }: Props) {
  const project = getProject((await params).slug);
  if (!project) notFound();
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.title,
    description: project.copy,
    url: `${site.url}/work/${project.slug}`,
    creator: { "@id": `${site.url}/#organization` },
    about: project.category,
    inLanguage: "en",
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <nav className="container breadcrumb" aria-label="Breadcrumb"><a href="/">Home</a><span>/</span><a href="/work">Work</a><span>/</span><span aria-current="page">{project.title}</span></nav>
      <PageHero eyebrow={project.category} title={<>{project.title}: <em>{project.outcome}</em></>} intro={project.copy}>
        <ProjectLinks links={project.links} />
      </PageHero>
      <section className="case-study">
        <div className="container"><ProjectVisual title={project.title} visual={project.visual} className="case-visual" /></div>
        <div className="container case-meta"><div><span>Context</span><strong>{project.context}</strong></div><div><span>Responsibility</span><strong>{project.role}</strong></div></div>
        <div className="container metric-grid">{project.metrics.map(([value, label]) => <div key={label}><strong>{value}</strong><span>{label}</span></div>)}</div>
        {project.slug === "iris-line-commerce-assistant" ? <IrisCaseStudyMedia /> : null}
        <div className="container case-narrative">
          <section><p className="kicker">01 / Challenge</p><h2>What had to change.</h2><p>{project.challenge}</p></section>
          <section><p className="kicker">02 / Approach</p><h2>How the work moved forward.</h2><ol className="number-list">{project.approach.map((item, index) => <li key={item}><span>0{index + 1}</span>{item}</li>)}</ol></section>
          <section><p className="kicker">03 / Result</p><h2>What the delivery achieved.</h2><p>{project.result}</p><ul className="tech-list" aria-label="Technology used">{project.stack.map((item) => <li key={item}>{item}</li>)}</ul></section>
        </div>
      </section>
      <ContactCta />
    </>
  );
}
