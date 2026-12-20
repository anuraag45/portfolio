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
const [web, erp, doc, chat] = existing;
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
    title: "Did the agent run the checks it promised?",
    summary:
      "I cross-check coding agents’ completion reports against their plans and unfinished tasks.",
    product:
      "A reviewer sees a verdict and issues ranked by severity. An optional Git hook can use that verdict before a push.",
    tech: "I compare the plan, task checklist and walkthrough. A deterministic pass looks for evidence of verification commands, then an LLM applies a review rubric. Separate rules constrain the final verdict.",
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
      "Attendees reserve tickets and present a QR code at admission. A waitlist tracks interest after an event sells out.",
    tech: "The TypeScript API locks the event and checks availability inside a PostgreSQL transaction. Role checks separate admission from account actions.",
    flow: [
      "Lock event",
      "Check capacity",
      "Reserve",
      "Issue booking",
      "Commit",
    ],
    test: "I used competing last-seat requests, repeated cancellation and cancellation during check-in as test cases. Ownership checks cover the person opening the ticket.",
    limit:
      "Joining the waitlist reserves no inventory. Returning buyers still compete at checkout.",
    live: "https://rangarangg.vercel.app/",
    image: "rangarang.webp",
    alt: "Rangarang attendee sign-in page",
  },
  {
    ...chat,
    field: "Messaging systems",
    product:
      "I designed multilingual support and order capture so a customer can continue in the same conversation when a person takes over.",
  },
  {
    slug: "mushroom-classifier",
    name: "Mushroom Classifier",
    field: "Computer vision",
    title: "What influenced the prediction?",
    summary:
      "I paired species predictions with Grad-CAM heatmaps in an image classification app.",
    product:
      "Upload an image in Streamlit to inspect a species prediction and a heatmap of the regions that influenced it.",
    tech: "The training code supports a custom CNN, MobileNetV2 and EfficientNet-B2. I keep model weights outside the application repository and load them from Hugging Face.",
    flow: ["Image", "Preprocess", "Classifier", "Grad-CAM", "Overlay"],
    test: "I use the overlay to inspect whether a prediction depends on the subject or on background features.",
    limit:
      "A heatmap cannot establish identification or safety. Never use this classifier to decide whether a mushroom is safe to eat.",
    source: github + "mushroom-classifier",
  },
  {
    slug: "bitelens",
    name: "BiteLens",
    field: "Browser vision",
    title: "Two ways to read a label",
    summary:
      "I combined in-browser OCR and barcode lookup for comparing packaged foods.",
    product:
      "Scan a barcode or photograph an ingredient list. The comparison view brings product information together for inspection.",
    tech: "Tesseract.js runs OCR in the browser. A separate camera path uses html5-qrcode and can look up a barcode through Open Food Facts.",
    flow: ["Photo or code", "OCR or lookup", "Parse label", "Compare"],
    test: "Manual barcode entry gives the user a way past a failed camera read.",
    limit:
      "A misread label or stale catalog entry can change the comparison. Check the package for ingredients.",
    source: github + "BiteLens",
    live: "https://bitelenss.vercel.app",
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
      "The catalog can change between browsing and submission. The checkout price depends on the latest server data.",
    source: github + "Love-the-Spices",
  },
  {
    slug: "interview-audio",
    name: "Interview Copilot",
    field: "Streaming audio prototype",
    title: "Where does a speaking turn end?",
    summary:
      "I explored how to reconcile live transcripts before sending a question to a language model.",
    product:
      "The experimental desktop application streams speech and maintains conversational context across turns.",
    tech: "An audio worker and shared ring buffer feed transcription. A reconciliation step processes partial speech before the model orchestrator handles it.",
    flow: ["Audio buffer", "Transcription", "Reconcile turns", "Model routing"],
    test: "The reconciler treats brief acknowledgements separately so a short interjection can be distinguished from a new question.",
    limit:
      "The project is experimental. I have no measured end-to-end latency or transcription accuracy to report.",
    source: github + "I-love-Interviews",
  },
  {
    slug: "gmb",
    name: "GMB Admissions",
    field: "Interactive forms",
    title: "Which schemes should an applicant check?",
    summary: "I built a scholarship eligibility wizard for an admissions site.",
    product:
      "Students can narrow the available schemes and move from eligibility questions into an application enquiry.",
    tech: "I separated the TypeScript eligibility configuration from the React wizard so the same rules can drive the questions and results.",
    flow: [
      "Applicant inputs",
      "Eligibility rules",
      "Scheme matches",
      "Enquiry",
    ],
    test: "The wizard passes the application action to its parent, keeping the form independent of the scholarship configuration.",
    limit:
      "A match is a starting point for applicants. The institution makes the final decision.",
    source: github + "gmb",
    live: "https://gmbb.vercel.app",
  },
];
