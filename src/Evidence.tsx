import incident from "./incident.json";
import type { Project } from "./collection";

export function Gallery({
  images,
  label,
}: {
  images: string[][];
  label: string;
}) {
  return (
    <div className="gallery">
      <div className="choices" role="group" aria-label={label}>
        {images.map(([file, title], i) => (
          <button key={file} data-show={file} aria-pressed={i === 0}>
            {title}
          </button>
        ))}
      </div>
      {images.map(([file, title, alt], i) => (
        <figure key={file} hidden={i !== 0} data-shot={file}>
          <a href={"/" + file + ".png"} aria-label={"Enlarge " + title}>
            {file === "rag-evidence" ? (
              <div className="ragSummary">
                <small>Retrieval check · Missing evidence</small>
                <strong>The wrong policy came back.</strong>
                <div>Expected <code>policy-00</code></div>
                <div>Retrieved <code>policy-01</code></div>
                <span>Inspect original screenshot ↗</span>
              </div>
            ) : <img
              src={"/" + file + ".png"}
              alt={alt}
              loading={i ? "lazy" : "eager"}
            />}
          </a>
          <figcaption>{alt}</figcaption>
        </figure>
      ))}
    </div>
  );
}
export const forge = [
  ["overview", "Overview", "Two fixture runs scored 90% and 60%."],
  [
    "regressions",
    "Regressions",
    "Compare failures and inspect individual cases.",
  ],
  [
    "rag-evidence",
    "RAG evidence",
    "The retrieved policy ID differs from the expected source.",
  ],
  [
    "agent-trace",
    "Agent trace",
    "Inspect three spans in a simulated refund request.",
  ],
  ["gemini-live", "Gemini", "Two recorded generations with a live provider."],
  ["mobile-dark", "Mobile", "The evaluation workspace on a phone."],
];
export const trace = [
  [
    "investigation",
    "Investigation",
    "Online Boutique CPU incident and ranked services.",
  ],
  ["cases", "Cases", "Three recorded incidents in the case library."],
  ["benchmark", "Benchmark", "Development rankings and method comparisons."],
];
export function Timeline({ compact = false }: { compact?: boolean }) {
  const points = incident.points;
  const peak = Math.max(...points.map((p) => p.value));
  const first = points[0].time;
  const x = (time: number) =>
    (600 * (time - first)) / (points[points.length - 1].time - first);
  return (
    <figure className="signal">
      <div className="row">
        <strong>{compact ? "Redis I/O" : "Redis disk I/O"}</strong>
        <small>{compact ? "CPU fault" : "CPU fault at 0"}</small>
      </div>
      <svg
        viewBox="0 0 600 136"
        role="img"
        aria-label="Recorded Redis disk I/O, relative to peak, ten minutes before and after fault injection"
      >
        {[12, 68, 124].map((y) => (
          <path
            key={y}
            d={"M0 " + y + "H600"}
            stroke="currentColor"
            opacity=".16"
          />
        ))}
        <path
          d={"M" + x(incident.injection) + " 0v136"}
          stroke="var(--accent)"
          strokeDasharray="4 4"
          strokeWidth="2"
        />
        <polyline
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          points={points
            .map((p) => x(p.time) + "," + (124 - (112 * p.value) / peak))
            .join(" ")}
        />
      </svg>
      <div className="row">
        <small>{compact ? "−10m" : "−10 min"}</small>
        <small>0</small>
        <small>{compact ? "+10m" : "+10 min"}</small>
      </div>
      {!compact && <figcaption>Online Boutique · relative to the recorded peak</figcaption>}
    </figure>
  );
}

export function ForgeStudy() {
  return (
    <>
      <h3>From a failing case to a release decision</h3>

      <p>
        The fixture comparison moves from 90% to 60%, a drop of 30 percentage
        points. I use the case diff to locate the failed examples before
        deciding whether to approve a new baseline.
      </p>
      <h3>What survived an interruption?</h3>
      <p>
        PostgreSQL owns the run state. Late acknowledgements and a recovery
        sweep put unfinished work back on the queue. Advisory locks and unique
        constraints protect the result rows.
      </p>
      <table>
        <caption>Local fault tests · synthetic cases</caption>
        <thead>
          <tr>
            <th>Interrupted component</th>
            <th>Unique results recovered</th>
          </tr>
        </thead>
        <tbody>
          {["Celery worker", "Redis", "PostgreSQL"].map((item) => (
            <tr key={item}>
              <th>{item}</th>
              <td>450 / 450</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p>
        One local run processed 1,000 fixtures in 11 seconds. Two concurrent
        fixture runs reached a combined 147.5 cases per second. The fixture provider copies a reference answer or returns a preset miss based on the case ID. These runs measure scheduling and scoring. Token counts and costs are simulated.
      </p>
      <h3>Live inference</h3>
      <p>
        Two Gemini generation cases succeeded. In a separate calibration, the
        judge matched all six synthetic labels. That small check tells me the
        integration worked. It leaves judge reliability on real tasks open.
      </p>
      <a href="https://github.com/anuraag45/evalforge#readme">Run the credential-free regression demo ↗</a>{" · "}
      <a href="https://github.com/anuraag45/evalforge/blob/main/docs/TESTING.md">
        Verification notes ↗
      </a>
    </>
  );
}
export function TraceStudy() {
  return (
    <>
      <h3>Following a CPU incident</h3>
      <Timeline />
      <p>
        The frontend calls checkout, which in turn calls currency, email,
        payments and the product catalog. A spike in a related service can be a
        symptom. I compare the order of suspects against the incident
        annotation.
      </p>
      <table>
        <caption>Online Boutique · recorded candidate order</caption>
        <thead>
          <tr>
            <th>Rank</th>
            <th>BARO</th>
            <th>Re-ranked</th>
          </tr>
        </thead>
        <tbody>
          {["Redis", "Ad", "Checkout", "Email", "Shipping"].map((s, i) => (
            <tr key={s}>
              <td>{i + 1}</td>
              <td>{s}</td>
              <td>{["Redis", "Checkout", "Ad", "Email", "Shipping"][i]}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <h3>One more first choice, two fewer in the top three</h3>
      <table>
        <caption>77 development incidents · fixed shortlist</caption>
        <thead>
          <tr>
            <th>Measure</th>
            <th>BARO</th>
            <th>Rule fusion</th>
          </tr>
        </thead>
        <tbody>
          {[
            ["Top-1", "31.17%", "32.47%"],
            ["Top-3", "93.51%", "90.91%"],
            ["Avg@5", "79.48%", "78.18%"],
            ["Recall@5", "94.81%", "94.81%"],
          ].map(([s, a, b]) => (
            <tr key={s}>
              <th>{s}</th>
              <td>{a}</td>
              <td>{b}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p>
        Rules fixed five first choices and broke four. The 95% paired bootstrap
        interval for the Top-1 difference ran from −6.49 to +9.09 percentage
        points. The exact McNemar test gave p = 1.0. I found no measurable
        improvement.
      </p>
      <h3>Gemini development checkpoint</h3>
      <p>
        The December 20, 2026 checkpoint contains 401 of 1,155 planned development
        responses. The ledger also records 48 transient HTTP 503 failures and one smoke test. Development paused at the daily limit. No held-out run had started at this checkpoint.
      </p>
      <div className="links">
        <a href="https://github.com/anuraag45/tracepilot/blob/main/research/protocol.json">
          Protocol ↗
        </a>
        <a href="https://github.com/anuraag45/tracepilot/actions/runs/50660273401">
          CI run ↗
        </a>
      </div>
    </>
  );
}

export function Workflow({ p }: { p: Project }) {
  if (p.slug === "evalforge" || p.slug === "docflow") {
    const notes =
      p.slug === "evalforge"
        ? [
            "The run keeps a snapshot of the prompt, dataset, rubric and provider settings.",
            "FastAPI records the run in PostgreSQL before dispatching jobs through Redis.",
            "Celery workers claim cases. The recovery sweep finds work left incomplete after a restart.",
            "Each case keeps its answer, supporting passages, judge output and deterministic scores.",
            "The CLI compares compatible runs with the approved baseline and reports a pass or failure to CI.",
          ]
        : [
            "Check the uploaded file signature before processing the document.",
            "Persist the file and job state in PostgreSQL. Redis delivers the job ID.",
            "Read the text layer first and use OCR on scanned pages.",
            "Check extracted numbers against source lines and flag ambiguous matches.",
            "The reviewer compares each field with the original page before accepting or correcting it.",
            "Keep the original extraction alongside the review decision and corrections.",
          ];
    return (
      <div className="gallery gate">
        <div className="choices" role="group" aria-label="Pipeline stages">
          {p.flow.map((s, i) => (
            <button key={s} data-show={s} aria-pressed={i === 0}>
              {s}
            </button>
          ))}
        </div>
        <div aria-live="polite">
          {p.flow.map((s, i) => (
            <p key={s} data-shot={s} hidden={i !== 0}>
              {notes[i]}
            </p>
          ))}
        </div>
      </div>
    );
  }
  return (
    <ol className={"flow " + p.slug}>
      {p.flow.map((step) => (
        <li key={step}>{step}</li>
      ))}
    </ol>
  );
}

export function Gate({ erp }: { erp: boolean }) {
  const steps = erp
    ? [
        [
          "Draft",
          "The assistant proposes a purchase. Inventory stays unchanged.",
        ],
        [
          "Access revoked",
          "The server blocks confirmation after the manager loses access.",
        ],
        [
          "Authorized",
          "The manager confirms once. A replay returns the existing order.",
        ],
      ]
    : [
        ["No plan", "Approval blocked. The review needs a plan to check."],
        [
          "Open tasks",
          "Approval blocked. The checklist still has unfinished work.",
        ],
        [
          "Complete",
          "The evidence check and review rubric determine the verdict.",
        ],
      ];
  return (
    <div className="gallery gate">
      <div className="choices" role="group" aria-label="Review scenarios">
        {steps.map(([s], i) => (
          <button key={s} data-show={s} aria-pressed={!i}>
            {s}
          </button>
        ))}
      </div>
      <div aria-live="polite">
        {steps.map(([s, msg], i) => (
          <p data-shot={s} key={s} hidden={i !== 0}>
            {msg}
          </p>
        ))}
      </div>
    </div>
  );
}
