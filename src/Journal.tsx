import { type Study } from "./research";

const metrics = [
  { title: "Matches", counts: [13, 8, 19], note: "Six of the quote gate’s eight matches came from asking when clarification was required." },
  { title: "Wrong picks", counts: [11, 0, 0], note: "The quote gate avoided wrong picks by asking for clarification in 22 of 24 cases." },
  { title: "Excess questions", counts: [0, 16, 5], note: "In 16 cases, the gate asked a question even though the available facts already determined a winner." },
];
const methods = [
  { name: "Direct model", questions: 2 },
  { name: "Quote check", questions: 22 },
  { name: "Fields only", questions: 11, replay: true },
];
const steps = [
  ["Generate", "Propose an edit and cite the source lines that support it."],
  ["Check", "Flag new numbers, dates, credentials and skills against the source."],
  ["Verify", "Show a second model the edit and its evidence, withholding the role description."],
  ["Fallback", "Keep the original line if either check fails. Measure how much relevance the rewrite retains."],
];
const segments = [
  ["Explore first", "When a payment arrives before its remittance details, what stops an overdue reminder?"],
  ["Check handoffs", "Can a collector see that billing already owns a disputed invoice?"],
  ["Qualify first", "Which exceptions still need manual review after existing automation runs?"],
];

function Investigation({ study }: { study: Study }) {
  if (study.slug === "cashback-verification") return <CashbackChart detailed />;
  const accounts = study.slug === "customer-intelligence";
  const options = (accounts ? segments : steps).map(s => s[0]);
  return (
    <div className="gallery investigation">
      <div className="choices" role="group" aria-label={accounts ? "Account group" : "Proposed verification steps"}>
        {options.map((label, i) => (
          <button key={label} data-show={label} aria-pressed={i === 0}>{label}</button>
        ))}
      </div>
      <div aria-live="polite">
        {options.map((label, i) => (
          <div key={label} data-shot={label} hidden={i !== 0}>
            {accounts ? <>
              <div className="accounts" aria-label="Five of fifteen accounts in this group">
                {Array.from({length: 15}, (_, k) => <span key={k} className={Math.floor(k / 5) === i ? "chosen" : ""}>{String(k + 1).padStart(2, "0")}</span>)}
              </div>
              <p>{segments[i][1]}</p><small>15 postings · Proposed discovery questions · No outreach</small>
            </> : <>
              <div className="stepTrack" aria-hidden="true">{steps.map(([name], k) => <i key={name} className={k <= i ? "chosen" : ""} />)}</div>
              <p>{steps[i][1]}</p><small>Proposed pipeline · 30 draft pairs · Human review pending</small>
            </>}
          </div>
        ))}
      </div>
    </div>
  );
}

function ExampleSwitch({ labels, name }: { labels: string[]; name: string }) {
  return <div className="exampleSwitch" role="group" aria-label={name}>
    <button className="cycleToggle" hidden aria-label={"Play " + name + " examples"}>
      <svg aria-hidden="true" viewBox="0 0 32 32" width="32" height="32" fill="currentColor">
        <circle cx="16" cy="16" r="14" fill="none" stroke="currentColor" opacity=".28" />
        <circle className="cycleTime" cx="16" cy="16" r="14" fill="none" stroke="currentColor" strokeWidth="2" pathLength="1" transform="rotate(-90 16 16)" />
        <path className="resume" d="M13 10 23 16 13 22Z" />
        <path className="pause" d="M11 10h3v12h-3zm7 0h3v12h-3z" />
      </svg>
    </button>
    {labels.map((label, i) => (
      <button key={label} data-show={label} aria-pressed={i === 0}>{label}</button>
    ))}
  </div>;
}

export function CashbackChart({ detailed = false }: { detailed?: boolean }) {
  const views = ["Outcomes", "Phone offer"];
  if (detailed) views.push("Notes");
  return <div className="gallery experiment cashback">
    <ExampleSwitch labels={views} name="Cashback evidence" />
    <div aria-live="polite">
      <div data-shot={views[0]}>
        <div className="sampleTitle">24 synthetic cases per method</div>
        {methods.map(({ name, replay }, i) => (
          <div className="caseLine" key={name}>
            <div><b>{name}{replay && "*"}</b><span>{metrics[0].counts[i]}/24 matches</span></div>
            <div className="caseStrip" aria-hidden="true">
              {metrics.map(metric => <i key={metric.title} style={{flexGrow: metric.counts[i]}} />)}
            </div>
            <div className="misses">
              <span>{metrics[1].counts[i]} wrong picks</span>
              <span>{metrics[2].counts[i]} excess questions</span>
            </div>
          </div>
        ))}
        <div className="replayNote">* Post-hoc replay of the same extractions.</div>
      </div>
      <div data-shot={views[1]} hidden>
        <div className="sampleTitle">One synthetic phone purchase</div>
        <div className="slip">
          <div>Offer A <b>₹20,000</b></div>
          <div>Cashback remaining <b>− ₹200</b></div>
          <div>Net price <b>₹19,800</b></div>
          <div>Offer B <b>₹19,400</b></div>
        </div>
        <div className="caseVerdict">B cost ₹400 less. The direct model chose A. The quote check asked for clarification.</div>
      </div>
      {detailed && <div data-shot={views[2]} hidden>
        {metrics.map(m => <div className="caseNote" key={m.title}><b>{m.title}</b>{m.note}</div>)}
      </div>}
    </div>
  </div>;
}

const edits = [
  ["Role", "Contributed to", "Led", "the API migration.", "Contributing to a project doesn’t establish leadership."],
  ["Skill", "Tested", "Load-tested", "the API.", "The source doesn’t specify what kind of testing took place."],
  ["Number", "Fixed", "Fixed 15", "checkout bugs.", "The source gives no bug count."],
];

export function ResumeReview() {
  return <div className="gallery experiment proof">
    <ExampleSwitch labels={edits.map(e => e[0])} name="Illustrative résumé edits" />
    <div aria-live="polite">
      {edits.map(([type, source, proposal, rest, reason], i) => (
        <div key={type} data-shot={type} hidden={i !== 0}>
          <div className="proofLabel">Illustration</div>
          <div className="excerpt"><span>Source line</span>{source} {rest}</div>
          <div className="excerpt"><span>Proposed rewrite</span>
            <mark>{proposal}<svg aria-hidden="true" viewBox="0 0 100 16" preserveAspectRatio="none">
              <path d="M2 11 Q38 0 98 6 M14 14 Q53 6 87 10" pathLength="1" />
            </svg></mark> {rest}
          </div>
          <div className="marginNote"><b>Unsupported claim</b>{reason}</div>
        </div>
      ))}
    </div>
  </div>;
}


function Outcomes() {
  return (
    <table>
      <caption>24 cases per row. Wrong picks include decisions made when clarification was required. Excess asks are questions with a fixed winner.</caption>
      <thead><tr><th>Method</th><th>Matches</th><th>Wrong picks</th><th>Questions</th><th>Excess asks</th></tr></thead>
      <tbody>
        {[
          ...methods.map(({ name, replay, questions }, i) => [
            replay ? name + " (replay)" : name,
            metrics[0].counts[i], metrics[1].counts[i], questions, metrics[2].counts[i],
          ]),
          ["Curated control", 24, 0, 6, 0],
        ].map(([name, ...counts]) => (
          <tr key={name}><th scope="row">{name}</th>{counts.map((value, i) => <td key={i}>{value}</td>)}</tr>
        ))}
      </tbody>
    </table>
  );
}

export function StudyPage({ study }: { study: Study }) {
  return (
    <article className="study">
      <a className="back" href="/research/">← Independent Research</a>
      <small>{study.category} · {study.status}</small>
      <h1>{study.title}</h1>
      <small>Anuraag Sharma · Independent {study.file ? "study" : "protocol"}</small>
      <p className="lead">{study.abstract}</p>
      <div className="links">
        <a href={"/studies/" + study.slug + ".pdf"}>{study.file ? "Research brief" : "Study protocol"} · PDF</a>
        {study.file && <a href={"/studies/" + study.file}>{study.label} ↗</a>}
      </div>
      {study.slug === "grounded-resume-tailoring" && <ResumeReview />}
      <Investigation study={study} />
      <blockquote>{study.finding}</blockquote>
      {study.sections.map(([title, body], index) => (
        <div key={title}>
          <h2>{title}</h2><p>{body}</p>
          {study.slug === "cashback-verification" && index === 2 && <Outcomes />}
        </div>
      ))}
      <h2>Limits and disclosure</h2>
      <p>{study.limit}</p>
      <p>{study.disclosure}</p>
      {study.slug === "cashback-verification" && (
        <p>Policy sources · <a href="https://www.axis.bank.in/docs/default-source/default-document-library/terms-and-conditions-flipkart-axis-bank-credit-card.pdf">Axis Bank revision, June 2025</a> and <a href="https://www.axis.bank.in/docs/default-source/default-document-library/cashback-tncs---final.pdf">cashback terms, p. 6</a>. The policy evaluation draws on <a href="https://arxiv.org/abs/2406.12045">τ-bench</a>.</p>
      )}
      <a className="back" href="/research/">All independent studies →</a>
    </article>
  );
}
