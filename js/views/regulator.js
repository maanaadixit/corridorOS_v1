/*
 * Regulator interface (pg 68–69): onboarding lives in public.js; dashboard is "coming soon".
 */
window.CO = window.CO || {};
CO.pages = CO.pages || {};

(function () {
  var ui = CO.ui;
  CO.pages.regulator = {
    dashboard: function () {
      return { crumbs: "Dashboard", body:
        '<div class="card center" style="padding:60px 30px;max-width:760px;margin:30px auto">' + ui.mark(64) +
        '<div class="eyebrow mt">Regulator workspace</div><h1 class="mt-s">Coming soon</h1>' +
        '<p class="muted" style="font-size:1.05rem">A reviewer workspace for national authorities and ethics committees depends on member states updating how they accept expanded-access submissions. We expect this to be a multi-year process, built together with authorities.</p>' +
        '<p class="muted">In the meantime, Corridor sends you complete, consistently structured packets through your existing channels.</p>' +
        '<a class="btn primary mt" href="#/contact">Talk to us about a pilot</a></div>' };
    }
  };
})();
