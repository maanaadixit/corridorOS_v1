/*
 * Router + global event delegation.
 * Hash routes work from a plain file, Live Server, or GitHub Pages with no server config.
 *
 *   #/                         landing (public site)
 *   #/<public-page>/...        get-started, resources, compare, guides, news, glossary, about, contact, for/<role>, research, signin, signup, onboarding/<role>
 *   #/as/<role>                demo sign-in (patient | doctor | biotech | regulator)
 *   #/<role>/<page>/<args...>  signed-in workspace pages
 */
window.CO = window.CO || {};
CO.pages = CO.pages || {};

(function () {
  var ui = CO.ui, S = CO.store;
  var ROLES = ["patient", "doctor", "biotech", "regulator"];

  function parse() {
    var h = location.hash.replace(/^#\/?/, ""), q = {}, i = h.indexOf("?");
    if (i !== -1) { h.slice(i + 1).split("&").forEach(function (kv) { var p = kv.split("="); q[decodeURIComponent(p[0])] = decodeURIComponent(p[1] || ""); }); h = h.slice(0, i); }
    return { parts: h.split("/").filter(Boolean).map(decodeURIComponent), query: q };
  }

  CO.render = function () {
    var r = parse(), p = r.parts, app = document.getElementById("app");
    CO.route = { parts: p, query: r.query, role: null };
    var res;

    if (p[0] === "as" && ROLES.indexOf(p[1]) !== -1) { S.signIn(p[1]); location.replace("#/" + p[1] + "/dashboard"); return; }
    if (p[0] === "signout") { S.signOut(); location.replace("#/"); return; }
    if (p[0] === "reset") { S.reset(); CO.applyPrefs(); location.replace("#/"); ui.toast("Demo data restored"); return; }

    var oldMenu = document.querySelector(".compose-win"); if (oldMenu && !document.body.contains(oldMenu)) oldMenu.remove();

    if (ROLES.indexOf(p[0]) !== -1) {
      var role = p[0], page = p[1] || "dashboard", args = p.slice(2);
      CO.route.role = role; CO.route.page = page;
      if (!S.get().session || S.get().session.role !== role) S.signIn(role);
      if (page === "messages") res = { active: "messages", crumbs: "Messages", body: CO.views.messages(role, args[0], args[1]) };
      else if (page === "calendar") res = { active: "", crumbs: "Calendar", body: CO.views.calendar(role, args[0]) };
      else if (page === "settings") res = { active: "settings", crumbs: "Settings", body: CO.views.settings(role) };
      else {
        var mod = CO.pages[role], fn = mod[page] || mod.dashboard;
        res = fn.apply(null, args);
        if (typeof res === "string") res = { body: res };
        if (!res.active) res.active = mod[page] ? page : "dashboard";
      }
      app.innerHTML = ui.appShell(role, res.active, res.crumbs || "", res.body);
    } else {
      var pub = CO.pages.public, key = p[0] || "home";
      var fnp = pub[key] || pub.home;
      res = fnp.apply(null, p.slice(1));
      if (typeof res === "string") res = { body: res };
      app.innerHTML = res.bare ? res.body : ui.siteShell(res.active || key, res.body);
    }
    if (res && res.after) res.after();
    if (CO.afterMap && document.querySelector(".eumap-svg")) CO.afterMap();
    if (!r.query.keep) window.scrollTo(0, 0);
    document.title = "Corridor OS" + (res && res.title ? " · " + res.title : "");
  };

  // Navigate, re-rendering even when the hash is unchanged
  CO.go = function (hash) { if (location.hash === hash) CO.render(); else location.hash = hash; };

  // ---------- global delegation ----------
  document.addEventListener("click", function (e) {
    var el = e.target.closest("[data-act]");
    if (el) {
      var name = el.getAttribute("data-act");
      if (CO.act[name]) {
        if (el.tagName === "A" || (el.tagName === "BUTTON" && el.type !== "submit")) e.preventDefault();
        CO.act[name](el, e);
        return;
      }
    }
    var tr = e.target.closest("tr[data-href]");
    if (tr && !e.target.closest("a, button, input, select")) location.hash = tr.getAttribute("data-href");
  });
  document.addEventListener("submit", function (e) {
    var f = e.target.closest("form[data-form]");
    if (!f) return;
    e.preventDefault();
    var fn = CO.form[f.getAttribute("data-form")];
    if (fn) fn(f, e);
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") { ui.closeModal(); var w = document.querySelector(".compose-win"); if (w) w.remove(); CO.act["close-more"] && CO.act["close-more"](); }
  });

  window.addEventListener("hashchange", function () { ui.closeModal(); var w = document.querySelector(".compose-win"); if (w && !/messages/.test(location.hash)) w.remove(); CO.render(); });
  document.addEventListener("DOMContentLoaded", function () { CO.applyPrefs(); CO.render(); });
})();
