document.addEventListener("DOMContentLoaded", function() {
  if (typeof rawa_usal === "undefined") {
    return;
  }
  if (!document.querySelector("[data-usal]")) {
    return;
  }
  var disable = rawa_usal.disable;
  var disableFn;
  switch (disable) {
    case "phone":
      disableFn = "phone";
      break;
    case "mobile":
      disableFn = "mobile";
      break;
    case "tablet":
      disableFn = "tablet";
      break;
    case "custom":
      disableFn = function() {
        return window.innerWidth < parseInt(rawa_usal.custom);
      };
      break;
    default:
      disableFn = false;
  }
  if (disableFn && (typeof disableFn === "function" ? disableFn() : disableFn)) {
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
