import { studies, type Study } from "./research";

const metrics = [
  { title: "Matches", counts: [13, 8, 19], note: "Six of the quote gate’s eight matches came from asking when clarification was required." },
  { title: "Wrong picks", counts: [11, 0, 0], note: "The quote gate avoided wrong picks by asking for clarification in 22 of 24 cases." },
  { title: "Excess questions", counts: [0, 16, 5], note: "In 16 cases, the gate asked a question even though the available facts already determined a winner." },
];
const methods = ["Direct LLM", "Quote gate", "Fields only*"];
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
  const cashback = study.slug === "cashback-verification";
  const accounts = study.slug === "customer-intelligence";
  const options = cashback ? metrics.map(m => m.title) : (accounts ? segments : steps).map(s => s[0]);
  return (
    <div className="gallery investigation">
      <div className="choices" role="group" aria-label={cashback ? "Compare outcomes" : accounts ? "Account group" : "Proposed verification steps"}>
        {options.map((label, i) => (
          <button key={label} data-show={label} aria-pressed={i === 0}>{label}</button>
        ))}
      </div>
      <div aria-live="polite">
        {options.map((label, i) => (
          <div key={label} data-shot={label} hidden={i !== 0}>
            {cashback ? <>
              {metrics[i].counts.map((count, j) => (
                <div className="resultLine" key={methods[j]}>
                  <span>{methods[j]}</span>
                  <div><i style={{width: (count / 24 * 100) + "%"}} /></div>
                  <b>{count}/24</b>
                </div>
              ))}
              <p>{metrics[i].note}</p>
              <small>*Post-hoc replay of the same extractions · Synthetic cases</small>
            </> : accounts ? <>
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

const entries = [
  [studies[1], "Cashback verification"],
  [studies[2], "Grounded tailoring"],
  [studies[0], "Customer intelligence"],
] as const;

export function ResearchIndex() {
  return (
    <section id="research" className="journal">
      <h2>Independent Research</h2>
      <div className="notebook gallery">
        <div role="group" aria-label="Choose a study" className="indexList">
          {entries.map(([study, label], i) => (
            <button key={study.slug} data-show={study.slug} aria-pressed={i === 0} aria-controls={study.slug}>
              <small>0{i + 1}</small><span>{label}</span>
            </button>
          ))}
        </div>
        {entries.map(([study], i) => (
          <div key={study.slug} id={study.slug} className="leaf" data-shot={study.slug} hidden={i !== 0}>
            <small>{study.category} · {study.status}</small>
            <h3>{study.title}</h3>
            <Investigation study={study} />
            <div className="links">
              <a href={"/research/" + study.slug + "/"}>Read study ↗</a>
              <a href={"/studies/" + study.slug + ".pdf"}>PDF ↗</a>
              {study.file && <a href={"/studies/" + study.file}>{study.label} ↓</a>}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function Outcomes() {
  return (
    <table>
      <caption>24 cases per row. Wrong picks include decisions made when clarification was required. Excess asks are questions with a fixed winner.</caption>
      <thead><tr><th>Method</th><th>Matches</th><th>Wrong picks</th><th>Questions</th><th>Excess asks</th></tr></thead>
      <tbody>
        {[
          ["Direct LLM", 13, 11, 2, 0],
          ["Quote gate", 8, 0, 22, 16],
          ["Fields only (replay)", 19, 0, 11, 5],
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
      <a className="back" href="/#research">← Independent Research</a>
      <small>{study.category} · {study.status}</small>
      <h1>{study.title}</h1>
      <small>Anuraag Sharma · Independent {study.file ? "study" : "protocol"}</small>
      <p className="lead">{study.abstract}</p>
      <div className="links">
        <a href={"/studies/" + study.slug + ".pdf"}>{study.file ? "Research brief" : "Study protocol"} · PDF</a>
        {study.file && <a href={"/studies/" + study.file}>{study.label} ↗</a>}
      </div>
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
        <p>Policy sources · <a href="https://cugrendrer.axisbank.com/docs/default-source/default-document-library/terms-and-conditions-flipkart-axis-bank-credit-card.pdf">Axis Bank revision, June 2025</a> and <a href="https://www.axisbank.com/docs/default-source/default-document-library/cashback-tncs---final.pdf">cashback terms, p. 6</a>. The policy evaluation draws on <a href="https://arxiv.org/abs/2406.12045">τ-bench</a>.</p>
      )}
      <a className="back" href="/#research">All independent studies ↑</a>
    </article>
  );
}
