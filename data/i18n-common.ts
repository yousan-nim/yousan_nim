export type Locale = "en" | "th";

export function localeFromPath(pathname: string): Locale {
  return pathname === "/th" || pathname.startsWith("/th/") ? "th" : "en";
}

export function pathForLocale(pathname: string, locale: Locale) {
  const englishPath = pathname === "/th" ? "/" : pathname.replace(/^\/th(?=\/)/, "");
  if (locale === "en") return englishPath || "/";
  return englishPath === "/" ? "/th" : `/th${englishPath}`;
}

export const commonCopy = {
  en: {
    shell: {
      navigation: [["Services", "/services"], ["Work", "/work"], ["Process", "/process"], ["About", "/about"]],
      startProject: "Start a project",
      menu: "Menu",
      openMenu: "Open navigation menu",
      primaryNavigation: "Primary navigation",
      mobileNavigation: "Mobile navigation",
      switchLanguage: "Switch to Thai",
      themeLight: "Light",
      themeDark: "Dark",
      switchTheme: "Switch to",
      footer: "Founder-led software development for web, mobile, AI, and cloud products.",
      companyLinks: "Company and social links",
      privacy: "Privacy",
      terms: "Terms",
      available: "Available worldwide",
      backToTop: "Back to top ↑",
      skip: "Skip to content",
    },
    home: {
      hero: {
        eyebrow: "Software development company · Thailand",
        title: "Web, mobile & AI",
        emphasis: "software that works.",
        intro: "Yousan designs and builds production software for startups and growing businesses—from product discovery and architecture to launch and ongoing support.",
        primary: "Start a project",
        secondary: "Explore selected work",
        proofLabel: "Founder-led / Working worldwide",
        stats: [["Since 2021", "Software engineering and applied AI experience"], ["~8s → ~2s", "Measured worst-case API latency improvement"], ["iOS + Android", "Connected healthcare product shipped to both stores"]],
      },
      services: { kicker: "01 / Capabilities", title: "One partner from first question to production.", intro: "Product thinking and hands-on engineering stay connected, so the result is useful, maintainable, and ready for real users.", explore: "Explore service", viewAll: "View all software services" },
      work: { kicker: "02 / Selected work", title: "Built around the outcome, not the trend.", intro: "A selection of platforms and experiences delivered across IoT, healthcare, AI, and data-heavy products.", readAll: "Read all case studies" },
      process: { kicker: "03 / Delivery process", title: "Clarity first. Working software early.", intro: "No black box and no long wait for a grand reveal. Every phase has a concrete output, a visible decision, and an accountable owner.", link: "See the full delivery standard" },
      about: { kicker: "04 / The company", title: "Founder-led. Senior ownership. Fewer handoffs.", lead: "Yousan is a software development company led by Pongchanok Nuamteam, a senior full-stack and AI engineer based in Thailand.", body: "Each engagement is led directly by the person responsible for the technical outcome. When scope requires more capacity, Yousan assembles a focused group of trusted design and engineering collaborators.", link: "Meet the founder", facts: [["Focus", "Web / Mobile / AI / Cloud"], ["Based", "Samut Prakan, Thailand"], ["Serving", "Thailand / Worldwide"]] },
      engagements: { kicker: "05 / Ways to work together", title: "Choose the engagement that matches the decision.", intro: "Start with clarity, a defined build, or ongoing engineering capacity. Scope, ownership, milestones, and commercial terms are written down before delivery begins." },
      standards: { kicker: "06 / Engineering standard", title: "Built to be operated, understood, and improved.", intro: "Reliable software is more than a feature list. The delivery system covers quality, security, deployment, documentation, and ownership from the start." },
      faq: { kicker: "07 / Before we start", title: "Clear answers before the first proposal." },
      contact: { kicker: "08 / Start a conversation", title: "Have a product that needs to work?", intro: "Share the challenge, current stage, timeline, and what a successful outcome looks like. You will hear directly from the engineer leading the work.", link: "Tell us about the project", orEmail: "Or email" },
    },
  },
  th: {
    shell: {
      navigation: [["บริการ", "/th/services"], ["ผลงาน", "/th/work"], ["ขั้นตอน", "/th/process"], ["เกี่ยวกับเรา", "/th/about"]],
      startProject: "เริ่มโปรเจกต์",
      menu: "เมนู",
      openMenu: "เปิดเมนูนำทาง",
      primaryNavigation: "เมนูหลัก",
      mobileNavigation: "เมนูสำหรับมือถือ",
      switchLanguage: "Switch to English",
      themeLight: "สว่าง",
      themeDark: "มืด",
      switchTheme: "เปลี่ยนเป็นโหมด",
      footer: "บริษัทพัฒนาซอฟต์แวร์แบบ founder-led สำหรับเว็บ โมบาย AI และระบบคลาวด์",
      companyLinks: "ลิงก์บริษัทและโซเชียล",
      privacy: "ความเป็นส่วนตัว",
      terms: "ข้อกำหนด",
      available: "รับงานทั่วโลก",
      backToTop: "กลับด้านบน ↑",
      skip: "ข้ามไปยังเนื้อหา",
    },
    home: {
      hero: {
        eyebrow: "บริษัทพัฒนาซอฟต์แวร์ · ประเทศไทย",
        title: "เว็บ โมบาย และ AI",
        emphasis: "ที่พร้อมใช้งานจริง",
        intro: "Yousan ออกแบบและพัฒนาซอฟต์แวร์สำหรับสตาร์ทอัพและธุรกิจที่กำลังเติบโต ตั้งแต่การวางแผนผลิตภัณฑ์และสถาปัตยกรรม ไปจนถึงเปิดใช้งานและดูแลต่อเนื่อง",
        primary: "เริ่มโปรเจกต์",
        secondary: "ดูผลงานที่คัดสรร",
        proofLabel: "Founder-led / ทำงานได้ทั่วโลก",
        stats: [["ตั้งแต่ปี 2021", "ประสบการณ์ด้านวิศวกรรมซอฟต์แวร์และ Applied AI"], ["~8s → ~2s", "ลดเวลา API ในกรณีที่ช้าที่สุดจากการวัดจริง"], ["iOS + Android", "ส่งมอบแอปสุขภาพที่เชื่อมต่ออุปกรณ์บนทั้งสองแพลตฟอร์ม"]],
      },
      services: { kicker: "01 / ความสามารถ", title: "พาร์ตเนอร์คนเดียวตั้งแต่คำถามแรกจนถึงระบบ Production", intro: "การคิดเชิงผลิตภัณฑ์และการลงมือพัฒนาทำงานร่วมกันตลอดทาง เพื่อให้ระบบใช้งานได้จริง ดูแลต่อได้ และพร้อมสำหรับผู้ใช้", explore: "ดูรายละเอียด", viewAll: "ดูบริการทั้งหมด" },
      work: { kicker: "02 / ผลงานที่คัดสรร", title: "สร้างจากผลลัพธ์ ไม่ใช่ตามกระแส", intro: "ตัวอย่างแพลตฟอร์มและประสบการณ์ที่ส่งมอบจริงในงาน IoT สุขภาพ AI และผลิตภัณฑ์ที่ใช้ข้อมูลจำนวนมาก", readAll: "ดูกรณีศึกษาทั้งหมด" },
      process: { kicker: "03 / ขั้นตอนการส่งมอบ", title: "เริ่มจากความชัดเจน ส่งซอฟต์แวร์ที่ใช้งานได้ตั้งแต่เนิ่น ๆ", intro: "ไม่มีการทำงานแบบกล่องดำและไม่ต้องรอเปิดตัวครั้งใหญ่ ทุกช่วงมีผลลัพธ์ที่จับต้องได้ การตัดสินใจที่มองเห็นได้ และผู้รับผิดชอบที่ชัดเจน", link: "ดูมาตรฐานการส่งมอบทั้งหมด" },
      about: { kicker: "04 / บริษัท", title: "Founder-led รับผิดชอบโดย Senior และลดการส่งต่องาน", lead: "Yousan คือบริษัทพัฒนาซอฟต์แวร์ที่นำโดย Pongchanok Nuamteam วิศวกร Full-stack และ AI ระดับ Senior ในประเทศไทย", body: "ทุกโปรเจกต์นำโดยผู้ที่รับผิดชอบผลลัพธ์ทางเทคนิคโดยตรง และเมื่อขอบเขตงานต้องการกำลังเพิ่ม Yousan จะรวมผู้เชี่ยวชาญด้านการออกแบบและวิศวกรรมที่ไว้ใจได้เข้ากับทีม", link: "รู้จักผู้ก่อตั้ง", facts: [["เชี่ยวชาญ", "Web / Mobile / AI / Cloud"], ["ที่ตั้ง", "สมุทรปราการ ประเทศไทย"], ["ให้บริการ", "ประเทศไทย / ทั่วโลก"]] },
      engagements: { kicker: "05 / รูปแบบการทำงาน", title: "เลือกรูปแบบการทำงานให้ตรงกับสิ่งที่ต้องตัดสินใจ", intro: "เริ่มได้ตั้งแต่การทำให้โจทย์ชัดเจน การสร้างผลิตภัณฑ์ตามขอบเขต หรือการมีทีมวิศวกรรมดูแลต่อเนื่อง โดยกำหนดขอบเขต ผู้รับผิดชอบ Milestone และเงื่อนไขทางธุรกิจก่อนเริ่มงาน" },
      standards: { kicker: "06 / มาตรฐานวิศวกรรม", title: "สร้างให้ใช้งาน เข้าใจ และพัฒนาต่อได้", intro: "ซอฟต์แวร์ที่เชื่อถือได้มีมากกว่ารายการฟีเจอร์ ระบบการส่งมอบครอบคลุมคุณภาพ ความปลอดภัย Deployment เอกสาร และความเป็นเจ้าของตั้งแต่ต้น" },
      faq: { kicker: "07 / ก่อนเริ่มงาน", title: "ตอบคำถามสำคัญให้ชัดก่อนข้อเสนอฉบับแรก" },
      contact: { kicker: "08 / เริ่มพูดคุย", title: "มีผลิตภัณฑ์ที่ต้องสร้างหรือปรับปรุงใช่ไหม?", intro: "เล่าปัญหา สถานะปัจจุบัน ระยะเวลา และผลลัพธ์ที่ต้องการ คุณจะได้รับคำตอบโดยตรงจากวิศวกรที่จะเป็นผู้นำงาน", link: "เล่าโปรเจกต์ให้เราฟัง", orEmail: "หรือส่งอีเมล" },
    },
  },
} as const;
