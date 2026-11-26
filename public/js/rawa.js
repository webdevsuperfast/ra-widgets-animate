function configureUsal() {
  const settings = window.rawa_usal;
  const elements = document.querySelectorAll("[data-usal]");
  if (!settings || elements.length === 0) {
    return;
  }
  if (!window.USAL || typeof window.USAL.config !== "function") {
    return;
  }
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    elements.forEach((element) => element.removeAttribute("data-usal"));
    return;
  }
  window.USAL.config({
    defaults: {
      duration: Number(settings.duration),
      delay: Number(settings.delay),
      threshold: Number(settings.threshold),
      easing: settings.easing
    },
    observersDelay: 50,
    once: Boolean(settings.once)
  });
}
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", configureUsal, { capture: true, once: true });
} else {
  configureUsal();
}
