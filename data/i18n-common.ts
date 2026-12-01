export type Locale = "en" | "th";

export function localeFromPath(pathname: string): Locale {
  return pathname === "/th" || pathname.startsWith("/th/") ? "th" : "en";
}

export function pathForLocale(pathname: string, locale: Locale) {
  const englishPath = pathname === "/th" ? "/" : pathname.replace(/^\/th(?=\/)/, "");
  if (locale === "en") return englishPath || "/";
  if (englishPath.startsWith("/blog/")) return "/th/blog";
  return englishPath === "/" ? "/th" : `/th${englishPath}`;
}

export const commonCopy = {
  en: {
    shell: {
      navigation: [["Services", "/services"], ["Work", "/work"], ["Process", "/process"], ["About", "/about"], ["Blog", "/blog"]],
      startProject: "Discuss your needs",
      menu: "Menu",
      openMenu: "Open navigation menu",
      primaryNavigation: "Primary navigation",
      mobileNavigation: "Mobile navigation",
      switchLanguage: "Switch to Thai",
      themeLight: "Light",
      themeDark: "Dark",
      switchTheme: "Switch to",
      footer: "Software consulting and development for organizations adopting and improving technology.",
      companyLinks: "Company and social links",
      privacy: "Privacy",
      terms: "Terms",
      blog: "Blog",
      available: "Available worldwide",
      backToTop: "Back to top ↑",
      skip: "Skip to content",
    },
    home: {
      hero: {
        eyebrow: "Software consulting & development · Thailand",
        title: "Turn business needs",
        emphasis: "into technology that works.",
        intro: "Yousan helps organizations of every size begin using or improve technology—from consulting and solution planning to web, mobile, IoT, AI, cloud, and production support.",
        primary: "Discuss your needs",
        secondary: "Explore selected work",
        proofLabel: "Built for real operations",
        stats: [["Reliability", "Production-ready systems designed for dependable day-to-day operations"], ["Cost efficiency", "Clear scope and right-sized technology reduce waste and unexpected cost"], ["Performance", "Fast, maintainable software built to grow with your organization"]],
      },
      services: { kicker: "01 / Consulting & capabilities", title: "Start with the problem. Build the technology that fits.", intro: "We connect business understanding, technology consulting, and hands-on engineering so each solution is useful, maintainable, and ready for real operations.", explore: "Explore service", viewAll: "View all consulting and development services" },
      work: { kicker: "02 / Selected work", title: "Built around the outcome, not the trend.", intro: "A selection of platforms and experiences delivered across IoT, healthcare, AI, and data-heavy products.", readAll: "Read all case studies" },
      process: { kicker: "03 / Delivery process", title: "Clarity first. Working software early.", intro: "No black box and no long wait for a grand reveal. Every phase has a concrete output, a visible decision, and an accountable owner.", link: "See the full delivery standard" },
      about: { kicker: "04 / The team", title: "Consulting clarity. Senior engineering. One accountable team.", lead: "Yousan is a founder-led software consulting and development team based in Thailand.", body: "We help organizations understand where technology can create value, choose an approach that fits, and carry it through to production. Pongchanok Nuamteam leads technology and engineering directly, supported by trusted specialists when the scope requires more capacity.", link: "Meet the founder", facts: [["Capabilities", "Web / Mobile / IoT / AI / Cloud"], ["Based", "Bangkok, Thailand"], ["Serving", "Organizations of every size"]] },
      engagements: { kicker: "05 / Ways to work together", title: "Choose the engagement that matches the decision.", intro: "Start with clarity, a defined build, or ongoing engineering capacity. Scope, ownership, milestones, and commercial terms are written down before delivery begins." },
      standards: { kicker: "06 / Engineering standard", title: "Built to be operated, understood, and improved.", intro: "Reliable software is more than a feature list. The delivery system covers quality, security, deployment, documentation, and ownership from the start." },
      faq: { kicker: "07 / Before we start", title: "Clear answers before the first proposal." },
      contact: { kicker: "08 / Start a conversation", title: "Need help choosing or building technology?", intro: "Share the challenge, current stage, and what a successful outcome looks like. We can begin with consultation, a defined build, or improvement of an existing system.", link: "Tell us about the challenge", orEmail: "Or email" },
    },
  },
  th: {
    shell: {
      navigation: [["บริการ", "/th/services"], ["ผลงาน", "/th/work"], ["ขั้นตอน", "/th/process"], ["เกี่ยวกับเรา", "/th/about"], ["บทความ", "/th/blog"]],
      startProject: "ปรึกษาเรา",
      menu: "เมนู",
      openMenu: "เปิดเมนูนำทาง",
      primaryNavigation: "เมนูหลัก",
      mobileNavigation: "เมนูสำหรับมือถือ",
      switchLanguage: "Switch to English",
      themeLight: "สว่าง",
      themeDark: "มืด",
      switchTheme: "เปลี่ยนเป็นโหมด",
      footer: "ทีมที่ปรึกษาและพัฒนาซอฟต์แวร์สำหรับองค์กรที่ต้องการเริ่มใช้หรือยกระดับเทคโนโลยี",
      companyLinks: "ลิงก์บริษัทและโซเชียล",
      privacy: "ความเป็นส่วนตัว",
      terms: "ข้อกำหนด",
      blog: "บทความ",
      available: "รับงานทั่วโลก",
      backToTop: "กลับด้านบน ↑",
      skip: "ข้ามไปยังเนื้อหา",
    },
    home: {
      hero: {
        eyebrow: "ทีมที่ปรึกษาและพัฒนาซอฟต์แวร์ · ประเทศไทย",
        title: "เปลี่ยนโจทย์องค์กร",
        emphasis: "ให้เป็นเทคโนโลยีที่ใช้ได้จริง",
        intro: "Yousan ช่วยองค์กรทุกขนาดเริ่มใช้และต่อยอดเทคโนโลยี ตั้งแต่ให้คำปรึกษาและวางแผนระบบ ไปจนถึงพัฒนา Web, Mobile, IoT, AI, Cloud และดูแลระบบ Production",
        primary: "ปรึกษาเรา",
        secondary: "ดูผลงานที่คัดสรร",
        proofLabel: "ออกแบบเพื่อการใช้งานจริง",
        stats: [["Reliability", "ระบบพร้อมใช้งานจริงและออกแบบให้ดูแลการทำงานประจำวันได้อย่างมั่นใจ"], ["Cost efficiency", "ขอบเขตชัดเจนและเลือกเทคโนโลยีให้พอดี เพื่อลดงานสูญเปล่าและค่าใช้จ่ายที่ไม่คาดคิด"], ["Performance", "ซอฟต์แวร์ที่รวดเร็ว ดูแลต่อได้ และพร้อมเติบโตไปกับองค์กร"]],
      },
      services: { kicker: "01 / ที่ปรึกษาและความสามารถ", title: "เริ่มจากปัญหา แล้วสร้างเทคโนโลยีที่เหมาะกับองค์กร", intro: "เราเชื่อมความเข้าใจธุรกิจ การให้คำปรึกษาด้านเทคโนโลยี และการลงมือพัฒนา เพื่อให้ทุกระบบใช้งานได้จริง ดูแลต่อได้ และเหมาะกับการทำงานขององค์กร", explore: "ดูรายละเอียด", viewAll: "ดูบริการให้คำปรึกษาและพัฒนาทั้งหมด" },
      work: { kicker: "02 / ผลงานที่คัดสรร", title: "สร้างจากผลลัพธ์ ไม่ใช่ตามกระแส", intro: "ตัวอย่างแพลตฟอร์มและประสบการณ์ที่ส่งมอบจริงในงาน IoT สุขภาพ AI และผลิตภัณฑ์ที่ใช้ข้อมูลจำนวนมาก", readAll: "ดูกรณีศึกษาทั้งหมด" },
      process: { kicker: "03 / ขั้นตอนการส่งมอบ", title: "เริ่มจากความชัดเจน ส่งซอฟต์แวร์ที่ใช้งานได้ตั้งแต่เนิ่น ๆ", intro: "ไม่มีการทำงานแบบกล่องดำและไม่ต้องรอเปิดตัวครั้งใหญ่ ทุกช่วงมีผลลัพธ์ที่จับต้องได้ การตัดสินใจที่มองเห็นได้ และผู้รับผิดชอบที่ชัดเจน", link: "ดูมาตรฐานการส่งมอบทั้งหมด" },
      about: { kicker: "04 / ทีมของเรา", title: "คำปรึกษาที่ชัดเจน วิศวกรรมระดับ Senior และทีมเดียวที่รับผิดชอบ", lead: "Yousan คือทีมที่ปรึกษาและพัฒนาซอฟต์แวร์แบบ founder-led ในประเทศไทย", body: "เราช่วยองค์กรค้นหาว่าเทคโนโลยีสร้างคุณค่าได้ตรงไหน เลือกแนวทางที่เหมาะสม และพัฒนาไปจนใช้งานจริง โดย Pongchanok Nuamteam ดูแลด้านเทคโนโลยีและวิศวกรรมโดยตรง พร้อมเพิ่มผู้เชี่ยวชาญที่ไว้ใจได้ตามขอบเขตงาน", link: "รู้จักผู้ก่อตั้ง", facts: [["ความสามารถ", "Web / Mobile / IoT / AI / Cloud"], ["ที่ตั้ง", "กรุงเทพฯ ประเทศไทย"], ["ให้บริการ", "องค์กรทุกขนาด"]] },
      engagements: { kicker: "05 / รูปแบบการทำงาน", title: "เลือกรูปแบบการทำงานให้ตรงกับสิ่งที่ต้องตัดสินใจ", intro: "เริ่มได้ตั้งแต่การทำให้โจทย์ชัดเจน การสร้างผลิตภัณฑ์ตามขอบเขต หรือการมีทีมวิศวกรรมดูแลต่อเนื่อง โดยกำหนดขอบเขต ผู้รับผิดชอบ Milestone และเงื่อนไขทางธุรกิจก่อนเริ่มงาน" },
      standards: { kicker: "06 / มาตรฐานวิศวกรรม", title: "สร้างให้ใช้งาน เข้าใจ และพัฒนาต่อได้", intro: "ซอฟต์แวร์ที่เชื่อถือได้มีมากกว่ารายการฟีเจอร์ ระบบการส่งมอบครอบคลุมคุณภาพ ความปลอดภัย Deployment เอกสาร และความเป็นเจ้าของตั้งแต่ต้น" },
      faq: { kicker: "07 / ก่อนเริ่มงาน", title: "ตอบคำถามสำคัญให้ชัดก่อนข้อเสนอฉบับแรก" },
      contact: { kicker: "08 / เริ่มพูดคุย", title: "ต้องการคำแนะนำหรือทีมพัฒนาเทคโนโลยีใช่ไหม?", intro: "เล่าปัญหา สถานะปัจจุบัน และผลลัพธ์ที่ต้องการ เราเริ่มได้จากการให้คำปรึกษา การพัฒนาระบบตามขอบเขต หรือการปรับปรุงระบบเดิม", link: "เล่าโจทย์ขององค์กรให้เราฟัง", orEmail: "หรือส่งอีเมล" },
    },
  },
} as const;
