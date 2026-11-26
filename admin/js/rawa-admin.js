(function($) {
  function getDisplayState() {
    try {
      return window.localStorage.getItem("rawaDisplay");
    } catch (error) {
      return null;
    }
  }
  function saveDisplayState(visible) {
    try {
      window.localStorage.setItem("rawaDisplay", visible);
    } catch (error) {
      return false;
    }
    return true;
  }
  $(document).on(
    "click",
    ".rawa-toggle",
    function(event) {
      event.preventDefault();
      const $toggler = $(this);
      const $next = $toggler.next();
      const visible = !$next.is(":visible");
      $toggler.toggleClass("open", visible);
      $next.toggle(visible);
      $toggler.attr("aria-expanded", visible ? "true" : "false");
      saveDisplayState(visible);
    }
  );
  $(document).on(
    "widget-updated widget-added",
    function(event, widget) {
      const $toggler = $(widget).find(".rawa-toggle");
      const visible = getDisplayState() === "true";
      $toggler.toggleClass("open", visible);
      $toggler.next().toggle(visible);
      $toggler.attr("aria-expanded", visible ? "true" : "false");
    }
  );
})(jQuery);
