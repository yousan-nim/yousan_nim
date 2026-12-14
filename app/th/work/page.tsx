import { ContactCta } from "@/components/site/ContactCta";
import { PageHero } from "@/components/site/PageHero";
import { ProjectCard } from "@/components/site/Work";
import { projects } from "@/data/site";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "ผลงานพัฒนาซอฟต์แวร์",
  description: "ตัวอย่างโปรเจกต์ Web, Mobile, IoT, AI และ Commerce Automation ที่ Yousan ส่งมอบ พร้อมผลลัพธ์ด้านวิศวกรรมและการใช้งานบน Production",
  path: "/th/work",
  locale: "th",
});

export default function ThaiWorkPage() {
  return (
    <>
      <PageHero eyebrow="กรณีศึกษาซอฟต์แวร์" title={<>หลักฐานจากผลงาน <em>มากกว่าคำสัญญา</em></>} intro="ตัวอย่างซอฟต์แวร์ที่ส่งมอบในงานอาคารพาณิชย์ Healthcare, AI Experience, Commerce Automation และระบบ Campaign ที่ใช้ข้อมูลจำนวนมาก" />
      <section className="section work-section work-directory">
        <div className="container projects-grid">{projects.map((project) => <ProjectCard key={project.slug} project={project} locale="th" />)}</div>
      </section>
      <ContactCta locale="th" />
    </>
  );
}
