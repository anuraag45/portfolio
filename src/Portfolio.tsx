import { projects } from "./collection";
import { studies } from "./research";
import { CashbackChart } from "./Journal";
import { policies } from "./chart";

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

const demos: Record<string, string> = {
  evalforge: "Compare two synthetic runs on 80 cases. Exact match drops from 90% to 60%. Open the refund example to see the candidate abstain.",
  meridian: "A sanitized review follows a completion claim to a skipped test and an unchecked requirement in the source files.",
  "whatsapp-automation": "The offline engine keeps the Surat order draft through a switch to Gujarati. Confirming 40 kg of turmeric and 60 kg of chilli creates a test enquiry.",
  webbench: "Two policies solve 226 of 240 synthetic holdout tasks with different modeled costs. Inspect a calibration miss caused by a zero-width space.",
  tracepilot: "Scrub recorded Redis activity, inspect service evidence and switch incidents. Rule-based reranking showed no improvement on development cases.",
};

export function Walkthrough({slug}: {slug: string}) {
  if (!demos[slug]) return null;
  return <figure className="walkthrough">
    <video controls muted loop playsInline preload="none" width="1280" height="800"
      src={"/demos/"+slug+".mp4"}
      aria-label={project(slug).name+" workflow"} aria-describedby={"summary-"+slug}>
      <track kind="captions" srcLang="en" label="English" src={"/demos/"+slug+".vtt"} />
    </video>
    <figcaption id={"summary-"+slug}>{demos[slug]}</figcaption>
  </figure>;
}

function Preview({slug}: {slug:string}) {
  const title=project(slug).name;
  return <>
    <div className="demoLoop">
      <button className="expandDemo" data-demo={slug} aria-haspopup="dialog"
        aria-label={"Expand "+title+" walkthrough"}>
        <video muted loop playsInline preload="none" width="800" height="450"
          poster={"/demos/"+slug+".jpg"} src={"/demos/inline/"+slug+".mp4"} aria-hidden="true">
          <track kind="captions" srcLang="en" label="English" src={"/demos/"+slug+".vtt"} />
        </video>
        <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M4 10V4h6m4 0h6v6m0 4v6h-6m-4 0H4v-6"/>
        </svg>
      </button>
      <div className="demoCaption">
        <button data-toggle-demo={title} aria-label={"Play "+title+" walkthrough"}>
          <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
            <path className="resume" d="M3 1 15 8 3 15Z"/>
            <path className="pause" d="M3 2h4v12H3zm6 0h4v12H9z"/>
          </svg>
        </button>
        <span>{title} walkthrough</span>
      </div>
    </div>
    <dialog id={"demo-"+slug} aria-label={title+" walkthrough"}>
      <div className="playerBar">
        <strong>{title}</strong>
        <form method="dialog"><button aria-label="Close video">×</button></form>
      </div>
      <Walkthrough slug={slug} />
      <a href={"/work/"+slug+"/"}>Open case study <Arrow /></a>
    </dialog>
  </>;
}

const featured = [
  {
    slug: "evalforge", line: "Catch AI regressions before release.",
    result: "1,000 synthetic fixtures · 11s locally",
  },
  {
    slug: "meridian", line: "Did the agent run tests?",
    result: "Refined rules · 0/49 false approvals on reused invalid synthetic cases",
  },
  {
    slug: "aegiserp", line: "Approve AI-drafted purchases.",
    visual: <img loading="lazy" decoding="async" src="/aegiserp.webp" width="1350" height="870"
      alt="AegisERP lists four low-stock parts and suggests purchase quantities." />,
    caption: "The assistant drafts a purchase. You confirm it.",
    result: "Stock changes only after receipt.",
  },
  {
    slug: "whatsapp-automation", line: "Switch languages mid-order.",
    result: "Local contention test · 100 claims, one agent",
  },
];

export function SelectedProjects() {
  return <section id="work">
    <Heading title="Selected projects" index="projects" />
    <div className="projects">
      {featured.map(({slug, line, result, visual, caption}) =>
        <div key={slug} className={slug}>
          <a href={"/work/"+slug+"/"}><h3>{project(slug).name} <Arrow /></h3></a>
          <p>{line}</p>
          {visual ? <a className="staticPreview" href={"/work/"+slug+"/"}>
            {visual}
            <span className="demoCaption">{caption}</span>
          </a> : <Preview slug={slug} />}
          <small>{result}</small>
        </div>
      )}
    </div>
  </section>;
}

function Revision() {
  return <div className="revision">
    <div><small>Original</small><span>Built APIs.</span></div>
    <div><small>Suggested edit</small><span>Built APIs <del>in Rust</del>.</span></div>
  </div>;
}

const investigations = {
  "cashback-verification": {
    title: study("cashback-verification").title, status: "Completed experiment",
    line: "Does checking quotes lead to better cashback picks?",
    note: "Checking quotes eliminated wrong picks but led to 16 unnecessary questions.",
    caption: "Fields only · Post-hoc replay on the same 24 cases.",
    chart: <CashbackChart />,
  },
  webbench: {
    title: project("webbench").name, status: "Completed synthetic benchmark",
    line: "Can agents solve as many tasks with less work?",
    note: `Both policies solved ${policies[0][1]} of 240 synthetic holdout tasks. Selective verification used 840 modeled units instead of 1,440.`,
  },
  "grounded-resume-tailoring": {
    title: study("grounded-resume-tailoring").title, status: "Ongoing protocol",
    line: "Can AI tailor a résumé without inventing experience?",
    chart: <Revision />, caption: "Illustration · The draft adds a skill the source never mentions.", note: "I’m testing whether rewrites stay faithful to the source. All 30 draft pairs await human review.",
  },
  tracepilot: {
    title: project("tracepilot").name, status: "Development results",
    line: "Does more evidence improve incident diagnosis?",
    note: "Rule-based reranking didn’t improve diagnoses on development cases. Holdout testing is pending.",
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
    <div className="notebook" id="engineering-research">
      {highlights.map((slug, index) => {
        const item = investigations[slug];
        const href = researchLink(slug);
        return <div className="investigation" key={slug} id={slug}>
          <div>
            <small><span aria-hidden="true">{String(index + 1).padStart(2, "0")} / </span>{item.title}</small>
            <h3>{item.line}</h3>
            <p>{item.note}</p>
            <a className="studyLink" href={href} aria-label={"View study: " + item.title}>
              View study <Arrow />
            </a>
          </div>
          {"chart" in item
            ? <a className="staticPreview" href={href}>
                {item.chart}
                <span className="demoCaption">{item.caption}</span>
              </a>
            : <Preview slug={slug} />}
        </div>;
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
