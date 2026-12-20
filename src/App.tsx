import { policies, notes, outcomePaths } from "./chart";
import { projects, type Project } from "./projects";
const link = (p: Project) => "/work/" + p.slug + "/";
function Findings() {
  const index = 0;
  const [label, total] = policies[index];
  const { solved, missed } = outcomePaths(total);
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
        <path fill="#b5d1e4" d={solved} />
        <path fill="none" stroke="#f2aa80" strokeWidth="2" d={missed} />
      </svg>
      <div aria-live="polite" className="row">
        <b>{total} solved</b>
        <span className="miss">{240 - total} missed</span>
      </div>
      <div className="switch" role="group" aria-label="Routing policy">
        {policies.map(([s], i) => (
          <button key={s} aria-pressed={index === i} data-policy={i}>
            {s}
          </button>
        ))}
      </div>
      <small>{notes[index]}</small>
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
function ProjectImage({ p, eager = false }: { p: Project; eager?: boolean }) {
  if (!p.alt) return null;
  return (
    <div className="visual">
      <img
        loading={eager ? "eager" : "lazy"}
        src={"/" + p.slug + ".webp"}
        alt={p.alt}
      />
    </div>
  );
}

function ProjectPreview({ p }: { p: Project }) {
  const web = p === projects[0];
  return (
    <section className={"view " + (web ? "wide" : p.alt ? "" : "compact")}>
      <div className="copy">
        <h2>{p.name}</h2>
        <p>{p.summary}</p>
        <div className="links">
          <a
            className={web ? "primary" : "project-link"}
            href={link(p)}
            aria-label={"Read the " + p.name + " case study"}
          >
            Read case study <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>
      {web ? <Findings /> : <ProjectImage p={p} />}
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
        selections for each tool. Both routes matched the more expensive Verify
        path on every held-out outcome.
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
function RoutingStudy() {
  return (
    <>
      <h3>Can a rule catch a model’s mistake?</h3>
      <table className="evidence-results">
        <caption>Correct routes and arguments with Qwen2.5 1.5B</caption>
        <thead>
          <tr>
            <th scope="col">Questions</th>
            <th scope="col">Model</th>
            <th scope="col">With rules</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <th scope="row">Development</th>
            <td>67/100</td>
            <td>82/100</td>
          </tr>
          <tr>
            <th scope="row">Holdout</th>
            <td>68/100</td>
            <td>80/100</td>
          </tr>
        </tbody>
      </table>
      <p>
        I sent one question at a time and scored each plan twice. The second
        pass checked warehouse terminology and product codes. Both scores
        require an explicit abstention when the request is unsafe or incomplete.
        My earlier benchmark accepted some rejected plans, which makes its score
        less directly comparable.
      </p>
      <p>
        The hybrid router recognized 13/17 low-stock requests on the holdout. In
        a separate run, batching ten questions per prompt changed its overall
        holdout score to 81/100. I use the single-question result to describe
        the app.
      </p>
      <h3>Who gets to approve?</h3>
      <p>
        I revoked a manager’s role after the model drafted a purchase. The
        server blocked confirmation. Restoring access allowed one order, and
        replaying the confirmation returned that order.
      </p>
    </>
  );
}
function ExtractionStudy() {
  return (
    <>
      <h3>Does the improvement travel?</h3>
      <table className="evidence-results">
        <caption>Field F1 on synthetic freight documents</caption>
        <thead>
          <tr>
            <th scope="col">Method</th>
            <th scope="col">Initial</th>
            <th scope="col">Revised</th>
            <th scope="col">Unseen</th>
          </tr>
        </thead>
        <tbody>
          {[
            ["Rules", "77.9%", "99.7%", "69.0%"],
            ["Model", "26.9%", "89.4%", "62.2%"],
            ["Combined", "81.0%", "100%", "76.8%"],
          ].map(([name, ...values]) => (
            <tr key={name}>
              <th scope="row">{name}</th>
              {values.map((v, i) => (
                <td key={i}>{v}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <p>
        Initial and revised runs share 470 labeled values across 120 documents.
        The unseen set has 57 values across 16 documents. The perfect result on
        familiar layouts didn’t carry over to new terminology and scans.
      </p>
      <h3>Checking the cited page</h3>
      <p>
        On two familiar pages, the assistant went from 21 to 24 correct answers
        out of 24. On 16 questions across new documents it answered 13
        correctly. It cited the expected evidence on 8 of 10 answerable
        questions and declined 5 of 6 with missing information.
      </p>
    </>
  );
}
function Case({ p }: { p: Project }) {
  const next = projects[(projects.indexOf(p) + 1) % projects.length];
  return (
    <>
      <section
        className={p.alt ? "view case-intro" : "view case-intro text-only"}
      >
        <div className="copy">
          <h1>{p.name}</h1>
          <p>{p.product}</p>
          {p.live && (
            <div className="links">
              <a className="primary" href={p.live}>
                Open live app ↗
              </a>
              <a href={p.source}>View source ↗</a>
            </div>
          )}
        </div>
        <ProjectImage p={p} eager />
      </section>
      <article>
        <h2>{p.title}</h2>
        <h3>How it works</h3>
        <p>{p.tech}</p>
        <Flow p={p} />
        <h3>{p.alt ? "Checking the result" : "Delivery handling"}</h3>
        <p>{p.test}</p>
        {p === projects[0] && <Research />}
        {p.slug === "aegiserp" && <RoutingStudy />}
        {p.slug === "docflow" && <ExtractionStudy />}
        <h3>Limits</h3>
        <p>{p.limit}</p>
        <a href={link(next)}>Next project · {next.name} →</a>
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
          I build web apps, backend systems, and tools that put AI to the test.
        </p>
      </div>
      <div id="work">
        <ProjectPreview p={projects[0]} />
        <div className="pair">
          {projects.slice(1, 3).map((p) => (
            <ProjectPreview key={p.slug} p={p} />
          ))}
        </div>
        {projects.slice(3).map((p) => (
          <ProjectPreview key={p.slug} p={p} />
        ))}
      </div>
    </>
  );
}
function Resume() {
  return (
    <article>
      <h1>Anuraag Sharma</h1>
      <p>AI evaluation and backend engineering · Ahmedabad, India</p>
      <button data-print="">Print or save PDF</button>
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
      {projects.map((p) => (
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
export default function App({ path }: { path: string }) {
  const selected = projects.find((p) => link(p) === path + "/");
  const resume = path === "/resume";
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
        <a href="mailto:anuraagsharma08@gmail.com">anuraagsharma08@gmail.com</a>
        <div className="social-links">
          <a href="https://www.linkedin.com/in/anuraag-sharma/">LinkedIn ↗</a>
          <a href="https://github.com/anuraag45">GitHub ↗</a>
        </div>
      </footer>
    </>
  );
}
