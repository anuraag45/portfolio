# Anuraag Sharma · engineering portfolio

React, TypeScript and Vite. Use Node 24. Install with `npm ci`, then run `npm run dev -- --host 127.0.0.1`. Run `npm run lint` (strict TypeScript), `npm run build` and `npm run preview -- --host 127.0.0.1`.

During the production build, routes.mjs renders React to static HTML for each page. The browser script handles the chart, perspective buttons and printing without loading React.

Edit src/projects.ts for case studies, src/App.tsx for the study comparison, résumé and contact details, and src/archive.css for the design. Screens in public are public product views or synthetic demo sessions. The printable résumé intentionally omits the original private PDF. The original component library remains outside the active entry point.

For static hosting set $env:SITE_URL to the final HTTPS origin before building. This creates absolute Open Graph image URLs and sitemap.xml. Serve dist at the site root with directory indexes, 404.html on misses, short-lived HTML and immutable caching only for hashed assets. The Vite preview server renders the missing route client-side. Check HTTP 404 status on the final host.

Evidence sources include WebBench revision 80a21ac (docs/research/results.md and recorded experiments), DocFlow report.json, holdout-results.json and document-qa.json, AegisERP operations-report.json and the individual routing reports, the Rangarang test report and the prior portfolio and résumé for WhatsApp. The chart groups outcomes by count. It does not encode task order. Recheck the figures and privacy of new screenshots before release.
