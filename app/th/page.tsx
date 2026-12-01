import { HomeContent } from "@/components/site/HomeContent";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "บริษัทพัฒนาซอฟต์แวร์ Web, Mobile และ AI",
  description: "Yousan บริษัทพัฒนาซอฟต์แวร์ในประเทศไทย รับออกแบบและพัฒนา Web Application, Mobile App, AI, IoT และระบบ Cloud ตั้งแต่วางแผนจนถึง Production",
  path: "/th",
  locale: "th",
});

export default function ThaiHomePage() {
  return <HomeContent locale="th" />;
}
