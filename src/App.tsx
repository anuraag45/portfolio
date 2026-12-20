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
function Home() {
  return (
    <>
      <section className="intro">
        <div>
          <small>Software engineer · Ahmedabad, India</small>
          <h1>
            Anuraag Sharma<span>.</span>
          </h1>
        </div>
        <p>
          I build AI evaluation tools and backend systems. My research looks at
          how agents choose tools and where their decisions fail.
        </p>
      </section>
      <div id="work" className="feature">
        <div className="pitch">
          <small>{evalforge.field}</small>
          <h2>EvalForge</h2>
          <p>{evalforge.summary}</p>
          <Read p={evalforge} />
          <div className="measurement">
            <strong>
              1,000 fixtures <i>/</i> 11 s
            </strong>
            <small>Local fixture run</small>
          </div>
        </div>
        <Gallery images={forge.slice(0, 4)} label="Explore EvalForge" />
      </div>
      <section id="research">
        <h2>Research</h2>
        <div className="paper">
          <div>
            <small>Web retrieval</small>
            <h3>WebBench</h3>
            <p>{web.summary}</p>
            <Read p={web} />
          </div>
          <Findings />
        </div>
        <div className="paper">
          <div>
            <small>Root cause analysis</small>
            <h3>TracePilot</h3>
            <p>{trace.summary}</p>
            <Read p={trace} />
          </div>
          <Timeline />
        </div>
      </section>
      <section className="selected">
        <h2>Selected engineering work</h2>
        {projects.slice(3, 7).map((p) => (
          <div className="item" key={p.slug}>
            <div>
              <small>{p.field}</small>
              <h3>
                <a href={link(p)}>{p.name} ↗</a>
              </h3>
            </div>
            <p>{p.summary}</p>
            {p.image ? (
              <a href={link(p)}>
                <img loading="lazy" src={"/" + p.image} alt={p.alt} />
              </a>
            ) : (
              <Workflow p={p} />
            )}
          </div>
        ))}
      </section>
      <section className="archive">
        <h2>Project archive</h2>
        {projects.slice(7).map((p) => (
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
      <small>{p.field}</small>
      <h1>{p.name}</h1>
      <p className="lead">{p.product}</p>
      <div className="links">
        {p.live && (
          <a href={p.live}>
            {p === trace ? "Interactive incident replay" : p === web ? "Public preview · may need time to start" : p.slug === "bitelens" ? "Open label scanner" : "Open sign-in page"} ↗
          </a>
        )}
        {!p.source && !p.live && <small>Private implementation · local demonstration</small>}
        {p.source && <a href={p.source}>GitHub repository ↗</a>}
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
        {p === evalforge && <ForgeStudy />}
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
                Holdout · synthetic tasks and modelled resource units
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
          <a href="#contact">Contact ↘</a>
        </nav>
      </header>
      <main>
        {!path ? (
          <Home />
        ) : p ? (
          <Case p={p} />
        ) : path === "/resume" ? (
          <Resume />
        ) : (
          <article>
            <h1>Page not found</h1>
            <a href="/">Return to work</a>
          </article>
        )}
      </main>
      <footer id="contact">
        <a href="mailto:anuraagsharma08@gmail.com">anuraagsharma08@gmail.com</a>
        <div className="links">
          <a href="https://www.linkedin.com/in/anuraag-sharma/">LinkedIn ↗</a>
          <a href="https://github.com/anuraag45">GitHub ↗</a>
        </div>
      </footer>
    </>
  );
}
