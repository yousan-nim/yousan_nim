import { ContactCta } from "@/components/site/ContactCta";
import { Engagements } from "@/components/site/Engagements";
import { PageHero } from "@/components/site/PageHero";
import { Standards } from "@/components/site/Standards";
import { localizedProcess } from "@/data/i18n-content";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "ขั้นตอนการพัฒนาซอฟต์แวร์",
  description: "ขั้นตอนที่ Yousan ใช้กำหนดขอบเขต ออกแบบ พัฒนา เปิดใช้งาน และดูแลซอฟต์แวร์ ด้วยการตัดสินใจและมาตรฐานการส่งมอบที่โปร่งใส",
  path: "/th/process",
  locale: "th",
});

const workingTerms = [
  ["ขอบเขตและการรับมอบ", "ข้อเสนอจะระบุผลลัพธ์ งานที่รวม Milestone สมมติฐาน และวิธีรับมอบงานแต่ละส่วน"],
  ["การสื่อสาร", "ใช้ช่องทางร่วม รอบ Review สม่ำเสมอ และระบุผู้มีอำนาจตัดสินใจ เพื่อให้เห็นความคืบหน้าและสิ่งที่ติดขัด"],
  ["การควบคุมการเปลี่ยนแปลง", "Requirement ใหม่จะถูกประเมินและอนุมัติก่อนเปลี่ยนวันส่งมอบ ขอบเขต หรือเงื่อนไขทางธุรกิจ"],
  ["สิทธิ์เข้าถึงและการส่งมอบ", "Repository, Environment Access, Deployment Note และเอกสารการดูแลระบบจะถูกส่งต่อตามที่ตกลง"],
  ["ทรัพย์สินทางปัญญาและความลับ", "ความเป็นเจ้าของ Third-party License, NDA และขอบเขตการนำกลับมาใช้จะระบุในสัญญา"],
  ["การดูแลหลังเปิดใช้งาน", "การดูแลช่วง Launch, Warranty, Maintenance และ Service Level จะกำหนดตามความต้องการของผลิตภัณฑ์"],
] as const;

export default function ThaiProcessPage() {
  return (
    <>
      <PageHero eyebrow="ขั้นตอนการส่งมอบซอฟต์แวร์" title={<>เส้นทางที่มองเห็นได้จาก <em>ความไม่แน่นอนสู่ Production</em></>} intro="แต่ละช่วงช่วยลดความเสี่ยงคนละด้าน ทั้งผลิตภัณฑ์ เทคนิค การส่งมอบ และการปฏิบัติการ โดยทำให้การตัดสินใจและซอฟต์แวร์ที่ใช้งานได้มองเห็นได้ตลอดทาง" />
      <section className="content-section">
        <div className="container process-directory">
          {localizedProcess.th.map(([number, title, copy]) => <article key={number}><span>{number}</span><div><h2>{title}</h2><p>{copy}</p></div></article>)}
        </div>
      </section>
      <Engagements locale="th" />
      <Standards locale="th" />
      <section className="section working-terms-section">
        <div className="container">
          <div className="section-heading"><p className="kicker">ความชัดเจนทางธุรกิจ</p><div><h2>ข้อตกลงการทำงานสำคัญไม่แพ้การพัฒนาระบบ</h2><p>ทุกโปรเจกต์ทำงานภายใต้ข้อเสนอและสัญญาที่เป็นลายลักษณ์อักษร โดยจะสรุปหัวข้อต่อไปนี้ก่อนเริ่มงาน</p></div></div>
          <div className="working-terms-grid">{workingTerms.map(([title, copy], index) => <article key={title}><span>0{index + 1}</span><h3>{title}</h3><p>{copy}</p></article>)}</div>
        </div>
      </section>
      <ContactCta locale="th" />
    </>
  );
}
