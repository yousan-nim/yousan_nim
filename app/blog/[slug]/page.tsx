import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BlogArticle } from "@/components/blog/BlogArticle";
import { JsonLd } from "@/components/seo/JsonLd";
import { getBlogPostBySlug, isPublishedBlogPost, publishedBlogPosts } from "@/data/blogs";
import { site } from "@/data/site";
import { createPageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return publishedBlogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = getBlogPostBySlug((await params).slug);
  if (!post || !isPublishedBlogPost(post)) return {};
  return createPageMetadata({ title: post.title, description: post.excerpt, path: `/blog/${post.slug}`, localized: false });
}

export default async function BlogPostPage({ params }: Props) {
  const post = getBlogPostBySlug((await params).slug);
  if (!post || !isPublishedBlogPost(post)) notFound();
  const publishedDate = new Date(`${post.date} 00:00:00 UTC`).toISOString();
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    datePublished: publishedDate,
    dateModified: publishedDate,
    mainEntityOfPage: `${site.url}/blog/${post.slug}`,
    articleSection: post.section,
    keywords: post.tags,
    inLanguage: "en",
    author: { "@id": `${site.url}/#founder` },
    publisher: { "@id": `${site.url}/#organization` },
  };

  return <><JsonLd data={jsonLd} /><BlogArticle post={post} /></>;
}
