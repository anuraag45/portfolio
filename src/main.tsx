import "@fontsource-variable/manrope/index.css";
import "./archive.css";
import { policies, notes, outcomePaths } from "./chart";

const root = document.getElementById("root")!;
const path = location.pathname.replace(/\/+$/, "");
if (import.meta.env.DEV) {
  void Promise.all([
    import("react"),
    import("react-dom/client"),
    import("./App"),
  ]).then(([react, dom, mod]) => {
    dom.createRoot(root).render(react.createElement(mod.default, { path }));
  });
} else if (root.dataset.route !== path && root.dataset.route !== "/404") {
  // Vite preview can fall back to the homepage for routes without a slash.
  const target = Array.from(
    root.querySelectorAll<HTMLAnchorElement>("a[href]"),
  ).find((a) => a.pathname === path + "/" && a.origin === location.origin);
  if (target && path && location.pathname !== path + "/")
    location.replace(path + "/" + location.search + location.hash);
  else
    root.querySelector("main")!.innerHTML =
      "<article><h1>Page not found</h1><a href='/'>Return to work</a></article>";
}

root.addEventListener("click", (event) => {
  const button = (event.target as Element).closest("button");
  if (!button) return;
  if (button.hasAttribute("data-print")) {
    window.print();
    return;
  }
  button
    .closest(".switch")
    ?.querySelectorAll("button")
    .forEach((el) => el.setAttribute("aria-pressed", String(el === button)));
  if (button.dataset.view) {
    button
      .closest(".view")!
      .querySelectorAll<HTMLElement>("[data-panel]")
      .forEach((el) => {
        el.hidden = el.dataset.panel !== button.dataset.view;
      });
  } else if (button.dataset.policy !== undefined) {
    const i = Number(button.dataset.policy);
    const [label, total] = policies[i];
    const plot = button.closest(".plot")!;
    const svg = plot.querySelector("svg")!;
    const paths = svg.querySelectorAll("path");
    const { solved, missed } = outcomePaths(total);
    paths[0].setAttribute("d", solved);
    paths[1].setAttribute("d", missed);
    svg.setAttribute(
      "aria-label",
      label +
        " routing solved " +
        total +
        " of 240 synthetic tasks. Marks grouped by outcome.",
    );
    plot.querySelector("b")!.textContent = total + " solved";
    plot.querySelector(".miss")!.textContent = 240 - total + " missed";

    button.closest(".switch")!.nextElementSibling!.textContent = notes[i];
  }
});
