import { useState } from "react";
import { projects, type Project } from "./projects";
import "@fontsource-variable/manrope/index.css";
import "./archive.css";

const path = location.pathname.replace(/\/+$/, "");
const link = (p: Project) => "/work/" + p.slug + "/";
const selected = projects.find((p) => link(p) === path + "/");
const resume = path === "/resume";
const policies = [
  ["Evidence", 226],
  ["Learned", 226],
  ["First listed", 159],
] as const;

function Findings() {
  const [index, set] = useState(0);
  const [label, total] = policies[index];
  return (
    <div className="plot">
      <div className="row">
        <span>Holdout results</span>
        <small>240 synthetic tasks</small>
      </div>
      <svg
        viewBox="0 0 478 158"
        role="img"
        aria-label={
          label +
          " routing solved " +
          total +
          " of 240 synthetic tasks. Marks grouped by outcome."
        }
      >
        {Array.from({ length: 240 }, (_, i) => (
          <g
            key={i}
            transform={
              "translate(" + (i % 30) * 16 + " " + Math.floor(i / 30) * 20 + ")"
            }
          >
            {i < total ? (
              <rect x="1" y="2" width="11" height="15" rx="1" fill="#b5d1e4" />
            ) : (
              <path d="M2 4L11 15M11 4L2 15" stroke="#f2aa80" strokeWidth="2" />
            )}
          </g>
        ))}
      </svg>
      <div aria-live="polite" className="row">
        <b>{total} solved</b>
        <span className="miss">{240 - total} missed</span>
      </div>
      <div className="switch" role="group" aria-label="Routing policy">
        {policies.map(([s], i) => (
          <button key={s} aria-pressed={index === i} onClick={() => set(i)}>
            {s}
          </button>
        ))}
      </div>
      <small>
        {
          [
            "Use calibration results for each layout.",
            "Use a decision tree trained for each tool.",
            "Choose the first option after shuffling.",
          ][index]
        }
      </small>
    </div>
  );
}
function Flow({ p }: { p: Project }) {
  return (
    <ol className="flow">
      {p.flow.map((s) => (
        <li key={s}>{s}</li>
      ))}
    </ol>
  );
}
function View({ p, full = false }: { p: Project; full?: boolean }) {
  const web = p === projects[0];
  const [tab, set] = useState(web ? "Findings" : "Product");
  return (
    <section className={"view " + (web ? "wide" : "")} aria-label={p.name}>
      <div className="copy">
        <small>{p.area}</small>
        {full ? (
          <h1>{p.name}</h1>
        ) : (
          <h2>
            <a href={link(p)}>{p.name}</a>
          </h2>
        )}
        <div
          className="switch"
          role="group"
          aria-label={p.name + " perspective"}
        >
          {(web
            ? ["Findings", "Product", "Engineering"]
            : ["Product", "Engineering"]
          ).map((t) => (
            <button key={t} aria-pressed={tab === t} onClick={() => set(t)}>
              {t}
            </button>
          ))}
        </div>
        <div key={tab} aria-live="polite">
          {web && !full && tab === "Findings" && <h3>{p.title}</h3>}
          <p>
            {tab === "Findings"
              ? "A simple lookup matched the learned router on accuracy and modeled cost. Each missed 14 tasks. Seven failures came from invisible characters and seven from phrases like “no longer current”."
              : tab === "Product"
                ? p.product
                : p.tech}
          </p>
        </div>
        <div className="links">
          {!full && (
            <a className="primary" href={link(p)}>
              Read case study <span>→</span>
            </a>
          )}
          {p.live && <a href={p.live}>Live app ↗</a>}
          {p.source && <a href={p.source}>GitHub ↗</a>}
        </div>
      </div>
      <div className="visual" key={tab}>
        {tab === "Findings" ? (
          <Findings />
        ) : tab === "Engineering" || !p.alt ? (
          <Flow p={p} />
        ) : (
          <a href={"/" + p.slug + ".webp"}>
            <img
              loading={web || full ? "eager" : "lazy"}
              src={"/" + p.slug + ".webp"}
              alt={p.alt}
            />
          </a>
        )}
      </div>
    </section>
  );
}
function Research() {
  return (
    <>
      <h3>When is a cheaper route worth it?</h3>
      <p>
        For each layout I chose the tool with the best calibration record,
        breaking ties on cost. The policy used Basic 90 times, Markup 50 times
        and Verify 100 times. The learned decision trees made the same number of
        selections for each tool. Both routes used 840 modeled units and matched
        the more expensive Verify path on every held-out outcome.
      </p>
      <p>
        At assumed prices of 1, 3 and 6 units, that adds up to 840 units against
        1,440. The modeled saving of 41.7% disappears if inspecting the layout
        costs an extra 2.5 units per task.
      </p>
      <h3>What live requests revealed</h3>
      <p>
        In a separate recorded trial, Firecrawl and Tavily Extract each found
        all six expected strings across four documentation pages. Median elapsed
        time was 1,858 ms for Firecrawl and 933 ms for Tavily. Four pages are
        too few for a vendor ranking.
      </p>
      <h3>A confident judge still missed a case</h3>
      <p>
        On eight matched questions, Gemini 3.1 and 3.5 Flash-Lite each scored
        7/8 for exact answers with citations. Both added a citation to a correct
        null answer. A separate 3.5 Flash-Lite judge agreed with seven of eight
        reference labels and gave every decision full confidence. That makes
        confidence alone a poor review gate here.
      </p>
      <h3>Reproducing the study</h3>
      <p>
        Seeded records let me replay the job path without calling vendors. Four
        threads drained 4,320 local jobs with warm caches. That trial excludes
        external I/O. The live preview separately supports scheduled repeats,
        evidence review and comparison across runs.
      </p>
      <a href={projects[0].source + "/docs/research/results.md"}>
        Read the protocol and results ↗
      </a>
    </>
  );
}
function Case({ p }: { p: Project }) {
  return (
    <>
      <View p={p} full />
      <article>
        <h2>{p.title}</h2>
        <p>{p.summary}</p>
        <h3>How it works</h3>
        <p>{p.tech}</p>
        <Flow p={p} />
        <h3>{p.alt ? "Checking the result" : "Delivery handling"}</h3>
        <p>{p.test}</p>
        {p === projects[0] && <Research />}
        <h3>Limits</h3>
        <p>{p.limit}</p>
        <a href={link(projects[(projects.indexOf(p) + 1) % 5])}>
          Next project · {projects[(projects.indexOf(p) + 1) % 5].name} →
        </a>
      </article>
    </>
  );
}
function Home() {
  return (
    <>
      <div className="intro">
        <h1>Anuraag Sharma</h1>
        <p>
          I build backend systems and test how AI tools behave when the evidence
          is incomplete.
        </p>
      </div>
      <div id="work">
        <View p={projects[0]} />
        <div className="pair">
          {projects.slice(1, 3).map((p) => (
            <View key={p.slug} p={p} />
          ))}
        </div>
        {projects.slice(3).map((p) => (
          <a className="compact" key={p.slug} href={link(p)}>
            <h2>{p.name}</h2>
            <span>{p.area} ↗</span>
          </a>
        ))}
      </div>
      <section id="about">
        <h2>About</h2>
        <p>
          I’m a computer engineering student at Indus University in Ahmedabad,
          graduating in 2027. I came to backend engineering through web
          applications and industrial automation. These days I’m most interested
          in how to tell when a system made the wrong call.
        </p>
      </section>
    </>
  );
}
function Resume() {
  return (
    <article>
      <h1>Anuraag Sharma</h1>
      <p>AI evaluation and backend engineering · Ahmedabad, India</p>
      <button onClick={() => print()}>Print or save PDF</button>
      <h2>Experience</h2>
      <p>
        Freelance development · 2025
        <br />
        WhatsApp Business integrations, conversational support and logistics
        document workflows.
      </p>
      <p>
        Alphatech Automation · June – July 2025
        <br />
        Industrial automation intern
      </p>
      <p>
        Abhay InfoTech · January – February 2024
        <br />
        Web applications intern
      </p>
      <h2>Selected projects</h2>
      {projects.slice(0, 4).map((p) => (
        <p key={p.slug}>
          <a href={link(p)}>{p.name}</a> — {p.summary}
        </p>
      ))}
      <h2>Education</h2>
      <p>
        B.Tech in Computer Engineering, Indus University · Expected 2027
        <br />
        Diploma in Computer Engineering, Gujarat Technological University · 2024
      </p>
    </article>
  );
}
export default function App() {
  return (
    <>
      <header>
        <a
          className="brand"
          href="/"
          aria-label="AI evaluation &amp; backend — Anuraag Sharma home"
        >
          <svg
            width="42"
            height="32"
            viewBox="0 0 42 32"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M0 29 14 3h7L7 29zm12 0L26 3h6L20 29zm13 0 7-14 8 14z" />
          </svg>
          AI evaluation &amp; backend
        </a>
        <nav>
          <a href="/#work">Work</a>
          <a href="/#about">About</a>
          <a href="#contact">Contact</a>
          <a href="/resume/">Résumé ↗</a>
        </nav>
      </header>
      <main>
        {!path ? (
          <Home />
        ) : selected ? (
          <Case p={selected} />
        ) : resume ? (
          <Resume />
        ) : (
          <article>
            <h1>Page not found</h1>
            <a href="/">Return to work</a>
          </article>
        )}
      </main>
      <footer id="contact">
        <a href="mailto:anuraagsharma06@gmail.com">
          anuraagsharma06@gmail.com ↗
        </a>
        <a href="https://github.com/anuraag45">GitHub ↗</a>
      </footer>
    </>
  );
}
