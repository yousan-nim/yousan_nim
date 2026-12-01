import { BlogIndex } from "@/components/blog/BlogIndex";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Software Engineering Blog",
  description: "Articles on software architecture, full-stack engineering, design patterns, AI systems, Next.js, Java, Go, and production delivery from Yousan.",
  path: "/blog",
});

export default function BlogPage() {
  return <BlogIndex />;
}
