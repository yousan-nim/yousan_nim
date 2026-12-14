import Image from "next/image";

type IrisCaseStudyMediaProps = {
  locale?: "en" | "th";
};

const copy = {
  en: {
    experienceKicker: "04 / Product experience",
    experienceTitle: "One conversation, a complete order journey.",
    experienceIntro: "Real product imagery is carried from AI-assisted LINE replies into the LIFF storefront, cart and a generated quotation.",
    lineLabel: "LINE conversation",
    lineQuestion: "Add three cases of cold brew.",
    lineAnswer: "Added 3 cases to your cart. Current total: ฿2,160.",
    productName: "Unsweetened cold brew",
    addToCart: "Add to cart",
    coffeeAlt: "Cold brew coffee product presented in a LINE product card",
    waterAlt: "Natural mineral water case in the LIFF catalog",
    teaAlt: "Ready-to-drink green tea in the LIFF catalog",
    liffLabel: "LIFF product catalog",
    liffTitle: "Browse by category",
    quotationLabel: "Generated artifact",
    quotationTitle: "Quotation ready in the same flow",
    quotationCopy: "The confirmed cart becomes a traceable order and a PDF quotation that can be returned to the customer in LINE.",
    quotationAria: "Example quotation without customer data",
    architectureKicker: "05 / System architecture",
    architectureTitle: "AI decides intent. Server-side tools own the transaction.",
    architectureIntro: "The model can select a strict tool, but identity checks, stock reads, cart mutations and order creation stay deterministic inside the trusted backend.",
    architectureName: "IRIS LINE commerce architecture",
    architectureDescription: "A customer enters through LINE, a Next.js backend coordinates OpenAI and Supabase, then returns product cards or a PDF quotation.",
    customer: "Customer",
    channel: "LINE OA + LIFF",
    backend: "Next.js API",
    model: "OpenAI Responses",
    data: "Supabase",
    artifact: "Order + PDF",
    trust: "SERVER TRUST BOUNDARY",
    linePlatform: "LINE PLATFORM",
    guardrail: "Verified LINE identity · strict tool schemas · server-only secrets · idempotent order writes",
  },
  th: {
    experienceKicker: "04 / ประสบการณ์ใช้งาน",
    experienceTitle: "คุยครั้งเดียว ไปต่อได้จนจบออเดอร์",
    experienceIntro: "รูปสินค้าจริงถูกใช้ต่อเนื่องตั้งแต่คำตอบใน LINE ไปยังหน้าร้าน LIFF ตะกร้า และใบเสนอราคาที่ระบบสร้างให้",
    lineLabel: "บทสนทนาใน LINE",
    lineQuestion: "เอากาแฟสกัดเย็น 3 ลัง",
    lineAnswer: "เพิ่มกาแฟ 3 ลังแล้ว ยอดตะกร้าปัจจุบัน 2,160 บาท",
    productName: "กาแฟสกัดเย็นไม่เติมน้ำตาล",
    addToCart: "เพิ่มลงตะกร้า",
    coffeeAlt: "ภาพสินค้ากาแฟสกัดเย็นบนการ์ดสินค้าใน LINE",
    waterAlt: "ภาพสินค้าน้ำแร่ธรรมชาติในแค็ตตาล็อก LIFF",
    teaAlt: "ภาพสินค้าชาเขียวพร้อมดื่มในแค็ตตาล็อก LIFF",
    liffLabel: "แค็ตตาล็อกบน LIFF",
    liffTitle: "เลือกสินค้าตามหมวดหมู่",
    quotationLabel: "เอกสารที่ระบบสร้าง",
    quotationTitle: "สร้างใบเสนอราคาในโฟลว์เดียวกัน",
    quotationCopy: "เมื่อลูกค้ายืนยัน ตะกร้าจะกลายเป็นออเดอร์ที่ตรวจสอบย้อนกลับได้ พร้อม PDF ใบเสนอราคาที่ส่งกลับใน LINE",
    quotationAria: "ตัวอย่างใบเสนอราคาที่ไม่มีข้อมูลลูกค้า",
    architectureKicker: "05 / สถาปัตยกรรมระบบ",
    architectureTitle: "AI เข้าใจเจตนา ส่วนเครื่องมือฝั่งเซิร์ฟเวอร์จัดการธุรกรรม",
    architectureIntro: "โมเดลเลือก strict tool ที่เหมาะสมได้ แต่การตรวจตัวตน อ่านสต็อก แก้ตะกร้า และสร้างออเดอร์ยังเป็นงานแบบ deterministic ใน backend ที่เชื่อถือได้",
    architectureName: "สถาปัตยกรรม IRIS LINE commerce",
    architectureDescription: "ลูกค้าเริ่มจาก LINE จากนั้น Next.js ประสาน OpenAI และ Supabase ก่อนตอบกลับเป็นการ์ดสินค้าหรือ PDF ใบเสนอราคา",
    customer: "ลูกค้า",
    channel: "LINE OA + LIFF",
    backend: "Next.js API",
    model: "OpenAI Responses",
    data: "Supabase",
    artifact: "ออเดอร์ + PDF",
    trust: "ขอบเขตที่เชื่อถือได้ฝั่งเซิร์ฟเวอร์",
    linePlatform: "แพลตฟอร์ม LINE",
    guardrail: "ยืนยันตัวตน LINE · strict tool schemas · secret อยู่ฝั่ง server · ป้องกันการสร้างออเดอร์ซ้ำ",
  },
} as const;

export function IrisCaseStudyMedia({ locale = "en" }: IrisCaseStudyMediaProps) {
  const text = copy[locale];

  return (
    <>
      <section className="container iris-experience" aria-labelledby="iris-experience-title">
        <div className="iris-section-heading">
          <p className="kicker">{text.experienceKicker}</p>
          <div>
            <h2 id="iris-experience-title">{text.experienceTitle}</h2>
            <p>{text.experienceIntro}</p>
          </div>
        </div>

        <div className="iris-showcase-grid">
          <article className="iris-demo-panel iris-line-demo">
            <p className="iris-panel-label"><span>01</span>{text.lineLabel}</p>
            <div className="iris-chat-window">
              <div className="iris-chat-header"><span>IRIS</span><small>LINE OA</small></div>
              <p className="iris-chat-bubble iris-chat-user">{text.lineQuestion}</p>
              <p className="iris-chat-bubble iris-chat-bot">{text.lineAnswer}</p>
              <div className="iris-flex-card">
                <Image src="/images/work/iris/coffee.jpg" alt={text.coffeeAlt} width={1024} height={1024} sizes="(max-width: 760px) 72vw, 24rem" />
                <div><strong>{text.productName}</strong><span>฿720 / case · 18 in stock</span><b>{text.addToCart}</b></div>
              </div>
            </div>
          </article>

          <article className="iris-demo-panel iris-liff-demo">
            <p className="iris-panel-label"><span>02</span>{text.liffLabel}</p>
            <div className="iris-phone-frame">
              <div className="iris-phone-top"><strong>IRIS</strong><span>CART 03</span></div>
              <h3>{text.liffTitle}</h3>
              <div className="iris-product-pair">
                <figure><Image src="/images/work/iris/water.jpg" alt={text.waterAlt} width={1024} height={1024} sizes="(max-width: 760px) 38vw, 10rem" /><figcaption><strong>Mineral water</strong><span>฿180</span></figcaption></figure>
                <figure><Image src="/images/work/iris/tea.jpg" alt={text.teaAlt} width={1024} height={1024} sizes="(max-width: 760px) 38vw, 10rem" /><figcaption><strong>Green tea</strong><span>฿420</span></figcaption></figure>
              </div>
            </div>
          </article>

          <article className="iris-demo-panel iris-quotation-demo">
            <div>
              <p className="iris-panel-label"><span>03</span>{text.quotationLabel}</p>
              <h3>{text.quotationTitle}</h3>
              <p>{text.quotationCopy}</p>
            </div>
            <div className="iris-quotation-sheet" aria-label={text.quotationAria}>
              <div><strong>IRIS</strong><span>QUOTATION</span></div>
              <p>QT-2026-0001</p>
              <dl><div><dt>Cold brew coffee × 3</dt><dd>฿2,160</dd></div><div><dt>Payment</dt><dd>Cash on delivery</dd></div><div><dt>Total</dt><dd>฿2,160</dd></div></dl>
            </div>
          </article>
        </div>
      </section>

      <section className="container iris-architecture" aria-labelledby="iris-architecture-title">
        <div className="iris-section-heading">
          <p className="kicker">{text.architectureKicker}</p>
          <div>
            <h2 id="iris-architecture-title">{text.architectureTitle}</h2>
            <p>{text.architectureIntro}</p>
          </div>
        </div>

        <div className="iris-architecture-scroll" tabIndex={0} aria-label="Scrollable system architecture diagram">
          <svg className="iris-architecture-svg" viewBox="0 0 1080 500" role="img" aria-labelledby="iris-architecture-svg-title iris-architecture-svg-desc">
            <title id="iris-architecture-svg-title">{text.architectureName}</title>
            <desc id="iris-architecture-svg-desc">{text.architectureDescription}</desc>
            <defs><marker id="iris-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M 0 0 L 10 5 L 0 10 z" /></marker></defs>

            <rect className="iris-zone iris-zone-line" x="210" y="140" width="190" height="170" rx="8" />
            <rect className="iris-zone iris-zone-server" x="430" y="28" width="600" height="410" rx="8" />

            <g className="iris-connectors" markerEnd="url(#iris-arrow)">
              <path d="M 180 225 H 250" />
              <path d="M 360 225 H 470" />
              <path d="M 550 181 V 94 H 750" />
              <path d="M 630 245 H 750" />
              <path d="M 840 282 V 340" />
              <path className="iris-return-path" d="M 750 384 H 680 V 460 H 305 V 270" />
            </g>

            <g className="iris-connector-labels" aria-hidden="true">
              <rect x="185" y="209" width="58" height="18" /><text x="214" y="222">CHAT</text>
              <rect x="377" y="209" width="76" height="18" /><text x="415" y="222">WEBHOOK</text>
              <rect x="638" y="85" width="72" height="18" /><text x="674" y="98">TOOLS</text>
              <rect x="654" y="229" width="72" height="18" /><text x="690" y="242">RLS / RPC</text>
              <rect x="804" y="302" width="72" height="18" /><text x="840" y="315">CREATE</text>
              <rect x="460" y="449" width="86" height="18" /><text x="503" y="462">FLEX + PDF</text>
            </g>

            <g className="iris-zone-labels" aria-hidden="true">
              <rect x="230" y="132" width="126" height="20" /><text x="293" y="146">{text.linePlatform}</text>
              <rect x="454" y="20" width="228" height="20" /><text x="568" y="34">{text.trust}</text>
            </g>

            <g className="iris-arch-node iris-node-customer"><rect x="40" y="181" width="140" height="88" rx="6" /><text x="60" y="210" className="iris-node-type">INPUT</text><text x="60" y="240" className="iris-node-name">{text.customer}</text></g>
            <g className="iris-arch-node iris-node-channel"><rect x="250" y="181" width="110" height="88" rx="6" /><text x="270" y="210" className="iris-node-type">CHANNEL</text><text x="270" y="240" className="iris-node-name">{text.channel}</text></g>
            <g className="iris-arch-node iris-node-backend"><rect x="470" y="181" width="160" height="88" rx="6" /><text x="490" y="210" className="iris-node-type">ORCHESTRATOR</text><text x="490" y="240" className="iris-node-name">{text.backend}</text></g>
            <g className="iris-arch-node iris-node-model"><rect x="750" y="50" width="180" height="88" rx="6" /><text x="770" y="79" className="iris-node-type">MODEL</text><text x="770" y="109" className="iris-node-name">{text.model}</text></g>
            <g className="iris-arch-node iris-node-data"><rect x="750" y="194" width="180" height="88" rx="6" /><text x="770" y="223" className="iris-node-type">DATA + STORAGE</text><text x="770" y="253" className="iris-node-name">{text.data}</text></g>
            <g className="iris-arch-node iris-node-artifact"><rect x="750" y="340" width="180" height="88" rx="6" /><text x="770" y="369" className="iris-node-type">DURABLE ARTIFACT</text><text x="770" y="399" className="iris-node-name">{text.artifact}</text></g>
          </svg>
        </div>
        <p className="iris-guardrail"><span>CONTROL PLANE</span>{text.guardrail}</p>
      </section>
    </>
  );
}
