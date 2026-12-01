import { JsonLd } from "@/components/seo/JsonLd";
import { ContactCta } from "@/components/site/ContactCta";
import { ArrowUpRight } from "@/components/site/Icons";
import { PageHero } from "@/components/site/PageHero";
import { localizedFounderExperience } from "@/data/i18n-content";
import { site, technologies } from "@/data/site";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "เกี่ยวกับ Yousan Software Studio",
  description: "รู้จัก Pongchanok Nuamteam ผู้ก่อตั้งและ Lead Software Engineer ของ Yousan ผู้มีประสบการณ์ด้าน Web, Mobile, IoT, AI, LLM, RAG และ Cloud",
  path: "/th/about",
  locale: "th",
});

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": `${site.url}/#founder`,
  name: site.founder,
  alternateName: "Yousan Nim",
  jobTitle: "ผู้ก่อตั้งและ Lead Software Engineer",
  url: `${site.url}/th/about`,
  alumniOf: { "@type": "CollegeOrUniversity", name: "King Mongkut's University of Technology Thonburi" },
  knowsAbout: ["Full-stack development", "Artificial intelligence", "Machine learning", "Web applications", "Mobile applications", "IoT", "Cloud computing"],
  sameAs: [site.linkedin, site.github],
  worksFor: { "@id": `${site.url}/#organization` },
};

export default function ThaiAboutPage() {
  return (
    <>
      <JsonLd data={personJsonLd} />
      <PageHero eyebrow="เกี่ยวกับบริษัท" title={<>บริษัทซอฟต์แวร์ที่มี <em>วิศวกรรมเป็นหัวใจ</em></>} intro="Yousan คือบริษัทพัฒนาซอฟต์แวร์แบบ founder-led ในสมุทรปราการ ให้บริการทีมในประเทศไทยและทั่วโลก" />
      <section className="section founder-section">
        <div className="container founder-layout">
          <div className="founder-mark" aria-hidden="true">PN</div>
          <div className="founder-copy">
            <p className="kicker">ผู้ก่อตั้งและ Lead Engineer</p>
            <h2>Pongchanok Nuamteam</h2>
            <p className="founder-lead">Senior Full-stack Developer และ AI Engineer ผู้มีประสบการณ์พัฒนาซอฟต์แวร์และวิจัยตั้งแต่ปี 2021</p>
            <div className="founder-columns"><p>Pongchanok ส่งมอบ Web และ Mobile Application, IoT Platform, Enterprise API, AI Assistant, RAG System และ Cloud Delivery Pipeline สำหรับใช้งานจริง ครอบคลุมทั้งการลงมือพัฒนาและการนำด้านเทคนิค รวมถึงนำทีมผลิตภัณฑ์ 3 คนตั้งแต่ Discovery จนถึง Deployment</p><p>Yousan วางโครงสร้างให้ลูกค้าทำงานตรงกับผู้รับผิดชอบการตัดสินใจทางเทคนิค และเพิ่มผู้เชี่ยวชาญที่ไว้ใจได้เมื่อโปรเจกต์ต้องการความสามารถด้าน Product Design หรือ Engineering เพิ่มเติม</p></div>
            <div className="social-actions"><a href={site.linkedin} target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight className="icon" /></a><a href={site.github} target="_blank" rel="noreferrer">GitHub <ArrowUpRight className="icon" /></a></div>
          </div>
        </div>
      </section>
      <section className="section experience-section">
        <div className="container two-column-heading"><div><p className="kicker">ประสบการณ์ที่คัดสรร</p><h2>รากฐานจากงานวิจัย ความรับผิดชอบระดับ Production</h2></div><div className="experience-list">{localizedFounderExperience.th.map(([year, title, copy]) => <article key={year}><span>{year}</span><div><h3>{title}</h3><p>{copy}</p></div></article>)}</div></div>
      </section>
      <section className="section education-section">
        <div className="container education-layout">
          <div><p className="kicker">การศึกษา</p><h2>รากฐานด้านวิศวกรรม</h2></div>
          <div className="education-card"><span>2017–2021</span><h3>วิศวกรรมศาสตรบัณฑิต อิเล็กทรอนิกส์และโทรคมนาคม</h3><p>มหาวิทยาลัยเทคโนโลยีพระจอมเกล้าธนบุรี (KMUTT)</p><small>ต่อยอดด้วยงานวิจัยระดับบัณฑิตศึกษาและงานผู้ช่วยสอนด้านวิศวกรรมไฟฟ้า Computer Vision และ Speech AI</small></div>
        </div>
        <div className="tech-rail" aria-label="เทคโนโลยีหลัก"><div>{[...technologies, ...technologies].map((item, index) => <span key={`${item}-${index}`}>{item}</span>)}</div></div>
      </section>
      <ContactCta locale="th" />
    </>
  );
}
