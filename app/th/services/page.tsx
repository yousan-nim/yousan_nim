import { ContactCta } from "@/components/site/ContactCta";
import { Engagements } from "@/components/site/Engagements";
import { ArrowUpRight } from "@/components/site/Icons";
import { PageHero } from "@/components/site/PageHero";
import { localizeService } from "@/data/i18n-content";
import { services } from "@/data/site";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "บริการพัฒนาซอฟต์แวร์",
  description: "บริการวางแผนผลิตภัณฑ์ พัฒนา Web Application, Mobile, IoT, AI, Cloud และดูแลซอฟต์แวร์ต่อเนื่องโดย Yousan",
  path: "/th/services",
  locale: "th",
});

export default function ThaiServicesPage() {
  return (
    <>
      <PageHero eyebrow="บริการพัฒนาซอฟต์แวร์" title={<>พาร์ตเนอร์ด้านวิศวกรรมตั้งแต่ <em>ไอเดียจนถึงการใช้งานจริง</em></>} intro="Yousan รวมการคิดเชิงผลิตภัณฑ์ วิศวกรรม Full-stack, Applied AI และการส่งมอบระบบ Production เพื่อพาทีมจากโจทย์ที่ยังไม่ชัดไปสู่ซอฟต์แวร์ที่พร้อมใช้งาน" />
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
