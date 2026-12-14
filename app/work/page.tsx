import { ContactCta } from "@/components/site/ContactCta";
import { PageHero } from "@/components/site/PageHero";
import { ProjectCard } from "@/components/site/Work";
import { projects } from "@/data/site";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Software Development Case Studies",
  description: "Selected web, mobile, IoT, AI, and commerce-automation projects delivered by Yousan, including measurable engineering and production outcomes.",
  path: "/work",
});

export default function WorkPage() {
  return (
    <>
      <PageHero eyebrow="Software case studies" title={<>Evidence over <em>empty promises.</em></>} intro="A selection of software delivered across commercial buildings, connected healthcare, AI experiences, commerce automation, and data-heavy campaign operations." />
      <section className="section work-section work-directory">
        <div className="container projects-grid">{projects.map((project) => <ProjectCard key={project.slug} project={project} />)}</div>
      </section>
      <ContactCta />
    </>
  );
}
