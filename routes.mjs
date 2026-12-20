import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { createServer } from "vite";
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { projects } from "./src/collection.ts";
const base = readFileSync("dist/index.html", "utf8");
const origin =
  process.env.SITE_URL?.replace(/\/$/, "") || "https://anuraaag.vercel.app";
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
    "Projects by Anuraag Sharma in AI evaluation, applied research and reliable backend infrastructure.",
  ],
  ["resume", "Résumé", "Education, experience and selected engineering work."],
  ["404", "Page not found", "Return to the engineering portfolio."],
  ...projects.map((p) => [
    "work/" + p.slug,
    p.name,
    p.summary,
    p.image || null,
  ]),
]) {
  const path = route ? "/" + route : "";
  const markup = renderToStaticMarkup(createElement(App, { path }));
  const html = base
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
    paths.push("/" + route + "/");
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
