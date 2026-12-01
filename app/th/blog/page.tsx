import { BlogIndex } from "@/components/blog/BlogIndex";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "บทความด้าน Software Engineering",
  description: "รวมบทความจาก Yousan ด้านสถาปัตยกรรมซอฟต์แวร์ Full-stack, Design Pattern, AI, Next.js, Java, Go และการส่งมอบระบบ Production",
  path: "/th/blog",
  locale: "th",
});

export default function ThaiBlogPage() {
  return <BlogIndex locale="th" />;
}
