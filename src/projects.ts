export const projects = [
  {
    slug: "webbench",
    name: "WebBench",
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
    title: "What should a model be allowed to change?",
    summary:
      "An inventory assistant can flag a shortage and draft a purchase. A person with the right permissions decides whether to place it.",
    product:
      "Find low stock, inspect a reorder quantity and confirm the purchase. Receiving the order is a separate decision. Only then does the stock count increase.",
    tech: "PowerShell validates the model’s tool choice. A draft expires after three minutes. Confirmation checks current access and compares records with the draft snapshot. Each write and its audit record commit together in PostgreSQL. A write failure rolls back both. Confirming a purchase leaves stock unchanged until receipt.",
    flow: [
      "Question",
      "Tool selection",
      "Role check",
      "Draft",
      "Human confirmation",
      "Revalidation",
      "PostgreSQL commit",
    ],
    test: "In my first 100 synthetic questions, the assistant chose the right route 65 times. It recognized just one of 17 low-stock questions. I separated current shortages from past movements and required a single product code for reorder drafts. On the original questions, the revised hybrid router recognized 12/17 shortages.",
    limit:
      "I ran 41 checks covering PostgreSQL transactions and application controls. Two competing sales left stock nonnegative, and a forced write failure rolled back the transaction. Serializing order writes protects the audit chain but limits throughput.",
    alt: "Local AegisERP operations screen filtering synthetic low-stock products",
  },
  {
    slug: "docflow",
    name: "DocFlow Logistics",
    title: "Can a reviewer trace a number back to the page?",
    summary:
      "My reconstructed freight review system reached 76.8% field F1 on 16 unseen synthetic documents.",
    product:
      "Upload a PDF or scan. Compare the original with extracted freight, tax and totals. Correct a value or reject the document. The original extraction stays available after review.",
    tech: "PostgreSQL stores the file and processing state. Redis delivers job IDs. A worker tries native text first and runs English OCR on pages without text. Rules and optional model output share the same checks for source lines, numbers and ambiguous values. Corrections are stored separately.",
    flow: [
      "Signature check",
      "PostgreSQL + Redis",
      "Text or OCR",
      "Field validation",
      "Authorized review",
      "Decision history",
    ],
    test: "The first model step failed on 56 of 120 synthetic documents. I narrowed its job to labeling fields and let the server copy the corresponding values. Reusing decisions for repeated labels reduced 500 rows to 22 local Qwen2.5 1.5B calls. No model steps failed on the rerun.",
    limit:
      "The 100% familiar-layout field F1 result used 120 synthetic documents with repeated layouts. On 16 independent documents, the combined pipeline scored 76.8% F1. One scan turned a weight of 15 t into 151. A reviewer needs to see the page, even when a value matches the OCR text.",
    alt: "Synthetic freight invoice alongside source evidence and editable fields",
  },

];
export type Project = (typeof projects)[number];
