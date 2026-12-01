import { ArrowUpRight } from "@/components/site/Icons";
import type { Locale } from "@/data/i18n-common";
import { publishedBlogPosts, upcomingBlogPosts, type BlogPost } from "@/data/blogs";

const indexCopy = {
  en: {
    kicker: "Engineering journal",
    title: "Ideas, systems &",
    emphasis: "lessons from the build.",
    intro: "Long-form notes on software architecture, product engineering, design patterns, AI systems, and the decisions behind production delivery.",
    featured: "Featured article",
    latest: "Published articles",
    latestIntro: "Practical writing for teams making product and engineering decisions.",
    read: "Read article",
    upcoming: "In preparation",
    upcomingIntro: "Project notes currently being developed into full technical write-ups.",
  },
  th: {
    kicker: "บทความด้านวิศวกรรม",
    title: "แนวคิด ระบบ และ",
    emphasis: "บทเรียนจากการพัฒนาจริง",
    intro: "บทความเชิงลึกด้านสถาปัตยกรรมซอฟต์แวร์ Product Engineering, Design Pattern, AI และการตัดสินใจเบื้องหลังระบบ Production",
    featured: "บทความแนะนำ",
    latest: "บทความที่เผยแพร่แล้ว",
    latestIntro: "เนื้อหาสำหรับทีมที่กำลังตัดสินใจด้านผลิตภัณฑ์และวิศวกรรม บทความต้นฉบับเผยแพร่เป็นภาษาอังกฤษ",
    read: "อ่านบทความภาษาอังกฤษ",
    upcoming: "กำลังเรียบเรียง",
    upcomingIntro: "บันทึกจากโปรเจกต์ที่กำลังพัฒนาเป็นบทความเทคนิคฉบับเต็ม",
  },
} as const;

function isoDate(date: string) {
  return new Date(`${date} 00:00:00 UTC`).toISOString().slice(0, 10);
}

function ArticleMeta({ post }: { post: BlogPost }) {
  return (
    <div className="blog-card-meta">
      <span>{post.section}</span>
      <span aria-hidden="true">/</span>
      <time dateTime={isoDate(post.date)}>{post.date}</time>
      <span aria-hidden="true">/</span>
      <span>{post.readTime}</span>
    </div>
  );
}

export function BlogIndex({ locale = "en" }: { locale?: Locale }) {
  const copy = indexCopy[locale];
  const [featured, ...articles] = publishedBlogPosts;

  return (
    <>
      <section className="blog-hero">
        <div className="container blog-hero-layout">
          <p className="eyebrow"><span aria-hidden="true" />{copy.kicker}</p>
          <div><h1>{copy.title} <em>{copy.emphasis}</em></h1><p>{copy.intro}</p></div>
        </div>
      </section>

      <section className="blog-index-section">
        <div className="container">
          <p className="kicker">01 / {copy.featured}</p>
          <a className="featured-article" href={`/blog/${featured.slug}`}>
            <div className="featured-article-index" aria-hidden="true">01</div>
            <div>
              <ArticleMeta post={featured} />
              <h2>{featured.title}</h2>
              <p>{featured.excerpt}</p>
              <ul aria-label={`${featured.title} topics`}>{featured.tags.map((tag) => <li key={tag}>{tag}</li>)}</ul>
            </div>
            <span className="featured-article-link">{copy.read} <ArrowUpRight className="icon" /></span>
          </a>
        </div>
      </section>

      <section className="section blog-list-section">
        <div className="container">
          <div className="section-heading"><p className="kicker">02 / Journal</p><div><h2>{copy.latest}</h2><p>{copy.latestIntro}</p></div></div>
          <div className="blog-card-grid">
            {articles.map((post, index) => (
              <article className="blog-card" key={post.slug}>
                <span className="blog-card-index">{String(index + 2).padStart(2, "0")}</span>
                <ArticleMeta post={post} />
                <h3><a href={`/blog/${post.slug}`}>{post.title}</a></h3>
                <p>{post.excerpt}</p>
                <ul aria-label={`${post.title} topics`}>{post.tags.slice(0, 4).map((tag) => <li key={tag}>{tag}</li>)}</ul>
                <a className="blog-card-link" href={`/blog/${post.slug}`}>{copy.read} <ArrowUpRight className="icon" /></a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section upcoming-section">
        <div className="container">
          <div className="section-heading"><p className="kicker">03 / Coming soon</p><div><h2>{copy.upcoming}</h2><p>{copy.upcomingIntro}</p></div></div>
          <div className="upcoming-list">
            {upcomingBlogPosts.map((post, index) => <article key={post.slug}><span>{String(index + 1).padStart(2, "0")}</span><div><small>{post.category}</small><h3>{post.title}</h3></div><strong>Coming soon</strong></article>)}
          </div>
        </div>
      </section>
    </>
  );
}
