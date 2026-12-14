import type { Locale } from "@/data/i18n-common";
import { projects, services } from "@/data/site";

type ServiceSlug = (typeof services)[number]["slug"];
type ProjectSlug = (typeof projects)[number]["slug"];

const thaiServices: Record<ServiceSlug, {
  title: string; seoTitle: string; copy: string; intro: string;
  tags: string[]; fit: string[]; deliverables: string[]; outcomes: string[];
}> = {
  "product-discovery": {
    title: "ที่ปรึกษาเทคโนโลยีและวางแผนระบบ",
    seoTitle: "ที่ปรึกษาเทคโนโลยีและวางแผนซอฟต์แวร์",
    copy: "ค้นหาว่าเทคโนโลยีสร้างคุณค่าให้ธุรกิจได้ตรงไหน แล้วเปลี่ยนโอกาสนั้นเป็นแนวทาง ขอบเขต และ Roadmap ที่นำไปทำจริงได้",
    intro: "บริการให้คำปรึกษาที่เน้นการตัดสินใจ สำหรับองค์กรที่กำลังเริ่มใช้เทคโนโลยี ปรับปรุงงานที่ทำด้วยมือ หรือวางแผนผลิตภัณฑ์ซอฟต์แวร์ใหม่",
    tags: ["ที่ปรึกษาเทคโนโลยี", "ออกแบบ Solution", "Roadmap"],
    fit: ["องค์กรต้องการเริ่มใช้เทคโนโลยีแต่ยังไม่แน่ใจว่าควรเริ่มตรงไหน", "กระบวนการที่ทำด้วยมือต้องถูกทำความเข้าใจก่อนเลือกหรือพัฒนาระบบ", "ทางเลือกของ Solution ความเสี่ยง งบประมาณ หรือผู้รับผิดชอบยังไม่ชัดเจน"],
    deliverables: ["ประเมินเป้าหมายธุรกิจและ Workflow", "เปรียบเทียบ Solution และแนะนำเทคโนโลยี", "ขอบเขตและเกณฑ์รับมอบที่จัดลำดับแล้ว", "สถาปัตยกรรม Roadmap ความเสี่ยง และข้อเสนอด้านต้นทุน"],
    outcomes: ["จุดเริ่มต้นที่ชัดเจน", "เทคโนโลยีที่ตรงกับปัญหา", "แผนส่งมอบที่ทุกฝ่ายเข้าใจตรงกัน"],
  },
  "web-application-development": {
    title: "Web Application และ Business Platform",
    seoTitle: "รับพัฒนา Web Application และ Business Platform",
    copy: "พัฒนาแอปสำหรับลูกค้าและระบบธุรกิจ เช่น CRM, CMS, PMS, Portal, Dashboard และระบบภายในองค์กร",
    intro: "ให้คำปรึกษา ออกแบบ และพัฒนา Web Application แบบครบวงจร เพื่อเชื่อมลูกค้า ทีมงาน Workflow และข้อมูลไว้ในแพลตฟอร์มที่ดูแลต่อได้",
    tags: ["Web Application", "CRM / CMS / PMS", "Portal และ API"],
    fit: ["กระบวนการธุรกิจที่ทำด้วยมือควรถูกเปลี่ยนเป็นแพลตฟอร์มดิจิทัลที่เชื่อถือได้", "องค์กรต้องการ CRM, CMS, PMS, Portal, Dashboard หรือระบบภายในที่ออกแบบเฉพาะ", "ระบบ Legacy ต้องการปรับปรุงให้ปลอดภัยและดูแลต่อได้"],
    deliverables: ["วิเคราะห์ Workflow และออกแบบสถาปัตยกรรมแพลตฟอร์ม", "หน้าจอ Responsive และ Design System ที่นำกลับมาใช้ได้", "Backend API, Database, Integration และ Access Control", "Deployment, Source Code, เอกสาร และการส่งมอบระบบ"],
    outcomes: ["Workflow ธุรกิจที่เชื่อมต่อกัน", "ทำงานเร็วขึ้นและเห็นข้อมูลชัดขึ้น", "แพลตฟอร์มที่พร้อมพัฒนาต่อ"],
  },
  "mobile-iot-development": {
    title: "Mobile Application และ IoT",
    seoTitle: "รับพัฒนา Mobile Application และระบบ IoT",
    copy: "พัฒนา Mobile Application และระบบ IoT ที่เชื่อมผู้ใช้ อุปกรณ์ Sensor, Field Workflow และข้อมูล Real-time เข้าด้วยกัน",
    intro: "ให้คำปรึกษาและพัฒนาผลิตภัณฑ์สำหรับองค์กรที่ต้องการ Mobile Application, Connected Device Workflow หรือการส่งแอปขึ้น Store อย่างมั่นใจ",
    tags: ["Mobile Application", "IoT และ BLE", "Connected System"],
    fit: ["แอปต้องเชื่อมต่อ Bluetooth หรืออุปกรณ์ IoT", "แอปเดิมต้องปรับปรุงและเตรียมขึ้น Store", "Web, Mobile และ Backend ต้องทำงานเป็นระบบเดียวกัน"],
    deliverables: ["แอป Mobile แบบ Cross-platform", "การเชื่อมต่อ BLE อุปกรณ์ หรือบริการภายนอก", "การ Sync กับ Backend และระบบผู้ใช้ที่ปลอดภัย", "การเตรียม Release สำหรับ Google Play และ App Store"],
    outcomes: ["Codebase เดียวที่ดูแลต่อได้", "Workflow อุปกรณ์ที่เชื่อถือได้", "แอปพร้อม Release"],
  },
  "ai-development": {
    title: "AI Product และ AI Chatbot",
    seoTitle: "รับพัฒนา AI Product และ AI Chatbot",
    copy: "พัฒนา AI Product, Chatbot, Assistant, RAG และ Intelligent Workflow ที่ออกแบบรอบข้อมูล ผู้ใช้ และบริบทขององค์กร",
    intro: "ให้คำปรึกษาและพัฒนา AI สำหรับองค์กรที่ต้องการเปลี่ยนไอเดียหรือการทดลองให้เป็นผลิตภัณฑ์ Production ที่ใช้งานได้ มีการกำกับดูแล และวัดผลได้",
    tags: ["AI Product", "Chatbot และ RAG", "Intelligent Workflow"],
    fit: ["ทีมต้องการ Assistant ที่ตอบจากเอกสารที่อนุมัติแล้ว", "Workflow สามารถใช้ประโยชน์จากโมเดลภาษา ภาพ หรือเสียง", "Prototype AI ต้องถูกพัฒนาเป็นผลิตภัณฑ์ที่เชื่อถือได้"],
    deliverables: ["ประเมิน Use Case และความพร้อมของข้อมูล", "Pipeline สำหรับ Retrieval, Ingestion, Prompt และ Evaluation", "หน้าจอแอป API และ Model Integration", "Observability, Safeguard และเอกสาร Deployment"],
    outcomes: ["AI ที่ผูกกับงานจริง", "ข้อมูลอ้างอิงที่ตรวจสอบย้อนกลับได้", "เส้นทางสู่ Production ที่วัดผลได้"],
  },
  "cloud-devops-support": {
    title: "Cloud, Server และ DevOps",
    seoTitle: "ที่ปรึกษา Cloud, Server และ DevOps",
    copy: "วางสถาปัตยกรรม Cloud และ Server, Deployment Automation, Monitoring และการดูแลระบบให้ซอฟต์แวร์ทำงานได้อย่างเชื่อถือได้",
    intro: "ให้คำปรึกษาและวางระบบ Infrastructure สำหรับองค์กรที่ต้องการเลือก Hosting ให้เหมาะสม ทำ Release ซ้ำได้ เพิ่มความแข็งแรงของ Production หรือดูแลระบบต่อเนื่อง",
    tags: ["Cloud และ Server", "DevOps และ CI/CD", "Monitoring และ Support"],
    fit: ["การ Release ยังทำด้วยมือ เปราะบาง หรือทำซ้ำได้ยาก", "ระบบ Production ต้องปรับปรุง Performance หรือ Reliability", "ผลิตภัณฑ์ต้องการพาร์ตเนอร์วิศวกรรมที่รับผิดชอบหลังเปิดใช้งาน"],
    deliverables: ["ตรวจสอบ Cloud และ Environment", "Containerization และ CI/CD Automation", "Logging, Monitoring, Backup และแผน Recovery", "แผน Maintenance และ Improvement Backlog ที่มีเอกสาร"],
    outcomes: ["Release ที่ทำซ้ำได้", "มองเห็นสุขภาพของ Production", "ลดความเสี่ยงในการส่งต่องาน"],
  },
};

const thaiProjects: Record<ProjectSlug, {
  title: string; category: string; copy: string; outcome: string; context: string; role: string;
  challenge: string; approach: string[]; result: string; metrics: string[][];
}> = {
  "smart-building-iot-platform": {
    title: "แพลตฟอร์ม Smart Building IoT", category: "Web Platform / IoT",
    copy: "แพลตฟอร์ม Monitoring บน Production ที่เชื่อมระบบอาคาร ข้อมูลอุปกรณ์แบบ Real-time และ Workflow การปฏิบัติงานสำหรับลูกค้า B2B 3 ราย",
    outcome: "ลด API Latency กรณีช้าที่สุดจาก ~8 วินาทีเหลือ ~2 วินาที",
    context: "ปรับปรุงแพลตฟอร์ม Legacy สำหรับการปฏิบัติการอาคารพาณิชย์",
    role: "วิศวกรรม Full-stack ระดับ Senior ครอบคลุม Frontend, Backend, Data, Security และ Real-time Delivery",
    challenge: "แพลตฟอร์มเดิมมี Endpoint ที่ช้า Request ซ้ำ และแหล่งข้อมูล Real-time ที่เพิ่มขึ้น ทั้ง Meter, Sensor, CCTV, LPR และ Face Recognition",
    approach: ["สร้าง Workflow หลักของ Frontend และ Backend ใหม่ด้วย TypeScript ที่ดูแลต่อได้", "เพิ่ม Request Deduplication และ Caching เพื่อลด API Traffic ที่ไม่จำเป็น", "ส่งข้อมูลปฏิบัติการแบบ Real-time ผ่าน Server-Sent Events และเพิ่มความแข็งแรงของ Access Control"],
    result: "แพลตฟอร์มใหม่รองรับลูกค้า B2B 3 ราย ลด Worst-case API Latency ประมาณ 75% และลดจำนวน API Call ประมาณ 33%",
    metrics: [["3", "ลูกค้า B2B"], ["~75%", "ลด Worst-case Latency"], ["~33%", "ลดจำนวน API Call"]],
  },
  "connected-healthcare-app": {
    title: "แอปสุขภาพเชื่อมต่ออุปกรณ์", category: "Mobile / Healthcare",
    copy: "แอปสุขภาพแบบ Cross-platform ที่รวมค่าจากอุปกรณ์ Bluetooth ด้านสุขภาพหลายผู้ผลิตไว้ในผลิตภัณฑ์เดียว",
    outcome: "เปิดให้ใช้งานบน Google Play และ App Store",
    context: "ปรับปรุงผลิตภัณฑ์ Healthcare และเชื่อมต่ออุปกรณ์สำหรับ Production",
    role: "วิศวกรรม Full-stack และ Mobile ระดับ Senior พร้อมทดสอบอุปกรณ์โดยตรง",
    challenge: "ผลิตภัณฑ์ต้องการรากฐาน Mobile ที่ทันสมัยและการเชื่อมต่อที่เชื่อถือได้กับอุปกรณ์วัดความดัน น้ำตาล ไขมัน และอุปกรณ์ BLE จากหลายผู้ผลิต",
    approach: ["ปรับปรุงแอป React Native และ Workflow ของผลิตภัณฑ์ที่เชื่อมต่ออุปกรณ์", "เชื่อมต่อและตรวจสอบการสื่อสารกับอุปกรณ์ BLE หลายผู้ผลิต", "เตรียมแอปสำหรับเผยแพร่บน Mobile Store หลักทั้งสองแห่ง"],
    result: "ส่งมอบแอปขึ้น Google Play และ App Store พร้อม Workflow อุปกรณ์สุขภาพสำหรับผู้ใช้จริง",
    metrics: [["2", "แพลตฟอร์ม Mobile"], ["หลายผู้ผลิต", "การเชื่อมต่อ BLE"], ["Production", "เปิดใช้งานบน Store"]],
  },
  "fht-ai-human": {
    title: "FHT AI Human", category: "AI / Live Experience",
    copy: "AI Assistant แบบ Full-stack ที่ผสาน OpenAI Language Model กับ RAG Pipeline ที่พัฒนาขึ้นเฉพาะสำหรับงานอุตสาหกรรม",
    outcome: "นำเสนอจริงบนจอ Holographic ขนาด 86 นิ้ว",
    context: "AI Guide แบบ Interactive สำหรับงาน Food & Hospitality Thailand 2025",
    role: "วิศวกรรม AI แบบ Full-stack ตั้งแต่ Retrieval Pipeline จนถึงประสบการณ์ที่ Deploy จริง",
    challenge: "ประสบการณ์ภายในงานต้องตอบคำถามเฉพาะทางจากข้อมูลที่คัดสรรไว้ พร้อมให้ความรู้สึกทันทีและน่าสนใจบนจอ Holographic ขนาดใหญ่",
    approach: ["สร้าง Pipeline สำหรับค้นคืนเอกสารและตอบคำถามด้วย OpenAI Language Model", "เชื่อม AI Layer เข้ากับเว็บที่ออกแบบสำหรับการโต้ตอบสด", "เตรียมและ Deploy ระบบตามข้อจำกัดของสถานที่จัดงานจริง"],
    result: "ส่งมอบ Assistant สำหรับใช้งานสดบนจอ Holovue Holographic ขนาด 86 นิ้วภายในงาน FHT 2025",
    metrics: [["86 นิ้ว", "จอ Holographic"], ["RAG", "ตอบจากข้อมูลที่กำหนด"], ["Live", "Deploy ในงานจริง"]],
  },
  "discovery-influencer-platform": {
    title: "แพลตฟอร์มค้นหา Influencer", category: "Platform / Data",
    copy: "แพลตฟอร์มสำหรับทีมที่จัดการการค้นหา KOL/KOC, Campaign Matching, Reporting และขั้นตอนอนุมัติของผู้ดูแลระบบ",
    outcome: "นำทีมวิศวกร 3 คนตั้งแต่ Discovery จนถึง Deployment",
    context: "พัฒนาผลิตภัณฑ์ใหม่สำหรับการค้นหา Influencer และบริหาร Campaign",
    role: "Technical Lead และ Senior Full-stack Engineer",
    challenge: "ทีม Campaign ต้องการระบบเดียวสำหรับค้นหา Creator, Matching, Reporting และ Role-based Administration แทนเครื่องมือที่กระจัดกระจาย",
    approach: ["นำ Product และ Technical Discovery ร่วมกับทีมวิศวกร 3 คน", "ออกแบบ Backend Service สำหรับ Discovery, Campaign Matching, Reporting และ Admin Queue", "ดูแลผลิตภัณฑ์ตั้งแต่ Implementation, Deployment จนถึงการส่งมอบทีม"],
    result: "ส่งมอบแพลตฟอร์มแบบครบวงจร พร้อมผู้รับผิดชอบที่ชัดเจนตั้งแต่ Product Discovery, Architecture, Engineering จนถึง Deployment",
    metrics: [["3", "วิศวกรในทีม"], ["ครบวงจร", "รับผิดชอบการส่งมอบ"], ["Role-based", "Admin Workflow"]],
  },
  "iris-line-commerce-assistant": {
    title: "IRIS ผู้ช่วยขายสินค้าผ่าน LINE", category: "AI / Commerce Automation",
    copy: "ผู้ช่วยขายสินค้าผ่าน LINE ที่เปลี่ยนบทสนทนาภาษาไทยเป็นคำตอบจากข้อมูลจริง การจัดการตะกร้า ออเดอร์เก็บเงินปลายทาง และใบเสนอราคา PDF ที่ปลอดภัย",
    outcome: "ส่งมอบ Prototype ครบ Flow ตั้งแต่ LINE จนถึงออเดอร์",
    context: "Portfolio Prototype สำหรับ SME ไทยที่ตอบคำถามสินค้าและรับออเดอร์ผ่าน LINE ด้วยมือ",
    role: "ออกแบบและพัฒนาระบบ AI แบบ Full-stack ครอบคลุม Product, LLM Orchestration, Frontend, Backend, Data, Security และ Deployment",
    challenge: "ธุรกิจจัดจำหน่ายขนาดเล็กเสียเวลาและเสี่ยงเกิดข้อผิดพลาด เมื่อทีมงานต้องตอบคำถามสินค้า เช็กสต็อก คัดลอกที่อยู่ คำนวณยอด และทำใบเสนอราคาผ่านเครื่องมือที่ไม่เชื่อมต่อกัน",
    approach: ["ใช้ OpenAI Tool Loop ทำความเข้าใจเจตนาและความกำกวมของภาษาไทย โดยให้โค้ดที่กำหนดแน่นอนเป็นผู้ควบคุมตัวตน ราคา สต็อก ยอดรวม และการอนุมัติ", "สร้าง Journey ร่วมกันระหว่าง LINE และ LIFF สำหรับค้นหาสินค้า จัดการตะกร้า บันทึกที่อยู่ และ Checkout แบบเก็บเงินปลายทางด้วยการยืนยันครั้งเดียว", "ป้องกันธุรกรรมด้วยการยืนยันตัวตน LINE, Strict Schema, Database RPC ที่กันการทำซ้ำ, การเช็กสต็อกอีกครั้ง และลิงก์ใบเสนอราคาที่ผูกกับเจ้าของ"],
    result: "Prototype ที่ Deploy แล้วทำงานครบตั้งแต่คำขอสินค้าด้วยภาษาพูด ไปจนถึงออเดอร์ที่กันการสร้างซ้ำและใบเสนอราคา PDF ภาษาไทย พร้อม Automated Test 144 รายการ",
    metrics: [["7", "AI Tool แบบ Strict"], ["144", "Automated Test"], ["ครบ Flow", "LINE ถึง PDF"]],
  },
};

export const localizedProcess = {
  en: null,
  th: [["01", "ค้นหาโจทย์", "ทำความเข้าใจผู้ใช้ เป้าหมายธุรกิจ ข้อจำกัด และ Release ที่เล็กที่สุดแต่สร้างคุณค่าได้"], ["02", "กำหนดรูปแบบ", "วางประสบการณ์ สถาปัตยกรรม ขอบเขต ความเสี่ยง และเกณฑ์รับมอบก่อนเริ่มพัฒนา"], ["03", "พัฒนา", "ส่งมอบเป็นส่วนที่ใช้งานได้ Review อย่างสม่ำเสมอ และทำให้คุณภาพทางเทคนิคมองเห็นได้"], ["04", "เปิดใช้งาน", "ทดสอบ Deploy จัดทำเอกสาร และส่งต่อสิทธิ์การเข้าถึงด้วย Production Checklist ที่ชัดเจน"], ["05", "พัฒนาต่อ", "วัดผล ดูแลระบบ และปรับปรุงผลิตภัณฑ์ในจุดที่สร้างผลลัพธ์"]],
} as const;

export const localizedEngagements = {
  en: null,
  th: [
    { title: "Discovery Sprint", duration: "โดยทั่วไป 1–2 สัปดาห์", copy: "สำหรับไอเดียเริ่มต้น Requirement ที่ยังไม่ชัด การวางแผนระบบ Legacy หรือทีมที่ต้องการ Roadmap ที่นำไปทำงานได้ก่อนเริ่ม Build" },
    { title: "สร้างผลิตภัณฑ์ตามขอบเขต", duration: "ส่งมอบตาม Milestone", copy: "สำหรับ MVP, Platform, Integration หรือ Modernization ที่มีขอบเขตและเกณฑ์รับมอบร่วมกัน" },
    { title: "พาร์ตเนอร์ด้าน Product Engineering", duration: "ทำงานต่อเนื่องรายเดือน", copy: "สำหรับทีมที่ต้องการ Senior Engineer, Continuous Delivery, Maintenance และพัฒนาผลิตภัณฑ์ต่อหลังเปิดใช้งาน" },
  ],
} as const;

export const localizedStandards = {
  en: null,
  th: [["ความชัดเจนของผลิตภัณฑ์", "มีขอบเขต เกณฑ์รับมอบ ความเสี่ยง และผู้มีอำนาจตัดสินใจเป็นลายลักษณ์อักษรก่อนเริ่มพัฒนา"], ["คุณภาพ", "ใช้ Type Safety, Code Review, Automated Check และการทดสอบที่เหมาะกับความเสี่ยงของผลิตภัณฑ์"], ["ความปลอดภัย", "ตรวจสอบ Input, ใช้สิทธิ์เท่าที่จำเป็น จัดการ Secret และตรวจ Dependency"], ["การส่งมอบ", "ใช้ Version Control, แยก Environment, ทำ CI/CD ซ้ำได้ และมองเห็นสถานะ Production"], ["ความเป็นเจ้าของ", "Source Code, Access, Deployment Note และเอกสารส่งมอบต้องโปร่งใสต่อลูกค้า"], ["การควบคุมการเปลี่ยนแปลง", "อธิบาย ประเมิน และอนุมัติ Scope Change ก่อนกระทบเวลาและต้นทุน"]],
} as const;

export const localizedFaqs = {
  en: null,
  th: [["Yousan เป็นฟรีแลนซ์หรือบริษัท?", "Yousan คือทีมที่ปรึกษาและพัฒนาซอฟต์แวร์แบบ founder-led โดย Pongchanok ดูแลด้านเทคโนโลยีและวิศวกรรมโดยตรง และเพิ่มผู้เชี่ยวชาญด้าน Product, Design หรือ Engineering ตามขอบเขตงาน"], ["องค์กรแบบไหนเหมาะกับ Yousan?", "เราทำงานกับองค์กรทุกขนาดที่ต้องการเริ่มใช้เทคโนโลยี เปลี่ยน Workflow ที่ทำด้วยมือ ปรับปรุงระบบเดิม หรือสร้างผลิตภัณฑ์ดิจิทัลใหม่"], ["ทำงานร่วมกับทีมเดิมได้ไหม?", "ได้ Yousan สามารถรับผิดชอบ Product Stream, นำ Technical Workstream หรือเข้าร่วมกับทีม Product, Design และ Engineering เดิม"], ["คิดราคาอย่างไร?", "จะเสนอราคาหลังเข้าใจเป้าหมาย ขอบเขต ความเสี่ยง และรูปแบบการส่งมอบ โดยทำได้ทั้งตาม Milestone หรือ Engagement รายเดือน"], ["ใครเป็นเจ้าของ Source Code?", "ความเป็นเจ้าของ License, Payment Milestone และเงื่อนไขส่งมอบจะถูกระบุในข้อเสนอและสัญญาก่อนเริ่มงาน"], ["มีบริการหลังเปิดใช้งานไหม?", "มี สามารถกำหนด Launch Support, Maintenance, Monitoring และการพัฒนาต่อเป็น Engagement หลังส่งมอบได้"]],
} as const;

export const localizedFounderExperience = {
  en: null,
  th: [["2026", "ระบบ Enterprise และ Connected System", "พัฒนา Contract Workflow API สำหรับองค์กรด้านพลังงาน และนำงาน Modernization ของผลิตภัณฑ์ Smart Building และ Healthcare"], ["2025–2026", "ผู้นำการส่งมอบผลิตภัณฑ์", "นำทีมวิศวกร 3 คนตั้งแต่ Discovery จนถึง Deployment สำหรับแพลตฟอร์ม Influencer Discovery และ Campaign"], ["2024–2025", "ผลิตภัณฑ์ Applied AI", "ส่งมอบระบบ LLM, RAG, Cloud, CMS, Marketplace และ AI Avatar สำหรับ Production และ Live Event"], ["2021–2024", "งานวิจัย AI", "ทำงานวิจัย Computer Vision ร่วมกับ Panasonic Singapore และ Wav2Vec2 Speech Recognition ร่วมกับ NSTDA ที่ KMUTT"]],
} as const;

export function localizeService(service: (typeof services)[number], locale: Locale) {
  return locale === "th" ? { ...service, ...thaiServices[service.slug] } : service;
}

export function localizeProject(project: (typeof projects)[number], locale: Locale) {
  return locale === "th" ? { ...project, ...thaiProjects[project.slug] } : project;
}
