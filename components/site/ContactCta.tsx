import { ArrowUpRight } from "@/components/site/Icons";
import { commonCopy, type Locale } from "@/data/i18n-common";
import { site } from "@/data/site";

export function ContactCta({ locale = "en" }: { locale?: Locale }) {
  const copy = commonCopy[locale].home.contact;
  const prefix = locale === "th" ? "/th" : "";
  return (
    <section className="contact-section">
      <div className="container contact-layout">
        <p className="kicker">{copy.kicker}</p>
        <div>
          <h2>{copy.title}</h2>
          <p>{copy.intro}</p>
          <a className="contact-link" href={`${prefix}/contact`}>{copy.link} <ArrowUpRight className="contact-icon" /></a>
          <p className="contact-email">{copy.orEmail} <a href={`mailto:${site.email}`}>{site.email}</a></p>
        </div>
      </div>
    </section>
  );
}
