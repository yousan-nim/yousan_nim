import { HomeContent } from "@/components/site/HomeContent";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "ที่ปรึกษาและพัฒนาซอฟต์แวร์สำหรับองค์กร",
  description: "Yousan ช่วยองค์กรทุกขนาดเริ่มใช้และยกระดับเทคโนโลยี ด้วยบริการที่ปรึกษาและพัฒนา Web, Mobile, IoT, AI, Business Platform, Cloud และ Server",
  path: "/th",
  locale: "th",
});

export default function ThaiHomePage() {
  return <HomeContent locale="th" />;
}
