import { JsonLd } from "@/components/seo/JsonLd";
import { ContactForm } from "@/components/site/ContactForm";
import { PageHero } from "@/components/site/PageHero";
import { site } from "@/data/site";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "ติดต่อทีมที่ปรึกษาและพัฒนาซอฟต์แวร์",
  description: "พูดคุยว่าองค์กรของคุณจะเริ่มใช้หรือยกระดับ Web, Mobile, IoT, AI, Business Platform, Cloud และ Server ได้อย่างไรกับ Yousan",
  path: "/th/contact",
  locale: "th",
});

const contactJsonLd = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  name: "ติดต่อ Yousan Software Studio",
  url: `${site.url}/th/contact`,
  about: { "@id": `${site.url}/#organization` },
  inLanguage: "th",
};

export default function ThaiContactPage() {
  return (
    <>
      <JsonLd data={contactJsonLd} />
      <PageHero eyebrow="เริ่มจากโจทย์ด้านเทคโนโลยี" title={<>เล่าสิ่งที่องค์กรต้องการ <em>เริ่มหรือปรับปรุง</em></>} intro="ไม่จำเป็นต้องมี Technical Specification ที่สมบูรณ์ เพียงเล่าสถานการณ์ปัจจุบัน คนหรือกระบวนการที่ได้รับผลกระทบ และผลลัพธ์ที่ต้องการ" />
      <section className="content-section contact-page-section">
        <div className="container contact-page-layout">
          <aside><p className="kicker">ติดต่อโดยตรง</p><h2>เริ่มจากปัญหาที่ต้องแก้</h2><p>ไม่จำเป็นต้องมี Specification ที่สมบูรณ์ ข้อความแรกที่เป็นประโยชน์ควรอธิบายสถานการณ์ปัจจุบัน ผู้ที่ได้รับผลกระทบ และความสำเร็จจะทำให้อะไรเปลี่ยนไป</p><dl><div><dt>อีเมล</dt><dd><a href={`mailto:${site.email}`}>{site.email}</a></dd></div><div><dt>ที่ตั้ง</dt><dd>สมุทรปราการ ประเทศไทย</dd></div><div><dt>พื้นที่ให้บริการ</dt><dd>ประเทศไทยและทั่วโลก</dd></div><div><dt>ผู้ตอบกลับ</dt><dd>ผู้ก่อตั้งโดยตรง</dd></div></dl></aside>
          <ContactForm locale="th" />
        </div>
      </section>
    </>
  );
}
