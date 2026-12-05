import { useEffect, useRef, useState } from "react";
import { Menu, X, Moon, Sun, Printer, ArrowUpRight } from "lucide-react";
import {
  Overview,
  Career,
  CaseStudies,
  SideProjects,
  TechStack,
  Certifications,
  ProfileLinks,
} from "./components/Sections";
import { links } from "./data/profile";
const sections = [
  { id: "overview", title: "Overview", Content: Overview },
  { id: "career", title: "Career", Content: Career },
  { id: "case-studies", title: "Case Studies", Content: CaseStudies },
  { id: "side-projects", title: "Side Projects", Content: SideProjects },
  { id: "tech-stack", title: "Tech Stack", Content: TechStack },
  { id: "certifications", title: "Certifications", Content: Certifications },
  { id: "links", title: "Links", Content: ProfileLinks },
];
function initialTheme() {
  try {
    const value = localStorage.getItem("resume-theme");
    if (value === "dark" || value === "light") return value;
  } catch {
    /* Storage may be disabled. */
  }
  return null;
}
export default function App() {
  const [theme, setTheme] = useState<"dark" | "light" | null>(initialTheme);
  const [systemDark, setSystemDark] = useState(
    () => matchMedia("(prefers-color-scheme: dark)").matches,
  );
  const dark = theme ? theme === "dark" : systemDark;
  const [open, setOpen] = useState(false);
  const menu = useRef<HTMLButtonElement>(null);
  const [active, setActive] = useState("overview");
  useEffect(() => {
    document.documentElement.dataset.theme = dark ? "dark" : "light";
  }, [dark]);
  useEffect(() => {
    const media = matchMedia("(prefers-color-scheme: dark)");
    const update = () => setSystemDark(media.matches);
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);
  useEffect(() => {
    const desktop = matchMedia("(min-width: 1024px)");
    const resize = () => setOpen(false);
    desktop.addEventListener("change", resize);
    const update = () => {
      const hash = sections.find((item) => "#" + item.id === location.hash);
      if (
        window.scrollY + innerHeight >=
        document.documentElement.scrollHeight - 2
      ) {
        if (hash) {
          const rect = document
            .getElementById(hash.id)!
            .getBoundingClientRect();
          if (rect.top >= 0 && rect.top < innerHeight) {
            setActive(hash.id);
            return;
          }
        }
        setActive("links");
        return;
      }
      const visible = sections.filter(
        (item) =>
          document.getElementById(item.id)!.getBoundingClientRect().top <= 90,
      );
      setActive(visible.at(-1)?.id ?? "overview");
    };
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    window.addEventListener("hashchange", update);
    const target = document.getElementById(location.hash.slice(1));
    target?.scrollIntoView();
    update();
    return () => {
      desktop.removeEventListener("change", resize);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      window.removeEventListener("hashchange", update);
    };
  }, []);
  useEffect(() => {
    if (!open) return;
    const escape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        menu.current?.focus();
      }
    };
    document.addEventListener("keydown", escape);
    return () => document.removeEventListener("keydown", escape);
  }, [open]);
  function toggleTheme() {
    const next = dark ? "light" : "dark";
    setTheme(next);
    try {
      localStorage.setItem("resume-theme", next);
    } catch {
      /* The toggle still works for this visit. */
    }
  }
  return (
    <>
      <a className="skip" href="#main">
        본문으로 이동
      </a>
      <header>
        <div className="wrap bar">
          <a className="brand" href="#overview" onClick={() => setOpen(false)}>
            <img
              src={import.meta.env.BASE_URL + "favicon.svg"}
              width="29"
              height="29"
              alt=""
            />
            <strong>2mukee</strong>
            <span>/</span>resume
          </a>
          <div className="flex">
            <button
              className="icon-btn"
              aria-label={dark ? "라이트 모드로 전환" : "다크 모드로 전환"}
              onClick={toggleTheme}
            >
              {dark ? <Sun size={19} /> : <Moon size={19} />}
            </button>
            <button
              className="icon-btn menu-btn"
              aria-label="목차"
              aria-expanded={open}
              aria-controls="contents"
              ref={menu}
              onClick={() => setOpen(!open)}
            >
              {open ? <X size={21} /> : <Menu size={21} />}
            </button>
          </div>
        </div>
      </header>
      <div className="wrap layout">
        <aside
          id="contents"
          className={open ? "open" : ""}
          onBlur={(e) => {
            if (
              !e.currentTarget.contains(e.relatedTarget) &&
              e.relatedTarget !== menu.current
            )
              setOpen(false);
          }}
        >
          <nav aria-label="목차">
            <div className="nav-label">목차</div>
            {sections.map(({ id, title }) => (
              <a
                key={id}
                href={"#" + id}
                aria-current={active === id ? "location" : undefined}
                onClick={() => {
                  setOpen(false);
                  document.getElementById(id)?.focus({ preventScroll: true });
                  setActive(id);
                }}
              >
                {title}
              </a>
            ))}
          </nav>
          <div className="tools">
            {links.map((link) => (
              <a
                key={link.name}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
              >
                {link.name}
                <ArrowUpRight size={14} />
              </a>
            ))}
            <button
              onClick={() => {
                setOpen(false);
                window.print();
              }}
            >
              PDF 출력
              <Printer size={15} />
            </button>
          </div>
        </aside>
        <main id="main" tabIndex={-1}>
          {sections.map(({ id, title, Content }) => (
            <section
              key={id}
              id={id}
              aria-labelledby={id + "-title"}
              tabIndex={-1}
            >
              <h2
                className={
                  id === "overview" ? "overview-label" : "section-title"
                }
                id={id + "-title"}
              >
                {title}
              </h2>
              <Content />
            </section>
          ))}
        </main>
      </div>
    </>
  );
}
