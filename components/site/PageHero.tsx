import type { ReactNode } from "react";

type PageHeroProps = {
  eyebrow: string;
  title: ReactNode;
  intro: string;
  children?: ReactNode;
};

export function PageHero({ eyebrow, title, intro, children }: PageHeroProps) {
  return (
    <section className="page-hero" id="top">
      <div className="container page-hero-layout">
        <p className="eyebrow"><span aria-hidden="true" /> {eyebrow}</p>
        <div>
          <h1>{title}</h1>
          <p>{intro}</p>
          {children}
        </div>
      </div>
    </section>
  );
}
