import { ArrowUpRight, MenuIcon } from "@/components/site/Icons";
import { Logo } from "@/components/site/Logo";
import { ThemeToggle } from "@/components/site/ThemeToggle";

const links = [["Services", "#services"], ["Work", "#work"], ["Process", "#process"], ["About", "#about"]] as const;

export function Header() {
  return (
    <header className="site-header"><div className="container header-inner">
      <a className="brand-link" href="#top"><Logo /></a>
      <nav className="desktop-nav" aria-label="Primary navigation">{links.map(([label, href]) => <a href={href} key={href}>{label}</a>)}</nav>
      <div className="header-actions">
        <ThemeToggle />
        <a className="header-cta" href="mailto:pongchanok.nt@gmail.com">Start a project <ArrowUpRight className="icon" /></a>
      </div>
      <details className="mobile-nav"><summary aria-label="Open navigation menu"><MenuIcon className="menu-icon" /> Menu</summary><nav aria-label="Mobile navigation">{links.map(([label, href]) => <a href={href} key={href}>{label}</a>)}<a href="mailto:pongchanok.nt@gmail.com">Start a project</a></nav></details>
    </div></header>
  );
}
