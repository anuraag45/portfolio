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
    tech: "I freeze dataset and prompt versions, model settings, pricing and judge criteria when a run starts. The Python SDK and CLI submit the same configuration as the web app. FastAPI writes it to PostgreSQL. Redis queues cases for Celery workers. Interrupted runs can recover without storing duplicate results.",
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
      "I tested whether an agent could use fewer modeled resources while preserving exact answers and citations.",
  },
  {
    slug: "tracepilot",
    name: "TracePilot",
    field: "AIOps research",
    title: "Can telemetry improve the first diagnosis?",
    summary:
      "I tested whether incident evidence could improve a baseline ranking of suspect services. Rule-based reranking showed no measurable benefit on development cases.",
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
  {
    slug: "meridian",
    name: "Meridian",
    field: "Agent evaluation",
    title: "Did the agent actually run the tests?",
    summary: "I built a reviewer that flags gaps between an agent’s plan, checklist and reported results. It can distinguish a skipped test from a failed run.",
    product: "A walkthrough can quote a test command even when the agent skipped it. Meridian links each requirement to its supporting lines and flags contradictions before review.",
    tech: "I separated command parsing from the model’s verdict. Deterministic rules classify denials, examples, failures and supplied output. Even convincing transcripts stay unverified. The interactive demo uses precomputed reviews of sanitized examples.",
    flow: ["Plan", "Checklist", "Classify evidence", "Review conflicts"],
    test: "I isolated the safeguards with a stub reviewer that always approves. On 80 synthetic challenge cases the initial rules scored 95%. After refining the parsers on that set, they rejected two valid cases and approved none of the 49 invalid cases.",
    limit: "The revised 97.5% result reuses the challenge set. Live model quality and accuracy on human-labeled work remain open. Independent CI is still needed to verify execution.",
    live: "https://meridian-demo-sigma-drab.vercel.app/",
  },
  {
    slug: "whatsapp-automation",
    name: "WhatsApp Automation",
    field: "Messaging systems",
    title: "Who owns a conversation when two agents accept it?",
    summary: "I reconstructed a multilingual sales and support workflow. In a local PostgreSQL test, 100 agents competed for one conversation and exactly one acquired it.",
    product: "A buyer can switch between English, Hindi and Gujarati while describing an order. The workflow retains the draft, normalizes quantities and transfers the conversation to a person when needed.",
    tech: "The Express API verifies webhook signatures and records events before processing. Duplicate deliveries reuse the event identity. BullMQ workers handle queued work with a PostgreSQL fallback. A conditional update assigns the conversation only while it is waiting and unclaimed.",
    flow: ["Verify webhook", "Deduplicate", "Route enquiry", "Claim once"],
    test: "Local integration tests exercised 2, 10, 50 and 100 simultaneous claims. Separate browser sessions tested isolation between visitors. Deterministic flows keep intake available when the optional model is unavailable.",
    limit: "This private reconstruction uses synthetic conversations. Local tests cover delivery simulation and handoff. Live customer delivery and production adoption remain unverified.",
  },
  {
    slug: "bitelens",
    name: "BiteLens",
    field: "Applied AI product",
    title: "From a food label to an editable meal",
    summary: "I built a browser label scanner and an Android food diary. A newer source build turns meal photos into editable estimates.",
    product: "The browser reads labels with Tesseract.js and looks up barcodes in a bundled catalog or Open Food Facts. The Android test.2 release supports barcode scans, manual entries, recipes and trends. The test.3 source adds meal photos.",
    tech: "An authenticated Node API stores diary records in private Vercel Blob storage. In test.3 the Android WebView sends photos to the updated API, which validates structured Gemini responses before users review ingredients and portions. Conditional writes coordinate request quotas across concurrent workers.",
    flow: ["Capture meal", "Validate response", "Review estimates", "Save entry"],
    test: "The browser supports manual barcode entry and label uploads. Comparisons use preset pairs. The meal API returns retry timing on rate limits. Four development photos exercised recognition and validation after prompt tuning.",
    limit: "Meal photos require the updated app and API. The four photos were reused during tuning, and the nutrition estimates lack reference measurements. The Expo and Go apps are separate prototypes.",
    live: "https://bitelenss.vercel.app/scan",
    source: github + "BiteLens",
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
      "I tested backend release 5504047, built from b196da9, against a disposable PostgreSQL database. The public site requires sign-in. Joining the waitlist reserves no inventory.",
    live: "https://rangarangg.vercel.app/",
    image: "rangarang.webp",
    alt: "Rangarang attendee sign-in page",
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
