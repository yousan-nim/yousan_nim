import { PageHero } from "@/components/site/PageHero";
import { site } from "@/data/site";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Website & Engagement Terms",
  description: "General website and project engagement information for Yousan Software Studio clients and visitors.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <>
      <PageHero eyebrow="Company information" title={<>Website &amp; engagement <em>terms.</em></>} intro="General terms for this website. Software projects are governed by their own signed proposal and contract." />
      <article className="container legal-content">
        <p className="legal-updated">Last updated: 2 December 2026</p>
        <section><h2>Website information</h2><p>This website describes Yousan&apos;s capabilities and selected professional experience. It is provided for general information and does not constitute a binding offer, guarantee, or professional legal advice.</p></section>
        <section><h2>Project agreements</h2><p>No project begins solely because a website form or email was sent. Scope, deliverables, milestones, fees, payment terms, responsibilities, acceptance criteria, confidentiality, intellectual-property ownership, and support are defined in a written proposal or contract.</p></section>
        <section><h2>Portfolio information</h2><p>Case studies summarize work performed by the founder in professional roles or delivery engagements. Some client details may be generalized to respect confidentiality. Metrics are presented from the available project record and should be read in their stated context.</p></section>
        <section><h2>Third-party services</h2><p>Projects and this website may rely on third-party platforms, libraries, hosting providers, or external links. Their availability and terms are controlled by their respective providers.</p></section>
        <section><h2>Intellectual property</h2><p>The Yousan name, website design, and original website content remain the property of their respective owner. Project-specific ownership and third-party licenses are determined by the applicable project agreement.</p></section>
        <section><h2>Changes</h2><p>These website terms may be updated when the website, services, or legal requirements change. The effective date appears at the top of this page.</p></section>
        <section><h2>Contact</h2><p>Questions about these terms can be sent to <a href={`mailto:${site.email}`}>{site.email}</a>.</p></section>
      </article>
    </>
  );
}
