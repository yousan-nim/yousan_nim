import { permanentRedirect } from "next/navigation";
import { getBlogPostBySlug, isPublishedBlogPost } from "@/data/blogs";

type Props = { searchParams: Promise<{ post?: string | string[] }> };

export default async function LegacyBlogsPage({ searchParams }: Props) {
  const value = (await searchParams).post;
  const slug = Array.isArray(value) ? value[0] : value;
  const post = slug ? getBlogPostBySlug(slug) : undefined;
  permanentRedirect(post && isPublishedBlogPost(post) ? `/blog/${post.slug}` : "/blog");
}
