import { ContactCta } from "@/components/site/ContactCta";
import { Engagements } from "@/components/site/Engagements";
import { ArrowUpRight } from "@/components/site/Icons";
import { PageHero } from "@/components/site/PageHero";
import { localizeService } from "@/data/i18n-content";
import { services } from "@/data/site";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "บริการที่ปรึกษาและพัฒนาซอฟต์แวร์",
  description: "บริการที่ปรึกษาและพัฒนา Web Application, CRM, CMS, PMS, Mobile, IoT, AI Product, AI Chatbot, Cloud, Server และ DevOps โดย Yousan",
  path: "/th/services",
  locale: "th",
});

export default function ThaiServicesPage() {
  return (
    <>
      <PageHero eyebrow="ที่ปรึกษาเทคโนโลยีและพัฒนาซอฟต์แวร์" title={<>จากโจทย์ขององค์กร สู่ <em>เทคโนโลยีที่ใช้ได้จริง</em></>} intro="Yousan ช่วยองค์กรค้นหาว่าเทคโนโลยีสร้างคุณค่าได้ตรงไหน เลือกแนวทางที่เหมาะสม และส่งมอบ Solution ตั้งแต่ Web, Mobile และ IoT ไปจนถึง AI, Business Platform, Cloud และ Server" />
      <section className="content-section">
        <div className="container service-directory">
          {services.map((rawService) => {
            const service = localizeService(rawService, "th");
            return (
              <article key={service.slug}>
                <div><span>{service.index}</span><p>{service.tags.join(" / ")}</p></div>
                <div><h2>{service.title}</h2><p>{service.copy}</p><ul>{service.outcomes.map((outcome) => <li key={outcome}>{outcome}</li>)}</ul></div>
                <a href={`/th/services/${service.slug}`} aria-label={`ดูบริการ ${service.title}`}>ดูรายละเอียด <ArrowUpRight className="icon" /></a>
              </article>
            );
          })}
        </div>
      </section>
      <Engagements locale="th" />
      <ContactCta locale="th" />
    </>
  );
}
