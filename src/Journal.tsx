import { studies, type Study } from "./research";

export function ResearchIndex() {
  return (
    <section id="research" className="journal">
      <h2>Independent Research</h2>
      <p>I explore how technology shapes business decisions and how people judge the answers software gives them. These self-directed studies document what I tried, what I learned and what I’d test next.</p>
      {studies.map((study, i) => (
        <a key={study.slug} className="studyRow" href={"/research/" + study.slug + "/"}>
          <small>0{i + 1}</small>
          <div><small>{study.category}</small><h3>{study.title}</h3></div>
          <div><p>{study.abstract}</p><small>{study.status} · Read study ↗</small></div>
        </a>
      ))}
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
