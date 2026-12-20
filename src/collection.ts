import { projects as existing } from "./projects.ts";

export interface Project {
  slug: string;
  name: string;
  field: string;
  title: string;
  summary: string;
  product: string;
  tech: string;
  flow: string[];
  test: string;
  limit: string;
  image?: string;
  alt?: string;
  source?: string;
  live?: string;
}
const github = "https://github.com/anuraag45/";
const [web, erp, doc] = existing;
export const projects: Project[] = [
  {
    slug: "evalforge",
    name: "EvalForge",
    field: "AI evaluation infrastructure",
    title: "What changed between two runs?",
    summary:
      "I built a workspace for testing LLM applications, tracing agent decisions and catching regressions before release.",
    product:
      "A prompt edit can improve the average and still break a specific case. I wanted to follow a failed check back to the exact prompt, retrieved passages and tool calls that produced it.",
    tech: "I freeze dataset and prompt versions, model settings, pricing and judge criteria when a run starts. The Python SDK and CLI submit the same configuration as the web app. FastAPI writes it to PostgreSQL. Redis carries jobs to distributed Celery workers.",
    flow: [
      "Version inputs",
      "Queue cases",
      "Run workers",
      "Score evidence",
      "Gate release",
    ],
    test: "I compare compatible runs case by case. RAG checks cover recall, reciprocal rank and citation quality. Agent spans expose tool choices and timing. For subjective criteria, I snapshot an LLM judge rubric alongside the deterministic checks. The CI gate compares results with an approved baseline.",
    limit:
      "A retry can repeat an in-flight provider call. The database guards result uniqueness, which is a different guarantee from billing exactly once.",
    source: github + "evalforge",
    image: "overview.png",
    alt: "EvalForge dashboard with two fixture evaluations and release checks",
  },
  {
    ...web,
    field: "Benchmark research",
    image: "webbench.webp",
    summary:
      "I tested whether an agent could choose a cheaper retrieval tool and still return the right answer with the right sources.",
  },
  {
    slug: "tracepilot",
    name: "TracePilot",
    field: "AIOps research",
    title: "Can telemetry improve the first diagnosis?",
    summary:
      "I replayed microservice incidents to test whether logs, metrics and traces help identify the service that failed.",
    product:
      "An on-call engineer can inspect a ranked shortlist, open the evidence behind a service and export an investigation. The public replay uses recorded incidents. I run the complete backend locally.",
    tech: "My Next.js and TypeScript workspace sends incident bundles to FastAPI. Redis and RQ schedule analysis. PostgreSQL stores rankings and reports with stable evidence IDs, and Alembic manages the schema. My Python experiments checkpoint each repetition separately.",
    flow: [
      "Incident ZIP",
      "BARO ranking",
      "Evidence per service",
      "Re-rank",
      "Report",
    ],
    test: "I reproduced BARO on 15 reserved RCAEval Train Ticket CPU cases. It scored 46.67% Top-1, 80% Top-3 and 72% Avg@5. For the development comparison I fixed the candidate list before applying rules or asking an LLM to re-rank it.",
    limit:
      "The shortlist missed the annotated service in four development incidents. Re-ranking cannot recover a missing candidate. The preregistered held-out evaluation awaits a frozen configuration and approval.",
    source: github + "tracepilot",
    live: "https://tracepilot-replay.vercel.app",
    image: "investigation.png",
    alt: "Recorded Online Boutique investigation with a Redis metric and ranked suspects",
  },
  { ...erp, field: "Enterprise software", image: "aegiserp.webp" },
  {
    ...doc,
    field: "Document intelligence",
    image: "docflow.webp",
    tech:
      doc.tech +
      " For semantic search I normalize freight synonyms and rank authorized lines with TF-IDF. Answers link back to a page and line.",
  },
  {
    slug: "meridian",
    name: "Meridian",
    field: "Developer tooling",
    title: "Which promised checks appear in the walkthrough?",
    summary:
      "I compare an agent’s report with its plan and open tasks. My offline check lists command mentions and always requires human review.",
    product:
      "A reviewer sees a verdict and issues ranked by severity. An optional Git hook can use that verdict before a push.",
    tech: "I compare the plan, task checklist and walkthrough. A deterministic pass looks for mentions of planned commands in the walkthrough, then an LLM applies a review rubric. Separate rules constrain the final verdict.",
    flow: ["Plan", "Checklist", "Walkthrough", "Evidence checks", "Verdict"],
    test: "A missing plan removes the basis for approval. An unchecked task blocks approval even if the model reads the walkthrough favorably.",
    limit:
      "The review depends on the artifacts supplied by the agent. A convincing transcript still needs independent CI.",
  },
  {
    slug: "rangarang",
    name: "Rangarang",
    field: "Booking systems",
    title: "Who gets the last seat?",
    summary:
      "I paired ticket creation with inventory checks so concurrent bookings compete for the same seats.",
    product:
      "The booking API handles reservations, check-in and a waitlist. I tested the backend separately from the public sign-in page.",
    tech: "The TypeScript API locks the event and checks availability inside a PostgreSQL transaction. Role checks separate admission from account actions.",
    flow: [
      "Lock event",
      "Check capacity",
      "Reserve",
      "Issue booking",
      "Commit",
    ],
    test: "The backend test scenarios include competing last-seat requests, repeated cancellation and cancellation during check-in. Ownership checks cover the person opening the ticket.",
    limit:
      "I tested the API against a disposable database. The public site requires sign-in. Joining the waitlist reserves no inventory.",
    live: "https://rangarangg.vercel.app/",
    image: "rangarang.webp",
    alt: "Rangarang attendee sign-in page",
  },
  {
    slug: "bitelens",
    name: "BiteLens",
    field: "Browser vision",
    title: "Two ways to read a label",
    summary:
      "I built a browser label reader with OCR, barcode lookup and preset food comparisons.",
    product:
      "In the local build I can scan a barcode or photograph an ingredient list. The comparison view uses preset product pairs.",
    tech: "Tesseract.js runs OCR in the browser. A separate camera path uses html5-qrcode and can look up a barcode through Open Food Facts.",
    flow: ["Photo or code", "OCR or lookup", "Parse label", "Compare"],
    test: "Manual barcode entry gives the user a way past a failed camera read.",
    limit:
      "The hosted scanner route was unavailable when I checked. In the source build, OCR errors and missing catalog values can affect the experimental score. Check the package directly.",
    source: github + "BiteLens",
  },
  {
    slug: "love-the-spices",
    name: "Love the Spices",
    field: "Commerce",
    title: "Which price reaches the order?",
    summary:
      "I moved checkout calculations to the server for a Next.js storefront.",
    product: "Shoppers browse a product catalog, sign in and submit an order.",
    tech: "The order route loads the requested products from the database. It multiplies each stored price by the requested quantity and accumulates the subtotal.",
    flow: ["Cart", "Validate", "Read prices", "Recalculate", "Order"],
    test: "The browser can display a quote, but the server uses its own product records for the order lines.",
    limit:
      "The server uses one price per product. Package options have no separate price or inventory record. SMS sign-in has no delivery adapter.",
    source: github + "Love-the-Spices",
  },
];
