import { ArrowUpRight } from "@/components/site/Icons";
import { projects } from "@/data/site";

export function Work() {
  return (
    <section className="section work-section" id="work">
      <div className="container">
        <div className="section-heading work-heading">
          <p className="kicker">02 / Selected work</p>
          <div>
            <h2>Built around the outcome, not the trend.</h2>
            <p>A selection of platforms and experiences delivered across IoT, healthcare, AI, and data-heavy products.</p>
          </div>
        </div>
        <div className="projects-grid">
          {projects.map((project) => (
            <article className="project-card" key={project.index}>
              <div className={`project-visual visual-${project.visual}`} role="img" aria-label={`${project.title} abstract preview`}>
                <div className="visual-dots" aria-hidden="true"><i /><i /><i /></div>
                <div className="visual-shapes" aria-hidden="true"><i /><i /><i /></div>
              </div>
              <div className="project-body">
                <div className="project-meta"><span>{project.index}</span><span>{project.category}</span></div>
                <h3>{project.title}</h3>
                <p>{project.copy}</p>
                <a className="project-outcome" href={`/work/${project.slug}`}><span>{project.outcome}</span><ArrowUpRight className="icon" /></a>
                <ul aria-label={`${project.title} technology`}>
                  {project.stack.map((item) => <li key={item}>{item}</li>)}
                </ul>
              </div>
            </article>
          ))}
        </div>
        <div className="section-end section-end-dark"><a className="text-link" href="/work">Read all case studies <ArrowUpRight className="icon" /></a></div>
      </div>
    </section>
  );
}
