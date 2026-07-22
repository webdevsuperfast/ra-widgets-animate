import { USAL } from "@ra-widgets-animate/rawa-usal-js";

document.addEventListener("DOMContentLoaded", function() {
  if (typeof rawa_usal === "undefined") {
    return;
  }
  if (!document.querySelector("[data-usal]")) {
    return;
  }
  window.USAL.config({
    defaults: {
      duration: parseInt(rawa_usal.duration),
      delay: parseInt(rawa_usal.delay),
      threshold: parseInt(rawa_usal.threshold),
      easing: rawa_usal.easing
    },
    observersDelay: 50,
    once: rawa_usal.once
  });
});
