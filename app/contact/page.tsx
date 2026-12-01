import { JsonLd } from "@/components/seo/JsonLd";
import { ContactForm } from "@/components/site/ContactForm";
import { PageHero } from "@/components/site/PageHero";
import { site } from "@/data/site";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Contact a Software Consulting Team",
  description: "Discuss how your organization can adopt or improve web, mobile, IoT, AI, business platform, cloud, or server technology with Yousan.",
  path: "/contact",
});

const contactJsonLd = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  name: "Contact Yousan Software Studio",
  url: `${site.url}/contact`,
  about: { "@id": `${site.url}/#organization` },
};

export default function ContactPage() {
  return (
    <>
      <JsonLd data={contactJsonLd} />
      <PageHero eyebrow="Start with a technology challenge" title={<>Tell us what your organization needs to <em>start or improve.</em></>} intro="You do not need to arrive with a finished technical specification. Share the current situation, the people or process affected, and the result you want to create." />
      <section className="content-section contact-page-section">
        <div className="container contact-page-layout">
          <aside><p className="kicker">Direct contact</p><h2>Start with the problem.</h2><p>A polished specification is not required. A useful first message explains the current situation, who is affected, and what success would change.</p><dl><div><dt>Email</dt><dd><a href={`mailto:${site.email}`}>{site.email}</a></dd></div><div><dt>Based</dt><dd>{site.location}</dd></div><div><dt>Serving</dt><dd>{site.serviceArea}</dd></div><div><dt>Response</dt><dd>Directly from the founder</dd></div></dl></aside>
          <ContactForm />
        </div>
      </section>
    </>
  );
}
