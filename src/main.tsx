import { startGreeting } from "./greeting";
import "@fontsource-variable/ibm-plex-sans/index.css";
import "@fontsource/ibm-plex-mono/latin-400.css";
import "./archive.css";
import "./portfolio.css";
import { policies, notes, outcomePaths } from "./chart";

const root = document.getElementById("root")!;
const path = location.pathname.replace(/\/+$/, "");
if (import.meta.env.PROD) startGreeting(root.querySelector<HTMLVideoElement>(".greeting video"));
if (import.meta.env.DEV) {
  void Promise.all([
    import("react"),
    import("react-dom/client"),
    import("./App"),
    import("react-dom"),
  ]).then(([react, dom, mod, { flushSync }]) => {
    flushSync(() => dom.createRoot(root).render(react.createElement(mod.default, { path })));
    startDemos();
  });
} else if (root.dataset.route !== path && root.dataset.route !== "/404") {
  // Vite preview can fall back to the homepage for routes without a slash.
  const target = /^\/(?:work|research)(?:\/[^/]+)?$/.test(path) || path === "/save8";
  if (target && location.pathname !== path + "/")
    location.replace(path + "/" + location.search + location.hash);
  else
    root.querySelector("main")!.innerHTML =
      "<article><h1>Page not found</h1><a href='/'>Return to work</a></article>";
}

function showExample(button: HTMLButtonElement) {
  const gallery = button.closest(".gallery")!;
  gallery.querySelectorAll<HTMLButtonElement>("button[data-show]").forEach(el => {
    if (el.closest(".gallery") === gallery) el.setAttribute("aria-pressed", String(el === button));
  });
  gallery.querySelectorAll<HTMLElement>("[data-shot]").forEach(el => {
    if (el.closest(".gallery") === gallery) el.hidden = el.dataset.shot !== button.dataset.show;
  });
}

function cycleExamples(panel: HTMLElement, motion: MediaQueryList) {
  const toggle = panel.querySelector<HTMLButtonElement>(".cycleToggle")!;
  const choices = Array.from(panel.querySelectorAll<HTMLButtonElement>("[data-show]"));
  const content = panel.querySelector<HTMLElement>("[aria-live]")!;
  const label = toggle.parentElement!.getAttribute("aria-label")!.toLowerCase();
  const interval = panel.classList.contains("cashback") ? 9500 : 7000;
  let enabled = !motion.matches;
  let visible = false;
  let timer: number | undefined;
  toggle.hidden = false;
  panel.style.setProperty("--reading-time", interval + "ms");

  function schedule() {
    window.clearTimeout(timer);
    const running = enabled && visible && !document.hidden;
    panel.classList.toggle("cycling", enabled);
    toggle.setAttribute("aria-label", (enabled ? "Pause " : "Play ") + label);
    content.setAttribute("aria-live", enabled ? "off" : "polite");
    const ring = toggle.querySelector(".cycleTime")!;
    ring.classList.toggle("counting", running);
    if (!running) return;
    ring.getAnimations().forEach(animation => { animation.currentTime = 0; });
    timer = window.setTimeout(() => {
      const index = choices.findIndex(el => el.getAttribute("aria-pressed") === "true");
      showExample(choices[(index + 1) % choices.length]);
      schedule();
    }, interval);
  }
  function setEnabled(value: boolean) {
    enabled = value;
    schedule();
  }
  toggle.onclick = () => setEnabled(!enabled);
  for (const choice of choices) {
    choice.onfocus = choice.onclick = () => setEnabled(false);
  }
  motion.addEventListener("change", () => setEnabled(!motion.matches));
  document.addEventListener("visibilitychange", schedule);
  new IntersectionObserver(([entry]) => {
    visible = entry.intersectionRatio >= 0.4;
    schedule();
  }, { threshold: 0.4 }).observe(panel);
  schedule();
}

function startDemos() {
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  root.querySelectorAll<HTMLElement>(".experiment").forEach(panel => cycleExamples(panel, motion));
  const videos = root.querySelectorAll<HTMLVideoElement>(".demoLoop video, .walkthrough video");
  for (const video of videos) {
    video.defaultPlaybackRate = 1.15;
    video.playbackRate = video.defaultPlaybackRate;
    if (video.closest("dialog")) continue;
    video.muted = true;
    const preview = video.closest(".demoLoop");
    if (preview) {
      const control = preview.querySelector<HTMLButtonElement>("[data-toggle-demo]")!;
      const caption = preview.querySelector(".demoCaption span")!;
      const track = video.textTracks[0];
      // Render the VTT at body-text size, independent of the frame width.
      track.mode = "hidden";
      const update = () => {
        const cue = (track.activeCues?.[0] ?? track.cues?.[0]) as VTTCue | undefined;
        if (cue) caption.textContent = cue.text;
      };
      track.oncuechange = update;
      video.querySelector("track")!.onload = update;
      update();
      const sync = () => {
        preview.classList.toggle("playing", !video.paused);
        control.setAttribute("aria-label", (video.paused ? "Play " : "Pause ") + control.dataset.toggleDemo + " walkthrough");
      };
      video.onplaying = video.onpause = sync;
      control.onclick = () => {
        if (video.paused) void video.play().catch(sync);
        else video.pause();
      };
    }
    const applyPreference = () => {
      if (motion.matches) video.pause();
      else void video.play().catch(() => { /* Manual playback remains available. */ });
    };
    motion.addEventListener("change", applyPreference);
    applyPreference();
  }
}
if (import.meta.env.PROD) startDemos();

root.addEventListener("click", (event) => {
  const button = (event.target as Element).closest("button");
  if (!button) return;
  if (button.dataset.demo) {
    const dialog = document.getElementById("demo-" + button.dataset.demo) as HTMLDialogElement;
    const video = dialog.querySelector("video")!;
    const preview = button.querySelector("video")!;
    const resume = !preview.paused;
    preview.pause();
    dialog.showModal();
    video.muted = true;
    video.currentTime = preview.currentTime;
    dialog.onclose = () => {
      video.pause();
      preview.currentTime = video.currentTime;
      if (resume) void preview.play().catch(() => {});
    };
    void video.play().catch(() => { /* Native controls remain available. */ });
    return;
  }
  if (button.hasAttribute("data-save-cv")) {
    window.print();
    return;
  }
  button
    .closest(".switch")
    ?.querySelectorAll("button")
    .forEach((el) => el.setAttribute("aria-pressed", String(el === button)));
  if (button.dataset.show) {
    showExample(button);
    return;
  }
  if (button.dataset.policy !== undefined) {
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
