import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { createServer } from "vite";
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { studies } from "./src/research.ts";
import { projects } from "./src/collection.ts";
const base = readFileSync("dist/index.html", "utf8");
const origin =
  process.env.SITE_URL?.replace(/\/$/, "") || "https://anuraaag.xyz";
const paths = ["/"];
const server = await createServer({
  server: { middlewareMode: true, hmr: false, watch: null },
  appType: "custom",
  optimizeDeps: { noDiscovery: true },
});
const { default: App } = await server.ssrLoadModule("/src/App.tsx");
await server.close();

for (const [route, title, description, slug] of [
  [
    "",
    "Anuraag Sharma | AI evaluation and backend engineering",
    "Anuraag Sharma builds LLM evaluation tools, applied AI products and transactional backends. Explore independent research on AI reliability and business decisions.",
  ],
  ["work", "Projects", "Ten engineering projects by Anuraag Sharma, with case studies, implementation details and test results."],
  ["research", "Independent research", "Explore Anuraag Sharma’s research on AI reliability, agent systems and B2B customer intelligence."],
  ["save8", "Save8 | AI engineering", "Anuraag Sharma’s experience in AI engineering and independent research on cashback eligibility."],
  ["404", "Page not found", "Return to the engineering portfolio."],
  ...studies.map((study) => ["research/" + study.slug, study.title, study.abstract]),
  ...projects.map((p) => [
    "work/" + p.slug,
    p.name,
    p.summary,
    p.image || null,
  ]),
]) {
  const path = route ? "/" + encodeURI(route) : "";
  const markup = renderToStaticMarkup(createElement(App, { path }));
  const unlisted = route === "save8";
  const html = base.replace("</head>", unlisted ? '<meta name="robots" content="noindex, nofollow"></head>' : "</head>")
    .replace(
      '<div id="root"></div>',
      () => '<div id="root" data-route="' + path + '">' + markup + "</div>",
    )
    .replaceAll(
      "Anuraag Sharma | AI evaluation and backend engineering",
      route ? title + " | Anuraag Sharma" : title,
    )
    .replace(/Explore Anuraag[^"]+/, description)
    .replace("/webbench.webp", origin + "/" + (slug || "portfolio.png"))
    .replace(
      "</head>",
      '<meta property="og:description" content="' +
        description +
        '"><link rel="canonical" href="' +
        origin +
        path +
        '/"><meta property="og:url" content="' +
        origin +
        path +
        '/"></head>',
    );
  if (route && route !== "404") {
    mkdirSync("dist/" + route, { recursive: true });
    if (!unlisted) paths.push("/" + route + "/");
  }
  writeFileSync(
    "dist/" +
      (route === "404"
        ? "404.html"
        : (route ? route + "/" : "") + "index.html"),
    html,
  );
}
if (origin)
  writeFileSync(
    "dist/sitemap.xml",
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
      paths.map((p) => "<url><loc>" + origin + p + "</loc></url>").join("") +
      "</urlset>",
  );
