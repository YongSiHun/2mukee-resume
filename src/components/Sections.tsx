import { career } from "../data/career";
import { ArrowUpRight, FileText } from "lucide-react";
import { profile, links } from "../data/profile";
import { caseStudies } from "../data/case_studies";
import { sideProjects } from "../data/side_projects";
import { techStack } from "../data/tech_stack";
import { certifications } from "../data/certifications";
function ProfileLinks() {
  return (
    <div className="profile-links">
      {links.map((link) => (
        <a
          key={link.name}
          href={link.url}
          target="_blank"
          rel="noopener noreferrer"
        >
          {link.name}
          <ArrowUpRight size={15} />
        </a>
      ))}
    </div>
  );
}
export function Overview() {
  return (
    <>
      <div className="profile-heading">
        <h1>{profile.name}</h1>
        <span lang="en">{profile.english}</span>
      </div>
      <p className="role">{profile.role}</p>
      <ul className="summary">
        {profile.summary.map((line) => (
          <li key={line}>{line}</li>
        ))}
      </ul>
      <ProfileLinks />
    </>
  );
}
export function Career() {
  return (
    <>
      {career.map((item) => (
        <article key={item.company + item.period}>
          <h3>{item.company}</h3>
          <p>
            {item.role} · {item.period}
          </p>
          <ul className="summary">
            {[...item.responsibilities, ...item.achievements].map((text) => (
              <li key={text}>{text}</li>
            ))}
          </ul>
        </article>
      ))}
    </>
  );
}
export function CaseStudies() {
  return (
    <>
      {caseStudies.map((item) => (
        <a
          key={item.url}
          className="case card"
          href={item.url}
          target="_blank"
          rel="noopener noreferrer"
        >
          <span className="case-icon">
            <FileText size={22} />
          </span>
          <div>
            <h3>{item.title}</h3>
            <p>{item.summary}</p>
            <div className="keywords">{item.keywords.join(" · ")}</div>
          </div>
          <ArrowUpRight className="out" size={18} />
        </a>
      ))}
    </>
  );
}
export function SideProjects() {
  return (
    <div className="projects grid gap-3 md:grid-cols-2">
      {sideProjects.map((item) => (
        <article key={item.url} className="project card">
          <div className="project-top">
            <img
              src={import.meta.env.BASE_URL + "projects/" + item.logo}
              alt=""
              width="36"
              height="36"
            />
            <span className="category">{item.category}</span>
            <a
              className="repo-link"
              href={item.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={item.title + " GitHub"}
            >
              GitHub <ArrowUpRight size={14} />
            </a>
          </div>
          <h3>
            <a
              className="project-story"
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              {item.title}
            </a>
          </h3>
          <p>{item.summary}</p>
          <div className="keywords">{item.stack.join(" · ")}</div>
        </article>
      ))}
    </div>
  );
}
export function TechStack() {
  return (
    <dl className="stack">
      {techStack.map((group) => (
        <div key={group.category}>
          <dt>{group.category}</dt>
          <dd>{group.items.join(" · ")}</dd>
        </div>
      ))}
    </dl>
  );
}
export function Certifications() {
  return (
    <ul className="certificates">
      {certifications.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}
