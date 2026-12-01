import { ArrowUpRight, MenuIcon } from "@/components/site/Icons";
import { Logo } from "@/components/site/Logo";
import { ThemeToggle } from "@/components/site/ThemeToggle";
import { navigation } from "@/data/site";

export function Header() {
  return (
    <header className="site-header"><div className="container header-inner">
      <a className="brand-link" href="/"><Logo /></a>
      <nav className="desktop-nav" aria-label="Primary navigation">{navigation.map(([label, href]) => <a href={href} key={href}>{label}</a>)}</nav>
      <div className="header-actions">
        <ThemeToggle />
        <a className="header-cta" href="/contact">Start a project <ArrowUpRight className="icon" /></a>
      </div>
      <details className="mobile-nav"><summary aria-label="Open navigation menu"><MenuIcon className="menu-icon" /> Menu</summary><nav aria-label="Mobile navigation">{navigation.map(([label, href]) => <a href={href} key={href}>{label}</a>)}<a href="/contact">Start a project</a></nav></details>
    </div></header>
  );
}
