import { projects } from "../data/projects";
import { ArrowUpRight } from "lucide-react";
export function Projects() {
  return (
    <div className="project-history">
      {projects.map((p) => (
        <article key={p.url}>
          <h3>
            <a href={p.url} target="_blank" rel="noopener noreferrer">
              {p.name} <ArrowUpRight size={15} />
            </a>{" "}
            <small>~{p.endYear}</small>
          </h3>
          <p>{p.summary}</p>
          <p className="history-role">역할 · {p.role}</p>
          <ul className="summary">
            {p.contributions.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
          <div className="history-links">
            {p.architecture && (
              <a
                href={p.architecture}
                target="_blank"
                rel="noopener noreferrer"
              >
                시스템 아키텍처
              </a>
            )}
            {p.repositories.map((r) => (
              <a
                key={r.url}
                href={r.url}
                target="_blank"
                rel="noopener noreferrer"
              >
                {r.label}
              </a>
            ))}
          </div>
        </article>
      ))}
    </div>
  );
}
