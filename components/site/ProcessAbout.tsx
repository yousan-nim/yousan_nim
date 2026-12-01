import { ArrowUpRight } from "@/components/site/Icons";
import { commonCopy, type Locale } from "@/data/i18n-common";
import { localizedProcess } from "@/data/i18n-content";
import { process, technologies } from "@/data/site";

export function ProcessAbout({ locale = "en" }: { locale?: Locale }) {
  const copy = commonCopy[locale].home;
  const prefix = locale === "th" ? "/th" : "";
  const processItems = locale === "th" ? localizedProcess.th : process;
  return (
    <>
      <section className="section" id="process">
        <div className="container process-layout">
          <div className="process-intro">
            <p className="kicker">{copy.process.kicker}</p>
            <h2>{copy.process.title}</h2>
            <p>{copy.process.intro}</p>
            <a className="text-link process-link" href={`${prefix}/process`}>{copy.process.link} <ArrowUpRight className="icon" /></a>
          </div>
          <ol className="process-list">
            {processItems.map(([number, title, description]) => (
              <li key={number}><span>{number}</span><h3>{title}</h3><p>{description}</p></li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section about-section" id="about">
        <div className="container about-layout">
          <div className="about-label"><p className="kicker">{copy.about.kicker}</p><span aria-hidden="true">Y</span></div>
          <div className="about-copy">
            <h2>{copy.about.title}</h2>
            <p className="about-lead">{copy.about.lead}</p>
            <div className="about-details">
              <div><p>{copy.about.body}</p><a className="about-link" href={`${prefix}/about`}>{copy.about.link} <ArrowUpRight className="icon" /></a></div>
              <dl>
                {copy.about.facts.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
              </dl>
            </div>
          </div>
        </div>
        <div className="tech-rail" aria-label="Core technology">
          <div>{[...technologies, ...technologies].map((item, index) => <span key={`${item}-${index}`}>{item}</span>)}</div>
        </div>
      </section>
    </>
  );
}
