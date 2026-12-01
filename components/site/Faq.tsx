import { faqs } from "@/data/site";
import { commonCopy, type Locale } from "@/data/i18n-common";
import { localizedFaqs } from "@/data/i18n-content";

export function Faq({ locale = "en" }: { locale?: Locale }) {
  const copy = commonCopy[locale].home.faq;
  const items = locale === "th" ? localizedFaqs.th : faqs;
  return (
    <section className="section faq-section">
      <div className="container faq-layout">
        <div><p className="kicker">{copy.kicker}</p><h2>{copy.title}</h2></div>
        <div className="faq-list">
          {items.map(([question, answer]) => (
            <details key={question}><summary>{question}<span aria-hidden="true">+</span></summary><p>{answer}</p></details>
          ))}
        </div>
      </div>
    </section>
  );
}
