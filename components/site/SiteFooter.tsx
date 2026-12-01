import { ArrowUpRight } from "@/components/site/Icons";
import { Logo } from "@/components/site/Logo";
import { site } from "@/data/site";

export function SiteFooter() {
  return (
    <footer>
      <div className="container footer-top">
        <a href="/" aria-label="Yousan home"><Logo /></a>
        <p>Founder-led software development for web, mobile, AI, and cloud products.</p>
        <nav aria-label="Company and social links">
          <a href="/privacy">Privacy</a>
          <a href="/terms">Terms</a>
          <a href={site.github} target="_blank" rel="noreferrer">GitHub <ArrowUpRight className="icon" /></a>
          <a href={site.linkedin} target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight className="icon" /></a>
        </nav>
      </div>
      <div className="container footer-bottom"><span>© {new Date().getFullYear()} {site.companyName}</span><span>{site.location} / Available worldwide</span><a href="#top">Back to top ↑</a></div>
    </footer>
  );
}
