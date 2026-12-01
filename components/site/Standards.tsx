import { engineeringStandards } from "@/data/site";
import { commonCopy, type Locale } from "@/data/i18n-common";
import { localizedStandards } from "@/data/i18n-content";

export function Standards({ locale = "en" }: { locale?: Locale }) {
  const copy = commonCopy[locale].home.standards;
  const items = locale === "th" ? localizedStandards.th : engineeringStandards;
  return (
    <section className="section standards-section">
      <div className="container standards-layout">
        <div className="standards-intro">
          <p className="kicker">{copy.kicker}</p>
          <h2>{copy.title}</h2>
          <p>{copy.intro}</p>
        </div>
        <dl className="standards-list">
          {items.map(([title, description], index) => (
            <div key={title}><dt><span>0{index + 1}</span>{title}</dt><dd>{description}</dd></div>
          ))}
        </dl>
      </div>
    </section>
  );
}
