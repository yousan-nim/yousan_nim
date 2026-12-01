import type { SimpleIcon } from "simple-icons";
import {
  siAmazonwebservices,
  siApachekafka,
  siBluetooth,
  siBun,
  siClaude,
  siCplusplus,
  siDigitalocean,
  siDjango,
  siDocker,
  siElasticsearch,
  siExpress,
  siFastapi,
  siFirebase,
  siFlask,
  siGithub,
  siGitlab,
  siGnubash,
  siGo,
  siGooglecloud,
  siJest,
  siKoa,
  siKubernetes,
  siLangchain,
  siLanggraph,
  siLine,
  siMlflow,
  siMongodb,
  siMysql,
  siNestjs,
  siNextdotjs,
  siNodedotjs,
  siNumpy,
  siOllama,
  siOpenai,
  siPandas,
  siPostgresql,
  siPostman,
  siPrisma,
  siPython,
  siPytorch,
  siReact,
  siRedis,
  siSonarqube,
  siSpringboot,
  siTailwindcss,
  siThreedotjs,
  siTypeorm,
  siTypescript,
  siVultr,
  siZod,
} from "simple-icons";

type Technology = {
  label: string;
  icon: SimpleIcon;
};

const resumeTechnologies: readonly Technology[] = [
  { label: "OpenAI / ChatGPT", icon: siOpenai },
  { label: "Claude", icon: siClaude },
  { label: "Python", icon: siPython },
  { label: "PyTorch", icon: siPytorch },
  { label: "pandas", icon: siPandas },
  { label: "NumPy", icon: siNumpy },
  { label: "MLflow", icon: siMlflow },
  { label: "LangChain", icon: siLangchain },
  { label: "LangGraph", icon: siLanggraph },
  { label: "Ollama", icon: siOllama },
  { label: "React / React Native", icon: siReact },
  { label: "Next.js", icon: siNextdotjs },
  { label: "TypeScript", icon: siTypescript },
  { label: "Tailwind CSS", icon: siTailwindcss },
  { label: "Three.js", icon: siThreedotjs },
  { label: "FastAPI", icon: siFastapi },
  { label: "Node.js", icon: siNodedotjs },
  { label: "Koa", icon: siKoa },
  { label: "Express", icon: siExpress },
  { label: "NestJS", icon: siNestjs },
  { label: "Elysia / Bun", icon: siBun },
  { label: "Go", icon: siGo },
  { label: "C++", icon: siCplusplus },
  { label: "Flask", icon: siFlask },
  { label: "Django", icon: siDjango },
  { label: "Java / Spring Boot", icon: siSpringboot },
  { label: "PostgreSQL / pgvector", icon: siPostgresql },
  { label: "MySQL", icon: siMysql },
  { label: "MongoDB", icon: siMongodb },
  { label: "Redis", icon: siRedis },
  { label: "Prisma", icon: siPrisma },
  { label: "TypeORM", icon: siTypeorm },
  { label: "Zod", icon: siZod },
  { label: "Docker / Compose", icon: siDocker },
  { label: "Kubernetes", icon: siKubernetes },
  { label: "GitHub / Actions", icon: siGithub },
  { label: "GitLab / CI", icon: siGitlab },
  { label: "Bash", icon: siGnubash },
  { label: "AWS", icon: siAmazonwebservices },
  { label: "Google Cloud", icon: siGooglecloud },
  { label: "Firebase", icon: siFirebase },
  { label: "Vultr", icon: siVultr },
  { label: "DigitalOcean", icon: siDigitalocean },
  { label: "Elasticsearch", icon: siElasticsearch },
  { label: "Apache Kafka", icon: siApachekafka },
  { label: "Bluetooth / IoT", icon: siBluetooth },
  { label: "Postman", icon: siPostman },
  { label: "SonarQube", icon: siSonarqube },
  { label: "LINE", icon: siLine },
  { label: "Jest", icon: siJest },
] as const;

function TechnologyList({ duplicate = false }: { duplicate?: boolean }) {
  return (
    <ul className="tech-rail-group" aria-hidden={duplicate ? "true" : undefined}>
      {resumeTechnologies.map(({ label, icon }) => (
        <li className="tech-rail-item" key={label}>
          <svg className="tech-rail-logo" aria-hidden="true" viewBox="0 0 24 24">
            <path d={icon.path} />
          </svg>
          <span>{label}</span>
        </li>
      ))}
    </ul>
  );
}

export function TechnologyRail({ label }: { label: string }) {
  return (
    <div className="tech-rail" aria-label={label} role="region">
      <div className="tech-rail-track">
        <TechnologyList />
        <TechnologyList duplicate />
      </div>
    </div>
  );
}
