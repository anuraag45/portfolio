const greetingKey = "anuraag:last-greeting";
const cooldown = 10 * 60 * 1000;
const linkedInStart = 3.5;

export function startGreeting(video: HTMLVideoElement | null) {
  if (!video || matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const playFrom = (seconds: number) => {
    video.muted = true;
    video.currentTime = seconds;
    void video.play().catch(() => {
      // If autoplay is blocked, keep the still image and the links usable.
    });
  };

  // Only a fresh page visit can trigger the wave, never an in-page replay.
  video.addEventListener("ended", () => playFrom(linkedInStart));
  const start = () => {
    let last = 0;
    try {
      last = Number(localStorage.getItem(greetingKey));
    } catch {
      // Storage can be disabled in private browsing.
    }
    const age = Date.now() - last;
    if (last > 0 && age >= 0 && age < cooldown) {
      playFrom(linkedInStart);
      return;
    }
    video.addEventListener("playing", () => {
      try {
        localStorage.setItem(greetingKey, String(Date.now()));
      } catch {
        // The current visit will still skip the wave on replay.
      }
    }, { once: true });
    playFrom(0);
  };
  if (video.readyState >= 1) start();
  else video.addEventListener("loadedmetadata", start, { once: true });
}
