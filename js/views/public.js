/*
 * Public website (sketch pages 1–11, 20–24, 57, 67, 68).
 */
window.CO = window.CO || {};
CO.pages = CO.pages || {};

(function () {
  var ui = CO.ui, esc = ui.esc, icon = ui.icon, S = CO.store, C = CO.CONTENT;

  // ---------- illustrations ----------
  function heroArt() {
    return '<svg class="hero-art" viewBox="0 0 460 460" role="img" aria-label="Illustration: a corridor of doorways leading to a light">' +
      '<defs><linearGradient id="hg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--c-100)"/><stop offset="1" stop-color="var(--c-200)"/></linearGradient></defs>' +
      '<rect x="20" y="20" width="420" height="420" rx="48" fill="url(#hg)"/>' +
      '<rect x="70" y="70" width="320" height="370" rx="40" fill="none" stroke="var(--c-300)" stroke-width="3"/>' +
      '<rect x="120" y="120" width="220" height="320" rx="30" fill="none" stroke="var(--c-500)" stroke-width="3"/>' +
      '<rect x="168" y="168" width="124" height="272" rx="22" fill="none" stroke="var(--c-600)" stroke-width="3"/>' +
      '<rect x="205" y="210" width="50" height="230" rx="14" fill="var(--c-700)"/>' +
      '<rect x="216" y="228" width="28" height="212" rx="10" fill="#fff" opacity=".9"/>' +
      '<g font-family="-apple-system, Segoe UI, sans-serif" font-size="13" font-weight="600">' +
        '<rect x="28" y="96" width="176" height="44" rx="12" fill="var(--surface)" stroke="var(--line)"/><circle cx="50" cy="118" r="8" fill="var(--ok)"/><text x="66" y="123" fill="var(--ink)">Forms autofilled 31/31</text>' +
        '<rect x="268" y="214" width="170" height="44" rx="12" fill="var(--surface)" stroke="var(--line)"/><circle cx="290" cy="236" r="8" fill="var(--ok)"/><text x="306" y="241" fill="var(--ink)">Ethics approved</text>' +
        '<rect x="44" y="322" width="190" height="44" rx="12" fill="var(--surface)" stroke="var(--line)"/><circle cx="66" cy="344" r="8" fill="var(--c-500)"/><text x="82" y="349" fill="var(--ink)">Shipped · 2–8 °C</text>' +
      "</g></svg>";
  }
  function roleArt(kind) {
    var lines = {
      patients: [["Request approved", "ok"], ["Week 8 visit · Thu 09:00", "info"], ["Pre-visit form: 2 min", "warn"]],
      doctors: [["3 programs match", "ok"], ["Italy · Uso terapeutico", "info"], ["Ethics request: sign", "warn"]],
      biotech: [["New request · FR", "warn"], ["Eligibility 3/3 met", "ok"], ["Ship batch VB-2617", "info"]],
      regulators: [["Complete packet", "ok"], ["Structured fields", "info"], ["Coming soon", "warn"]]
    }[kind];
    return '<div class="card tint" style="padding:28px"><div class="stack">' + lines.map(function (l) {
      return '<div class="card flat row" style="padding:14px 16px"><span class="dot" style="background:var(--' + l[1] + ')"></span><strong>' + esc(l[0]) + "</strong></div>";
    }).join("") + "</div></div>";
  }

  // ---------- EU tile map ----------
  function tileMap(selected, act) {
    var M = CO.EU_MAP, hit = { MT: 9, LU: 7, CY: 0 };
    var nb = Object.keys(M.nb).map(function (k) { return '<path class="nb" d="' + M.nb[k] + '"/>'; }).join("");
    var eu = CO.COUNTRIES.map(function (c) {
      var t = CO.accessType(c), sel = selected.indexOf(c.code) !== -1;
      return '<g class="eu ' + t + (sel ? " sel" : "") + '" data-act="' + act + '" data-code="' + c.code + '" tabindex="0" role="button" aria-label="' + esc(c.name) + '">' +
        "<title>" + esc(c.name + " · " + CO.ACCESS_LABEL[t]) + '</title><path d="' + M.eu[c.code] + '"/>' + (hit[c.code] ? '<circle class="hit" r="' + hit[c.code] + '"/>' : "") + "</g>";
    }).join("");
    return '<div class="eumap-wrap"><svg class="eumap-svg" viewBox="0 0 ' + M.W + " " + M.H + '" role="group" aria-label="Map of EU member states">' +
      '<defs><pattern id="hatch" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="7" height="7" fill="var(--c-200)"/><rect width="3" height="7" fill="var(--c-300)"/></pattern></defs>' +
      nb + eu + '</svg><div class="map-hover" aria-hidden="true"></div></div>' +
      '<div class="legend"><span><i style="background:var(--c-700)"></i>Single + group</span><span><i style="background:var(--c-300)"></i>Single patient only</span><span><i style="background:repeating-linear-gradient(-45deg,var(--c-200),var(--c-200) 3px,var(--c-300) 3px,var(--c-300) 6px)"></i>Group programmes only</span><span><i style="background:var(--line);"></i>Outside the EU</span></div>';
  }
  // Place click targets for tiny countries and show the hovered country name
  CO.afterMap = function () {
    document.querySelectorAll(".eumap-svg g.eu").forEach(function (g) {
      var c = g.querySelector("circle.hit"); if (!c) return;
      var b = g.querySelector("path").getBBox(); c.setAttribute("cx", b.x + b.width / 2); c.setAttribute("cy", b.y + b.height / 2);
    });
    var box = document.querySelector(".map-hover"); if (!box) return;
    document.querySelectorAll(".eumap-svg g.eu").forEach(function (g) {
      g.addEventListener("mouseenter", function () { box.textContent = g.getAttribute("aria-label"); box.classList.add("on"); });
      g.addEventListener("mouseleave", function () { box.classList.remove("on"); });
      g.addEventListener("keydown", function (e) { if (e.key === "Enter") g.dispatchEvent(new MouseEvent("click", { bubbles: true })); });
    });
  };
  function countrySearch(act) {
    return '<form class="map-search" data-form="' + act + '"><input name="q" list="country-list" placeholder="Search for a country…" aria-label="Search for a country"><button class="btn">' + icon("search", 16) + "</button></form>" +
      '<datalist id="country-list">' + CO.COUNTRIES.map(function (c) { return '<option value="' + esc(c.name) + '">'; }).join("") + "</datalist>";
  }
  function findCountry(q) {
    q = String(q || "").trim().toLowerCase();
    return CO.COUNTRIES.find(function (c) { return c.name.toLowerCase() === q || c.code.toLowerCase() === q; }) ||
      CO.COUNTRIES.find(function (c) { return c.name.toLowerCase().indexOf(q) === 0; });
  }

  var pages = CO.pages.public = {};

  // pg 1 + pg 8 (landing, scroll down to About)
  pages.home = function () {
    return { active: "", body:
      '<section class="hero"><div>' +
        '<div class="eyebrow">Expanded access · compassionate use · EU-27</div>' +
        "<h1>" + esc(C.tagline) + "</h1>" +
        '<p class="lede">' + esc(C.mission) + "</p>" +
        '<div class="hero-cta"><a class="btn primary lg" href="#/get-started">Get started</a><a class="btn lg" href="#/resources">' + icon("map", 17) + " Explore the EU map</a></div>" +
      "</div>" + heroArt() + "</section>" +
      '<div class="scroll-cue"><a href="#" data-act="scroll" data-to="about-section" aria-label="Scroll to About us">' + icon("down", 20) + "</a></div>" +
      '<section class="section"><div class="eyebrow">How it works</div><h2 style="max-width:640px">One shared database of 27 national systems, and one workflow from first search to first dose.</h2>' +
        '<div class="grid3 mt">' +
          '<div class="feature"><div class="ic">' + icon("search", 22) + '</div><h3>Find</h3><p>Match a patient to open programs by diagnosis, genetics, age and country, and see which national route applies.</p></div>' +
          '<div class="feature"><div class="ic">' + icon("file", 22) + '</div><h3>File</h3><p>Doctors enter their details once. Corridor fills every country\'s paperwork and routes it to the company and the right approvers.</p></div>' +
          '<div class="feature"><div class="ic">' + icon("heart", 22) + '</div><h3>Follow</h3><p>Doctor, family and company see the same request move from approval to shipment to treatment, with messages and follow-ups built in.</p></div>' +
        "</div></section>" +
      '<section class="section band"><div class="in"><div class="eyebrow">Who we serve</div><h2>Built for everyone a request depends on</h2><div class="role-tiles mt">' +
        [["patients", "Patients & families", "Know what's happening and what's next.", "heart"], ["doctors", "Doctors", "File in minutes, not weeks.", "steth"], ["biotech", "Biotech & pharma", "One inbox for the whole EU.", "flask"], ["regulators", "Regulators", "Complete, structured packets.", "scale"]].map(function (x) {
          return '<a class="role-tile" href="#/for/' + x[0] + '"><span class="ic">' + icon(x[3], 24) + "</span><strong>" + x[1] + "</strong><span>" + x[2] + "</span></a>";
        }).join("") + "</div></div></section>" +
      '<section class="section" id="about-section">' + aboutBody() + "</section>" };
  };
  CO.act["scroll"] = function (el) { var t = document.getElementById(el.getAttribute("data-to")); if (t) t.scrollIntoView({ behavior: "smooth" }); };

  function aboutBody() {
    return '<div class="info-split"><div class="center"><div style="display:inline-flex;flex-direction:column;align-items:center;padding:46px 56px;border-radius:40px;background:var(--c-50);border:1px solid var(--line)">' + ui.mark(170) +
      '<div class="logo mt" style="font-size:2rem;justify-content:center"><span>Corridor</span><span class="os">OS</span></div></div></div>' +
      '<div class="blurb"><div class="eyebrow">About us</div><h2>Why Corridor exists</h2><p>' + esc(C.about.purpose) + "</p><h3>How we work</h3><p>" + esc(C.about.how) + "</p><h3>What we offer</h3>" +
      '<ul class="feats">' + C.about.services.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul></div></div>";
  }
  pages.about = function () { return { title: "About us", body: '<div class="page">' + aboutBody() + "</div>" }; };

  // pg 2: Get started: I am a…
  pages["get-started"] = function () {
    return { title: "Get started", active: "", body: '<div class="page narrow center"><div class="eyebrow">Get started</div><h1>I am a…</h1><p class="muted">Choose the option that fits you best. You can invite others later.</p>' +
      '<div class="role-tiles mt" style="grid-template-columns:repeat(2,1fr);text-align:left">' +
        [["patient", "Patient or caregiver", "Follow a request, appointments and messages for yourself or someone you care for.", "heart"],
         ["doctor", "Doctor", "Find programs, file requests in any EU country, and track treatment.", "steth"],
         ["biotech", "Biotech / pharma", "Receive, review and supply expanded-access requests.", "flask"],
         ["regulator", "Regulator / ethics committee", "Register interest in structured submissions.", "scale"]].map(function (x) {
          return '<a class="role-tile" href="#/signup?role=' + x[0] + '"><span class="ic">' + icon(x[3], 24) + "</span><strong>" + x[1] + "</strong><span>" + x[2] + "</span></a>";
        }).join("") + '</div><p class="mt small">Already have an account? <a href="#/signin">Sign in</a></p></div>' };
  };

  // pg 21–24: role info pages
  pages["for"] = function (kind) {
    var d = C.roles[kind] || C.roles.patients;
    var role = { patients: "patient", doctors: "doctor", biotech: "biotech", regulators: "regulator" }[kind] || "patient";
    return { title: d.title, active: "", body: '<div class="page"><div class="info-split"><div class="blurb"><div class="eyebrow">Who we serve</div><h1>' + esc(d.title) + "</h1><p>" + esc(d.blurb) + "</p>" +
      '<ul class="feats">' + d.features.map(function (f) { return "<li>" + esc(f) + "</li>"; }).join("") + "</ul>" +
      '<div class="row mt"><a class="btn primary lg" href="#/signup?role=' + role + '">Get started</a><a class="btn lg" href="#/as/' + role + '">See the demo workspace</a></div></div>' + roleArt(kind) + "</div></div>" };
  };

  // pg 3: Resources / tools
  pages.resources = function (code) {
    var c = CO.countryByCode(code || "IT");
    var t = CO.accessType(c);
    var tools = [["compare", "Country-by-country comparison", "Pick countries and compare routes side by side", "swap"], ["guides", "Guides & templates", "How-tos and fill-in templates", "book"], ["news", "News", "Corridor product and data updates", "news"], ["glossary", "Glossary", "Plain definitions, by category or country", "file"]];
    return { title: "Resources", body: '<div class="page"><div class="page-title"><div class="eyebrow">Resources & tools</div><h1>Expanded access across the EU</h1><p class="muted">Click any country to see its routes. Colours show which kinds of access each country offers.</p></div>' +
      '<div class="grid2"><div class="card">' + tileMap([c.code], "res-country") + countrySearch("res-search") + "</div>" +
      countryPanel(c) +
        '<div class="row mt"><a class="btn primary sm" href="#/compare/' + c.code + '">' + icon("swap", 15) + " Compare with other countries</a></div>" +
      "</div></div>" +
      '<div class="tool-btns mt">' + tools.map(function (x) { return '<a class="tool-btn" href="#/' + x[0] + '"><span class="ic">' + icon(x[3], 20) + "</span><div><strong>" + x[1] + "</strong><span>" + x[2] + "</span></div></a>"; }).join("") + "</div></div>" };
  };
  function formsList(c) {
    return (c.officialForms || []).map(function (f) {
      return '<div class="list-row small" style="align-items:flex-start"><span style="color:var(--c-600)">' + icon("file", 16) + '</span><div class="grow"><strong>' + esc(f.nameEn || f.name) + "</strong>" + (f.nameEn && f.nameEn !== f.name ? '<div class="muted xs">' + esc(f.name) + "</div>" : "") +
        '<div class="muted xs">' + esc([f.issuer, f.whoFills, f.type, f.lang, f.version].filter(Boolean).join(" · ")) + "</div>" + (f.notes ? '<div class="xs mt-s">' + esc(f.notes) + "</div>" : "") + "</div>" +
        (f.url ? '<a class="btn sm" href="' + esc(f.url) + '" target="_blank" rel="noopener">Source ↗</a>' : '<span class="badge">No link</span>') + "</div>";
    }).join("") || '<p class="muted small">No forms recorded yet.</p>';
  }
  CO.formsList = formsList;
  function countryPanel(c) {
    var t = CO.accessType(c);
    return '<div class="card"><div class="card-head"><h2 class="mb0">' + c.flag + " " + esc(c.name) + "</h2>" + ui.verifyTag(c) + "</div>" +
      '<p class="muted mb0">' + esc(c.regulator) + " · " + ui.badge(CO.ACCESS_LABEL[t], t === "na" ? "" : "info") + "</p>" +
      '<p class="mt-s"><strong>' + esc(c.programName) + "</strong></p>" +
      '<div class="stack mt-s">' + c.pathways.map(function (pw) { return '<div class="row small"><span class="badge ' + (pw.type === "Single patient" ? "info" : "") + '">' + esc(pw.type) + "</span>" + esc(pw.name) + "</div>"; }).join("") + "</div>" +
      '<dl class="dl mt small"><dt>Patient eligibility</dt><dd>' + esc(c.eligibility) + "</dd><dt>Doctor's role</dt><dd>" + esc(c.physicianRole) + "</dd><dt>Company's role</dt><dd>" + esc(c.companyRole) + "</dd><dt>Regulator's role</dt><dd>" + esc(c.regulatorRole) + "</dd>" +
        "<dt>Ethics committee</dt><dd><strong>" + esc(c.ethicsCommittee) + "</strong><br>" + esc(c.ethicsRole) + "</dd><dt>Cost</dt><dd>" + esc(c.cost) + "</dd><dt>Timeline</dt><dd>" + esc(c.typicalTimeline) + "</dd></dl>" +
      '<details class="mt"><summary>Official forms & sources (' + (c.officialForms || []).length + ")</summary>" + formsList(c) + "</details>";
  }
  CO.act["res-country"] = function (el) { location.hash = "#/resources/" + el.getAttribute("data-code") + "?keep=1"; };
  CO.form["res-search"] = function (f) { var c = findCountry(f.q.value); if (c) location.hash = "#/resources/" + c.code + "?keep=1"; else ui.toast("No EU country matches that search"); };

  // pg 4: Country comparison
  pages.compare = function (list) {
    var codes = (list || "IT,FR").split(",").filter(function (x) { return CO.countryByCode(x); }).slice(0, 4);
    var cs = codes.map(CO.countryByCode);
    var rows = [
      ["Regulator", function (c) { return esc(c.regulator); }],
      ["Programme", function (c) { return esc(c.programName); }],
      ["Access offered", function (c) { return esc(CO.ACCESS_LABEL[CO.accessType(c)]); }],
      ["Routes", function (c) { return c.pathways.map(function (p) { return "<div>" + esc(p.name) + ' <span class="muted xs">(' + esc(p.type) + ")</span></div>"; }).join(""); }],
      ["Patient eligibility", function (c) { return esc(c.eligibility); }],
      ["Doctor's role", function (c) { return esc(c.physicianRole); }],
      ["Company's role", function (c) { return esc(c.companyRole); }],
      ["Regulator's role", function (c) { return esc(c.regulatorRole); }],
      ["Ethics committee", function (c) { return "<strong>" + esc(c.ethicsCommittee) + "</strong><div class=\"small\">" + esc(c.ethicsRole) + "</div>"; }],
      ["Cost", function (c) { return esc(c.cost); }],
      ["Timeline", function (c) { return esc(c.typicalTimeline); }],
      ["Languages", function (c) { return esc(c.languages.join(", ")); }],
      ["Official forms", function (c) { return (c.officialForms || []).length + " recorded" + (c.forms.length ? " · autofill mapped" : ""); }],
      ["Data status", function (c) { return ui.verifyTag(c); }]
    ];

    return { title: "Country comparison", active: "resources", body: '<div class="page"><div class="row between page-title"><div><a class="small" href="#/resources">← Resources</a><h1 class="mt-s">Country-by-country comparison</h1><p class="muted mb0">Click countries on the map (up to 4) to add them to the table.</p></div></div>' +
      '<div class="split" style="grid-template-columns:minmax(0,380px) minmax(0,1fr)"><div class="card">' + tileMap(codes, "cmp-toggle") + countrySearch("cmp-search") + "</div>" +
      '<div class="card table-wrap">' + (cs.length ? '<table class="table compare-table"><thead><tr><th></th>' + cs.map(function (c) {
        return '<th><div class="row between">' + c.flag + " " + esc(c.name) + '<button class="iconbtn" style="width:26px;height:26px" data-act="cmp-remove" data-code="' + c.code + '" title="Remove from table">' + icon("x", 13) + "</button></div></th>";
      }).join("") + "</tr></thead><tbody>" + rows.map(function (r) { return "<tr><td>" + r[0] + "</td>" + cs.map(function (c) { return "<td>" + r[1](c) + "</td>"; }).join("") + "</tr>"; }).join("") + "</tbody></table>"
        : '<div class="empty">Click a country on the map to start comparing.</div>') + "</div></div></div>" };
  };
  function cmpSet(codes) { location.hash = "#/compare/" + (codes.join(",") || "-") + "?keep=1"; }
  function cmpCurrent() { return (CO.route.parts[1] || "").split(",").filter(function (x) { return CO.countryByCode(x); }); }
  CO.act["cmp-toggle"] = function (el) {
    var cur = cmpCurrent(), code = el.getAttribute("data-code"), i = cur.indexOf(code);
    if (i !== -1) cur.splice(i, 1); else { if (cur.length >= 4) { ui.toast("Compare up to 4 countries at a time"); return; } cur.push(code); }
    cmpSet(cur);
  };
  CO.act["cmp-remove"] = function (el) { cmpSet(cmpCurrent().filter(function (x) { return x !== el.getAttribute("data-code"); })); };
  CO.form["cmp-search"] = function (f) { var c = findCountry(f.q.value); if (!c) { ui.toast("No EU country matches that search"); return; } var cur = cmpCurrent(); if (cur.indexOf(c.code) === -1) { if (cur.length >= 4) { ui.toast("Compare up to 4 countries at a time"); return; } cur.push(c.code); } cmpSet(cur); };

  // pg 5: Guides & templates
  pages.guides = function () {
    var btn = function (x, kind) { return '<button class="tool-btn" style="width:100%;text-align:left;font:inherit;cursor:pointer" data-act="open-' + kind + '" data-id="' + x.id + '"><span class="ic">' + icon(kind === "guide" ? "book" : "file", 20) + "</span><div><strong>" + esc(x.title) + "</strong><span>" + (kind === "guide" ? x.mins + " min read" : "Fill-in template · copy or download") + "</span></div></button>"; };
    return { title: "Guides & templates", active: "resources", body: '<div class="page"><a class="small" href="#/resources">← Resources</a><h1 class="mt-s">Guides & templates</h1><p class="muted">Practical help for each step. Templates use [brackets] for the parts Corridor autofills.</p>' +
      '<div class="grid2 mt"><div><h3>Guides</h3><div class="stack">' + C.guides.map(function (g) { return btn(g, "guide"); }).join("") + "</div></div>" +
      '<div><h3>Templates</h3><div class="stack">' + C.templates.map(function (t) { return btn(t, "template"); }).join("") + "</div></div></div></div>" };
  };
  CO.act["open-guide"] = function (el) {
    var g = C.guides.find(function (x) { return x.id === el.getAttribute("data-id"); });
    ui.modal({ title: g.title, icon: "book", body: '<p style="font-size:1.05rem;line-height:1.7">' + esc(g.body) + '</p><p class="muted small mb0">General information, not legal or medical advice. Check the country page for specifics.</p>', footer: '<button class="btn primary" data-act="close-modal">Done</button>' });
  };
  CO.act["open-template"] = function (el) {
    var t = C.templates.find(function (x) { return x.id === el.getAttribute("data-id"); });
    ui.modal({ title: t.title, icon: "file", size: "wide", body: '<pre id="tpl-text" style="white-space:pre-wrap;font:.95rem/1.6 var(--sans);background:var(--surface-2);border:1px solid var(--line);border-radius:10px;padding:18px;margin:0">' + esc(t.body) + "</pre>",
      footer: '<button class="btn" data-act="dl-template" data-id="' + t.id + '">' + icon("download", 15) + ' Download .txt</button><button class="btn primary" data-act="copy" data-text="' + esc(t.body) + '">' + icon("copy", 15) + " Copy</button>" });
  };
  CO.act["dl-template"] = function (el) {
    var t = C.templates.find(function (x) { return x.id === el.getAttribute("data-id"); });
    var a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([t.body], { type: "text/plain" })); a.download = t.title.replace(/\W+/g, "-").toLowerCase() + ".txt"; a.click();
  };

  // pg 6: News
  pages.news = function () {
    return { title: "News", active: "resources", body: '<div class="page narrow"><a class="small" href="#/resources">← Resources</a><h1 class="mt-s">News & updates</h1><p class="muted">Corridor product and data updates.</p>' +
      C.news.map(function (n) {
        return '<button class="article" data-act="open-news" data-id="' + n.id + '"><span class="thumb">' + icon(n.tag === "Data" ? "globe" : n.tag === "Tools" ? "swap" : n.tag === "Research" ? "users" : "news", 26) + '</span><div><div class="row">' + ui.badge(n.tag, "info") + '<span class="muted small">' + ui.fmtDate(n.date) + "</span></div><h3 class=\"mt-s mb0\">" + esc(n.title) + '</h3><p class="muted small mb0">' + esc(n.body.slice(0, 120)) + "…</p></div></button>";
      }).join("") + "</div>" };
  };
  CO.act["open-news"] = function (el) {
    var n = C.news.find(function (x) { return x.id === el.getAttribute("data-id"); });
    ui.modal({ title: n.title, icon: "news", body: '<p class="muted small">' + ui.fmtDate(n.date) + " · " + esc(n.tag) + '</p><p style="font-size:1.05rem;line-height:1.7">' + esc(n.body) + "</p>", footer: '<button class="btn primary" data-act="close-modal">Close</button>' });
  };

  // pg 7: Glossary
  pages.glossary = function () {
    var sort = CO.route.query.sort || "az", q = (CO.route.query.q || "").toLowerCase();
    var items = C.glossary.filter(function (g) { return !q || (g.term + " " + g.def).toLowerCase().indexOf(q) !== -1; })
      .slice().sort(function (a, b) { return a.term.localeCompare(b.term); });
    var groups = {};
    items.forEach(function (g) { var k = sort === "cat" ? g.cat : sort === "country" ? g.country : g.term[0].toUpperCase(); (groups[k] = groups[k] || []).push(g); });
    return { title: "Glossary", active: "resources", body: '<div class="page narrow"><a class="small" href="#/resources">← Resources</a><div class="row between mt-s"><h1 class="mb0">Glossary</h1>' +
      '<div class="row"><input id="gl-q" placeholder="Search terms…" value="' + esc(CO.route.query.q || "") + '" style="width:200px"><label class="check" style="font-weight:600">Sort by <select id="gl-sort" style="width:auto"><option value="az"' + (sort === "az" ? " selected" : "") + '>A–Z</option><option value="cat"' + (sort === "cat" ? " selected" : "") + '>Category / type</option><option value="country"' + (sort === "country" ? " selected" : "") + ">Country</option></select></label></div></div>" +
      Object.keys(groups).sort().map(function (k) { return '<h4 class="mt">' + esc(k) + "</h4><dl>" + groups[k].map(function (g) { return '<div class="gloss-row"><dt>' + esc(g.term) + '<div class="muted xs" style="font-weight:500">' + esc(g.cat) + " · " + esc(g.country) + "</div></dt><dd>" + esc(g.def) + "</dd></div>"; }).join("") + "</dl>"; }).join("") +
      (items.length ? "" : '<p class="empty">No terms match.</p>') + "</div>",
      after: function () {
        var go = function () { location.hash = "#/glossary?keep=1&sort=" + document.getElementById("gl-sort").value + "&q=" + encodeURIComponent(document.getElementById("gl-q").value); };
        document.getElementById("gl-sort").addEventListener("change", go);
        document.getElementById("gl-q").addEventListener("change", go);
      } };
  };

  // pg 20: Contact
  pages.contact = function () {
    var k = C.contact;
    var v = function (x) { return /^\[/.test(x) ? '<span class="placeholder">' + esc(x) + "</span>" : esc(x); };
    return { title: "Contact", body: '<div class="page"><div class="grid2"><div><div class="eyebrow">Contact us</div><h1>Talk to the Corridor team</h1><p class="muted">Questions, partnerships, or a country we should map next.</p>' +
      '<dl class="dl mt" style="grid-template-columns:120px 1fr"><dt>Email</dt><dd>' + v(k.email) + "</dd><dt>Phone</dt><dd>" + v(k.phone) + "</dd><dt>Location</dt><dd>" + v(k.address) + "</dd><dt>Fax</dt><dd>" + v(k.fax) + "</dd></dl></div>" +
      '<form class="card stack" data-form="contact"><h3>Send us a message</h3><label>Name<input name="name" required></label><label>Email<input type="email" name="email" required></label><label>Message<textarea name="message" rows="5" required></textarea></label><button class="btn primary">' + icon("send", 15) + " Send</button></form></div></div>" };
  };
  CO.form["contact"] = function (f) { S.get().issues.push({ role: "public", topic: "Contact form", text: f.message.value, from: f.email.value, date: CO.D(0) }); S.save(); f.reset(); ui.toast("Thanks! We'll get back to you by email."); };

  // pg 67: Research
  pages.research = function () {
    return { title: "Research", body: '<div class="page narrow center"><div class="eyebrow">Research</div><h1>The expanded-access outcomes database</h1>' +
      '<p class="muted" style="font-size:1.08rem">Every request on Corridor generates structured, de-identified data: which routes were used, how long each step took, and what happened to patients. We are building a research database from it, with privacy safeguards designed for health data under GDPR, so researchers, regulators and patient groups can learn what makes access work.</p>' +
      '<div class="card tint mt"><h2>Coming soon</h2><p class="muted mb0">Want early access for your research group? <a href="#/contact">Contact us</a>.</p></div></div>' };
  };

  // pg 9: Sign in
  pages.signin = function () {
    var demo = [["patient", "Patient / caregiver", "Sofia Conti"], ["doctor", "Doctor", "Dr. Elena Ferri"], ["biotech", "Biotech", "Lukas Brandt"], ["regulator", "Regulator", "Coming soon"]];
    return { title: "Sign in", body: '<div class="auth-wrap"><div class="auth-card"><h1>Sign in</h1>' +
      '<form class="stack" data-form="signin"><label>Email<input type="email" name="email" required placeholder="you@hospital.eu"></label><label>Password<input type="password" name="password" required></label><button class="btn primary wide">Sign in</button></form>' +
      '<p class="center small mt">New? <a href="#/signup">Make an account</a></p>' +
      '<div class="or"><span>or open a demo workspace</span></div><div class="demo-accts">' + demo.map(function (d) { return '<a class="btn" href="#/as/' + d[0] + '" style="flex-direction:column;gap:2px;white-space:normal"><strong>' + d[1] + '</strong><span class="muted xs">' + d[2] + "</span></a>"; }).join("") + "</div></div></div>" };
  };
  CO.form["signin"] = function (f) {
    var s = S.get(), email = f.email.value.trim().toLowerCase();
    var map = {}; Object.keys(s.users).forEach(function (r) { map[S.person(s.users[r]).email] = r; });
    if (map[email]) { location.hash = "#/as/" + map[email]; return; }
    ui.toast("No account with that email in this demo. Use a demo workspace below, or make an account.");
  };

  // pg 10: Sign up
  pages.signup = function () {
    var role = CO.route.query.role || "";
    var opt = function (v, l) { return '<option value="' + v + '"' + (role === v ? " selected" : "") + ">" + l + "</option>"; };
    return { title: "Create account", body: '<div class="auth-wrap"><div class="auth-card"><h1>Create your account</h1><p class="muted">Takes about two minutes.</p>' +
      '<form class="stack" data-form="signup"><label>Email <span class="req">*</span><input type="email" name="email" required></label>' +
      '<label>Password <span class="req">*</span><input type="password" name="password" minlength="8" required><span class="field-hint">At least 8 characters</span></label>' +
      '<label>Confirm password <span class="req">*</span><input type="password" name="confirm" required></label>' +
      '<label>Role <span class="req">*</span><select name="role" required><option value="">Choose…</option>' + opt("patient", "Patient / caregiver") + opt("doctor", "Doctor") + opt("biotech", "Biotech / pharma") + opt("regulator", "Regulatory authority") + "</select></label>" +
      '<button class="btn primary wide">Create account</button></form><p class="center small mt">Already registered? <a href="#/signin">Sign in</a></p></div></div>' };
  };
  CO.form["signup"] = function (f) {
    if (f.password.value !== f.confirm.value) { ui.toast("Passwords don't match"); f.confirm.focus(); return; }
    CO.pendingEmail = f.email.value;
    location.hash = "#/onboarding/" + f.role.value;
  };

  // pg 11, 25–26, 57, 68: Onboarding (form changes with the role dropdown)
  pages.onboarding = function (role, step) {
    role = role || "patient";
    var roleSel = '<label>Role <span class="req">*</span><select id="ob-role">' + [["patient", "Patient / caregiver"], ["doctor", "Doctor"], ["biotech", "Biotech / pharma"], ["regulator", "Regulatory authority"]].map(function (o) { return '<option value="' + o[0] + '"' + (o[0] === role ? " selected" : "") + ">" + o[1] + "</option>"; }).join("") + "</select></label>";
    var countryOpts = '<option value="">Choose…</option>' + CO.COUNTRIES.map(function (c) { return '<option value="' + c.code + '">' + esc(c.name) + "</option>"; }).join("");
    var nameRow = '<div class="form-grid three"><label>First name <span class="req">*</span><input name="first" required></label><label>Middle name<input name="middle"><span class="check xs" style="font-weight:500"><input type="checkbox" data-act="na-middle"> N/A</span></label><label>Last name <span class="req">*</span><input name="last" required></label></div>';
    var body;
    if (role === "patient") {
      body = '<h1>Tell us about you</h1><p class="muted">Step 1 of 1 · you can change these later in My info.</p><form class="stack" data-form="ob-patient">' + roleSel + nameRow +
        '<div class="form-grid"><label>Suffix<input name="suffix" placeholder="e.g. Jr."></label><label>I am the…<select name="relationship"><option>Patient</option><option>Caregiver</option><option>Parent</option><option>Legal guardian</option></select></label>' +
        '<label>Country <span class="req">*</span><select name="country" required>' + countryOpts + '</select></label><label>Language preference <span class="req">*</span><select name="language" required><option>English</option><option>Italiano</option><option>Français</option><option>Deutsch</option><option>Español</option><option>Other</option></select></label></div>' +
        '<label class="check"><input type="checkbox" name="terms" required> I agree to the terms of use and privacy policy <span class="req">*</span></label><label class="check"><input type="checkbox" name="marketing"> Send me occasional product updates (optional)</label>' +
        '<div class="row end"><button class="btn primary">Next →</button></div></form>';
    } else if (role === "doctor" && step !== "2") {
      body = '<h1>Doctor onboarding</h1><p class="muted">Step 1 of 2 · basic intake. These fill your profile and every form Corridor prepares for you.</p><form class="stack" data-form="ob-doctor1">' + roleSel + nameRow +
        '<div class="form-grid"><label>Medical licence (upload)<input type="file" name="license" accept=".pdf,.jpg,.png"></label><label>Licence number<input name="licenseNumber"></label>' +
        '<label>Hospital / medical practice <span class="req">*</span><input name="institution" required></label><label>Hospital type<select name="hospitalType"><option>University hospital</option><option>Public hospital</option><option>Private hospital</option><option>Specialist centre</option><option>Private practice</option></select></label>' +
        '<label>Specialty <span class="req">*</span><input name="specialty" required></label><label>Subspecialty<input name="subspecialty"></label>' +
        '<label>Country <span class="req">*</span><select name="country" required>' + countryOpts + '</select></label>' +
        '<label>Who handles paperwork?<select name="paperwork" id="ob-paper"><option>Me</option><option>Pharmacist</option><option>Research coordinator</option><option>Varies</option><option>Other</option></select></label>' +
        '<label class="span2">If someone else, who?<div class="row"><input name="delegate" class="grow" placeholder="Name and email"><button type="button" class="btn" data-act="copy" data-text="https://corridor.example/invite/dr-delegate">' + icon("link", 15) + " Invite link</button></div></label></div>" +
        '<label class="check"><input type="checkbox" required> I agree to the terms of use and privacy policy <span class="req">*</span></label><div class="row end"><button class="btn primary">Next →</button></div></form>';
    } else if (role === "doctor") {
      body = '<h1>Your experience with expanded access</h1><p class="muted">Step 2 of 2 · helps us shape Corridor around real workflows. All optional.</p><form class="stack" data-form="ob-doctor2">' +
        '<div><div class="small" style="font-weight:600;color:var(--ink-2)">Have you submitted an unapproved-drug request before?</div><div class="checks inline mt-s"><label class="check"><input type="radio" name="before" value="never"> Never</label><label class="check"><input type="radio" name="before" value="1-2"> 1–2 times</label><label class="check"><input type="radio" name="before" value="often"> Often</label></div></div>' +
        '<label>If regularly, how many per year?<input type="number" name="perYear" min="0" style="max-width:160px"></label>' +
        '<div><div class="small" style="font-weight:600;color:var(--ink-2)">Which routes have you used?</div><div class="checks inline mt-s">' + ["Named patient", "Company program", "Early access", "Not sure"].map(function (x) { return '<label class="check"><input type="checkbox" name="routes" value="' + x + '"> ' + x + "</label>"; }).join("") + "</div></div>" +
        '<div class="form-grid"><label>Last request: started<input type="date" name="start"></label><label>Last request: finished<input type="date" name="finish"></label></div>' +
        '<div><div class="small" style="font-weight:600;color:var(--ink-2)">What\'s hardest? (pick all that apply)</div><div class="checks inline mt-s">' + ["Finding which program exists", "Knowing the national rules", "Paperwork", "Getting company agreement", "Ethics committee timing", "Shipping / import", "Follow-up reporting"].map(function (x) { return '<label class="check"><input type="checkbox" name="hardest" value="' + x + '"> ' + x + "</label>"; }).join("") + "</div></div>" +
        '<label>Have you ever given up on a request? Why?<textarea name="gaveUp" rows="2"></textarea></label>' +
        '<label>Tools you use for expanded access today<div class="row"><input name="tools" class="grow" placeholder="e.g. email, spreadsheets, company portals"><button type="button" class="btn" data-act="add-tool">' + icon("plus", 15) + "</button></div></label>" +
        '<label class="check"><input type="checkbox" name="call"> I\'m open to a 15-minute call to help shape Corridor OS</label><div class="row between"><a class="btn" href="#/onboarding/doctor">← Back</a><button class="btn primary">Finish →</button></div></form>';
    } else if (role === "biotech") {
      body = '<h1>Biotech company onboarding</h1><p class="muted">Filled out by your company admin. <span class="placeholder">Draft questions: replace with your own</span></p><form class="stack" data-form="ob-biotech">' + roleSel +
        '<div class="form-grid"><label>Company name <span class="req">*</span><input name="company" required></label><label>Headquarters country<select name="country">' + countryOpts + '</select></label>' +
        '<label>Your name <span class="req">*</span><input name="name" required></label><label>Your role<input name="role" placeholder="e.g. Head of Medical Affairs"></label>' +
        '<label>Investigational products with expanded access<input type="number" name="products" min="0"></label><label>Requests received per month (approx.)<input type="number" name="perMonth" min="0"></label>' +
        '<label class="span2">How do requests reach you today?<select name="intake"><option>Medical information inbox</option><option>Vendor / distributor</option><option>Own portal</option><option>Mixed</option></select></label></div>' +
        '<label class="check"><input type="checkbox" required> I am authorised to register this company and agree to the terms <span class="req">*</span></label><div class="row end"><button class="btn primary">Next →</button></div></form>';
    } else {
      body = '<h1>Regulatory authority onboarding</h1><p class="muted"><span class="placeholder">Draft questions: replace with your own</span></p><form class="stack" data-form="ob-regulator">' + roleSel +
        '<div class="form-grid"><label>Authority / committee name <span class="req">*</span><input name="org" required></label><label>Country<select name="country">' + countryOpts + '</select></label>' +
        '<label>Your name<input name="name"></label><label>Your role<input name="role"></label>' +
        '<label>Expanded-access submissions reviewed per year<input type="number" name="perYear" min="0"></label><label>How do submissions arrive today?<select><option>Email</option><option>Post</option><option>National portal</option><option>Mixed</option></select></label></div>' +
        '<label class="check"><input type="checkbox" name="pilot"> We\'re interested in piloting structured submissions</label><div class="row end"><button class="btn primary">Next →</button></div></form>';
    }
    return { title: "Onboarding", active: "", body: '<div class="auth-wrap"><div class="auth-card wide">' + body + "</div></div>",
      after: function () { var sel = document.getElementById("ob-role"); if (sel) sel.addEventListener("change", function () { location.hash = "#/onboarding/" + sel.value; }); } };
  };
  CO.act["na-middle"] = function (el) { var i = el.closest("label").querySelector("input[name=middle]"); i.disabled = el.checked; if (el.checked) i.value = ""; };
  CO.act["add-tool"] = function (el) { var i = el.parentNode.querySelector("input"); if (i.value) { ui.toast("Added: " + i.value); i.value = ""; } };
  CO.form["ob-patient"] = function (f) {
    var a = S.get().patientAccount;
    a.first = f.first.value; a.middle = f.middle.value; a.last = f.last.value; a.suffix = f.suffix.value; a.relationship = f.relationship.value; a.country = f.country.value; a.language = f.language.value;
    if (CO.pendingEmail) a.email = CO.pendingEmail;
    S.get().people.sofia.name = a.first + " " + a.last; S.save(); location.hash = "#/as/patient";
  };
  CO.form["ob-doctor1"] = function (f) {
    var ph = S.get().physician;
    ["first", "middle", "last", "licenseNumber", "institution", "hospitalType", "specialty", "subspecialty", "country", "paperwork", "delegate"].forEach(function (k) { if (f[k] && f[k].value) ph[k] = f[k].value; });
    if (f.license.files[0]) ph.licenseFile = f.license.files[0].name;
    if (CO.pendingEmail) ph.email = CO.pendingEmail;
    S.get().people.ferri.name = "Dr. " + ph.first + " " + ph.last; S.save(); location.hash = "#/onboarding/doctor/2";
  };
  CO.form["ob-doctor2"] = function (f) {
    var fd = new FormData(f), out = {};
    fd.forEach(function (v, k) { if (out[k]) out[k] = [].concat(out[k], v); else out[k] = v; });
    S.get().doctorSurvey = out; S.save(); location.hash = "#/as/doctor";
  };
  CO.form["ob-biotech"] = function (f) { if (f.name.value) S.get().people.lukas.name = f.name.value; S.save(); location.hash = "#/as/biotech"; };
  CO.form["ob-regulator"] = function () { location.hash = "#/as/regulator"; };

  CO.publicHelpers = { tileMap: tileMap };
})();
