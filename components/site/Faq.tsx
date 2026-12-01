import { faqs } from "@/data/site";

export function Faq() {
  return (
    <section className="section faq-section">
      <div className="container faq-layout">
        <div><p className="kicker">07 / Before we start</p><h2>Clear answers before the first proposal.</h2></div>
        <div className="faq-list">
          {faqs.map(([question, answer]) => (
            <details key={question}><summary>{question}<span aria-hidden="true">+</span></summary><p>{answer}</p></details>
          ))}
        </div>
      </div>
    </section>
  );
}
