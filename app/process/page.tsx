import { ContactCta } from "@/components/site/ContactCta";
import { Engagements } from "@/components/site/Engagements";
import { PageHero } from "@/components/site/PageHero";
import { Standards } from "@/components/site/Standards";
import { process } from "@/data/site";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Software Development Process",
  description: "How Yousan scopes, designs, builds, launches, and supports software with visible decisions, delivery standards, and clear commercial ownership.",
  path: "/process",
});

const workingTerms = [
  ["Scope & acceptance", "The proposal defines the outcome, included work, milestones, assumptions, and how each delivery is accepted."],
  ["Communication", "A shared channel, regular review cadence, and named decision owners keep progress and blockers visible."],
  ["Change control", "New requirements are estimated and approved before they change delivery dates, scope, or commercial terms."],
  ["Access & handover", "Repository, environment access, deployment notes, and operating documentation are transferred as agreed."],
  ["IP & confidentiality", "Ownership, third-party licenses, NDA requirements, and reuse boundaries are written into the project contract."],
  ["Support", "Launch coverage, warranty terms, maintenance, and service levels are defined for the needs of each product."],
] as const;

export default function ProcessPage() {
  return (
    <>
      <PageHero eyebrow="Software delivery process" title={<>A visible path from <em>uncertainty to production.</em></>} intro="Each phase reduces a different kind of risk: product risk, technical risk, delivery risk, or operational risk. Decisions and working software stay visible throughout." />
      <section className="content-section">
        <div className="container process-directory">
          {process.map(([number, title, copy]) => <article key={number}><span>{number}</span><div><h2>{title}</h2><p>{copy}</p></div></article>)}
        </div>
      </section>
      <Engagements />
      <Standards />
      <section className="section working-terms-section">
        <div className="container">
          <div className="section-heading"><p className="kicker">Commercial clarity</p><div><h2>The operating agreement matters as much as the build.</h2><p>Every project is governed by a written proposal and contract. These are the topics clarified before work starts.</p></div></div>
          <div className="working-terms-grid">{workingTerms.map(([title, copy], index) => <article key={title}><span>0{index + 1}</span><h3>{title}</h3><p>{copy}</p></article>)}</div>
        </div>
      </section>
      <ContactCta />
    </>
  );
}
