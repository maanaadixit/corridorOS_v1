/*
 * Doctor interface, part 1 (sketch pages 25–31, 47–56):
 * dashboard, profile, requests, patients, patient file, appointments, program search.
 * Open request, documents, popups and the new-request wizard are in doctor-request.js.
 */
window.CO = window.CO || {};
CO.pages = CO.pages || {};

(function () {
  var ui = CO.ui, esc = ui.esc, icon = ui.icon, S = CO.store;
  var pages = CO.pages.doctor = CO.pages.doctor || {};

  function drName() { var p = S.get().physician; return "Dr. " + p.last; }
  function greet() { var h = new Date().getHours(); return h < 12 ? "Good morning" : h < 18 ? "Good afternoon" : "Good evening"; }
  var URG = { High: "bad", Medium: "warn", Low: "" };

  function statusCell(r) {
    var s = S.get();
    if (r.closed) return ui.badge("Closed", "") + '<div class="muted xs mt-s">' + esc(r.closed.result.split(":")[0]) + "</div>";
    var tone = r.stage === 7 ? "ok" : r.stage === 0 ? "" : S.needsAction(r) ? "warn" : "info";
    return ui.badge(s.stages[r.stage], tone) + '<div style="width:120px" class="mt-s">' + ui.bar(r.stage / 7 * 100) + "</div>";
  }
  CO.drStatusCell = statusCell;

  // ---------- pg 27: Dashboard ----------
  pages.dashboard = function () {
    var s = S.get(), reqs = S.doctorRequests();
    var action = reqs.filter(S.needsAction);
    var upcoming = s.appointments.filter(function (a) { return a.status === "upcoming"; }).sort(function (a, b) { return a.date.localeCompare(b.date); });
    var requested = s.appointments.filter(function (a) { return a.status === "requested"; });
    var recent = [];
    reqs.forEach(function (r) { r.history.forEach(function (h) { recent.push({ r: r, h: h }); }); });
    recent.sort(function (a, b) { return b.h.date.localeCompare(a.h.date); });
    return { crumbs: "Dashboard", body:
      '<div class="page-head"><div><div class="greeting">' + greet() + ", " + esc(drName()) + '</div><p class="sub">' + action.length + " request" + (action.length === 1 ? " needs" : "s need") + " your attention today.</p></div>" +
      '<div class="row"><a class="btn" href="#/doctor/programs">' + icon("search", 15) + ' Program search</a><a class="btn primary" href="#/doctor/new">' + icon("plus", 15) + " New request</a></div></div>" +
      '<div class="stats">' +
        '<a class="stat hl" href="#/doctor/requests/action"><div class="n">' + action.length + '</div><div class="l">Need action</div></a>' +
        '<a class="stat" href="#/doctor/requests/progress"><div class="n">' + reqs.filter(function (r) { return S.category(r) === "progress" || S.category(r) === "draft"; }).length + '</div><div class="l">In progress & drafts</div></a>' +
        '<a class="stat" href="#/doctor/requests/treatment"><div class="n">' + reqs.filter(function (r) { return S.category(r) === "treatment"; }).length + '</div><div class="l">On active treatment</div></a>' +
        '<a class="stat" href="#/doctor/appointments"><div class="n">' + requested.length + '</div><div class="l">Appointment requests</div></a></div>' +
      '<div class="split"><div><div class="card"><div class="card-head"><h3>Needs your action</h3><a class="small" href="#/doctor/requests/action">All →</a></div>' +
        action.map(function (r) {
          var p = S.patient(r.patientId), prg = S.program(r.programId);
          var what = (r.todo && r.todo[0]) || (r.stage === 0 ? "Finish draft" : "Review");
          return '<div class="list-row"><span class="dot" style="background:var(--' + (r.urgency === "High" ? "bad" : "warn") + ')"></span><div class="grow"><strong>' + esc(what) + '</strong><div class="muted small">' + esc(S.patientName(p)) + " · " + esc(prg.drug) + " · " + ui.ctag(r.country) + " · " + esc(r.id) + "</div></div>" +
            '<a class="btn sm" href="#/doctor/request/' + r.id + '">Open</a></div>';
        }).join("") + "</div>" +
        '<div class="card"><div class="card-head"><h3>Recent updates</h3></div>' + recent.slice(0, 6).map(function (x) {
          return '<div class="list-row small"><span class="muted" style="width:86px">' + ui.fmtDate(x.h.date) + '</span><span class="grow">' + esc(x.h.text) + '</span><a href="#/doctor/request/' + x.r.id + '">' + esc(x.r.id) + "</a></div>";
        }).join("") + "</div></div>" +
      '<div class="stack"><div class="card"><div class="card-head"><h3>Upcoming visits</h3><a class="small" href="#/doctor/appointments">All →</a></div>' +
        upcoming.slice(0, 4).map(function (a) { var p = S.patient(a.patientId); return '<div class="list-row"><div class="datetile" style="width:44px;height:44px"><span>' + ui.MONTHS[new Date(a.date).getMonth()] + "</span><b>" + Number(a.date.slice(8)) + '</b></div><div class="grow"><strong>' + esc(S.patientName(p)) + '</strong><div class="muted small">' + esc(a.time) + " · " + esc(a.type) + "</div></div></div>"; }).join("") + "</div>" +
        '<div class="card"><h3>Profile autofill</h3>' + ui.bar(CO.profilePct()) + '<p class="muted small mt-s">' + CO.profilePct() + '% complete. Every form in every country is filled from your profile.</p><a class="btn sm" href="#/doctor/profile">Complete profile</a></div></div></div>' };
  };

  // ---------- pg 28: My profile (all doctor-side form fields, autosave) ----------
  var PROFILE = [
    ["Identity", [["first", "First name"], ["middle", "Middle name"], ["last", "Last name"], ["title", "Title / degrees"], ["languages", "Languages"]]],
    ["Licence & credentials", [["licenseNumber", "Medical licence number"], ["licenseCountry", "Licence country (code)"], ["licenseExpiry", "Licence expiry", "date"], ["licenseFile", "Licence document", "file"], ["gcpDate", "GCP training date", "date"], ["gcpFile", "GCP certificate", "file"]]],
    ["Specialty", [["specialty", "Specialty"], ["subspecialty", "Subspecialty"]]],
    ["Institution", [["institution", "Hospital / practice"], ["hospitalType", "Hospital type"], ["department", "Department"], ["address", "Street address"], ["city", "City"], ["postcode", "Postcode"], ["country", "Country (code)"], ["ethicsCommittee", "Ethics committee"]]],
    ["Contact", [["email", "Work email", "email"], ["phone", "Work phone"], ["fax", "Fax"]]],
    ["Paperwork & signature", [["paperwork", "Who handles paperwork"], ["delegate", "Delegate (name / role)"], ["signature", "E-signature (type your full name)"]]]
  ];
  CO.profilePct = function () {
    var ph = S.get().physician, all = [], n;
    PROFILE.forEach(function (g) { g[1].forEach(function (f) { if (f[0] !== "middle" && f[0] !== "fax") all.push(f[0]); }); });
    n = all.filter(function (k) { return ph[k]; }).length;
    return Math.round(n / all.length * 100);
  };
  pages.profile = function () {
    var ph = S.get().physician, pct = CO.profilePct();
    var used = {};
    CO.COUNTRIES.forEach(function (c) { CO.formsFor(c.code).forEach(function (f) { f.fields.forEach(function (x) { used[x] = (used[x] || 0) + 1; }); }); });
    var usedFor = function (k) { var m = { first: "physician.fullName", last: "physician.fullName", institution: "physician.institution", licenseNumber: "physician.licenseNumber", address: "physician.institutionAddress", email: "physician.email", phone: "physician.phone", signature: "physician.signature", specialty: "physician.specialty", title: "physician.title", gcpDate: "physician.gcpDate" }[k]; return m && used[m] ? used[m] : 0; };
    return { crumbs: "My profile", body: ui.pageHead("My profile / info", "Fill this in once. Corridor uses it to autofill every country's request forms.", ui.backBtn("#/doctor/dashboard")) +
      '<div class="card mb"><div class="row between"><strong>Completion</strong><span id="pct" class="badge ' + (pct === 100 ? "ok" : "info") + '">' + pct + "% completed" + (pct === 100 ? "!" : "") + '</span></div><div class="mt-s" id="pctbar">' + ui.bar(pct) + '</div><p class="muted small mt-s mb0">' + icon("check", 14) + " All progress saves automatically.</p></div>" +
      '<form id="profile-form" class="stack">' + PROFILE.map(function (g) {
        return '<fieldset><legend>' + esc(g[0]) + '</legend><div class="form-grid three">' + g[1].map(function (f) {
          var u = usedFor(f[0]), hint = u ? '<span class="field-hint">Used in ' + u + " forms</span>" : "";
          if (f[2] === "file") return "<label>" + esc(f[1]) + '<input type="file" data-pfile="' + f[0] + '">' + (ph[f[0]] ? '<span class="field-hint">On file: ' + esc(ph[f[0]]) + "</span>" : '<span class="field-hint">Not uploaded</span>') + "</label>";
          return "<label>" + esc(f[1]) + '<input type="' + (f[2] || "text") + '" data-pf="' + f[0] + '" value="' + esc(ph[f[0]] || "") + '">' + hint + "</label>";
        }).join("") + "</div></fieldset>";
      }).join("") + '<div class="row end"><a class="btn primary" href="#/doctor/dashboard">Done →</a></div></form>',
      after: function () {
        var form = document.getElementById("profile-form");
        var upd = function () { var p = CO.profilePct(); document.getElementById("pct").textContent = p + "% completed" + (p === 100 ? "!" : ""); document.getElementById("pctbar").innerHTML = ui.bar(p); };
        form.addEventListener("input", function (e) { var k = e.target.getAttribute("data-pf"); if (k) { S.get().physician[k] = e.target.value; S.save(); upd(); } });
        form.addEventListener("change", function (e) { var k = e.target.getAttribute("data-pfile"); if (k && e.target.files[0]) { S.get().physician[k] = e.target.files[0].name; S.save(); upd(); ui.toast("Uploaded " + e.target.files[0].name); } });
      } };
  };

  // ---------- pg 29: Requests ----------
  pages.requests = function (tab) {
    tab = tab || "all";
    var q = (CO.route.query.q || "").toLowerCase();
    var all = S.doctorRequests();
    var tabs = [["all", "All requests", function () { return true; }], ["treatment", "Active treatment", function (r) { return S.category(r) === "treatment"; }],
      ["action", "Needs action", S.needsAction], ["progress", "In progress / drafts", function (r) { var c = S.category(r); return c === "progress" || c === "draft"; }], ["closed", "Closed", function (r) { return S.category(r) === "closed"; }]];
    var t = tabs.find(function (x) { return x[0] === tab; }) || tabs[0];
    var rows = all.filter(t[2]).filter(function (r) { var p = S.patient(r.patientId); return !q || (S.patientName(p) + " " + p.id + " " + r.id).toLowerCase().indexOf(q) !== -1; });
    return { crumbs: "Requests", body: ui.pageHead("Requests", "Every expanded-access request, from draft to closed.", '<a class="btn primary" href="#/doctor/new">' + icon("plus", 15) + " New request</a>") +
      '<div class="tabs">' + tabs.map(function (x) { return '<a class="tab' + (x[0] === tab ? " on" : "") + '" href="#/doctor/requests/' + x[0] + '">' + x[1] + '<span class="count">' + all.filter(x[2]).length + "</span></a>"; }).join("") + "</div>" +
      '<form class="row mb" data-form="req-search"><div class="row grow" style="max-width:420px"><input name="q" placeholder="Find patient by name or ID" value="' + esc(CO.route.query.q || "") + '"><button class="btn">' + icon("search", 15) + ' Search</button></div><span class="muted small">Click a column header to sort</span></form>' +
      '<div class="card table-wrap"><table class="table"><thead><tr>' + ui.th("Patient name") + ui.th("Patient ID") + ui.th("Drug") + ui.th("Country") + ui.th("Progress / status") + ui.th("Urgency") + ui.th("Last updated") + "</tr></thead><tbody>" +
      (rows.map(function (r) {
        var p = S.patient(r.patientId), prg = S.program(r.programId);
        return '<tr class="click" data-href="#/doctor/request/' + r.id + '"><td><a href="#/doctor/patient/' + p.id + '"><strong>' + esc(S.patientName(p)) + "</strong></a></td><td>" + p.id + '</td><td>' + esc(prg.drug) + '<div class="muted xs">' + esc(r.id) + "</div></td><td>" + ui.ctag(r.country) + '</td><td data-sort="' + (r.closed ? 9 : r.stage) + '">' + statusCell(r) + '</td><td data-sort="' + ({ High: 1, Medium: 2, Low: 3 }[r.urgency]) + '">' + ui.badge(r.urgency, URG[r.urgency]) + '</td><td data-sort="' + S.lastUpdated(r) + '">' + ui.fmtDate(S.lastUpdated(r)) + "</td></tr>";
      }).join("") || '<tr><td colspan="7" class="empty">No requests here.</td></tr>') + "</tbody></table></div>" };
  };
  CO.form["req-search"] = function (f) { location.hash = "#/doctor/requests/" + (CO.route.parts[2] || "all") + "?q=" + encodeURIComponent(f.q.value); };

  // ---------- pg 53: Patients ----------
  pages.patients = function () {
    var q = (CO.route.query.q || "").toLowerCase(), s = S.get();
    var rows = s.patients.filter(function (p) { return !q || (S.patientName(p) + " " + p.id).toLowerCase().indexOf(q) !== -1; });
    return { crumbs: "Patients", body: ui.pageHead("Patients", s.patients.length + " patients", '<button class="btn primary" data-act="add-patient">' + icon("plus", 15) + " Add new patient</button>") +
      '<form class="row mb" data-form="pt-search" style="max-width:460px"><input name="q" placeholder="Patients: search name or ID" value="' + esc(CO.route.query.q || "") + '"><button class="btn">' + icon("search", 15) + "</button></form>" +
      '<div class="card table-wrap"><table class="table"><thead><tr>' + ui.th("Name") + ui.th("ID") + ui.th("Condition") + ui.th("DOB") + ui.th("Country") + ui.th("Requests") + ui.th("Family") + ui.th("Next visit") + "</tr></thead><tbody>" +
      rows.map(function (p) {
        var rs = s.requests.filter(function (r) { return r.patientId === p.id; });
        var act = rs.filter(function (r) { return !r.closed && r.stage > 0; }).length, cl = rs.filter(function (r) { return r.closed; }).length, dr = rs.filter(function (r) { return r.stage === 0 && !r.closed; }).length;
        var nv = s.appointments.filter(function (a) { return a.patientId === p.id && a.status === "upcoming"; }).sort(function (a, b) { return a.date.localeCompare(b.date); })[0];
        var fam = p.family.length ? p.family.map(function (m) { return m.status === "joined" ? "Joined" : "Invited"; })[0] : "";
        return '<tr class="click" data-href="#/doctor/patient/' + p.id + '"><td><strong>' + esc(S.patientName(p)) + "</strong></td><td>" + p.id + "</td><td>" + esc(p.condition) + '<div class="muted xs">' + esc(p.genetic) + '</div></td><td data-sort="' + p.dob + '">' + ui.fmtDate(p.dob) + "</td><td>" + ui.ctag(p.country) + '</td><td class="small">' + act + " active<br>" + cl + " closed · " + dr + " draft</td><td>" +
          (fam ? ui.badge(fam, fam === "Joined" ? "ok" : "warn") : '<button class="btn sm" data-act="invite-family" data-pid="' + p.id + '">Invite</button>') + '</td><td data-sort="' + (nv ? nv.date : "9") + '">' + (nv ? ui.fmtDate(nv.date) : '<span class="muted">—</span>') + "</td></tr>";
      }).join("") + "</tbody></table></div>" };
  };
  CO.form["pt-search"] = function (f) { location.hash = "#/doctor/patients?q=" + encodeURIComponent(f.q.value); };

  // pg 54: Add patient popup
  CO.act["add-patient"] = function () {
    ui.modal({ title: "Add a patient", icon: "users", form: "add-patient", size: "wide",
      body: '<div class="form-grid three"><label>First name <span class="req">*</span><input name="first" required></label><label>Middle name <span class="field-hint">(or leave blank)</span><input name="middle"></label><label>Last name <span class="req">*</span><input name="last" required></label>' +
        '<label>Date of birth <span class="req">*</span><input type="date" name="dob" required></label><label>Sex<select name="sex"><option>Female</option><option>Male</option><option>Intersex</option><option>Prefer not to say</option></select></label><label>Country<select name="country">' + CO.COUNTRIES.map(function (c) { return '<option value="' + c.code + '"' + (c.code === "IT" ? " selected" : "") + ">" + esc(c.name) + "</option>"; }).join("") + "</select></label>" +
        '<label>Condition<select name="condition"><option>ALS</option><option>DMD</option><option>Other</option></select></label><label class="span2">Genetic findings<input name="genetic" placeholder="e.g. C9ORF72 repeat expansion"></label></div>' +
        '<hr><label class="check"><input type="checkbox" name="inviteNow" data-act="toggle-fam"> Invite family now</label><div class="form-grid three mt-s hidden" id="fam-fields"><label>Name<input name="fname"></label><label>Email<input type="email" name="femail"></label><label>Relationship<input name="frel"></label></div>',
      footer: '<button type="button" class="btn" data-act="copy" data-text="https://corridor.example/join/new-patient">' + icon("link", 15) + ' Generate invite</button><span class="grow"></span><button class="btn" name="go" value="save">Save</button><button class="btn primary" name="go" value="req">Save + new request</button>' });
  };
  CO.act["toggle-fam"] = function (el) { document.getElementById("fam-fields").classList.toggle("hidden", !el.checked); };
  CO.form["add-patient"] = function (f, e) {
    var p = { first: f.first.value, middle: f.middle.value, last: f.last.value, dob: f.dob.value, sex: f.sex.value, country: f.country.value, condition: f.condition.value, genetic: f.genetic.value || "Not tested", diagnosed: CO.D(0), pronouns: "" };
    if (f.inviteNow.checked && f.fname.value) p.family = [{ name: f.fname.value, relationship: f.frel.value || "Family", email: f.femail.value, status: "invited", date: CO.D(0), canView: ["Request status"] }];
    p = S.addPatient(p);
    ui.closeModal(); ui.toast(S.patientName(p) + " added");
    var go = e.submitter && e.submitter.value;
    CO.go(go === "req" ? "#/doctor/new?patient=" + p.id : "#/doctor/patients");
  };
  CO.act["invite-family"] = function (el) {
    var pid = el.getAttribute("data-pid");
    ui.modal({ title: "Invite family member", icon: "users", form: "invite-family", formData: pid, body: '<div class="form-grid"><label>Name<input name="name" required></label><label>Email<input type="email" name="email" required></label><label>Relationship<input name="rel" placeholder="e.g. Wife"></label>' +
      '<div><div class="small" style="font-weight:600;color:var(--ink-2)">Can view</div><div class="checks mt-s">' + ["Request status", "Appointments", "Forms", "Messages"].map(function (x, i) { return '<label class="check"><input type="checkbox" name="can" value="' + x + '"' + (i < 2 ? " checked" : "") + "> " + x + "</label>"; }).join("") + "</div></div></div>",
      footer: '<button type="button" class="btn" data-act="copy" data-text="https://corridor.example/join/' + pid + '">' + icon("link", 15) + ' Copy link</button><button class="btn primary">' + icon("send", 15) + " Send invite</button>" });
  };
  CO.form["invite-family"] = function (f) {
    var p = S.patient(f.getAttribute("data-arg"));
    p.family.push({ name: f.name.value, relationship: f.rel.value || "Family", email: f.email.value, status: "invited", date: CO.D(0), canView: new FormData(f).getAll("can") });
    S.save(); ui.closeModal(); ui.toast("Invite sent"); CO.render();
  };

  // ---------- pg 30, 31, 47–50: Patient file ----------
  pages.patient = function (pid, tab) {
    var p = S.patient(pid), s = S.get();
    if (!p) return { active: "patients", body: '<p class="empty">Patient not found.</p>' };
    tab = tab || "overview";
    var reqs = s.requests.filter(function (r) { return r.patientId === p.id; });
    var tabs = [["overview", "Overview"], ["requests", "Requests"], ["appointments", "Appointments"], ["forms", "Forms"], ["family", "Family access"], ["messages", "Messages"]];
    var body = { overview: ptOverview, requests: ptRequests, appointments: ptAppointments, forms: ptForms, family: ptFamily, messages: ptMessages }[tab](p, reqs);
    return { active: "patients", crumbs: '<a href="#/doctor/patients">Patients</a> › ' + esc(S.patientName(p)), body:
      '<div class="page-head"><div class="row"><div class="avatar lg">' + ui.initials(S.patientName(p)) + '</div><div><h1 class="mb0">' + esc(S.patientName(p)) + '</h1><p class="sub">' + p.id + " · " + esc(p.condition) + " · " + ui.ctag(p.country) + "</p></div></div>" + ui.backBtn("#/doctor/requests", "All requests") + "</div>" +
      '<div class="tabs">' + tabs.map(function (t) { return '<a class="tab' + (t[0] === tab ? " on" : "") + '" href="#/doctor/patient/' + p.id + "/" + t[0] + '">' + t[1] + "</a>"; }).join("") + "</div>" + body };
  };

  function ptOverview(p, reqs) {
    var s = S.get(), cur = reqs.filter(function (r) { return !r.closed; })[0];
    var up = s.appointments.filter(function (a) { return a.patientId === p.id && a.status === "upcoming"; });
    var upd = []; reqs.forEach(function (r) { r.history.forEach(function (h) { upd.push(h); }); }); upd.sort(function (a, b) { return b.date.localeCompare(a.date); });
    return '<div class="split"><div class="card"><dl class="dl">' +
      "<dt>Patient name</dt><dd><strong>" + esc(S.patientName(p)) + '</strong><div class="muted small">ID ' + p.id + "</div></dd>" +
      "<dt>Date of birth</dt><dd>" + ui.fmtDate(p.dob) + ' <span class="muted">(' + ui.age(p.dob) + " years)</span></dd>" +
      "<dt>Sex</dt><dd>" + esc(p.sex) + (p.pronouns ? '<div class="muted small">' + esc(p.pronouns) + "</div>" : "") + "</dd>" +
      "<dt>Country</dt><dd>" + ui.ctag(p.country) + "</dd>" +
      "<dt>Condition</dt><dd>" + esc(p.condition) + " · " + esc(p.genetic) + '<div class="muted small">Current treatment: ' + esc(p.treatment) + "</div></dd>" +
      (p.alsfrs ? "<dt>Clinical</dt><dd>ALSFRS-R " + p.alsfrs + " · FVC " + p.fvc + "% · " + p.weightKg + " kg</dd>" : "") +
      "<dt>Current status on application</dt><dd>" + (cur ? statusCell(cur) + ' <a class="small" href="#/doctor/request/' + cur.id + '">' + cur.id + " →</a>" : '<span class="muted">No open request</span>') + "</dd></dl></div>" +
      '<div class="side-col"><div class="card"><h3>Upcoming</h3>' + (up.map(function (a) { return '<div class="list-row small"><strong>' + ui.niceDate(a.date) + "</strong> " + esc(a.time) + " · " + esc(a.type) + "</div>"; }).join("") || '<p class="muted small mb0">Nothing booked.</p>') + "</div>" +
      '<div class="card"><h3>Shortcuts</h3><div class="stack mt-s"><a class="btn sm" href="#/doctor/new?patient=' + p.id + '">' + icon("plus", 14) + ' New request</a><button class="btn sm" data-act="schedule" data-pid="' + p.id + '">' + icon("cal", 14) + ' Add visit</button><button class="btn sm" data-act="assign-form" data-pid="' + p.id + '">' + icon("clip", 14) + ' Assign form</button><a class="btn sm" href="#/doctor/patient/' + p.id + '/messages">' + icon("mail", 14) + " Message family</a></div></div>" +
      '<div class="card"><h3>Recent updates</h3>' + (upd.slice(0, 5).map(function (h) { return '<div class="list-row small"><span class="muted" style="width:80px">' + ui.fmtDate(h.date) + "</span><span>" + esc(h.text) + "</span></div>"; }).join("") || '<p class="muted small mb0">None yet.</p>') + "</div></div></div>";
  }

  function ptRequests(p, reqs) {
    var s = S.get();
    var active = reqs.filter(function (r) { return !r.closed; }), closed = reqs.filter(function (r) { return r.closed; });
    return '<div class="row between mb"><h3 class="mb0">Active (' + active.length + ')</h3><a class="btn primary sm" href="#/doctor/new?patient=' + p.id + '">' + icon("plus", 14) + " New request</a></div>" +
      (active.map(function (r) {
        var prg = S.program(r.programId), cty = CO.countryByCode(r.country), pw = cty.pathways[r.route || 0];
        var dates = s.stages.map(function (_, i) { var h = r.history.filter(function (x) { return x.stage === i; })[0]; return h && h.date; });
        return '<div class="req-card"><div class="row between"><div><strong>' + esc(prg.drug) + '</strong> <span class="meta">· ' + ui.ctag(r.country) + " · " + esc(pw.type) + " · " + r.id + '</span></div><a class="btn sm primary" href="#/doctor/request/' + r.id + '">Open request →</a></div>' +
          '<div class="mt">' + ui.steps(s.stages, r.stage, dates) + "</div>" +
          '<div class="kv"><div><span>Submitted</span>' + ui.fmtDate(r.created) + "</div><div><span>Next step</span>" + esc((r.todo && r.todo[0]) || s.stages[Math.min(7, r.stage + 1)]) + "</div><div><span>Potential timeline</span>" + esc(cty.typicalTimeline) + "</div></div></div>";
      }).join("") || '<p class="muted">No active requests.</p>') +
      '<h3 class="mt">Closed (' + closed.length + ")</h3>" + (closed.map(function (r) {
        var prg = S.program(r.programId);
        return '<div class="closed-row"><strong>' + esc(prg.drug) + "</strong> · " + ui.ctag(r.country) + " · " + esc(r.closed.result) + ' · <span class="muted">' + ui.fmtDate(r.closed.date) + '</span><details class="show grow"><summary>Show ▾</summary><div class="card flat mt-s small">' +
          r.history.map(function (h) { return "<div>" + ui.fmtDate(h.date) + " · " + esc(h.text) + "</div>"; }).join("") + "</div></details></div>";
      }).join("") || '<p class="muted">None.</p>');
  }

  function apptRows(list, kind) {
    return list.map(function (a) {
      var p = S.patient(a.patientId), who = CO.route.parts[1] === "appointments" ? "<strong>" + esc(S.patientName(p)) + '</strong> <span class="muted">· ' + p.id + "</span> · " : "";
      if (kind === "to-schedule") return '<div class="list-row">' + icon("alert") + '<div class="grow">' + who + esc(a.type) + ' <span class="muted">· due by ' + ui.fmtDate(a.dueBy) + '</span></div><button class="btn sm primary" data-act="schedule" data-id="' + a.id + '">Schedule</button></div>';
      if (kind === "requested") return '<div class="list-row">' + icon("mail") + '<div class="grow">' + who + "“" + esc(a.reason) + '” <div class="muted small">' + esc(a.type) + " · preferred: " + esc(a.preference) + " · requested " + ui.fmtDate(a.requested) + '</div></div><button class="btn sm" data-act="schedule" data-id="' + a.id + '">Schedule</button><button class="btn sm primary" data-act="schedule" data-id="' + a.id + '" data-confirm="1">Confirm</button></div>';
      if (kind === "upcoming") return '<div class="list-row"><div class="datetile"><span>' + ui.MONTHS[new Date(a.date).getMonth()] + "</span><b>" + Number(a.date.slice(8)) + '</b></div><div class="grow">' + who + "<strong>" + esc(a.time) + "</strong> · " + esc(a.type) + (a.form ? '<div class="small">' + esc(a.form.name) + ": " + ui.badge(a.form.status, a.form.status === "Completed" ? "ok" : "warn") + "</div>" : "") + "</div>" + (a.form && a.form.status !== "Completed" ? '<button class="btn sm" data-act="remind" data-id="' + a.id + '">Remind</button>' : "") + "</div>";
      return '<div class="list-row"><span class="muted" style="width:110px">' + ui.fmtDate(a.date) + " · " + esc(a.time) + '</span><div class="grow">' + who + esc(a.type) + (a.notesSubmitted ? ' <span class="muted small">(notes submitted)</span>' : "") + "</div>" +
        (a.notesSubmitted ? '<button class="btn sm" data-act="notes" data-id="' + a.id + '">View</button>' : '<button class="btn sm primary" data-act="notes" data-id="' + a.id + '">' + icon("pen", 14) + " Write notes</button>") + "</div>";
    }).join("");
  }
  function ptAppointments(p) {
    var a = S.get().appointments.filter(function (x) { return x.patientId === p.id; });
    var by = function (st) { return a.filter(function (x) { return x.status === st; }); };
    return '<div class="row end mb"><button class="btn primary sm" data-act="schedule" data-pid="' + p.id + '">' + icon("plus", 14) + " Add visit</button></div>" +
      [["to-schedule", "Yet to schedule"], ["requested", "Requested by patient / family"], ["upcoming", "Upcoming"], ["past", "Past"]].map(function (g) {
        var l = by(g[0]); return l.length ? '<div class="card"><h3>' + g[1] + "</h3>" + apptRows(l, g[0]) + "</div>" : "";
      }).join("") || '<p class="empty">No appointments yet.</p>';
  }

  // pg 51: Appointments (all patients)
  pages.appointments = function (view) {
    var q = (CO.route.query.q || "").toLowerCase(), s = S.get();
    var a = s.appointments.filter(function (x) { var p = S.patient(x.patientId); return !q || (S.patientName(p) + " " + p.id).toLowerCase().indexOf(q) !== -1; });
    var by = function (st) { return a.filter(function (x) { return x.status === st; }).sort(function (x, y) { return (x.date || x.dueBy || "").localeCompare(y.date || y.dueBy || ""); }); };
    var needNotes = by("past").filter(function (x) { return !x.notesSubmitted; });
    var showPast = view === "past";
    return { crumbs: "Appointments", body: ui.pageHead("Appointments", "", '<button class="btn primary" data-act="schedule">' + icon("plus", 15) + " Add visit</button>") +
      '<form class="row mb" data-form="appt-search" style="max-width:460px"><input name="q" placeholder="Search patients" value="' + esc(CO.route.query.q || "") + '"><button class="btn">' + icon("search", 15) + "</button></form>" +
      (showPast ? '<div class="card"><div class="card-head"><h3>Past visits</h3><a class="small" href="#/doctor/appointments">← Back to current</a></div>' + apptRows(by("past").reverse(), "past") + "</div>" :
      '<div class="grid2"><div class="stack"><div class="card"><h3>Yet to book</h3>' + (apptRows(by("to-schedule"), "to-schedule") || '<p class="muted small">Nothing to book.</p>') + "</div>" +
        '<div class="card"><h3>Requests</h3>' + (apptRows(by("requested"), "requested") || '<p class="muted small">No requests.</p>') + "</div>" +
        '<div class="card"><h3>Needs notes</h3>' + (apptRows(needNotes, "past") || '<p class="muted small">All notes written.</p>') + "</div></div>" +
      '<div class="card"><div class="card-head"><h3>Upcoming</h3><a class="btn sm" href="#/doctor/appointments/past">View past</a></div>' + (apptRows(by("upcoming"), "upcoming") || '<p class="muted small">Nothing upcoming.</p>') + "</div></div>") };
  };
  CO.form["appt-search"] = function (f) { location.hash = "#/doctor/appointments?q=" + encodeURIComponent(f.q.value); };

  CO.act["schedule"] = function (el) {
    var id = el.getAttribute("data-id"), a = id ? S.appt(id) : null, pid = el.getAttribute("data-pid");
    var confirm = el.getAttribute("data-confirm");
    var opts = S.get().patients.map(function (p) { return '<option value="' + p.id + '"' + ((a && a.patientId === p.id) || pid === p.id ? " selected" : "") + ">" + esc(S.patientName(p)) + " · " + p.id + "</option>"; }).join("");
    ui.modal({ title: a ? (confirm ? "Confirm visit" : "Schedule visit") : "Add visit", icon: "cal", form: "schedule", formData: id || "",
      body: '<div class="form-grid"><label class="span2">Patient<select name="pid"' + (a ? " disabled" : "") + ">" + opts + '</select></label><label class="span2">Visit type<input name="type" value="' + esc(a ? a.type : "") + '" required></label>' +
        '<label>Date<input type="date" name="date" value="' + CO.D(confirm ? 3 : 7) + '" required></label><label>Time<input type="time" name="time" value="10:00" required></label>' +
        '<label class="span2">Pre-visit form (optional)<select name="form"><option value="">None</option><option>Pre-visit questionnaire</option><option>Side-effect diary</option><option>Consent information sheet</option></select></label>' +
        '<label class="span2">Details / requirements for the family<input name="details" placeholder="e.g. Fasting blood test; bring medication list"></label></div>',
      footer: '<button type="button" class="btn" data-act="close-modal">Cancel</button><button class="btn primary">' + (a ? "Confirm & notify family" : "Add visit") + "</button>" });
  };
  CO.form["schedule"] = function (f) {
    var id = f.getAttribute("data-arg"), s = S.get(), a = id ? S.appt(id) : null;
    if (!a) { a = { id: S.uid("a"), patientId: f.pid.value }; s.appointments.push(a); }
    a.type = f.type.value; a.date = f.date.value; a.time = f.time.value; a.status = "upcoming";
    a.details = f.details.value ? f.details.value.split(/;\s*/) : []; if (f.form.value) a.form = { name: f.form.value, status: "Sent" };
    var p = S.patient(a.patientId);
    if (p.family.some(function (m) { return m.status === "joined"; })) S.send("ferri", "sofia", "Visit booked: " + a.type, "Your visit is booked for " + ui.niceDate(a.date) + " at " + a.time + ".");
    S.save(); ui.closeModal(); ui.toast("Visit booked and family notified"); CO.render();
  };
  CO.act["remind"] = function (el) {
    var a = S.appt(el.getAttribute("data-id")); var p = S.patient(a.patientId);
    S.send("ferri", "sofia", "Reminder: " + (a.form ? a.form.name : a.type), "A reminder to complete the " + (a.form ? a.form.name : "form") + " before " + ui.niceDate(a.date) + ". Thank you!");
    ui.toast("Reminder sent to " + (p.family[0] ? p.family[0].name : S.patientName(p)));
  };
  CO.act["notes"] = function (el) {
    var a = S.appt(el.getAttribute("data-id")), view = a.notesSubmitted;
    ui.modal({ title: (view ? "Visit notes · " : "Write notes · ") + a.type, icon: "pen", form: view ? null : "notes", formData: a.id,
      body: '<p class="muted">' + esc(S.patientName(S.patient(a.patientId))) + " · " + ui.fmtDate(a.date) + "</p>" + (view ? '<p style="white-space:pre-wrap">' + esc(a.notes) + "</p>" :
        '<label>Notes (shared with the family)<textarea id="visit-notes" name="notes" rows="6" required></textarea></label>' + ui.micBtn("visit-notes")),
      footer: view ? '<button class="btn primary" data-act="close-modal">Close</button>' : '<button type="button" class="btn" data-act="close-modal">Cancel</button><button class="btn primary">Submit notes</button>' });
  };
  CO.form["notes"] = function (f) {
    var a = S.appt(f.getAttribute("data-arg")); a.notes = f.notes.value; a.notesSubmitted = true;
    S.get().requests.forEach(function (r) { if (r.patientId === a.patientId && r.todo) r.todo = r.todo.filter(function (t) { return !/notes/i.test(t); }); });
    S.save(); ui.closeModal(); ui.toast("Notes submitted"); CO.render();
  };

  // pg 49: Forms tab
  function ptForms(p) {
    var ic = { flagged: ["flag", "bad", "Flagged"], waiting: ["alert", "warn", "Waiting"], done: ["check", "ok", "Done"] };
    return '<div class="row between mb"><div class="legend" style="margin:0"><span>' + ui.badge("Flagged", "bad") + "</span><span>" + ui.badge("Waiting", "warn") + "</span><span>" + ui.badge("Done", "ok") + '</span></div><button class="btn primary sm" data-act="assign-form" data-pid="' + p.id + '">' + icon("plus", 14) + " Assign form</button></div>" +
      '<div class="card">' + ((p.forms || []).map(function (f, i) {
        var k = ic[f.status];
        return '<div class="list-row"><span style="color:var(--' + k[1] + ')">' + icon(k[0]) + '</span><span class="muted" style="width:70px">Week ' + f.week + '</span><div class="grow"><strong>' + esc(f.name) + "</strong>" + (f.note ? '<div class="small" style="color:var(--bad)">' + esc(f.note) + "</div>" : "") + "</div>" + ui.badge(k[2], k[1]) +
          (f.status === "waiting" ? '<button class="btn sm" data-act="remind-form" data-pid="' + p.id + '" data-i="' + i + '">Remind</button>' : "") + '<button class="btn sm" data-act="view-form" data-pid="' + p.id + '" data-i="' + i + '">View</button></div>';
      }).join("") || '<p class="empty">No forms assigned yet.</p>') + "</div>";
  }
  CO.act["view-form"] = function (el) {
    var p = S.patient(el.getAttribute("data-pid")), f = p.forms[Number(el.getAttribute("data-i"))];
    ui.modal({ title: f.name, icon: "file", size: "wide", body: '<div class="doc-viewer"><div class="doc-h">Corridor OS · Patient form · PDF preview</div><h2 class="mt">' + esc(f.name) + "</h2>" +
      '<div class="fld"><span>Patient</span><span>' + esc(S.patientName(p)) + " · " + p.id + '</span></div><div class="fld"><span>Week</span><span>' + f.week + '</span></div><div class="fld"><span>Status</span><span>' + esc(f.status) + "</span></div>" +
      (f.note ? '<div class="fld"><span>Flag</span><span>' + esc(f.note) + "</span></div>" : "") + '<p class="muted mt">' + (f.status === "waiting" ? "Not yet submitted by the patient/family." : "Responses submitted by the patient/family appear here.") + "</p></div>",
      footer: '<button class="btn" data-act="print">' + icon("printer", 15) + ' Print</button><button class="btn primary" data-act="close-modal">Close</button>' });
  };
  CO.act["print"] = function () { window.print(); };
  CO.act["remind-form"] = function (el) { var p = S.patient(el.getAttribute("data-pid")), f = p.forms[Number(el.getAttribute("data-i"))]; S.send("ferri", "sofia", "Reminder: " + f.name, "Please complete the " + f.name + " when you can."); ui.toast("Reminder sent as a message"); };
  CO.act["assign-form"] = function (el) {
    var pid = el.getAttribute("data-pid");
    ui.modal({ title: "Assign a form", icon: "clip", form: "assign-form", formData: pid, body: '<div class="form-grid"><label class="span2">Form<select name="name"><option>Side-effect diary</option><option>ALSFRS-R self-report</option><option>Pre-visit questionnaire</option><option>Quality-of-life questionnaire</option></select></label><label>Week<input type="number" name="week" value="8" min="1"></label><label>Due<input type="date" name="due" value="' + CO.D(7) + '"></label></div>',
      footer: '<button type="button" class="btn" data-act="close-modal">Cancel</button><button class="btn primary">Assign & notify</button>' });
  };
  CO.form["assign-form"] = function (f) {
    var p = S.patient(f.getAttribute("data-arg")); p.forms.push({ week: Number(f.week.value), name: f.name.value, status: "waiting" });
    if (p.id === S.get().patientAccount.patientId) S.get().tasks.push({ id: S.uid("k"), text: "Complete: " + f.name.value, link: "#/patient/tasks", done: false });
    S.save(); ui.closeModal(); ui.toast("Form assigned"); CO.render();
  };

  // pg 48: Family access
  function ptFamily(p) {
    return '<div class="row end mb"><button class="btn primary sm" data-act="invite-family" data-pid="' + p.id + '">' + icon("plus", 14) + " Invite</button></div>" +
      '<div class="card">' + (p.family.map(function (m, i) {
        return '<div class="list-row"><div class="avatar">' + ui.initials(m.name) + '</div><div class="grow"><strong>' + esc(m.name) + '</strong> <span class="muted">· ' + esc(m.relationship) + "</span>" +
          '<div class="small">' + (m.status === "joined" ? "✓ Joined " : "⏳ Invited ") + ui.fmtDate(m.date) + ' · <span class="muted">can view ' + esc(m.canView.join(", ")) + "</span></div></div>" +
          '<button class="btn sm" data-act="fam-change" data-pid="' + p.id + '" data-i="' + i + '">Change</button><button class="btn sm danger" data-act="fam-remove" data-pid="' + p.id + '" data-i="' + i + '">Remove</button></div>';
      }).join("") || '<p class="empty">No family members yet.</p>') + "</div>";
  }
  CO.act["fam-remove"] = function (el) { var p = S.patient(el.getAttribute("data-pid")); var m = p.family.splice(Number(el.getAttribute("data-i")), 1)[0]; S.save(); ui.toast(m.name + " removed"); CO.render(); };
  CO.act["fam-change"] = function (el) {
    var p = S.patient(el.getAttribute("data-pid")), i = el.getAttribute("data-i"), m = p.family[i];
    ui.modal({ title: "Change access · " + m.name, icon: "users", form: "fam-change", formData: p.id + "|" + i, body: '<div class="checks">' + ["Request status", "Appointments", "Forms", "Messages"].map(function (x) { return '<label class="check"><input type="checkbox" name="can" value="' + x + '"' + (m.canView.indexOf(x) !== -1 ? " checked" : "") + "> " + x + "</label>"; }).join("") + "</div>",
      footer: '<button type="button" class="btn" data-act="close-modal">Cancel</button><button class="btn primary">Save</button>' });
  };
  CO.form["fam-change"] = function (f) { var a = f.getAttribute("data-arg").split("|"); S.patient(a[0]).family[a[1]].canView = new FormData(f).getAll("can"); S.save(); ui.closeModal(); ui.toast("Access updated"); CO.render(); };

  // pg 47: Messages tab (in the patient file)
  function ptMessages(p) {
    var fam = p.family.filter(function (m) { return m.status === "joined"; });
    var ids = fam.map(function (m) { var k = Object.keys(S.get().people).find(function (k) { return S.get().people[k].email === m.email; }); return k; }).filter(Boolean);
    var threads = S.threadsFor("ferri").filter(function (t) { return t.people.some(function (x) { return ids.indexOf(x) !== -1; }); });
    return '<div class="card"><div class="row"><label class="check" style="font-weight:600">Messages to <select id="pm-to" style="width:auto">' + (ids.length ? ids.map(function (k) { return '<option value="' + k + '">' + esc(S.person(k).name) + "</option>"; }).join("") : "<option value=\"\">No family member has joined yet</option>") + "</select></label></div>" +
      '<h4>Past conversations</h4>' + (threads.map(function (t) { var l = t.messages[t.messages.length - 1]; return '<a class="list-row" href="#/doctor/messages/inbox/' + t.id + '" style="color:var(--ink)"><span class="muted" style="width:90px">' + ui.fmtDate(l.at) + '</span><strong class="grow">' + esc(t.subject) + '</strong><span class="muted small">' + t.messages.length + " messages</span></a>"; }).join("") || '<p class="muted">No past messages.</p>') +
      '<h4>New message</h4><form class="stack" data-form="pt-msg"><input name="subject" placeholder="Subject" required><textarea id="pm-text" name="text" rows="4" placeholder="Write a message…" required></textarea><div class="row end">' + ui.micBtn("pm-text") + '<button class="btn primary"' + (ids.length ? "" : " disabled") + ">" + icon("send", 15) + " Send</button></div></form></div>";
  }
  CO.form["pt-msg"] = function (f) { var to = document.getElementById("pm-to").value; if (!to) return; S.send("ferri", to, f.subject.value, f.text.value); ui.toast("Message sent"); CO.render(); };

  // ---------- pg 56: Program search ----------
  pages.programs = function () {
    var q = CO.route.query, s = S.get(), text = (q.q || "").toLowerCase();
    var res = s.programs.filter(function (p) {
      var co = S.company(p.companyId).name;
      return (!text || (p.drug + " " + co + " " + p.indication + " " + p.modality).toLowerCase().indexOf(text) !== -1) &&
        (!q.condition || p.condition === q.condition) && (!q.country || p.countries[q.country]) && (!q.type || p.treatmentType === q.type);
    });
    var uniq = function (k) { return s.programs.map(function (p) { return p[k]; }).filter(function (v, i, a) { return a.indexOf(v) === i; }); };
    var sel = function (name, label, opts) { return '<select name="' + name + '"><option value="">' + label + "</option>" + opts.map(function (o) { var v = Array.isArray(o) ? o[0] : o, l = Array.isArray(o) ? o[1] : o; return '<option value="' + v + '"' + (q[name] === v ? " selected" : "") + ">" + esc(l) + "</option>"; }).join("") + "</select>"; };
    var flags = function (codes, max) { return codes.slice(0, max).map(function (c) { return '<span title="' + esc(CO.countryByCode(c).name) + '">' + ui.flag(c) + "</span>"; }).join(" ") + (codes.length > max ? ' <span class="muted small">(+' + (codes.length - max) + " more)</span>" : ""); };
    return { crumbs: "Program search", body: ui.pageHead("Program search", "Every expanded-access program in the Corridor network.", ui.backBtn("#/doctor/dashboard")) +
      '<form class="card row mb" data-form="prog-search"><input name="q" class="grow" style="min-width:220px" placeholder="Search drug, company…" value="' + esc(q.q || "") + '">' +
        '<div style="width:160px">' + sel("condition", "Condition", uniq("condition")) + '</div><div style="width:170px">' + sel("country", "Country", CO.COUNTRIES.map(function (c) { return [c.code, c.name]; })) + '</div><div style="width:190px">' + sel("type", "Treatment type", uniq("treatmentType")) + '</div><button class="btn primary">' + icon("search", 15) + " Search</button></form>" +
      '<p class="muted small">' + res.length + " program" + (res.length === 1 ? "" : "s") + "</p>" +
      res.map(function (p) {
        var open = Object.keys(p.countries).filter(function (k) { return p.countries[k] === "open"; });
        var planned = Object.keys(p.countries).filter(function (k) { return p.countries[k] === "planned"; });
        var notAv = CO.COUNTRIES.map(function (c) { return c.code; }).filter(function (k) { return !p.countries[k]; });
        return '<div class="card"><div class="row between"><div><h3 class="mb0">' + esc(p.drug) + ' <span class="muted">· ' + esc(S.company(p.companyId).name) + '</span></h3><div class="muted small">' + esc(p.indication) + " · " + esc(p.phase) + " · " + esc(p.type) + "</div></div>" + ui.badge(p.modality, "info") + "</div>" +
          '<dl class="dl mt"><dt>Countries available</dt><dd>' + flags(open, 6) + (planned.length ? ' <span class="muted small">· planned: ' + planned.map(ui.flag).join(" ") + "</span>" : "") + "</dd><dt>Not available</dt><dd>" + flags(notAv, 8) + "</dd><dt>Key criteria</dt><dd>" + esc(p.criteria.include.join(" · ")) + "</dd></dl>" +
          '<div class="row mt"><button class="btn" data-act="prog-details" data-id="' + p.id + '">View details</button><a class="btn primary" href="#/doctor/new?program=' + p.id + '">Start request</a></div></div>';
      }).join("") };
  };
  CO.form["prog-search"] = function (f) {
    var q = ["q", "condition", "country", "type"].map(function (k) { return f[k].value ? k + "=" + encodeURIComponent(f[k].value) : ""; }).filter(Boolean).join("&");
    location.hash = "#/doctor/programs" + (q ? "?" + q : "");
  };
  CO.act["prog-details"] = function (el) {
    var p = S.program(el.getAttribute("data-id"));
    ui.modal({ title: p.drug + " · " + S.company(p.companyId).name, icon: "flask", size: "wide", body: '<dl class="dl"><dt>Indication</dt><dd>' + esc(p.indication) + "</dd><dt>Modality</dt><dd>" + esc(p.modality) + "</dd><dt>Phase</dt><dd>" + esc(p.phase) + "</dd><dt>Program type</dt><dd>" + esc(p.type) + "</dd><dt>Dose / route</dt><dd>" + esc(p.dose) + "</dd>" +
      "<dt>Include</dt><dd>" + p.criteria.include.map(esc).join("<br>") + "</dd><dt>Exclude</dt><dd>" + p.criteria.exclude.map(esc).join("<br>") + "</dd><dt>Age</dt><dd>" + p.criteria.minAge + (p.criteria.maxAge ? "–" + p.criteria.maxAge : "+") + "</dd>" +
      "<dt>Countries</dt><dd>" + Object.keys(p.countries).map(function (k) { return ui.ctag(k) + " " + ui.badge(p.countries[k], p.countries[k] === "open" ? "ok" : "warn"); }).join("<br>") + "</dd>" +
      "<dt>Required documents</dt><dd>" + (p.requiredDocs.map(esc).join("<br>") || "—") + "</dd><dt>Follow-up schedule</dt><dd>" + (p.followUp.map(esc).join("<br>") || "—") + "</dd></dl>",
      footer: '<button class="btn" data-act="close-modal">Close</button><a class="btn primary" href="#/doctor/new?program=' + p.id + '" data-act="close-modal-go">Start request</a>' });
  };
  CO.act["close-modal-go"] = function (el) { ui.closeModal(); location.hash = el.getAttribute("href"); };
})();
