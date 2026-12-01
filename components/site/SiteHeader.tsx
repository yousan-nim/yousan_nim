import { ArrowUpRight, MenuIcon } from "@/components/site/Icons";
import { Logo } from "@/components/site/Logo";

const navigation = [
  ["Services", "#services"],
  ["Work", "#work"],
  ["Process", "#process"],
  ["About", "#about"],
] as const;

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="site-container header-inner">
        <a className="brand-link" href="#top">
          <Logo />
        </a>

        <nav className="desktop-nav" aria-label="Primary navigation">
          {navigation.map(([label, href]) => (
            <a key={href} href={href}>
              {label}
            </a>
          ))}
        </nav>

        <a className="header-cta" href="mailto:pongchanok.nt@gmail.com">
          Start a project
          <ArrowUpRight className="icon" />
        </a>

        <details className="mobile-nav">
          <summary aria-label="Open navigation menu">
            <MenuIcon className="menu-icon" />
            <span>Menu</span>
          </summary>
          <nav aria-label="Mobile navigation">
            {navigation.map(([label, href]) => (
              <a key={href} href={href}>
                {label}
              </a>
            ))}
            <a href="mailto:pongchanok.nt@gmail.com">Start a project</a>
          </nav>
        </details>
      </div>
    </header>
  );
}
