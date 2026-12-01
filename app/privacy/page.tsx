import { PageHero } from "@/components/site/PageHero";
import { site } from "@/data/site";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Privacy Policy",
  description: "Privacy information for visitors and prospective clients using the Yousan Software Studio website.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <>
      <PageHero eyebrow="Company information" title={<>Privacy <em>policy.</em></>} intro="How this website handles information when you browse the site or choose to contact Yousan." />
      <article className="container legal-content">
        <p className="legal-updated">Last updated: 2 December 2026</p>
        <section><h2>Information you choose to send</h2><p>The project enquiry form prepares an email in your own email application. The form contents are not uploaded to or stored by this website. Yousan receives the information only after you review and send the email.</p></section>
        <section><h2>Technical information</h2><p>The hosting provider may process standard request information such as IP address, browser type, requested URL, and timestamps for security, reliability, and service operation. This website does not currently use advertising trackers or analytics cookies.</p></section>
        <section><h2>Theme preference</h2><p>The light or dark theme preference is stored locally in your browser. It is not transmitted to Yousan and can be removed through your browser&apos;s site-data controls.</p></section>
        <section><h2>How contact information is used</h2><p>Information sent by email is used to respond to your enquiry, evaluate a potential engagement, prepare a proposal, or deliver an agreed service. It is not sold to third parties.</p></section>
        <section><h2>Retention and disclosure</h2><p>Business correspondence may be retained where reasonably needed for project delivery, accounting, legal obligations, or dispute resolution. Information may be shared with professional advisers or delivery partners only where necessary and subject to appropriate confidentiality expectations.</p></section>
        <section><h2>Your choices</h2><p>You may ask for access, correction, or deletion of personal information held in project correspondence, subject to applicable legal and contractual obligations.</p></section>
        <section><h2>Contact</h2><p>For privacy questions, email <a href={`mailto:${site.email}`}>{site.email}</a>.</p></section>
      </article>
    </>
  );
}
