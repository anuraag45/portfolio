import { ResearchIndex, StudyPage } from "./Journal";
import { studies } from "./research";
import { startGreeting } from "./greeting";
import { projects, type Project } from "./collection";
import {
  Gallery,
  forge,
  Timeline,
  Workflow,
  Gate,
  TraceStudy,
  ForgeStudy,
} from "./Evidence";
import {
  Research,
  RoutingStudy,
  ExtractionStudy,
  Findings,
  Experience,
  Resume,
} from "./Studies";
const link = (p: Project) => "/work/" + p.slug + "/";
const [evalforge, web, trace] = projects;
function Read({ p }: { p: Project }) {
  return (
    <a
      className="read"
      href={link(p)}
      aria-label={"Read case study for " + p.name}
    >
      Read case study <span aria-hidden="true">↗</span>
    </a>
  );
}
function GatePreview() {
  return (
    <aside className="gallery example" aria-label="EvalForge example">
      <div className="row"><small>EvalForge / exact match</small><small>3 fixtures</small></div>
      <div className="choices" role="group" aria-label="Compare fixture runs">
        {["Baseline", "Candidate"].map((run) =>
          <button key={run} data-show={run} aria-pressed={run === "Candidate"}>{run}</button>
        )}
      </div>
      <div aria-live="polite">
        {["Baseline", "Candidate"].map((run) => {
          const changed = run === "Candidate";
          return (
            <div key={run} hidden={!changed} data-shot={run}>
              {["Paris", "Lima", "Tokyo"].map((city, i) => {
                const miss = changed && i === 1;
                return (
                  <div className={miss ? "comparison mismatch" : "comparison"} key={city}>
                    <span>{city}</span><i aria-hidden="true" />
                    <span>{miss ? "Rome" : city}</span><b>{miss ? "Miss" : "Match"}</b>
                  </div>
                );
              })}
              <div className="row decision"><strong>{changed ? "2/3 · Block release" : "3/3 · Pass"}</strong><small>5 pt limit</small></div>
            </div>
          );
        })}
      </div>
    </aside>
  );
}

function ProjectSignal({ project }: { project: Project }) {
  const signals: Record<string, string[]> = {
    meridian: ["Synthetic challenge", "0 / 49", "false approvals after refinement"],
    "whatsapp-automation": ["Local contention test", "100 → 1", "competing requests → assigned agent"],
    bitelens: ["Meal photo · source build", "Review before save", "Validate fields, then edit portions"],
  };
  const signal = signals[project.slug];
  if (!signal) return <Workflow p={project} />;
  return <a href={link(project)} className="signalLink">
    <small>{signal[0]}</small><strong>{signal[1]}</strong><small>{signal[2]}</small>
  </a>;
}

function GreetingLoop() {
  return (
    <nav className="greeting" aria-label="Connect and explore">
      <video
        ref={import.meta.env.DEV ? startGreeting : undefined}
        preload="metadata" muted playsInline disablePictureInPicture
        poster="/anuraag.webp" width="1152" height="648" aria-hidden="true"
      >
        <source src="/anuraag.mp4" type="video/mp4" media="(prefers-reduced-motion: no-preference)" />
      </video>
      <a aria-label="LinkedIn" href="https://www.linkedin.com/in/anuraag-sharma/" />
      <a aria-label="GitHub" href="https://github.com/anuraag45" />
      <a aria-label="Gmail" href="mailto:anuraagsharma08@gmail.com" />
      <a aria-label="Projects" href="#work" />
    </nav>
  );
}

function Home() {
  return (
    <>
      <section className="intro">
        <div>
          <small>Lead of Artificial Intelligence at Smeron</small>
          <h1>Anuraag Sharma<span>.</span></h1>
          <p>I build AI products and the backend systems behind them. My research asks when to trust a model’s answer and how to catch a failure before release.</p>
          <div className="heroLinks links"><a href="#work">Explore work ↓</a><a href="#experience">Experience</a></div>
        </div>
        <GreetingLoop />
      </section>
      <div id="work" className="feature">
        <div className="pitch">
          <small>{evalforge.field}</small>
          <h2>EvalForge</h2>
          <p>{evalforge.summary}</p>
          <Read p={evalforge} />
          <a className="demo" href="https://github.com/anuraag45/evalforge#readme">Run the offline example ↗</a>
          <div className="measurement">
            <strong>
              1,000 fixtures <i>/</i> 11 s
            </strong>
            <small>Local fixture run</small>
          </div>
        </div>
        <Gallery images={[forge[1], forge[2], forge[3], forge[0]]} label="Explore EvalForge" />
      </div>
      <ResearchIndex />
      <section id="engineering-research">
        <h2>Engineering experiments</h2>
        <div className="paper">
          <div>
            <small>Web retrieval</small>
            <h3>WebBench</h3>
            <p>{web.summary}</p>
            <Read p={web} />
            <div className="quick links">
              <a href={web.live}>Live preview ↗</a>
              <a href="https://github.com/anuraag45/scraper/blob/webbench/docs/research/results.md">Recorded results ↗</a>
            </div>
          </div>
          <Findings />
        </div>
        <div className="paper">
          <div>
            <small>Root cause analysis</small>
            <h3>TracePilot</h3>
            <p>{trace.summary}</p>
            <Read p={trace} />
            <a className="demo" href={trace.live}>Replay an incident ↗</a>
          </div>
          <Timeline />
        </div>
      </section>
      <section className="selected">
        <h2>Selected engineering work</h2>
        {projects.slice(3, 8).map((p) => (
          <div className="item" key={p.slug}>
            <div>
              <small>{p.field}</small>
              <h3>
                <a href={link(p)}>{p.name} ↗</a>
              </h3>
            </div>
            <div><p>{p.summary}</p>
              <div className="quick links">
                <a href={link(p)}>Case study ↗</a>
                {p.live && <a href={p.live}>{p.slug === "meridian" ? "Sample reviews" : "Label scanner"} ↗</a>}
                {p.source && <a href={p.source}>Source ↗</a>}
              </div>
            </div>
            {p.image ? (
              <a href={link(p)}>
                <img loading="lazy" src={"/" + p.image} alt={p.alt} />
              </a>
            ) : (
              <ProjectSignal project={p} />
            )}
          </div>
        ))}
      </section>
      <Experience />
      <section className="archive">
        <h2>Project archive</h2>
        {projects.slice(8).map((p) => (
          <a className="entry" href={link(p)} key={p.slug}>
            <strong>{p.name}</strong>
            <small>{p.field}</small>
            <span>↗</span>
          </a>
        ))}
      </section>
    </>
  );
}
function Case({ p }: { p: Project }) {
  const next = projects[(projects.indexOf(p) + 1) % projects.length];
  return (
    <article className="case">
      <a className="back" href="/#work">← All work</a>
      <small>{p.field}</small>
      <h1>{p.name}</h1>
      <p className="lead">{p.product}</p>
      <div className="links">
        {p.live && (
          <a href={p.live}>
            {p === trace ? "Interactive incident replay" : p === web ? "Public preview · may need time to start" : p.slug === "meridian" ? "Explore sanitized reviews" : p.slug === "bitelens" ? "Open label scanner" : "Open sign-in page"} ↗
          </a>
        )}
        {!p.source && !p.live && <small>Private implementation · local demonstration</small>}
        {p.source && <a href={p.source}>GitHub repository ↗</a>}
        {p === web && <a href="https://github.com/anuraag45/scraper/blob/webbench/docs/public-results.png">Recorded preview ↗</a>}
      </div>
      {p === evalforge ? (
        <Gallery images={forge} label="Evaluation workspace" />
      ) : p === trace ? (
        <Gallery images={traceImages} label="Incident workspace" />
      ) : p.image ? (
        <a className="screen" href={"/" + p.image}>
          <img src={"/" + p.image} alt={p.alt} />
        </a>
      ) : null}
      <div className="body">
        <h2>{p.title}</h2>
        <p>{p.tech}</p>
        <Workflow p={p} />
        {(p.slug === "aegiserp" || p.slug === "meridian") && (
          <Gate erp={p.slug === "aegiserp"} />
        )}
        <p>{p.test}</p>
        {p === evalforge && <><GatePreview /><ForgeStudy /></>}
        {p === trace && <TraceStudy />}
        {p === web && (
          <>
            <p>
              EvalForge runs repeatable evaluations. In WebBench I use a
              controlled experiment to ask which retrieval tool an agent should
              pick.
            </p>
            <Findings />
            <table>
              <caption>
                Holdout · synthetic tasks and modeled resource units
              </caption>
              <thead>
                <tr>
                  <th>Policy</th>
                  <th>Solved</th>
                  <th>Units</th>
                </tr>
              </thead>
              <tbody>
                {["Evidence", "Learned", "Always Verify"].map((s, i) => (
                  <tr key={s}>
                    <th>{s}</th>
                    <td>226/240</td>
                    <td>
                      <div
                        className="cost"
                        style={{ width: i === 2 ? "100%" : "58.33%" }}
                      >
                        {i === 2 ? "1,440" : "840"}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <Research />
          </>
        )}
        {p.slug === "aegiserp" && <RoutingStudy />}
        {p.slug === "docflow" && <ExtractionStudy />}
        <h3>Limits</h3>
        <p>{p.limit}</p>
        <a className="next" href={link(next)}>
          Next · {next.name} →
        </a>
      </div>
    </article>
  );
}
import { trace as traceImages } from "./Evidence";
export default function App({ path }: { path: string }) {
  const study = studies.find((item) => path === "/research/" + item.slug);
  const p = projects.find((p) => link(p) === path + "/");
  return (
    <>
      <header>
        <a className="mark" href="/" aria-label="Anuraag Sharma home">
          <svg
            width="51"
            height="32"
            viewBox="0 0 51 32"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M0 31 14 1h9L9 31zm14 0 12-26 4 10-7 16zm13 0 4-10 4 10zM30 1h21l-3 7H33zm5 12h12l-3 7h-6zm5 12h5l-3 6z" />
          </svg>
        </a>
        <nav>
          <a href="/#work">Work</a>
          <a href="/#research">Research</a>
          <a href="/resume/">Résumé</a>
        </nav>
      </header>
      <main>
        {!path ? (
          <Home />
        ) : path === "/resume" ? (
          <Resume />
        ) : study ? (
          <StudyPage study={study} />
        ) : p ? (
          <Case p={p} />
        ) : (
          <article>
            <h1>Page not found</h1>
            <a href="/">Return to work</a>
          </article>
        )}
      </main>
      {!path && (
        <footer>
          <p className="signoff">“What you sow, that you reap.”</p>
        </footer>
      )}
    </>
  );
}
