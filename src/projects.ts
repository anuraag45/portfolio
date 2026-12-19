export const projects = [
  {
    slug: "webbench",
    name: "WebBench",
    area: "Retrieval benchmarking",
    title: "Which retrieval tool should an agent trust?",
    summary:
      "I built a benchmark that checks whether a retrieval tool found the right answer and can point to the source that proves it.",
    product:
      "Choose a public page, specify the facts you need and set a deadline. Compare two extraction paths, inspect the retained text and export the evidence. With only one request per path, the live preview withholds a winner.",
    tech: "The live preview queues requests in PostgreSQL. Workers fetch pages under time and byte limits. Literal coverage can count a negated claim as a hit, so the separate catalogue study checks answers and citations together.",
    flow: [
      "Public URL",
      "PostgreSQL queue",
      "Bounded fetch",
      "Text extraction",
      "Literal checks",
      "Evidence report",
    ],
    test: "I generated 720 catalogue tasks from structured records, then rendered the pages. Development, calibration and holdout each got 240 tasks across page reading, field extraction, search and research. A correct answer with missing or extra sources failed.",
    limit:
      "Six layout slots per suite recur across splits. The holdout tests new queries within those patterns. It cannot establish how well the policy transfers to unfamiliar sites.",
    live: "https://webbench-live-preview.onrender.com",
    source: "https://github.com/anuraag45/scraper/tree/webbench",
    alt: "WebBench research dashboard comparing literal coverage across packaging documents",
  },
  {
    slug: "aegiserp",
    name: "AegisERP",
    area: "Controlled tool use",
    title: "What should a model be allowed to change?",
    summary:
      "An inventory assistant can flag a shortage and draft a purchase. A person with the right permissions decides whether to place it.",
    product:
      "Find low stock, inspect a reorder quantity and confirm the purchase. Receiving the order is a separate decision. Only then does the stock count increase.",
    tech: "The optional model receives a question and a tool list. PowerShell validates the selected tool and reads tenant records locally. A draft expires after three minutes. Confirmation checks permissions and compares current records with the snapshot.",
    flow: [
      "Question",
      "Tool selection",
      "Role check",
      "Draft",
      "Human confirmation",
      "Revalidation",
      "Order write",
    ],
    test: "The local suite passed 24 checks, including revoked permissions, a stale draft and a repeated confirmation. Provider doubles exercise invalid responses. The checks measure controls, not model accuracy.",
    limit:
      "One process replaces a JSON file containing orders and stock. The audit chain is written separately, so an interrupted audit write can leave a gap. The order extension does not support PostgreSQL yet.",
    alt: "Local AegisERP operations screen filtering synthetic low-stock products",
  },
  {
    slug: "docflow",
    name: "DocFlow Logistics",
    area: "Document intelligence",
    title: "Can a reviewer trace a number back to the page?",
    summary:
      "I built a local review queue for freight documents. Each extracted value sits beside the line it came from.",
    product:
      "Upload a PDF or scan. Compare the original with extracted freight, tax and totals. Correct a value or reject the document. The original extraction stays available after review.",
    tech: "A FastAPI worker tries native text first and runs English OCR on pages without text. Rules and optional model output share the same checks for source lines, numbers and ambiguous values. Corrections are stored separately.",
    flow: [
      "Signature check",
      "SQLite queue",
      "Text or OCR",
      "Field validation",
      "Owner review",
      "Decision history",
    ],
    test: "Rules recovered 19 of 20 labeled values across nine synthetic documents, including two raster images. The missed origin was in a table with vertical separators. Every document still required review.",
    limit:
      "This small fixture set exercises failure handling. It gives little information about real scans. A quote can exist on the page and still belong to the wrong field. Live model extraction remains untested.",
    alt: "Synthetic freight invoice alongside source evidence and editable fields",
  },
  {
    slug: "rangarang",
    name: "Rangarang",
    area: "Booking concurrency",
    title: "Who gets the last seat?",
    summary:
      "I paired seat reservations with booking creation so two buyers competing for the same inventory cannot both take the last seat.",
    product:
      "Browse events, reserve a group ticket and present its QR code at admission. A waitlist lets people track sold-out events without reserving inventory.",
    tech: "The TypeScript API checks inventory inside a PostgreSQL transaction. Reading availability earlier in the browser would leave time for another buyer to take the seats.",
    flow: [
      "Sign in",
      "Lock event",
      "Check capacity",
      "Reserve seats",
      "Create booking",
      "Commit",
    ],
    test: "The project test report covers simultaneous last-seat requests, duplicate cancellation and a cancellation racing a check-in. It also checks that a ticket belongs to the person opening it.",
    limit:
      "A waitlist entry gives no guarantee of a seat. Returning buyers still compete through the same booking transaction.",
    live: "https://rangarangg.vercel.app/",
    alt: "Rangarang attendee sign-in screen",
  },
  {
    slug: "whatsapp-automation",
    name: "WhatsApp Automation",
    area: "Conversation workflows",
    title: "When should a conversation reach a person?",
    summary:
      "I connected WhatsApp support questions and order capture to a human handoff workflow.",
    product:
      "A customer can ask a routine question and continue in the same conversation when a person needs to step in.",
    tech: "The Node.js integration uses WhatsApp Business webhooks and Gemini. The design checks signed deliveries before processing a message and keeps conversation state across turns.",
    flow: [
      "Webhook",
      "Signature check",
      "Conversation context",
      "Reply or handoff",
    ],
    test: "The important failure case is a repeated delivery during escalation. Processing the same event twice could create duplicate work. My design tracks deliveries before routing a message.",
    limit:
      "This account draws on my project history. I have no public test run or delivery metrics to share. Client messages and screenshots stay private.",
  },
];
export type Project = (typeof projects)[number];
