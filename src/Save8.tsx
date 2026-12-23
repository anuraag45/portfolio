export function Save8() {
  return (
    <article className="save8">
      <small>Ahmedabad, India</small>
      <h1>Anuraag Sharma</h1>
      <p className="lead">I build and evaluate AI systems that make decisions under uncertainty. For a shopping agent, that includes knowing when to ask the buyer one more question.</p>
      <div className="links">
        <a href="mailto:anuraagsharma08@gmail.com">Email me ↗</a>
        <a href="https://github.com/anuraag45">GitHub ↗</a>
        <a href="https://www.linkedin.com/in/anuraag-sharma/">LinkedIn ↗</a>
        <button data-save-cv>Print or save PDF</button>
      </div>
      <section aria-labelledby="research-title">
        <small>Independent research · December 2026</small>
        <h2 id="research-title">When cashback verification backfires</h2>
        <p>I built a Python benchmark comparing direct decisions with structured extraction and deterministic ranking. I recorded 48 GPT-OSS 20B responses across 24 synthetic shopping cases.</p>
        <table>
          <thead><tr><th>Method</th><th>Matches</th><th>Wrong picks</th><th>Excess questions</th></tr></thead>
          <tbody>
            <tr><th scope="row">Direct LLM</th><td>13/24</td><td>11</td><td>0</td></tr>
            <tr><th scope="row">Quote gate</th><td>8/24</td><td>0</td><td>16</td></tr>
          </tbody>
        </table>
        <p>The literal quote check rejected 21 of 24 extractions. Asking for clarification avoided incorrect picks, but often requested clarification when a winner was already clear. This AI-assisted experiment used authored labels and one response per method per case.</p>
        <div className="links">
          <a href="/research/cashback-verification/">Read study ↗</a>
          <a href="/studies/cashback-verification.pdf">Brief · PDF</a>
          <a href="/studies/cashback-replay.zip">Offline replay · ZIP</a>
        </div>
      </section>
      <section aria-labelledby="experience-title">
        <h2 id="experience-title">Experience</h2>
        <h3>Lead AI · Smeron</h3>
        <small>Full-time · August 2026 – Present</small>
        <p>I lead a two-person team building personalized email outreach and follow-ups used by sales representatives. I deployed LLM-based incoming email routing and refined workflows with staff feedback.</p>
        <h3>AI Intern · Alphatech Automation</h3>
        <small>June 2025</small>
        <p>I connected IoT devices to automated software workflows through data pipelines.</p>
      </section>
      <section aria-labelledby="work-title">
        <h2 id="work-title">Selected engineering work</h2>
        <p><a href="/work/webbench/">WebBench ↗</a> · On 240 synthetic holdout tasks, layout-based routing matched the fixed parser’s 226 successes using 41.7% fewer modeled parser units, excluding preflight. I deployed a PostgreSQL-backed queue with evidence exports and drift checks.</p>
      <p><a href="/work/evalforge/">EvalForge ↗</a> · I implemented versioned runs, citation and tool-call scoring, and CI regression gates. I tested live Gemini generation and structured judging alongside repeatable offline fixtures.</p>
      <p><a href="/work/meridian/">Meridian ↗</a> · I built deterministic checks that block approval when a coding agent’s report conflicts with its plan or checklist. The public demo replays sanitized reviews.</p>
      </section>
      <section aria-labelledby="skills-title">
        <h2 id="skills-title">Technical skills</h2>
        <p>Python, TypeScript, SQL, FastAPI, PostgreSQL, Redis, Gemini API, structured outputs, LLM evaluation, pytest, Playwright, GitHub Actions and Docker.</p>
      </section>
      <section aria-labelledby="education-title">
        <h2 id="education-title">Education</h2>
        <p>B.Tech in Computer Engineering · Indus University · Expected June 2027 · 8.3/10<br />
      Diploma in Computer Engineering · GTU · 2024 · 8.35/10</p>
      </section>
    </article>
  );
}
