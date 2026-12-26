import { projects } from "./collection";
import { studies } from "./research";
import { CashbackChart } from "./Journal";
import { Timeline } from "./Evidence";
import { policies, outcomePaths } from "./chart";

const project = (slug: string) => projects.find(p => p.slug === slug)!;
const study = (slug: string) => studies.find(s => s.slug === slug)!;
const workOrder = ["evalforge", "meridian", "webbench", "tracepilot", "aegiserp",
  "whatsapp-automation", "docflow", "bitelens", "rangarang", "love-the-spices"];

function Arrow() {
  return <span className="arrow" aria-hidden="true">↗</span>;
}

function Heading({title, index}: {title: string; index: "projects" | "research"}) {
  return <div className="sectionTitle">
    <h2>{title}</h2>
    <a id={index === "research" ? "customer-intelligence" : undefined} href={index === "projects" ? "/work/" : "/research/"}>View all {index} <Arrow /></a>
  </div>;
}

function Contradiction() {
  return <div className="review">
    <div>“All tasks are complete”</div>
    <div><span>REQ-2</span>Unchecked</div>
    <div><span>pytest</span>Skipped</div>
  </div>;
}

function Handoff() {
  return <div className="handoff">
    <small>Reconstruction</small>
    <span lang="hi">10 किलो</span>
    <span>10 kg confirmed.</span>
    <span>Agent, please</span>
  </div>;
}

const featured = [
  {
    slug: "evalforge", line: "Catch AI regressions before release.",
    result: "1,000 synthetic fixtures · 11s locally",
    visual: <picture>
      <source media="(max-width: 478px), (min-width: 721px) and (max-width: 980px)" srcSet="/comparison-small.png" width="716" height="386" />
      <img src="/comparison.png" width="1135" height="386" alt="EvalForge compares 90% and 60% exact matches. Four of eight release checks failed." />
    </picture>,
  },
  {
    slug: "meridian", line: "Did the agent run tests?",
    result: "Refined rules · 0/49 false approvals on reused invalid synthetic cases",
    visual: <Contradiction />,
  },
  {
    slug: "aegiserp", line: "Approve AI-drafted purchases.",
    visual: <picture>
      <source media="(max-width: 478px), (min-width: 721px) and (max-width: 980px)" srcSet="/inventory-small.png" width="408" height="224" />
      <img loading="lazy" src="/aegiserp.webp" width="1350" height="870" alt="Low inventory triggers purchase drafts that require confirmation." />
    </picture>,
  },
  {
    slug: "whatsapp-automation", line: "Multilingual order handoffs.",
    result: "Local contention test · 100 claims, one agent",
    visual: <Handoff />,
  },
];

export function SelectedProjects() {
  return <section id="work">
    <Heading title="Selected projects" index="projects" />
    <div className="projects">
      {featured.map(({slug, line, result, visual}) =>
        <a key={slug} className={slug} href={"/work/" + slug + "/"}>
          <h3>{project(slug).name} <Arrow /></h3>
          <p>{line}</p>
          <div className="scene">{visual}</div>
          {result && <small>{result}</small>}
        </a>
      )}
    </div>
  </section>;
}

function Matrix() {
  const count = policies[0][1];
  const {solved, missed} = outcomePaths(count);
  return <div className="matrix">
    <svg viewBox="0 0 478 158" role="img" aria-label={`Evidence routing, grouped by outcome. Crosses mark ${240 - count} missed tasks.`}>
      <path fill="currentColor" d={solved} />
      <path fill="none" stroke="var(--accent)" strokeWidth="2" d={missed} />
    </svg>
    <small>{count}/240 synthetic holdout tasks solved</small>
  </div>;
}

function Revision() {
  return <div className="revision">
    <small>Illustration</small>
    <div>Built APIs.</div>
    <div>Built APIs <del>in Rust</del>.</div>
    <small>Unsupported skill</small>
  </div>;
}

const investigations = {
  "cashback-verification": {
    title: study("cashback-verification").title, status: "Completed experiment",
    line: "Verification eliminated wrong picks but added 16 unnecessary questions.",
    chart: <CashbackChart />,
  },
  webbench: {
    title: project("webbench").name, status: "Completed synthetic benchmark",
    line: "Same answers, less work?",
    chart: <Matrix />,
  },
  "grounded-resume-tailoring": {
    title: study("grounded-resume-tailoring").title, status: "Ongoing protocol",
    line: "Can AI avoid inventing experience?",
    chart: <Revision />, note: "30 draft pairs. Human review pending.",
  },
  tracepilot: {
    title: project("tracepilot").name, status: "Development results",
    line: "Better diagnoses with telemetry?",
    chart: <Timeline compact />, note: "Rule-based reranking showed no development gains. Holdout pending.",
  },
  "customer-intelligence": {
    title: study("customer-intelligence").title, status: "Desk research",
    line: study("customer-intelligence").abstract,
  },
};
type Topic = keyof typeof investigations;
const researchLink = (slug: Topic) => (studies.some(s => s.slug === slug) ? "/research/" : "/work/") + slug + "/";
const highlights = ["cashback-verification", "webbench", "grounded-resume-tailoring", "tracepilot"] as const;

export function IndependentResearch() {
  return <section id="research">
    <Heading title="Independent research" index="research" />
    <div className="researchGrid" id="engineering-research">
      {highlights.map(slug => {
        const item = investigations[slug];
        return <a key={slug} id={slug} href={researchLink(slug)}>
          <h3>{item.title} <Arrow /></h3>
          <p>{item.line}</p>
          <div className="evidence">{item.chart}</div>
          {"note" in item && <small>{item.note}</small>}
        </a>;
      })}
    </div>
  </section>;
}

const groups: [string, Topic[]][] = [
  ["AI reliability", ["cashback-verification", "grounded-resume-tailoring"]],
  ["Agent systems", ["webbench", "tracepilot"]],
  ["Product and market research", ["customer-intelligence"]],
];

export function Library({research}: {research: boolean}) {
  return <div className="library">
    <h1>{research ? "Independent research" : "Projects"}</h1>
    {research ? groups.map(([label, topics]) =>
      <section key={label}>
        <h2>{label}</h2>
        {topics.map(slug => {
          const item = investigations[slug];
          return <a key={slug} href={researchLink(slug)}>
            <strong>{item.title}</strong><small>{item.status}</small><Arrow />
          </a>;
        })}
      </section>
    ) : workOrder.map(project).map(p =>
      <a key={p.slug} href={"/work/" + p.slug + "/"}>
        <strong>{p.name}</strong><span>{p.title}</span><Arrow />
      </a>
    )}
  </div>;
}
