import { ArrowUpRight } from "@/components/site/Icons";
import { publishedBlogPosts, type BlogPost } from "@/data/blogs";

function sectionId(heading: string) {
  return heading.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

function isoDate(date: string) {
  return new Date(`${date} 00:00:00 UTC`).toISOString().slice(0, 10);
}

export function BlogArticle({ post }: { post: BlogPost }) {
  const currentIndex = publishedBlogPosts.findIndex((item) => item.slug === post.slug);
  const nextPost = publishedBlogPosts[(currentIndex + 1) % publishedBlogPosts.length];

  return (
    <>
      <nav className="container breadcrumb" aria-label="Breadcrumb"><a href="/">Home</a><span>/</span><a href="/blog">Blog</a><span>/</span><span aria-current="page">{post.title}</span></nav>
      <article className="blog-article">
        <header className="container blog-article-header">
          <div className="blog-article-meta"><span>{post.section}</span><span>/</span><span>{post.category}</span><span>/</span><time dateTime={isoDate(post.date)}>{post.date}</time><span>/</span><span>{post.readTime}</span></div>
          <h1>{post.title}</h1>
          <p>{post.excerpt}</p>
          <ul aria-label="Article topics">{post.tags.map((tag) => <li key={tag}>{tag}</li>)}</ul>
        </header>

        <div className="container blog-article-layout">
          <div className="blog-article-body">
            {post.sections.map((section, index) => (
              <section id={sectionId(section.heading)} key={section.heading}>
                <div className="blog-section-heading"><span>{String(index + 1).padStart(2, "0")}</span><h2>{section.heading}</h2></div>
                <div className="blog-prose">{section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div>
                {section.bullets?.length ? <div className="blog-notes"><span>Notes</span><ul>{section.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul></div> : null}
                {section.code?.map((example, codeIndex) => (
                  <div className="blog-code" key={`${example.language}-${codeIndex}`}>
                    <div><span>{example.language}</span><span>Code example</span></div>
                    <pre tabIndex={0}><code>{example.code}</code></pre>
                  </div>
                ))}
              </section>
            ))}
            <aside className="blog-takeaway"><span>Key takeaway</span><p>{post.takeaway}</p></aside>
          </div>

          <aside className="blog-toc">
            <div><p>On this page</p><ol>{post.sections.map((section, index) => <li key={section.heading}><a href={`#${sectionId(section.heading)}`}><span>{String(index + 1).padStart(2, "0")}</span>{section.heading}</a></li>)}</ol></div>
          </aside>
        </div>

        <footer className="container blog-article-footer">
          <a href="/blog">← All articles</a>
          <a href={`/blog/${nextPost.slug}`}><span>Read next</span><strong>{nextPost.title}</strong><ArrowUpRight className="icon" /></a>
        </footer>
      </article>
    </>
  );
}
