import { ArrowUpRight } from "@/components/site/Icons";
import { site } from "@/data/site";

export function ContactCta() {
  return (
    <section className="contact-section">
      <div className="container contact-layout">
        <p className="kicker">08 / Start a conversation</p>
        <div>
          <h2>Have a product that needs to work?</h2>
          <p>Share the challenge, current stage, timeline, and what a successful outcome looks like. You will hear directly from the engineer leading the work.</p>
          <a className="contact-link" href="/contact">Tell us about the project <ArrowUpRight className="contact-icon" /></a>
          <p className="contact-email">Or email <a href={`mailto:${site.email}`}>{site.email}</a></p>
        </div>
      </div>
    </section>
  );
}
