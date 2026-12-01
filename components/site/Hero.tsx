import { ArrowDown, ArrowUpRight } from "@/components/site/Icons";
import { commonCopy, type Locale } from "@/data/i18n-common";

export function Hero({ locale = "en" }: { locale?: Locale }) {
  const copy = commonCopy[locale].home.hero;
  const prefix = locale === "th" ? "/th" : "";
  const system = locale === "th"
    ? { label: "ระบบส่งมอบ", active: "พร้อมทำงาน", steps: [["01", "ค้นหาโจทย์", "ข้อมูล"], ["02", "ออกแบบ", "ระบบ"], ["03", "ส่งมอบ", "ผลิตภัณฑ์"]] }
    : { label: "Delivery system", active: "Active", steps: [["01", "Discover", "Signal"], ["02", "Design", "System"], ["03", "Deliver", "Product"]] };
  return (
    <section className="hero" id="top">
      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="eyebrow"><span aria-hidden="true" /> {copy.eyebrow}</p>
          <h1>{copy.title} <em>{copy.emphasis}</em></h1>
          <p className="hero-intro">{copy.intro}</p>
          <div className="hero-actions"><a className="button button-primary" href={`${prefix}/contact`}>{copy.primary} <ArrowUpRight className="icon" /></a><a className="text-link" href={`${prefix}/work`}>{copy.secondary} <ArrowDown className="icon" /></a></div>
        </div>
        <div className="hero-system" aria-label="Yousan product delivery system">
          <div className="system-label"><span>{system.label}</span><span>● {system.active}</span></div>
          <div className="system-orbit" aria-hidden="true"><i /><i /><strong>Y</strong><b /><b /><b /></div>
          <ol>{system.steps.map(([number, title, label]) => <li key={number}><span>{number}</span><strong>{title}</strong><small>{label}</small></li>)}</ol>
        </div>
      </div>
      <div className="container proof-strip"><p>{copy.proofLabel}</p><dl>{copy.stats.map(([value, label]) => <div key={value}><dt>{value}</dt><dd>{label}</dd></div>)}</dl></div>
    </section>
  );
}
