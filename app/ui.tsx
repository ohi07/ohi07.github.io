"use client";
import stats from "./stats.json";
import { useEffect, useState } from "react";
import {
  Search,
  Menu,
  X,
  ArrowUpRight,
  Sun,
  Moon,
  ArrowRight,
  Copy,
  Check,
  ArrowUp,
  Mail,
} from "lucide-react";
import {
  repository,
  results,
  thesisMethods,
  archive,
  projects,
  metrics,
  distillation,
  github,
  linkedin,
  email,
} from "./data";
const links = ["Research", "Projects", "Writing", "About"];
export function Nav() {
  const [light, setLight] = useState(false),
    [open, toggle] = useState(false),
    [active, setActive] = useState("");
  useEffect(() => {
    setLight(document.documentElement.dataset.theme === "light");
    function scroll() {
      setActive(
        links
          .filter(
            (s) =>
              (document.getElementById(s.toLowerCase())?.getBoundingClientRect()
                .top ?? 999) < 180,
          )
          .pop() || "",
      );
    }
    function key(e: KeyboardEvent) {
      if (e.key === "Escape") toggle(false);
    }
    scroll();
    window.addEventListener("scroll", scroll);
    window.addEventListener("keydown", key);
    return () => {
      window.removeEventListener("scroll", scroll);
      window.removeEventListener("keydown", key);
    };
  }, []);
  return (
    <header>
      <div className="wrap bar">
        <a href="/" className="logo" aria-label="Ohi home">
          <svg
            width="32"
            height="32"
            viewBox="0 0 40 40"
            fill="none"
            stroke="currentColor"
            strokeWidth="3.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="m11 12-8 8 8 8m18-16 8 8-8 8M24 7l-8 26" />
          </svg>
          Ohi<span>.</span>
        </a>
        <nav className={open ? "open" : ""} id="menu">
          {links.map((s) => (
            <a
              className={active === s ? "active" : ""}
              key={s}
              href={"/#" + s.toLowerCase()}
              onClick={() => toggle(false)}
            >
              {s}
            </a>
          ))}
        </nav>
        <div className="right">
          <button
            className="theme"
            aria-label={"Switch to " + (light ? "dark" : "light") + " theme"}
            onClick={() => {
              let t = light ? "dark" : "light";
              document.documentElement.dataset.theme = t;
              setLight(!light);
              try {
                localStorage.theme = t;
              } catch {}
            }}
          >
            {light ? <Moon /> : <Sun />}
          </button>
          <a className="contact" href="/#contact" onClick={() => toggle(false)}>
            Get in touch <ArrowUpRight />
          </a>
          <button
            className="hamb"
            aria-label="Toggle menu"
            aria-controls="menu"
            aria-expanded={open}
            onClick={() => toggle(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
    </header>
  );
}
export function Social() {
  return (
    <>
      <a aria-label="GitHub profile" href={github}>
        <svg viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 .7a11.6 11.6 0 0 0-3.67 22.6c.58.1.79-.25.79-.56v-2.16c-3.24.7-3.92-1.38-3.92-1.38-.53-1.35-1.3-1.7-1.3-1.7-1.05-.73.08-.71.08-.71 1.17.08 1.78 1.2 1.78 1.2 1.04 1.79 2.74 1.27 3.41.97.11-.75.41-1.26.75-1.55-2.58-.3-5.3-1.29-5.3-5.75 0-1.27.46-2.31 1.2-3.12-.12-.3-.52-1.48.12-3.08 0 0 .98-.31 3.2 1.19a11.22 11.22 0 0 1 5.83 0c2.22-1.5 3.2-1.19 3.2-1.19.64 1.6.24 2.78.12 3.08.75.81 1.2 1.85 1.2 3.12 0 4.47-2.72 5.45-5.32 5.74.42.36.79 1.07.79 2.16v3.18c0 .31.21.67.8.56A11.6 11.6 0 0 0 12 .7Z" />
        </svg>
      </a>
      <a href={linkedin} aria-label="LinkedIn profile">
        <svg viewBox="0 0 24 24" fill="currentColor">
          <path
            fillRule="evenodd"
            d="M3 1.4h18q1.6 0 1.6 1.6v18q0 1.6-1.6 1.6H3q-1.6 0-1.6-1.6V3q0-1.6 1.6-1.6ZM5 9v10h3V9Zm1.5-5a1.8 1.8 0 1 0 0 3.6 1.8 1.8 0 1 0 0-3.6ZM10 9v10h3v-5c0-2.9 3.4-3.2 3.4-.3V19h3v-6.2c0-4.7-4.8-4.8-6.5-2.6V9Z"
          />
        </svg>
      </a>
      <a href={"mailto:" + email} aria-label="Email Ohi">
        <Mail />
      </a>
    </>
  );
}
export function Work() {
  const [filter, set] = useState("All");
  const [query, search] = useState("");
  const term = query.trim().toLowerCase();
  const browsing = filter === "All" && !term;
  const matches = (category: string, ...fields: string[]) =>
    (filter === "All" || category === filter) &&
    fields.join(" ").toLowerCase().includes(term);
  const cards = projects.filter((p) =>
    matches(p.category, p.title, p.intro, ...p.stack, ...p.detail),
  );
  const rows = archive.filter((p) =>
    matches(p.category, p.title, p.description, p.repo ?? ""),
  );
  rows.sort(
    (a, b) =>
      a.category.localeCompare(b.category) || a.title.localeCompare(b.title),
  );
  const count = cards.length + rows.length;
  const limit = browsing ? 7 : cards.length;
  const more = [
    ...cards.slice(limit).map((p) => ({
      category: p.category,
      title: p.title,
      description: p.intro,
      href: "/projects/" + p.slug + "/",
      local: true,
    })),
    ...rows.map((p) => ({
      category: p.category,
      title: p.title,
      description: p.description,
      href: p.repo ? repository(p.repo) : "",
      demo: p.demo,
      local: false,
    })),
  ];
  const reset = () => {
    set("All");
    search("");
  };
  const demo = projects.find((p) => p.slug === "DataLens")?.demo;
  return (
    <section id="projects">
      <div className="heading">
        <h2>
          Projects<span>.</span>
        </h2>
        <div className="filters" role="group" aria-label="Project categories">
          {["All", "ML", "Web", "Tools", "Graphics"].map((f) => (
            <button key={f} aria-pressed={filter === f} onClick={() => set(f)}>
              {f === "ML" ? "AI & ML" : f === "Graphics" ? "Games" : f}
            </button>
          ))}
        </div>
      </div>
      <div className="project-search">
        <label>
          <Search aria-hidden="true" />
          <input
            type="search"
            aria-label="Search projects"
            placeholder="Search by project or technology"
            value={query}
            onChange={(e) => search(e.target.value)}
          />
        </label>
        <small role="status">
          {count} {count === 1 ? "project" : "projects"}
        </small>
      </div>
      {!count && <p>No matches. Try another name or clear the filters.</p>}
      <div className="grid">
        {cards.slice(0, limit).map((p) => (
          <article
            key={p.slug}
            className={p.slug === "LaTeXuno" ? "flagship" : undefined}
          >
            <a href={"/projects/" + p.slug + "/"}>
              <img
                className="cover"
                loading="lazy"
                src={"/" + p.slug + ".svg"}
                alt=""
                width="640"
                height="350"
              />
              <div className="info">
                {p.slug === "LaTeXuno" && (
                  <span className="meta">Featured project</span>
                )}
                <h3>
                  {p.title}
                  <ArrowUpRight />
                </h3>
                <p>
                  {p.intro}
                  {p.slug === "LaTeXuno" &&
                    " LaTeXuno Doctor checks your local TeX setup and helps diagnose missing characters in multilingual papers."}
                </p>
                <div className="tags">
                  {p.stack.map((t) => (
                    <span key={t}>{t}</span>
                  ))}
                </div>
              </div>
            </a>
          </article>
        ))}
      </div>
      {more.length > 0 && <ProjectArchive collapsed={browsing} rows={more} />}
      <div className="row">
        {browsing ? (
          <a className="textlink" href={github + "?tab=repositories"}>
            {stats.repos} personal repositories <ArrowUpRight />
          </a>
        ) : (
          <button className="textlink" onClick={reset}>
            Show all projects <ArrowRight />
          </button>
        )}
        <a href={demo} className="textlink">
          Try DataLens <ArrowUpRight />
        </a>
      </div>
    </section>
  );
}
export function DistillationChart() {
  const [index, select] = useState(0);
  const result = distillation[index];
  return (
    <div className="chart kd">
      <div className="filters" role="group" aria-label="CIFAR training split">
        {distillation.map(({ label }, i) => (
          <button
            key={label}
            onClick={() => select(i)}
            aria-pressed={index === i}
          >
            {label}
          </button>
        ))}
      </div>
      <div aria-live="polite">
        <h4>{result.name} · Test results</h4>
        <table aria-label="Student accuracy and expected calibration error">
          <thead>
            <tr>
              <th scope="col">Student</th>
              <th scope="col">Accuracy ↑</th>
              <th scope="col">ECE ↓</th>
            </tr>
          </thead>
          <tbody>
            {[result.standard, result.crad].map((values, i) => (
              <tr key={i}>
                <th scope="row">{i === 0 ? "Standard KD" : "CRAD-KD"}</th>
                {values.map((v, k) => {
                  const other = (i === 0 ? result.crad : result.standard)[k];
                  const better = k === 0 ? v > other : v < other;
                  return (
                    <td key={k} className={better ? "best" : ""}>
                      {v.toFixed(2)}%
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <small>
        Lower expected calibration error (ECE) means confidence better reflects
        accuracy. One seed per setting.
      </small>
    </div>
  );
}

export function Chart() {
  const [ix, select] = useState(0);
  return (
    <div className="chart">
      <div className="filters" role="group" aria-label="Retail test conditions">
        {metrics.map(({ label }, i) => (
          <button key={label} aria-pressed={i === ix} onClick={() => select(i)}>
            {label}
          </button>
        ))}
      </div>
      <div aria-live="polite">
        <h4>
          {
            [
              "Severe blur",
              "Severe low light",
              "Severe occlusion",
              "Clean images",
            ][ix]
          }{" "}
          · Test accuracy
        </h4>
        {metrics[ix].values.map((v, i) => (
          <div className="metric" key={i}>
            <div>
              {["Basic", "Generic", "Targeted"][i]}
              <b>{v.toFixed(2)}%</b>
            </div>
            <div className="track">
              <div style={{ width: v + "%" }} />
            </div>
          </div>
        ))}
      </div>
      <small>Mean across 3 seeds · 54 held-out images</small>
    </div>
  );
}
export function Footer() {
  const [label, show] = useState("Copy email");
  return (
    <footer id="contact">
      <div className="wrap">
        <h2>
          Get in touch<span>.</span>
        </h2>
        <div className="mail">
          <a href={"mailto:" + email}>{email}</a>
          <button
            aria-label={label}
            title={label}
            onClick={async () => {
              try {
                await navigator.clipboard.writeText(email);
                show("Copied");
              } catch {
                show("Select the address to copy");
              }
              setTimeout(() => show("Copy email"), 2500);
            }}
          >
            {label === "Copied" ? <Check /> : <Copy />}
          </button>
          <small role="status">{label === "Copy email" ? "" : label}</small>
        </div>
        <div className="row">
          <small>© 2026 Abdur Rahman Ohi</small>
          <div className="social">
            <Social />
            <a href="#top" aria-label="Back to top">
              <ArrowUp />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export function ThesisChart() {
  const [index, setIndex] = useState(0);
  const result = results[index];
  return (
    <div className="chart thesis-chart">
      <div className="filters" role="group" aria-label="Thesis evaluation">
        {results.map(({ label }, i) => (
          <button
            key={label}
            onClick={() => setIndex(i)}
            aria-pressed={i === index}
          >
            {label}
          </button>
        ))}
      </div>
      <div aria-live="polite">
        <h4>{result.name}</h4>
        {result.values.map((v, i) => (
          <div className="metric" key={i}>
            <div>
              {thesisMethods[i]}
              <b>{v.toFixed(2)}%</b>
            </div>
            <div className="track">
              <div style={{ width: v + "%" }} />
            </div>
          </div>
        ))}
        <p className="caption">{result.note}</p>
      </div>
      <small>Classification accuracy · Single seed</small>
    </div>
  );
}
function ProjectArchive({
  collapsed,
  rows,
}: {
  collapsed: boolean;
  rows: {
    title: string;
    description: string;
    href: string;
    category: string;
    local: boolean;
    demo?: string;
  }[];
}) {
  const ordered = [...rows].sort(
    (a, b) =>
      a.category.localeCompare(b.category) || a.title.localeCompare(b.title),
  );
  const entries = ordered.map((p, i) => (
    <div key={p.title}>
      {ordered[i - 1]?.category !== p.category && (
        <h3 className="archive-section meta">
          {
            {
              Graphics: "Game development",
              Tools: "Developer tools and systems",
              Web: "Web applications",
              ML: "Machine learning and data",
            }[p.category]
          }
        </h3>
      )}
      <div className="archive-row" key={p.title}>
        <h3>
          {p.href ? (
            <a href={p.href}>
              {p.title} {p.local ? <ArrowRight /> : <ArrowUpRight />}
            </a>
          ) : (
            p.title
          )}
        </h3>
        <p>
          {p.description}{" "}
          {p.demo && (
            <a className="textlink" href={p.demo}>
              Try the alpha <ArrowUpRight size={15} />
            </a>
          )}
        </p>
      </div>
    </div>
  ));
  return collapsed ? (
    <details className="archive">
      <summary>
        Browse by category <small>{rows.length} in the archive</small>
      </summary>
      {entries}
    </details>
  ) : (
    <div className="archive">{entries}</div>
  );
}
