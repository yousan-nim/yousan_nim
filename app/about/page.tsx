import { JsonLd } from "@/components/seo/JsonLd";
import { ContactCta } from "@/components/site/ContactCta";
import { ArrowUpRight } from "@/components/site/Icons";
import { PageHero } from "@/components/site/PageHero";
import { founderExperience, site, technologies } from "@/data/site";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "About Yousan Software Studio",
  description: "Meet the founder-led software consulting and development team helping organizations adopt web, mobile, IoT, AI, cloud, and server technology.",
  path: "/about",
});

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": `${site.url}/#founder`,
  name: site.founder,
  alternateName: "Yousan Nim",
  jobTitle: "Founder & Lead Software Engineer",
  url: `${site.url}/about`,
  alumniOf: { "@type": "CollegeOrUniversity", name: "King Mongkut's University of Technology Thonburi" },
  knowsAbout: ["Full-stack development", "Artificial intelligence", "Machine learning", "Web applications", "Mobile applications", "IoT", "Cloud computing"],
  sameAs: [site.linkedin, site.github],
  worksFor: { "@id": `${site.url}/#organization` },
};

export default function AboutPage() {
  return (
    <>
      <JsonLd data={personJsonLd} />
      <PageHero eyebrow="About the team" title={<>Technology consulting with <em>engineering at the center.</em></>} intro="Yousan is a founder-led software consulting and development team based in Samut Prakan, helping organizations of every size adopt and improve technology." />
      <section className="section founder-section">
        <div className="container founder-layout">
          <div className="founder-mark" aria-hidden="true">PN</div>
          <div className="founder-copy">
            <p className="kicker">Founder &amp; lead engineer</p>
            <h2>Pongchanok Nuamteam</h2>
            <p className="founder-lead">Senior full-stack developer and AI engineer with software development and research experience since 2021.</p>
            <div className="founder-columns"><p>Pongchanok has delivered production web and mobile applications, IoT platforms, enterprise APIs, AI assistants, RAG systems, and cloud delivery pipelines. That experience connects early technology decisions with the realities of building, launching, and operating software.</p><p>Yousan is structured so organizations work directly with the person accountable for the recommendation and technical outcome. Trusted specialists join when a project requires additional product, design, or engineering capacity.</p></div>
            <div className="social-actions"><a href={site.linkedin} target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight className="icon" /></a><a href={site.github} target="_blank" rel="noreferrer">GitHub <ArrowUpRight className="icon" /></a></div>
          </div>
        </div>
      </section>
      <section className="section experience-section">
        <div className="container two-column-heading"><div><p className="kicker">Selected experience</p><h2>Research depth, production responsibility.</h2></div><div className="experience-list">{founderExperience.map(([year, title, copy]) => <article key={year}><span>{year}</span><div><h3>{title}</h3><p>{copy}</p></div></article>)}</div></div>
      </section>
      <section className="section education-section">
        <div className="container education-layout">
          <div><p className="kicker">Education</p><h2>Engineering foundation.</h2></div>
          <div className="education-card"><span>2017–2021</span><h3>B.Eng. Electronics &amp; Telecommunication Engineering</h3><p>King Mongkut&apos;s University of Technology Thonburi (KMUTT)</p><small>Followed by graduate research and teaching-assistant work in electrical engineering, computer vision, and speech AI.</small></div>
        </div>
        <div className="tech-rail" aria-label="Core technology"><div>{[...technologies, ...technologies].map((item, index) => <span key={`${item}-${index}`}>{item}</span>)}</div></div>
      </section>
      <ContactCta />
    </>
  );
}
