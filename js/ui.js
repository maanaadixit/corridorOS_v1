/*
 * Shared UI: helpers, icons, logo, site + app shells, modal, toast, settings, tour.
 * Interaction model: elements use data-act="name" (click) and forms use data-form="name" (submit).
 * Handlers live in CO.act and CO.form, registered by each view file.
 */
window.CO = window.CO || {};
CO.act = CO.act || {};
CO.form = CO.form || {};

(function () {
  var esc = function (s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; });
  };

  // ---------- Icons (stroke, 24px grid) ----------
  var P = {
    home: '<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/>',
    check: '<rect x="4" y="4" width="16" height="16" rx="3"/><path d="M8 12l3 3 5-6"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
    gear: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',
    cal: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/>',
    clip: '<rect x="6" y="4" width="12" height="17" rx="2"/><path d="M9 4h6v3H9zM9 12h6M9 16h4"/>',
    users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c1-3.5 3.6-5 6.5-5s5.5 1.5 6.5 5"/><circle cx="17" cy="9" r="2.5"/><path d="M17 14c2.3 0 4 1.2 4.7 4"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',
    flask: '<path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 1.8 3h10.4a2 2 0 0 0 1.8-3l-5-9V3"/><path d="M7.5 15h9"/>',
    box: '<path d="M3 7l9-4 9 4v10l-9 4-9-4z"/><path d="M3 7l9 4 9-4M12 11v10"/>',
    shield: '<path d="M12 3l8 3v6c0 4.5-3.4 8-8 9-4.6-1-8-4.5-8-9V6z"/><path d="M12 8v5M12 16h.01"/>',
    alert: '<path d="M12 3l10 18H2z"/><path d="M12 10v4M12 17h.01"/>',
    help: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.7.3-1 .9-1 1.6v.6M12 17h.01"/>',
    file: '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h6"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    x: '<path d="M6 6l12 12M18 6L6 18"/>',
    back: '<path d="M19 12H5M11 6l-6 6 6 6"/>',
    down: '<path d="M6 9l6 6 6-6"/>',
    upload: '<path d="M12 16V4M7 9l5-5 5 5"/><path d="M4 16v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3"/>',
    download: '<path d="M12 4v12M7 11l5 5 5-5"/><path d="M4 16v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3"/>',
    pen: '<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M14 6l4 4"/>',
    map: '<path d="M9 4L3 6v14l6-2 6 2 6-2V4l-6 2z"/><path d="M9 4v14M15 6v14"/>',
    book: '<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 19V5M8 7h7"/>',
    news: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 8h10M7 12h10M7 16h6"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.5 3 14.5 0 18M12 3c-3 3.5-3 14.5 0 18"/>',
    send: '<path d="M21 3L10 14"/><path d="M21 3l-7 18-4-7-7-4z"/>',
    more: '<circle cx="5" cy="12" r="1.6"/><circle cx="12" cy="12" r="1.6"/><circle cx="19" cy="12" r="1.6"/>',
    mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>',
    speaker: '<path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16 9a4 4 0 0 1 0 6M18.5 6.5a8 8 0 0 1 0 11"/>',
    logout: '<path d="M15 4h4v16h-4M10 8l-4 4 4 4M6 12h11"/>',
    heart: '<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>',
    steth: '<path d="M6 3v6a5 5 0 0 0 10 0V3"/><path d="M11 14v2a5 5 0 0 0 10 0v-2"/><circle cx="21" cy="12" r="2"/>',
    building: '<rect x="4" y="3" width="16" height="18" rx="1"/><path d="M9 7h2M13 7h2M9 11h2M13 11h2M9 15h2M13 15h2"/>',
    scale: '<path d="M12 3v18M5 21h14M6 7h12M6 7l-3 7h6zM18 7l-3 7h6z"/>',
    link: '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>',
    printer: '<path d="M6 9V3h12v6"/><rect x="3" y="9" width="18" height="8" rx="2"/><path d="M7 14h10v7H7z"/>',
    copy: '<rect x="8" y="8" width="13" height="13" rx="2"/><path d="M5 16H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h11a1 1 0 0 1 1 1v1"/>',
    refresh: '<path d="M20 11a8 8 0 1 0-2.3 5.7"/><path d="M20 4v7h-7"/>',
    swap: '<path d="M7 4L3 8l4 4"/><path d="M3 8h14M17 20l4-4-4-4"/><path d="M21 16H7"/>',
    stop: '<circle cx="12" cy="12" r="9"/><path d="M8 8l8 8"/>',
    flag: '<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>',
    chart: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>'
  };
  function icon(name, size) {
    return '<svg width="' + (size || 18) + '" height="' + (size || 18) + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (P[name] || "") + "</svg>";
  }

  // Corridor mark: receding doorways (a corridor in perspective)
  function mark(size) {
    var s = size || 28;
    return '<svg width="' + s + '" height="' + s + '" viewBox="0 0 32 32" aria-hidden="true">' +
      '<rect x="2" y="2" width="28" height="28" rx="8" fill="var(--c-700)"/>' +
      '<rect x="7" y="7" width="18" height="21" rx="5" fill="none" stroke="var(--c-200)" stroke-width="2"/>' +
      '<rect x="11.5" y="11.5" width="9" height="16.5" rx="3.2" fill="none" stroke="var(--c-300)" stroke-width="2"/>' +
      '<rect x="14.6" y="15.6" width="2.8" height="12.4" rx="1.4" fill="#ffffff"/></svg>';
  }
  function logo(href) {
    return '<a class="logo" href="' + (href || "#/") + '">' + mark(30) + "<span>Corridor</span><span class=\"os\">OS</span></a>";
  }

  // ---------- formatting ----------
  var MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  function fmtDate(iso, withYear) {
    if (!iso) return "—";
    var p = String(iso).slice(0, 10).split("-");
    if (p.length < 3) return esc(iso);
    var f = (CO.store && CO.store.get().prefs.dateFormat) || "dmy";
    var y = p[0], m = p[1], d = p[2];
    if (f === "mdy") return m + "/" + d + "/" + y;
    if (f === "ymd") return y + "/" + m + "/" + d;
    return d + "/" + m + "/" + y;
  }
  function niceDate(iso) {
    if (!iso) return "—";
    var d = new Date(iso + "T12:00:00");
    return ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"][d.getDay()] + " " + d.getDate() + " " + MONTHS[d.getMonth()];
  }
  function age(dob) {
    var d = new Date(dob), n = new Date(), a = n.getFullYear() - d.getFullYear();
    if (n < new Date(n.getFullYear(), d.getMonth(), d.getDate())) a--;
    return a;
  }
  function initials(name) { return String(name).replace(/^Dr\.\s*/, "").split(/\s+/).map(function (x) { return x[0]; }).join("").slice(0, 2).toUpperCase(); }
  function flag(code) { var c = CO.countryByCode(code); return c ? c.flag : ""; }
  function ctag(code) { var c = CO.countryByCode(code); return c ? '<span class="ctag">' + c.flag + " " + esc(c.name) + "</span>" : esc(code); }
  function badge(text, tone) { return '<span class="badge ' + (tone || "") + '">' + esc(text) + "</span>"; }
  function verifyTag(c) { return c.verification === "mapped" ? badge("Researched · forms mapped", "ok") : c.verification === "researched" ? badge("Researched · Nov 2026", "info") : badge("Draft · to verify", "warn"); }
  function bar(pct) { return '<div class="bar"><span style="width:' + Math.max(0, Math.min(100, pct)) + '%"></span></div>'; }

  function steps(labels, cur, dates) {
    return '<ol class="steps">' + labels.map(function (l, i) {
      return '<li class="' + (i < cur ? "done" : i === cur ? "cur" : "") + '"><span class="d"></span>' + esc(l) +
        (dates && dates[i] ? '<span class="sd">' + fmtDate(dates[i]) + "</span>" : "") + "</li>";
    }).join("") + "</ol>";
  }

  // ---------- Public site shell ----------
  function siteShell(active, body) {
    var navA = function (h, l, k) { return '<a href="' + h + '" class="' + (active === k ? "on" : "") + '">' + l + "</a>"; };
    return '<header class="site-header"><div class="inner">' + logo("#/") +
      '<nav class="site-nav">' +
        '<div class="navdrop"><button type="button">Who we serve ' + icon("down", 14) + '</button><div class="menu">' +
          '<a href="#/for/patients">Patients & families<span class="sub">Follow every step of access</span></a>' +
          '<a href="#/for/doctors">Doctors<span class="sub">Find, file and track requests</span></a>' +
          '<a href="#/for/biotech">Biotech & pharma<span class="sub">One EU-wide request inbox</span></a>' +
          '<a href="#/for/regulators">Regulators<span class="sub">Structured submissions (coming)</span></a></div></div>' +
        navA("#/resources", "Resources", "resources") + navA("#/research", "Research", "research") +
        navA("#/about", "About us", "about") + navA("#/contact", "Contact", "contact") +
      '</nav><div class="site-actions"><a class="btn ghost" href="#/signin">Sign in</a><a class="btn primary" href="#/get-started">Get started</a></div></div></header>' +
      '<main id="main">' + body + "</main>" +
      '<footer class="site-footer"><div class="inner">' +
        '<div>' + logo("#/") + '<p class="muted small mt">' + esc(CO.CONTENT.tagline) + "</p></div>" +
        '<div><h4>Who we serve</h4><a href="#/for/patients">Patients & families</a><a href="#/for/doctors">Doctors</a><a href="#/for/biotech">Biotech & pharma</a><a href="#/for/regulators">Regulators</a></div>' +
        '<div><h4>Resources</h4><a href="#/resources">EU map</a><a href="#/compare">Country comparison</a><a href="#/guides">Guides & templates</a><a href="#/glossary">Glossary</a><a href="#/news">News</a></div>' +
        '<div><h4>Company</h4><a href="#/about">About us</a><a href="#/research">Research</a><a href="#/contact">Contact</a><a href="#/signin">Sign in</a></div>' +
        '<div class="legal"><span>© 2026 Corridor OS · MVP demo</span><span>Not medical or regulatory advice. Country information comes from Corridor research (Nov 2026) and is being confirmed with national regulators. Demo patients, drugs and companies are fictional.</span></div>' +
      "</div></footer>";
  }

  // ---------- App shell (identical layout across every interface, pg 59) ----------
  var NAV = {
    patient: [["dashboard", "My dashboard", "home"], ["info", "My info / about me", "user"], ["tasks", "My tasks", "check"], ["messages", "Messages", "mail"], ["appointments", "Appointments", "cal"], ["settings", "Settings", "gear"]],
    doctor: [["dashboard", "Dashboard", "home"], ["profile", "My profile / info", "user"], ["requests", "Requests", "clip"], ["patients", "Patients", "users"], ["appointments", "Appointments", "cal"], ["messages", "Messages", "mail"], ["programs", "Program search", "search"], ["settings", "Settings", "gear"]],
    biotech: [["dashboard", "Dashboard", "home"], ["profile", "My profile", "user"], ["requests", "Requests", "clip"], ["programs", "Programs", "flask"], ["shipments", "Shipments", "box"], ["messages", "Messages", "mail"], ["team", "Team", "users"], ["safety", "Safety", "shield"], ["settings", "Settings", "gear"]],
    regulator: [["dashboard", "Dashboard", "home"], ["settings", "Settings", "gear"]]
  };
  var ROLE_LABEL = { patient: "Patient & family", doctor: "Physician", biotech: "Biotech", regulator: "Regulator" };

  function notifCount(role, key) {
    var S = CO.store, s = S.get(), me = s.users[role];
    if (key === "messages") return S.threadsFor(me).filter(function (t) { var m = t.messages[t.messages.length - 1]; return m && m.from !== me && !(s.seen[me + t.id] >= t.messages.length); }).length;
    if (role === "patient" && key === "tasks") return s.tasks.filter(function (t) { return !t.done; }).length;
    if (role === "patient" && key === "appointments") return s.appointments.filter(function (a) { return a.patientId === s.patientAccount.patientId && a.status === "upcoming"; }).length;
    if (role === "doctor" && key === "requests") return S.doctorRequests().filter(S.needsAction).length;
    if (role === "doctor" && key === "appointments") return s.appointments.filter(function (a) { return a.status === "requested"; }).length;
    if (role === "biotech" && key === "requests") return S.companyRequests().filter(function (r) { return r.stage === 1 && !r.closed; }).length;
    if (role === "biotech" && key === "safety") return s.safety.filter(function (x) { return x.flagged && x.status === "open"; }).length;
    if (role === "biotech" && key === "shipments") return s.shipments.filter(function (x) { return x.status === "due" || x.status === "permit"; }).length;
    return 0;
  }

  function appShell(role, active, crumbs, body) {
    var S = CO.store, s = S.get(), me = S.person(s.users[role]);
    var nav = NAV[role].map(function (n) {
      var c = notifCount(role, n[0]);
      return '<a class="side-item' + (n[0] === active ? " on" : "") + '" href="#/' + role + "/" + n[0] + '" data-tour="' + n[0] + '">' + icon(n[2]) + "<span>" + esc(n[1]) + "</span>" + (c ? '<span class="notif">' + c + "</span>" : "") + "</a>";
    }).join("");
    var today = new Date();
    return '<div class="app">' +
      '<aside class="sidebar">' + logo("#/" + role + "/dashboard") +
        '<div class="side-help"><button class="btn sm" data-act="tour">' + icon("help", 15) + ' Help</button><button class="btn sm" data-act="report-issue">' + icon("alert", 15) + " Report issue</button></div>" +
        '<div class="side-title">' + (role === "patient" ? "My dashboard" : esc(ROLE_LABEL[role])) + "</div>" +
        '<nav class="side-nav">' + nav + "</nav>" +
        '<div class="side-foot"><div class="me"><div class="avatar">' + initials(me.name) + '</div><div><div class="me-name">' + esc(me.name) + '</div><div class="me-sub">' + esc(me.role) + "</div></div></div></div>" +
      "</aside>" +
      '<div class="main">' +
        '<div class="demo-strip"><span>Demo workspace · fictional people, drugs and companies · country data from research, being confirmed</span><span>View as:' +
          ["patient", "doctor", "biotech", "regulator"].map(function (r) { return '<a class="' + (r === role ? "on" : "") + '" href="#/as/' + r + '">' + ROLE_LABEL[r] + "</a>"; }).join("") +
          '<a href="#/reset" title="Restore demo data">Reset</a></span></div>' +
        '<header class="topbar"><div class="crumbs">' + (crumbs || "") + "</div>" +
          (s.prefs.readAloud ? '<button class="iconbtn" data-act="read-aloud" title="Read this page aloud">' + icon("speaker", 17) + "</button>" : "") +
          '<a class="datetile" href="#/' + role + '/calendar" title="Open calendar" data-tour="calendar"><span>' + MONTHS[today.getMonth()] + "</span><b>" + today.getDate() + "</b></a>" +
          '<a class="btn sm" href="#/signout">' + icon("logout", 15) + " Log out</a></header>" +
        '<main class="content" id="main">' + body + "</main>" +
      "</div></div>";
  }

  function pageHead(title, sub, actions) {
    return '<div class="page-head"><div><h1>' + esc(title) + "</h1>" + (sub ? '<p class="sub">' + sub + "</p>" : "") + "</div>" +
      (actions ? '<div class="row">' + actions + "</div>" : "") + "</div>";
  }
  function backBtn(href, label) { return '<a class="btn sm" href="' + href + '">' + icon("back", 15) + " " + esc(label || "Back") + "</a>"; }

  // ---------- Modal ----------
  function modal(opts) {
    var root = document.getElementById("modal-root");
    root.innerHTML = '<div class="overlay" data-act="modal-bg"><div class="modal ' + (opts.size || "") + '" role="dialog" aria-modal="true">' +
      '<div class="modal-hd">' + (opts.icon ? icon(opts.icon, 20) : "") + "<h3>" + esc(opts.title) + '</h3><button class="iconbtn" data-act="close-modal" aria-label="Cancel">' + icon("x", 16) + "</button></div>" +
      (opts.form ? '<form data-form="' + opts.form + '"' + (opts.formData ? ' data-arg="' + esc(opts.formData) + '"' : "") + ">" : "") +
      '<div class="modal-bd">' + opts.body + "</div>" +
      (opts.footer !== false ? '<div class="modal-ft">' + (opts.footer || '<button type="button" class="btn" data-act="close-modal">Cancel</button>') + "</div>" : "") +
      (opts.form ? "</form>" : "") + "</div></div>";
    var first = root.querySelector("input, select, textarea");
    if (first && opts.autofocus !== false) setTimeout(function () { first.focus(); }, 30);
    if (opts.onOpen) opts.onOpen(root);
  }
  function closeModal() { document.getElementById("modal-root").innerHTML = ""; }

  function toast(msg) {
    var t = document.createElement("div"); t.className = "toast"; t.textContent = msg; document.body.appendChild(t);
    setTimeout(function () { t.classList.add("show"); }, 10);
    setTimeout(function () { t.classList.remove("show"); setTimeout(function () { t.remove(); }, 300); }, 2800);
  }
  function copy(text) {
    try { navigator.clipboard.writeText(text); } catch (e) { /* clipboard unavailable */ }
    toast("Copied to clipboard");
  }

  // ---------- Sortable tables ----------
  function sortTable(th) {
    var table = th.closest("table"), idx = Array.prototype.indexOf.call(th.parentNode.children, th);
    var dir = th.getAttribute("data-dir") === "asc" ? "desc" : "asc";
    table.querySelectorAll("th").forEach(function (x) { x.removeAttribute("data-dir"); var a = x.querySelector(".arrow"); if (a) a.textContent = "↕"; });
    th.setAttribute("data-dir", dir); th.querySelector(".arrow").textContent = dir === "asc" ? "↑" : "↓";
    var rows = Array.prototype.slice.call(table.tBodies[0].rows);
    rows.sort(function (a, b) {
      var x = a.cells[idx].getAttribute("data-sort") || a.cells[idx].textContent.trim();
      var y = b.cells[idx].getAttribute("data-sort") || b.cells[idx].textContent.trim();
      var nx = parseFloat(x), ny = parseFloat(y);
      var r = (!isNaN(nx) && !isNaN(ny) && /^[\d.\-]+$/.test(x) && /^[\d.\-]+$/.test(y)) ? nx - ny : x.localeCompare(y);
      return dir === "asc" ? r : -r;
    });
    rows.forEach(function (r) { table.tBodies[0].appendChild(r); });
  }
  function th(label, sortable) { return sortable === false ? "<th>" + esc(label) + "</th>" : '<th class="sortable" data-act="sort">' + esc(label) + '<span class="arrow">↕</span></th>'; }

  // ---------- Settings (pg 19) ----------
  CO.applyPrefs = function () {
    var p = CO.store.get().prefs, r = document.documentElement;
    r.setAttribute("data-theme", p.theme === "dark" ? "dark" : "light");
    r.style.setProperty("--text-scale", p.textScale);
    r.style.setProperty("--btn-scale", p.btnScale);
  };

  // ---------- Help tour (step-by-step walkthrough) ----------
  var TOUR = {
    patient: [["dashboard", "Your home base: where your request stands and what's next."], ["info", "Your details, who manages the profile, family access and security."], ["tasks", "Things the care team needs from you, in one checklist."], ["messages", "Write to the care team. Replies show up here."], ["appointments", "Upcoming and past visits, pre-visit forms, and requesting a new appointment."], ["calendar", "Tap the date to see everything on a calendar and sync it to your own."], ["settings", "Text size, button size, dark mode, read-aloud and voice-to-text."]],
    doctor: [["dashboard", "What needs you today, across every patient and request."], ["profile", "Fill this once. Corridor uses it to autofill every country's forms."], ["requests", "Every request, sortable, from drafts to closed."], ["patients", "Patient files: requests, appointments, forms and family access."], ["appointments", "Visits to book, requests from families, and visits that need notes."], ["programs", "Search programs by drug, condition, country and treatment type."], ["messages", "Secure threads with families, companies and colleagues."]],
    biotech: [["dashboard", "Your queue, team tasks and supply at a glance."], ["requests", "De-identified requests from every EU country."], ["programs", "Set criteria, countries, documents and follow-up for each program."], ["shipments", "Batches to ship, in transit, and import permits."], ["safety", "Flagged events and weekly outcome data."], ["team", "Who handles which countries (admin only)."]],
    regulator: [["dashboard", "The regulator workspace is coming soon."]]
  };
  function tour(role, i) {
    i = i || 0;
    document.querySelectorAll(".tour-hl").forEach(function (e) { e.classList.remove("tour-hl"); });
    var old = document.querySelector(".tour-pop"); if (old) old.remove();
    var steps = TOUR[role]; if (!steps || i >= steps.length) return;
    var el = document.querySelector('[data-tour="' + steps[i][0] + '"]');
    var pop = document.createElement("div"); pop.className = "tour-pop";
    pop.innerHTML = '<div class="eyebrow">Step ' + (i + 1) + " of " + steps.length + '</div><p class="mt-s">' + esc(steps[i][1]) + '</p><div class="row between"><button class="btn sm ghost" data-act="tour-end">Skip</button><button class="btn sm primary" data-act="tour-next" data-i="' + (i + 1) + '">' + (i + 1 === steps.length ? "Done" : "Next") + "</button></div>";
    document.body.appendChild(pop);
    if (el) {
      el.classList.add("tour-hl");
      var r = el.getBoundingClientRect();
      var left = r.right + 16; if (left + 330 > window.innerWidth) left = Math.max(16, r.left - 336);
      pop.style.top = Math.max(16, Math.min(window.innerHeight - 180, r.top)) + "px"; pop.style.left = left + "px";
    } else { pop.style.top = "120px"; pop.style.left = "50%"; pop.style.transform = "translateX(-50%)"; }
  }
  CO.act["tour"] = function () { tour(CO.route.role, 0); };
  CO.act["tour-next"] = function (el) { tour(CO.route.role, Number(el.getAttribute("data-i"))); };
  CO.act["tour-end"] = function () { tour(CO.route.role, 999); };

  CO.act["read-aloud"] = function () {
    if (!window.speechSynthesis) { toast("Read-aloud isn't supported in this browser"); return; }
    speechSynthesis.cancel();
    var text = (window.getSelection().toString() || document.getElementById("main").innerText).slice(0, 4000);
    speechSynthesis.speak(new SpeechSynthesisUtterance(text));
    toast("Reading aloud… click again to restart");
  };
  CO.act["mic"] = function (el) {
    var Rec = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!Rec) { toast("Voice-to-text isn't supported in this browser"); return; }
    var target = document.getElementById(el.getAttribute("data-target"));
    var rec = new Rec(); rec.lang = "en-GB"; el.classList.add("live");
    rec.onresult = function (e) { target.value += (target.value ? " " : "") + e.results[0][0].transcript; };
    rec.onend = function () { el.classList.remove("live"); };
    rec.start();
  };
  function micBtn(targetId) {
    return CO.store.get().prefs.voice ? '<button type="button" class="btn mic" data-act="mic" data-target="' + targetId + '" title="Voice to text">' + icon("mic", 16) + "</button>" : "";
  }

  CO.ui = { esc: esc, icon: icon, mark: mark, logo: logo, fmtDate: fmtDate, niceDate: niceDate, age: age, initials: initials, flag: flag, ctag: ctag,
    badge: badge, verifyTag: verifyTag, bar: bar, steps: steps, siteShell: siteShell, appShell: appShell, pageHead: pageHead, backBtn: backBtn,
    modal: modal, closeModal: closeModal, toast: toast, copy: copy, sortTable: sortTable, th: th, micBtn: micBtn, MONTHS: MONTHS, ROLE_LABEL: ROLE_LABEL };
})();
