import { Walkthrough, Library, SelectedProjects, IndependentResearch } from "./Portfolio";
import { Save8 } from "./Save8";
import { StudyPage } from "./Journal";
import { studies } from "./research";
import { startGreeting } from "./greeting";
import { projects, type Project } from "./collection";
import {
  Gallery,
  forge,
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
} from "./Studies";
const link = (p: Project) => "/work/" + p.slug + "/";
const [evalforge, web, trace] = ["evalforge", "webbench", "tracepilot"].map(
  slug => projects.find(p => p.slug === slug)!,
);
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
          <small>AI Lead at Smeron</small>
          <h1>Anuraag Sharma<span>.</span></h1>
          <p>I build AI systems. Then I try to break them.</p>
          <div className="heroLinks links"><a href="#work">Explore work ↓</a><a href="#research">Research</a></div>
        </div>
        <GreetingLoop />
      </section>
      <SelectedProjects />
      <IndependentResearch />
      <Experience />
    </>
  );
}
function Case({ p }: { p: Project }) {
  const next = projects[(projects.indexOf(p) + 1) % projects.length];
  return (
    <article className="case">
      <a className="back" href="/work/">← All projects</a>
      <small>{p.field}</small>
      <h1>{p.name}</h1>
      <p className="lead">{p.product}</p>
      <Walkthrough slug={p.slug} />
      <div className="links">
        {p.live && (
          <a href={p.live}>
            {p === trace ? "Interactive incident replay" : p === web ? "Public preview · may need time to start" : p.slug === "meridian" ? "Explore sanitized reviews" : p.slug === "bitelens" ? "Open label scanner" : "Open sign-in page"} ↗
          </a>
        )}
        {!p.source && !p.live && <small>Private implementation · local demonstration</small>}
        {p.source && <a href={p.source}>GitHub repository ↗</a>}
        {p === evalforge && <a href={p.source + "#readme"}>Run the offline example ↗</a>}
        {p === web && <a href="https://github.com/anuraag45/scraper/blob/webbench/docs/research/results.md">Recorded results ↗</a>}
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
          <a href={path ? "/work/" : "#work"}>Projects</a>
          <a href={path ? "/research/" : "#research"}>Research</a>
          <a href="/#experience">Experience</a>
        </nav>
      </header>
      <main>
        {!path ? (
          <Home />
        ) : path === "/work" || path === "/research" ? (
          <Library research={path === "/research"} />
        ) : path === "/save8" ? (
          <Save8 />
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
