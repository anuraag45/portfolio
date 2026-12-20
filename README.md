# Anuraag Sharma · engineering portfolio

React, TypeScript and Vite. Use Node 24. Install with `npm ci`, then run `npm run dev -- --host 127.0.0.1`. Run `npm run lint` (strict TypeScript), `npm run build` and `npm run preview -- --host 127.0.0.1`.

During the production build, routes.mjs renders React to static HTML for each page. The browser script handles the evidence galleries, workflow controls, chart and printing.

Edit src/collection.ts for project order and case studies. It incorporates the four prior projects in src/projects.ts. The research views and résumé live in src/Evidence.tsx and src/Studies.tsx. Screens in public are published product views or synthetic demo sessions.

EvalForge evidence comes from revision f970725 and its docs reports. TracePilot evidence comes from revision f99a872. The timeline in src/incident.json is the Online Boutique metric series from app/demo/replays.json. Refresh the development checkpoint from the published failure analysis when new results are available.

For static hosting set $env:SITE_URL to the final HTTPS origin before building. This creates absolute Open Graph image URLs and sitemap.xml. Serve dist at the site root with directory indexes, 404.html on misses, short-lived HTML and immutable caching only for hashed assets. The Vite preview server renders the missing route client-side. Check HTTP 404 status on the final host.

Evidence sources include WebBench revision 80a21ac (docs/research/results.md and recorded experiments), DocFlow report.json, holdout-results.json and document-qa.json, AegisERP operations-report.json and the individual routing reports, and the prior portfolio and résumé for WhatsApp. The chart groups outcomes by count. It does not encode task order. Recheck the figures and privacy of new screenshots before release.
