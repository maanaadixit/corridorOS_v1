/*
 * Biotech / company interface (sketch pages 58–66). Patients are de-identified: IDs only, no names.
 */
window.CO = window.CO || {};
CO.pages = CO.pages || {};

(function () {
  var ui = CO.ui, esc = ui.esc, icon = ui.icon, S = CO.store;
  var pages = CO.pages.biotech = {};

  function pid(r) { return "PX-" + r.id.slice(4); }
  function status(r) {
    if (r.closed) return [r.closed.result.split(":")[0], ""];
    return [["Draft", ""], ["New – needs review", "warn"], ["Approved – waiting for doctor", "info"], ["Waiting for regulator", "info"], ["Authorised – ready to ship", "warn"], ["Shipped", "info"], ["Delivered", "ok"], ["On treatment", "ok"]][r.stage];
  }
  function src(r) {
    if (r.external) { var e = r.external; return { doctor: e.doctor, site: e.site, diagnosis: e.diagnosis, genetic: e.genetic, age: e.age, clinical: "" }; }
    var p = S.patient(r.patientId), ph = S.get().physician;
    return { doctor: "ferri", site: ph.institution, diagnosis: p.condition, genetic: p.genetic, age: ui.age(p.dob), clinical: p.alsfrs ? "ALSFRS-R " + p.alsfrs + " · FVC " + p.fvc + "%" : "" };
  }
  function greet() { var h = new Date().getHours(); return h < 12 ? "Good morning" : h < 18 ? "Good afternoon" : "Good evening"; }

  // ---------- pg 58: Dashboard ----------
  pages.dashboard = function () {
    var s = S.get(), me = S.person(s.users.biotech), co = S.company(s.biotechCompany), reqs = S.companyRequests();
    var nw = reqs.filter(function (r) { return r.stage === 1 && !r.closed; });
    var team = s.team.find(function (t) { return t.id === s.users.biotech; });
    var progs = s.programs.filter(function (p) { return p.companyId === s.biotechCompany; });
    var countries = {}; progs.forEach(function (p) { Object.keys(p.countries).forEach(function (k) { if (p.countries[k] === "open") countries[k] = 1; }); });
    var byC = {}; reqs.forEach(function (r) { byC[r.country] = (byC[r.country] || 0) + 1; });
    var max = Math.max.apply(null, Object.keys(byC).map(function (k) { return byC[k]; }).concat([1]));
    return { crumbs: "Dashboard", body:
      '<div class="page-head"><div><div class="greeting">' + greet() + ", " + esc(me.name.split(" ")[0]) + '</div><p class="sub">' + esc(co.name) + " · " + esc(team ? team.role : me.role) + "</p></div>" +
      '<div class="row"><button class="btn" data-act="bt-tasks" data-k="mine">' + icon("check", 15) + " My tasks (" + s.biotechTasks.mine.filter(function (t) { return !t.done; }).length + ')</button><button class="btn" data-act="bt-tasks" data-k="team">' + icon("users", 15) + " Team tasks (" + s.biotechTasks.team.filter(function (t) { return !t.done; }).length + ")</button></div></div>" +
      '<div class="stats"><a class="stat hl" href="#/biotech/requests?show=new"><div class="n">' + nw.length + '</div><div class="l">New requests to review</div></a>' +
        '<a class="stat" href="#/biotech/requests"><div class="n">' + reqs.filter(function (r) { return !r.closed; }).length + '</div><div class="l">Open requests</div></a>' +
        '<a class="stat" href="#/biotech/shipments"><div class="n">' + s.shipments.filter(function (x) { return x.status === "due" || x.status === "permit"; }).length + '</div><div class="l">Shipments needing action</div></a>' +
        '<a class="stat" href="#/biotech/programs"><div class="n">' + Object.keys(countries).length + '<span class="muted" style="font-size:1rem">/27</span></div><div class="l">Countries open</div></a></div>' +
      '<div class="split"><div class="card"><div class="card-head"><h3>Review queue</h3><a class="small" href="#/biotech/requests">All requests →</a></div>' +
        (nw.map(function (r) { var x = src(r), prg = S.program(r.programId); return '<div class="list-row"><span class="dot" style="background:var(--' + (r.urgency === "High" ? "bad" : "warn") + ')"></span><div class="grow"><strong>' + pid(r) + "</strong> · " + esc(prg.drug) + " · " + ui.ctag(r.country) + '<div class="muted small">' + esc(S.person(x.doctor).name) + " · " + esc(x.site) + " · received " + ui.fmtDate(r.created) + '</div></div><a class="btn sm primary" href="#/biotech/request/' + r.id + '">Review</a></div>'; }).join("") || '<p class="muted">Queue is clear.</p>') + "</div>" +
      '<div class="side-col"><div class="card"><h3>Requests by country</h3>' + Object.keys(byC).map(function (k) { return '<div class="row small" style="padding:5px 0"><span style="width:110px">' + ui.ctag(k) + '</span><div class="grow">' + ui.bar(byC[k] / max * 100) + '</div><span style="width:20px" class="right">' + byC[k] + "</span></div>"; }).join("") + "</div>" +
        '<div class="card"><h3>Supply</h3>' + progs.map(function (p) { return '<div class="small" style="padding:5px 0"><div class="row between"><strong>' + esc(p.drug) + '</strong><span class="muted">' + p.supply.reserved + " of " + p.supply.available + " courses reserved</span></div>" + ui.bar(p.supply.reserved / p.supply.available * 100) + "</div>"; }).join("") + "</div></div></div>" };
  };
  CO.act["bt-tasks"] = function (el) {
    var k = el.getAttribute("data-k"), list = S.get().biotechTasks[k];
    ui.modal({ title: k === "mine" ? "My tasks" : "Team tasks", icon: "check", size: "narrow", body: list.map(function (t, i) { return '<div class="todo-item' + (t.done ? " done" : "") + '"><input type="checkbox" data-act="bt-task" data-k="' + k + '" data-i="' + i + '"' + (t.done ? " checked" : "") + '><span class="t">' + esc(t.text) + "</span></div>"; }).join("") +
      '<form class="row mt" data-form="bt-task-add" data-arg="' + k + '"><input name="t" placeholder="Add a task…" required><button class="btn">' + icon("plus", 15) + "</button></form>", footer: '<button class="btn primary" data-act="close-modal">Done</button>' });
  };
  CO.act["bt-task"] = function (el) { var t = S.get().biotechTasks[el.getAttribute("data-k")][Number(el.getAttribute("data-i"))]; t.done = !t.done; S.save(); el.closest(".todo-item").classList.toggle("done", t.done); };
  CO.form["bt-task-add"] = function (f) { var k = f.getAttribute("data-arg"); S.get().biotechTasks[k].push({ text: f.t.value, done: false }); S.save(); CO.act["bt-tasks"]({ getAttribute: function () { return k; } }); };

  // ---------- profile ----------
  pages.profile = function () {
    var s = S.get(), me = S.person(s.users.biotech), t = s.team.find(function (x) { return x.id === s.users.biotech; });
    return { crumbs: "My profile", body: ui.pageHead("My profile", "", "") + '<div class="card" style="max-width:720px"><div class="row"><div class="avatar lg">' + ui.initials(me.name) + '</div><div><h2 class="mb0">' + esc(me.name) + '</h2><p class="muted mb0">' + esc(t.role) + " · " + esc(S.company(s.biotechCompany).name) + "</p></div></div>" +
      '<dl class="dl mt"><dt>Email</dt><dd>' + esc(me.email) + "</dd><dt>Countries</dt><dd>" + esc(t.countries.join(", ")) + "</dd><dt>Permissions</dt><dd>" + (/Admin/.test(t.role) ? "Admin: manage team, programs and approvals" : "Member") + "</dd><dt>Two-step sign-in</dt><dd>" + ui.badge("On", "ok") + "</dd></dl></div>" };
  };

  // ---------- pg 59: Requests ----------
  pages.requests = function () {
    var s = S.get(), q = CO.route.query, text = (q.q || "").toLowerCase(), show = q.show || "all";
    var rows = S.companyRequests().filter(function (r) {
      var c = r.closed ? "closed" : r.stage === 1 ? "new" : r.stage === 7 ? "treatment" : "progress";
      return (show === "all" || show === c) && (!text || (pid(r) + " " + r.id).toLowerCase().indexOf(text) !== -1);
    });
    var owners = s.team.map(function (t) { return t.id; });
    return { crumbs: "Requests", body: ui.pageHead("Requests", "Patient names are never shared with the company. Requests show de-identified IDs only.") +
      '<form class="row mb" data-form="bt-search"><input name="q" style="max-width:340px" placeholder="Search ID (patient name not disclosed)" value="' + esc(q.q || "") + '"><button class="btn">' + icon("search", 15) + '</button><label class="check">Show <select name="show" style="width:auto">' + [["all", "All"], ["new", "New – needs review"], ["progress", "In progress"], ["treatment", "On treatment"], ["closed", "Closed"]].map(function (o) { return '<option value="' + o[0] + '"' + (show === o[0] ? " selected" : "") + ">" + o[1] + "</option>"; }).join("") + '</select></label><span class="muted small">Click a header to sort</span></form>' +
      '<div class="card table-wrap"><table class="table"><thead><tr>' + ui.th("Updated") + ui.th("Patient ID") + ui.th("Country") + ui.th("Program") + ui.th("Status") + ui.th("Urgency") + ui.th("Owner") + "</tr></thead><tbody>" +
      (rows.map(function (r) { var st = status(r);
        return '<tr class="click" data-href="#/biotech/request/' + r.id + '"><td data-sort="' + S.lastUpdated(r) + '">' + ui.fmtDate(S.lastUpdated(r)) + "</td><td><strong>" + pid(r) + "</strong></td><td>" + ui.ctag(r.country) + "</td><td>" + esc(S.program(r.programId).drug) + "</td><td>" + ui.badge(st[0], st[1]) + "</td><td>" + ui.badge(r.urgency, r.urgency === "High" ? "bad" : r.urgency === "Medium" ? "warn" : "") + "</td>" +
          '<td><select data-owner="' + r.id + '" style="width:auto;padding:5px 8px">' + owners.map(function (o) { return '<option value="' + o + '"' + (r.owner === o ? " selected" : "") + ">" + esc(S.person(o).name) + "</option>"; }).join("") + "</select></td></tr>";
      }).join("") || '<tr><td colspan="7" class="empty">No requests.</td></tr>') + "</tbody></table></div>",
      after: function () { document.querySelectorAll("[data-owner]").forEach(function (sel) { sel.addEventListener("change", function () { S.request(sel.getAttribute("data-owner")).owner = sel.value; S.save(); ui.toast("Assigned to " + S.person(sel.value).name); }); }); } };
  };
  CO.form["bt-search"] = function (f) { location.hash = "#/biotech/requests?q=" + encodeURIComponent(f.q.value) + "&show=" + f.show.value; };

  // ---------- pg 60: Request view ----------
  var YOUR_STEPS = ["Verify eligibility against program criteria", "Check documents are complete", "Confirm supply and assign a batch", "Assign an owner"];
  pages.request = function (id) {
    var r = S.request(id); if (!r) return { active: "requests", body: '<p class="empty">Not found.</p>' };
    var prg = S.program(r.programId), x = src(r), st = status(r), cty = CO.countryByCode(r.country);
    var c = prg.criteria, met = c.include.length + c.exclude.length;
    r.coSteps = r.coSteps || (r.stage > 1 ? [true, true, true, true] : [false, false, false, !!r.owner]);
    var stepIdx = r.closed ? 0 : r.stage <= 1 ? 0 : r.stage <= 3 ? 1 : r.stage <= 4 ? 2 : 3;
    var docs = r.documents || CO.formsFor(r.country).map(function (f) { return { name: f.name }; });
    return { active: "requests", crumbs: '<a href="#/biotech/requests">Requests</a> › ' + pid(r), body:
      '<div class="page-head"><div><div class="eyebrow">' + esc(r.id) + '</div><h1 class="mb0">' + pid(r) + ' <span class="muted" style="font-size:1.2rem">· ' + ui.ctag(r.country) + " · " + esc(prg.drug) + "</span></h1></div><div class=\"row\">" + ui.badge(st[0], st[1]) + ui.backBtn("#/biotech/requests") + "</div></div>" +
      '<div class="card mb">' + ui.steps(["Received", "Supply approved", "Authorised", "Shipped / on treatment"], r.closed ? -1 : stepIdx + (r.stage >= 5 ? 1 : 0)) + "</div>" +
      '<div class="split"><div class="stack"><div class="card"><h3>From the doctor</h3><dl class="dl mt"><dt>Physician</dt><dd>' + esc(S.person(x.doctor).name) + "</dd><dt>Hospital</dt><dd>" + esc(x.site) + "</dd><dt>Diagnosis</dt><dd>" + esc(x.diagnosis) + " · " + esc(x.genetic) + (x.clinical ? '<div class="muted small">' + esc(x.clinical) + "</div>" : "") + "</dd><dt>Age</dt><dd>" + esc(x.age) + "</dd><dt>Route</dt><dd>" + esc(cty.pathways[r.route || 0].name) + "</dd>" +
          "<dt>Eligibility</dt><dd><strong>" + met + "/" + met + ' met</strong> <span class="muted small">(physician attested)</span>' + c.include.map(function (k) { return '<div class="small">✓ ' + esc(k) + "</div>"; }).join("") + c.exclude.map(function (k) { return '<div class="small">✓ Not: ' + esc(k) + "</div>"; }).join("") + "</dd></dl>" +
          '<button class="btn" data-act="clinical-report" data-id="' + r.id + '">' + icon("file", 15) + " View clinical report</button></div>" +
        '<div class="card"><h3>Documents received</h3>' + docs.map(function (d) { return '<div class="list-row small">' + icon("file", 15) + " " + esc(d.name) + (d.status ? " " + ui.badge(d.status === "signed" || d.status === "received" ? "Received" : "Pending", d.status === "signed" || d.status === "received" ? "ok" : "") : "") + "</div>"; }).join("") + "</div></div>" +
      '<div class="side-col"><div class="card"><h3>Your steps</h3>' + YOUR_STEPS.map(function (t, i) { return '<div class="todo-item' + (r.coSteps[i] ? " done" : "") + '"><input type="checkbox" data-act="co-step" data-id="' + r.id + '" data-i="' + i + '"' + (r.coSteps[i] ? " checked" : "") + '><span class="t small">' + esc(t) + "</span></div>"; }).join("") + "</div>" +
        '<div class="card"><h3>Supply</h3><p class="small mb0">' + prg.supply.reserved + " of " + prg.supply.available + " courses reserved for " + esc(prg.drug) + "</p></div></div></div>" +
      (r.closed ? "" : '<div class="card mt row between"><span class="muted small">' + (r.stage === 1 ? "Approving reserves a course and notifies the doctor." : r.stage === 4 ? "The approver has authorised this request." : "Waiting on the doctor / approver.") + '</span><div class="row"><button class="btn" data-act="compose" data-to="' + x.doctor + '" data-subject="' + r.id + ': question">' + icon("mail", 15) + " Ask doctor a question</button>" +
        (r.stage === 1 ? '<button class="btn danger" data-act="co-decline" data-id="' + r.id + '">Decline</button><button class="btn primary" data-act="co-approve" data-id="' + r.id + '">Approve ✓</button>' : "") +
        (r.stage === 4 ? '<a class="btn primary" href="#/biotech/shipments">Go to shipping →</a>' : "") + "</div></div>") };
  };
  CO.act["co-step"] = function (el) { var r = S.request(el.getAttribute("data-id")); r.coSteps[Number(el.getAttribute("data-i"))] = el.checked; S.save(); el.closest(".todo-item").classList.toggle("done", el.checked); };
  CO.act["clinical-report"] = function (el) {
    var r = S.request(el.getAttribute("data-id")), x = src(r);
    ui.modal({ title: "Clinical report · " + pid(r), icon: "file", size: "wide", body: '<div class="doc-viewer"><div class="doc-h">De-identified clinical summary · PDF preview</div><h2 class="mt">' + pid(r) + "</h2>" +
      [["Diagnosis", x.diagnosis], ["Genetics", x.genetic], ["Age", x.age], ["Clinical scores", x.clinical || "In attached report"], ["Requesting site", x.site], ["Rationale", r.rationale || "Patient not eligible for open clinical trials; physician requests access under the national route."]].map(function (f) { return '<div class="fld"><span>' + f[0] + "</span><span>" + esc(f[1]) + "</span></div>"; }).join("") + "</div>",
      footer: '<button class="btn primary" data-act="close-modal">Close</button>' });
  };
  CO.act["co-approve"] = function (el) {
    var r = S.request(el.getAttribute("data-id")), prg = S.program(r.programId), x = src(r);
    if (!r.coSteps.slice(0, 3).every(Boolean)) { ui.toast("Complete your steps (eligibility, documents, supply) first"); return; }
    S.advance(r.id, S.company(prg.companyId).name + " approved supply", S.get().users.biotech);
    prg.supply.reserved++;
    if (!r.external) r.todo = ["Sign the ethics committee request", "Submit packet to ethics committee"];
    S.send(S.get().users.biotech, x.doctor, "Supply approved · " + r.id, "We've approved supply of " + prg.drug + " for " + r.id + ". A course is reserved.");
    S.get().biotechTasks.mine.forEach(function (t) { if (t.text.indexOf(r.id) !== -1) t.done = true; });
    S.save(); ui.toast("Approved. The doctor has been notified."); CO.render();
  };
  CO.act["co-decline"] = function (el) {
    ui.modal({ title: "Decline request", icon: "x", form: "co-decline", formData: el.getAttribute("data-id"), body: '<label>Reason (shared with the doctor)<select name="why"><option>Patient does not meet program criteria</option><option>Supply not available in this country</option><option>Patient eligible for an open clinical trial</option><option>Other</option></select></label><label class="mt">Message to the doctor<textarea name="msg" rows="3"></textarea></label>',
      footer: '<button type="button" class="btn" data-act="close-modal">Cancel</button><button class="btn danger solid">Decline</button>' });
  };
  CO.form["co-decline"] = function (f) { var r = S.request(f.getAttribute("data-arg")); S.close(r.id, "Declined by company: " + f.why.value, S.get().users.biotech); S.send(S.get().users.biotech, src(r).doctor, "Request declined · " + r.id, f.why.value + ". " + f.msg.value); ui.closeModal(); ui.toast("Declined. The doctor has been notified."); CO.render(); };

  // ---------- pg 61: Programs ----------
  pages.programs = function () {
    var s = S.get(), progs = s.programs.filter(function (p) { return p.companyId === s.biotechCompany; });
    return { crumbs: "Programs", body: ui.pageHead("Programs", "", '<a class="btn primary" href="#/biotech/new-program">' + icon("plus", 15) + " New program</a>") +
      '<div class="card table-wrap"><table class="table"><thead><tr><th>Drug</th><th>Condition</th><th>Open in</th><th>Patients</th><th>Supply</th><th></th></tr></thead><tbody>' + progs.map(function (p) {
        var open = Object.keys(p.countries).filter(function (k) { return p.countries[k] === "open"; });
        var n = s.requests.filter(function (r) { return r.programId === p.id && !r.closed; }).length;
        return "<tr><td><strong>" + esc(p.drug) + '</strong><div class="muted xs">' + p.id + "</div></td><td>" + esc(p.indication) + "</td><td>" + open.length + " countries " + open.map(ui.flag).join(" ") + "</td><td>" + n + "</td><td>" + p.supply.reserved + "/" + p.supply.available + '</td><td><button class="btn sm" data-act="prog-edit" data-id="' + p.id + '">' + icon("pen", 14) + " Edit</button></td></tr>";
      }).join("") + "</tbody></table></div>" };
  };
  CO.act["prog-edit"] = function (el) {
    var p = S.program(el.getAttribute("data-id"));
    ui.modal({ title: "Edit " + p.drug, icon: "flask", form: "prog-edit", formData: p.id, size: "wide", body: '<div class="form-grid"><label>Drug<input name="drug" value="' + esc(p.drug) + '"></label><label>Indication<input name="indication" value="' + esc(p.indication) + '"></label><label>Phase<input name="phase" value="' + esc(p.phase) + '"></label><label>Courses available<input type="number" name="avail" value="' + p.supply.available + '"></label></div>' +
      '<h4>Countries</h4><div class="form-grid three">' + Object.keys(p.countries).map(function (k) { return "<label>" + ui.ctag(k) + '<select name="c-' + k + '">' + ["open", "planned", "paused"].map(function (o) { return "<option" + (p.countries[k] === o ? " selected" : "") + ">" + o + "</option>"; }).join("") + "</select></label>"; }).join("") + "</div>" +
      '<h4>Eligibility (one per line)</h4><textarea name="inc" rows="3">' + esc(p.criteria.include.join("\n")) + "</textarea>" +
      '<hr><button type="button" class="btn danger" data-act="prog-delete" data-id="' + p.id + '">' + icon("x", 14) + " Delete program</button>",
      footer: '<button type="button" class="btn" data-act="close-modal">Cancel</button><button class="btn primary">Save</button>' });
  };
  CO.form["prog-edit"] = function (f) {
    var p = S.program(f.getAttribute("data-arg"));
    p.drug = f.drug.value; p.indication = f.indication.value; p.phase = f.phase.value; p.supply.available = Number(f.avail.value);
    Object.keys(p.countries).forEach(function (k) { p.countries[k] = f["c-" + k].value; });
    p.criteria.include = f.inc.value.split("\n").map(function (x) { return x.trim(); }).filter(Boolean);
    S.save(); ui.closeModal(); ui.toast("Program updated across Corridor"); CO.render();
  };
  CO.act["prog-delete"] = function (el) {
    var id = el.getAttribute("data-id"), s = S.get();
    if (s.requests.some(function (r) { return r.programId === id && !r.closed; })) { ui.toast("This program has open requests and can't be deleted. Pause it instead."); return; }
    s.programs = s.programs.filter(function (p) { return p.id !== id; }); S.save(); ui.closeModal(); ui.toast("Program deleted"); CO.render();
  };

  // ---------- pg 62: New program ----------
  pages["new-program"] = function () {
    return { active: "programs", crumbs: '<a href="#/biotech/programs">Programs</a> › New', body: ui.pageHead("New program", "Published programs appear in doctors' program search immediately.", ui.backBtn("#/biotech/programs")) +
      '<form class="stack" data-form="new-program" style="max-width:860px"><div class="card"><div class="form-grid"><label>Drug <span class="req">*</span><input name="drug" required placeholder="e.g. VNT-310"></label><label>Modality<input name="modality" placeholder="e.g. Small molecule"></label>' +
        '<label>Condition <span class="req">*</span><input name="condition" required placeholder="e.g. ALS"></label><label>Indication<input name="indication" placeholder="e.g. FUS-associated ALS"></label><label>Phase<input name="phase"></label><label>Program type<select name="type"><option>Named patient</option><option>Cohort</option><option>Named patient + cohort</option></select></label></div></div>' +
      '<div class="card"><h3>Eligibility</h3><p class="muted small">One criterion per line.</p><div class="form-grid"><label>Include<textarea name="inc" rows="4"></textarea></label><label>Exclude<textarea name="exc" rows="4"></textarea></label><label>Minimum age<input type="number" name="minAge" value="18"></label><label>Genetic requirement (optional)<input name="genetic"></label></div></div>' +
      '<div class="card"><h3>Countries</h3><div class="checks inline">' + CO.COUNTRIES.map(function (c) { return '<label class="check"><input type="checkbox" name="countries" value="' + c.code + '"> ' + c.flag + " " + esc(c.name) + "</label>"; }).join("") + "</div></div>" +
      '<div class="card"><div class="form-grid"><label>Required documents (one per line)<textarea name="docs" rows="4">Physician request\nSigned patient consent</textarea></label><label>Follow-up schedule (one per line)<textarea name="fu" rows="4">Week 4: safety bloods\nWeek 12: clinical review</textarea></label></div></div>' +
      '<div class="row end"><button class="btn primary lg">Publish</button></div></form>' };
  };
  CO.form["new-program"] = function (f) {
    var s = S.get(), lines = function (v) { return v.split("\n").map(function (x) { return x.trim(); }).filter(Boolean); };
    var countries = {}; new FormData(f).getAll("countries").forEach(function (c) { countries[c] = "open"; });
    s.programs.push({ id: S.uid("prg-"), drug: f.drug.value, modality: f.modality.value || "—", companyId: s.biotechCompany, indication: f.indication.value || f.condition.value, condition: f.condition.value, phase: f.phase.value || "—", type: f.type.value, treatmentType: f.modality.value || "Other", dose: "Per program protocol",
      criteria: { diagnoses: [f.condition.value], genetic: f.genetic.value || null, minAge: Number(f.minAge.value) || 0, maxAge: null, include: lines(f.inc.value), exclude: lines(f.exc.value) },
      countries: countries, requiredDocs: lines(f.docs.value), followUp: lines(f.fu.value), supply: { available: 0, reserved: 0 } });
    S.save(); ui.toast("Published: " + f.drug.value); location.hash = "#/biotech/programs";
  };

  // ---------- pg 63: Shipping ----------
  pages.shipments = function () {
    var s = S.get(), ids = S.companyRequests().map(function (r) { return r.id; });
    var list = s.shipments.filter(function (x) { return ids.indexOf(x.requestId) !== -1; });
    var row = function (x) {
      var r = S.request(x.requestId), base = "<strong>" + pid(r) + "</strong> · " + ui.ctag(r.country) + " · batch " + esc(x.batch);
      if (x.status === "due") return '<div class="list-row"><span style="color:var(--warn)">' + icon("box") + '</span><div class="grow">' + base + ' <span class="muted">· due ' + ui.fmtDate(x.due) + '</span></div><button class="btn sm primary" data-act="mark-shipped" data-id="' + x.id + '">Mark shipped</button></div>';
      if (x.status === "permit") return '<div class="list-row"><span style="color:var(--bad)">' + icon("file") + '</span><div class="grow"><strong>' + pid(r) + "</strong> · " + ui.ctag(r.country) + ' · <span style="color:var(--bad)">import permit needed</span></div><label class="btn sm">' + icon("upload", 14) + ' Upload<input type="file" hidden data-permit="' + x.id + '"></label></div>';
      return '<div class="list-row"><span style="color:var(--' + (x.status === "delivered" ? "ok" : "info") + ')">' + icon("box") + '</span><div class="grow">' + base + '<div class="muted small">Shipped ' + ui.fmtDate(x.shipped) + " · " + (x.status === "delivered" ? "arrived " : "arriving ") + ui.fmtDate(x.arrival) + " · 2–8 °C logger OK</div></div>" + ui.badge(x.status === "delivered" ? "Delivered" : "In transit", x.status === "delivered" ? "ok" : "info") + "</div>";
    };
    var grp = function (t, st) { var l = list.filter(function (x) { return st.indexOf(x.status) !== -1; }); return '<div class="card"><h3>' + t + "</h3>" + (l.map(row).join("") || '<p class="muted small mb0">None.</p>') + "</div>"; };
    return { crumbs: "Shipments", body: ui.pageHead("Shipping", "Batches, cold-chain deliveries and import permits.") + '<div class="stack">' + grp("To ship", ["due"]) + grp("Import permits", ["permit"]) + grp("In transit", ["in-transit"]) + grp("Delivered", ["delivered"]) + "</div>",
      after: function () { document.querySelectorAll("[data-permit]").forEach(function (i) { i.addEventListener("change", function () { var x = s.shipments.find(function (y) { return y.id === i.getAttribute("data-permit"); }); x.permit = i.files[0].name; x.status = "due"; x.batch = "VB-" + (2620 + s.shipments.length); x.due = CO.D(2); S.save(); ui.toast("Permit uploaded. Ready to ship."); CO.render(); }); }); } };
  };
  CO.act["mark-shipped"] = function (el) {
    var x = S.get().shipments.find(function (y) { return y.id === el.getAttribute("data-id"); }), r = S.request(x.requestId);
    if (r.stage < 4) { ui.toast("Not yet authorised by the approver"); return; }
    if (r.stage === 4) S.advance(r.id, "Shipped, batch " + x.batch, S.get().users.biotech);
    x.status = "in-transit"; x.shipped = CO.D(0); x.arrival = CO.D(3); S.save(); ui.toast("Marked shipped. The doctor and pharmacy are notified."); CO.render();
  };

  // ---------- pg 64: Safety & outcomes ----------
  pages.safety = function () {
    var s = S.get(), show = CO.route.query.show || "all";
    var l = s.safety.filter(function (x) { return show === "all" || (show === "flagged" ? x.flagged : !x.flagged); });
    return { crumbs: "Safety", body: ui.pageHead("Safety & outcomes", "Flagged events and weekly data from treating sites.", '<select style="width:auto" onchange="location.hash=\'#/biotech/safety?show=\'+this.value">' + [["all", "Show all"], ["flagged", "Flagged only"], ["data", "Weekly data only"]].map(function (o) { return '<option value="' + o[0] + '"' + (show === o[0] ? " selected" : "") + ">" + o[1] + "</option>"; }).join("") + "</select>") +
      '<div class="card">' + l.map(function (x) {
        var r = S.request(x.requestId);
        if (x.flagged) return '<div class="list-row"><span style="color:var(--' + (x.status === "open" ? "bad" : "ok") + ')">' + icon("flag") + '</span><div class="grow"><strong>' + pid(r) + "</strong> · " + ui.ctag(r.country) + " · “" + esc(x.concern) + '”<div class="muted small">' + (x.status === "open" ? "Report due " + ui.fmtDate(x.due) : "Report filed " + ui.fmtDate(x.filed)) + "</div></div>" +
          '<button class="btn sm" data-act="safety-review" data-id="' + x.id + '">Review</button>' + (x.status === "open" ? '<label class="btn sm primary">' + icon("upload", 14) + ' File report<input type="file" hidden data-safety="' + x.id + '"></label>' : ui.badge("Filed", "ok")) + "</div>";
        return '<div class="list-row"><span style="color:var(--ok)">' + icon("check") + '</span><div class="grow"><strong>' + pid(r) + "</strong> · " + ui.ctag(r.country) + ' · <button class="linkbtn" data-act="safety-review" data-id="' + x.id + '">Week ' + x.week + ' data</button><div class="muted small">Received ' + ui.fmtDate(x.received) + "</div></div></div>";
      }).join("") + "</div>",
      after: function () { document.querySelectorAll("[data-safety]").forEach(function (i) { i.addEventListener("change", function () { var x = s.safety.find(function (y) { return y.id === i.getAttribute("data-safety"); }); x.status = "filed"; x.filed = CO.D(0); x.file = i.files[0].name; S.save(); ui.toast("Safety report filed"); CO.render(); }); }); } };
  };
  CO.act["safety-review"] = function (el) {
    var x = S.get().safety.find(function (y) { return y.id === el.getAttribute("data-id"); }), r = S.request(x.requestId);
    ui.modal({ title: (x.flagged ? "Flagged event · " : "Week " + x.week + " data · ") + pid(r), icon: x.flagged ? "flag" : "chart", size: "wide", body: '<div class="doc-viewer"><div class="doc-h">Received from treating site · PDF preview</div><h2 class="mt">' + pid(r) + " · " + esc(S.program(r.programId).drug) + "</h2>" +
      (x.flagged ? '<div class="fld"><span>Event</span><span>' + esc(x.concern) + '</span></div><div class="fld"><span>Seriousness</span><span>Non-serious (site assessment)</span></div><div class="fld"><span>Action taken</span><span>Monitoring; dose unchanged</span></div><div class="fld"><span>Report due</span><span>' + ui.fmtDate(x.due) + "</span></div>"
        : '<div class="fld"><span>Week</span><span>' + x.week + '</span></div><div class="fld"><span>Functional score</span><span>Stable vs baseline</span></div><div class="fld"><span>Adverse events</span><span>None new</span></div><div class="fld"><span>Received</span><span>' + ui.fmtDate(x.received) + "</span></div>") + "</div>",
      footer: '<button class="btn primary" data-act="close-modal">Close</button>' });
  };

  // ---------- pg 65–66: Team (admin) ----------
  pages.team = function () {
    var s = S.get();
    return { crumbs: "Team", body: ui.pageHead("Team", "Admin only · who handles which countries.", '<button class="btn primary" data-act="team-invite">' + icon("plus", 15) + " Invite</button>") +
      '<div class="card">' + s.team.map(function (t) { var p = S.person(t.id); return '<div class="list-row"><div class="avatar">' + ui.initials(p.name) + '</div><div class="grow"><strong>' + esc(p.name) + '</strong><div class="muted small">' + esc(p.email) + '</div></div><span style="width:200px">' + esc(t.role) + '</span><span style="width:220px" class="small">' + t.countries.map(function (c) { return CO.countryByCode(c) ? ui.flag(c) + " " + c : esc(c); }).join(", ") + '</span><button class="btn sm" data-act="team-edit" data-id="' + t.id + '">' + icon("pen", 14) + " Edit</button></div>"; }).join("") +
      s.invites.map(function (i) { return '<div class="list-row"><div class="avatar" style="background:var(--line)">' + ui.initials(i.name) + '</div><div class="grow"><strong>' + esc(i.name) + '</strong><div class="muted small">' + esc(i.email) + '</div></div><span style="width:200px">' + esc(i.role) + '</span><span style="width:220px" class="small">' + esc(i.countries.join(", ")) + "</span>" + ui.badge("Invited", "warn") + "</div>"; }).join("") + "</div>" };
  };
  var ROLES = ["Admin · EAP lead", "Supply manager", "Medical reviewer", "Pharmacovigilance", "Regulatory affairs", "Viewer"];
  CO.act["team-edit"] = function (el) {
    var t = S.get().team.find(function (x) { return x.id === el.getAttribute("data-id"); }), p = S.person(t.id);
    ui.modal({ title: "Edit " + p.name, icon: "users", form: "team-edit", formData: t.id, body: '<div class="form-grid"><label>Name<input name="name" value="' + esc(p.name) + '"></label><label>Email<input name="email" value="' + esc(p.email) + '"></label><label>Role<select name="role">' + ROLES.map(function (r) { return "<option" + (r === t.role ? " selected" : "") + ">" + r + "</option>"; }).join("") + '</select></label><label>Countries (codes, comma-separated)<input name="countries" value="' + esc(t.countries.join(", ")) + '"></label></div>' +
      '<hr><button type="button" class="btn danger" data-act="team-remove" data-id="' + t.id + '">Remove access</button>', footer: '<button type="button" class="btn" data-act="close-modal">Cancel</button><button class="btn primary">Save</button>' });
  };
  CO.form["team-edit"] = function (f) { var s = S.get(), t = s.team.find(function (x) { return x.id === f.getAttribute("data-arg"); }); s.people[t.id].name = f.name.value; s.people[t.id].email = f.email.value; t.role = f.role.value; t.countries = f.countries.value.split(",").map(function (x) { return x.trim(); }).filter(Boolean); S.save(); ui.closeModal(); ui.toast("Saved"); CO.render(); };
  CO.act["team-remove"] = function (el) { var s = S.get(), id = el.getAttribute("data-id"); if (id === s.users.biotech) { ui.toast("You can't remove your own admin access"); return; } s.team = s.team.filter(function (x) { return x.id !== id; }); S.save(); ui.closeModal(); ui.toast("Access removed"); CO.render(); };
  CO.act["team-invite"] = function () {
    ui.modal({ title: "Invite a team member", icon: "users", form: "team-invite", body: '<div class="form-grid"><label>First name<input name="first" required></label><label>Last name<input name="last" required></label><label class="span2">Email<input type="email" name="email" required></label><label>Role<select name="role">' + ROLES.map(function (r) { return "<option>" + r + "</option>"; }).join("") + '</select></label><label>Countries<input name="countries" placeholder="e.g. IT, FR"><span class="field-hint">Leave blank for all countries</span></label></div>',
      footer: '<button type="button" class="btn" data-act="copy" data-text="https://corridor.example/invite/vantera-team">' + icon("link", 15) + ' Generate invite link</button><button class="btn primary">' + icon("send", 15) + " Send invite</button>" });
  };
  CO.form["team-invite"] = function (f) { S.get().invites.push({ name: f.first.value + " " + f.last.value, email: f.email.value, role: f.role.value, countries: f.countries.value ? f.countries.value.split(",").map(function (x) { return x.trim(); }) : ["All countries"] }); S.save(); ui.closeModal(); ui.toast("Invite sent to " + f.email.value); CO.render(); };
})();
