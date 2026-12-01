import { ArrowUpRight } from "@/components/site/Icons";
import { projects } from "@/data/site";
import { ProjectVisual } from "@/components/site/ProjectVisual";
import { commonCopy, type Locale } from "@/data/i18n-common";
import { localizeProject } from "@/data/i18n-content";

type Project = (typeof projects)[number];

export function ProjectCard({ project: rawProject, locale = "en" }: { project: Project; locale?: Locale }) {
  const project = localizeProject(rawProject, locale);
  const prefix = locale === "th" ? "/th" : "";
  return (
    <article className="project-card">
      <ProjectVisual title={project.title} visual={project.visual} />
      <div className="project-body">
        <div className="project-meta"><span>{project.index}</span><span>{project.category}</span></div>
        <h3>{project.title}</h3>
        <p>{project.copy}</p>
        <a className="project-outcome" href={`${prefix}/work/${project.slug}`}><span>{project.outcome}</span><ArrowUpRight className="icon" /></a>
        <ul aria-label={`${project.title} technology`}>
          {project.stack.map((item) => <li key={item}>{item}</li>)}
        </ul>
      </div>
    </article>
  );
}

export function Work({ locale = "en" }: { locale?: Locale }) {
  const copy = commonCopy[locale].home.work;
  const prefix = locale === "th" ? "/th" : "";
  return (
    <section className="section work-section" id="work">
      <div className="container">
        <div className="section-heading work-heading">
          <p className="kicker">{copy.kicker}</p>
          <div>
            <h2>{copy.title}</h2>
            <p>{copy.intro}</p>
          </div>
        </div>
        <div className="projects-grid">
          {projects.map((project) => (
            <ProjectCard project={project} locale={locale} key={project.index} />
          ))}
        </div>
        <div className="section-end section-end-dark"><a className="text-link" href={`${prefix}/work`}>{copy.readAll} <ArrowUpRight className="icon" /></a></div>
      </div>
    </section>
  );
}
