import { JsonLd } from "@/components/seo/JsonLd";
import { ContactForm } from "@/components/site/ContactForm";
import { PageHero } from "@/components/site/PageHero";
import { site } from "@/data/site";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Contact a Software Development Company",
  description: "Discuss a web, mobile, AI, IoT, cloud, or software modernization project directly with Yousan's founder and lead engineer.",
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
      <PageHero eyebrow="Start a software project" title={<>Tell us what needs to <em>exist or improve.</em></>} intro="Share enough context to understand the problem, urgency, and desired outcome. You will receive a direct response from the engineer who would lead the work." />
      <section className="content-section contact-page-section">
        <div className="container contact-page-layout">
          <aside><p className="kicker">Direct contact</p><h2>Start with the problem.</h2><p>A polished specification is not required. A useful first message explains the current situation, who is affected, and what success would change.</p><dl><div><dt>Email</dt><dd><a href={`mailto:${site.email}`}>{site.email}</a></dd></div><div><dt>Based</dt><dd>{site.location}</dd></div><div><dt>Serving</dt><dd>{site.serviceArea}</dd></div><div><dt>Response</dt><dd>Directly from the founder</dd></div></dl></aside>
          <ContactForm />
        </div>
      </section>
    </>
  );
}
