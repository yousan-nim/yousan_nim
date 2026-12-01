import { engagements } from "@/data/site";
import { commonCopy, type Locale } from "@/data/i18n-common";
import { localizedEngagements } from "@/data/i18n-content";

export function Engagements({ locale = "en" }: { locale?: Locale }) {
  const copy = commonCopy[locale].home.engagements;
  const items = locale === "th" ? localizedEngagements.th : engagements;
  return (
    <section className="section engagement-section" id="engagements">
      <div className="container">
        <div className="section-heading">
          <p className="kicker">{copy.kicker}</p>
          <div>
            <h2>{copy.title}</h2>
            <p>{copy.intro}</p>
          </div>
        </div>
        <div className="engagement-grid">
          {items.map((engagement, index) => (
            <article key={engagement.title}>
              <span>0{index + 1}</span>
              <h3>{engagement.title}</h3>
              <p>{engagement.copy}</p>
              <small>{engagement.duration}</small>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
