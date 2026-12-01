/*
 * Doctor interface, part 2 (sketch pages 32–46):
 * open request (overview, documents, treatment, activity), sign/view, upload,
 * the "… more" side menu with its popups, and the new-request wizard + confirmation.
 */
window.CO = window.CO || {};
CO.pages = CO.pages || {};

(function () {
  var ui = CO.ui, esc = ui.esc, icon = ui.icon, S = CO.store;
  var pages = CO.pages.doctor = CO.pages.doctor || {};

  var PARTY = function (id) { return id === "patient" ? "Patient / family" : S.person(id).name; };
  var DOC_STATUS = { signed: ["Signed", "ok"], received: ["Received", "ok"], "needs-signature": ["Needs your signature", "warn"], missing: ["Missing", "bad"], waiting: ["Waiting", ""] };

  function header(r, tab) {
    var p = S.patient(r.patientId), prg = S.program(r.programId);
    var tabs = [["overview", "Overview"], ["documents", "Documents"], ["treatment", "Treatment"], ["activity", "Activity"]];
    var dp = S.docProgress(r);
    return '<div class="req-head mb"><div><div class="eyebrow">' + esc(r.id) + (r.closed ? " · closed" : "") + '</div><h1 class="mb0">' + esc(S.patientName(p)) + ' <span class="muted" style="font-size:1.2rem">· ' + p.id + '</span></h1><p class="sub">' + esc(prg.drug) + " · " + esc(S.company(prg.companyId).name) + " · " + ui.ctag(r.country) + "</p></div>" +
      '<div class="row">' + ui.backBtn("#/doctor/requests", "All requests") + "</div></div>" +
      '<div class="tabs">' + tabs.map(function (t) { return '<a class="tab' + (t[0] === tab ? " on" : "") + '" href="#/doctor/request/' + r.id + "/" + t[0] + '">' + t[1] + (t[0] === "documents" && dp.total ? '<span class="count">' + dp.done + "/" + dp.total + "</span>" : "") + "</a>"; }).join("") +
      '<button class="tab" data-act="open-more">' + icon("more", 16) + " More</button></div>";
  }

  // ---------- pg 32: Open request ----------
  pages.request = function (id, tab) {
    var r = S.request(id);
    if (!r || r.external) return { active: "requests", body: '<p class="empty">Request not found.</p>' };
    if (r.stage === 0 && !r.closed) { location.replace("#/doctor/new?draft=" + r.id); return { active: "requests", body: "" }; }
    tab = tab || "overview";
    var body = { overview: overview, documents: documents, treatment: treatment, activity: activity }[tab](r);
    return { active: "requests", crumbs: '<a href="#/doctor/requests">Requests</a> › ' + esc(r.id), body: header(r, tab) + body + moreMenu(r) };
  };

  function overview(r) {
    var s = S.get(), prg = S.program(r.programId), cty = CO.countryByCode(r.country), pw = cty.pathways[r.route || 0], p = S.patient(r.patientId);
    var dates = s.stages.map(function (_, i) { var h = r.history.filter(function (x) { return x.stage === i; })[0]; return h && h.date; });
    var co = S.company(prg.companyId).name;
    var coStatus = r.stage >= 2 ? ui.badge("Supply approved " + ui.fmtDate(dates[2]), "ok") : r.stage === 1 ? ui.badge("Reviewing request", "warn") : ui.badge("Not sent", "");
    var ec = cty.ethicsCommitteeRequired === false ? ui.badge("Not required", "") : r.stage >= 4 ? ui.badge("Approved " + ui.fmtDate(dates[4]), "ok") : r.stage === 3 ? ui.badge("Under review", "warn") : ui.badge("Not yet submitted", "");
    var ph = r.stage >= 6 ? ui.badge("Received " + ui.fmtDate(dates[6]), "ok") : r.stage === 5 ? ui.badge("Delivery in transit", "info") : ui.badge("Waiting for shipment", "");
    var fam = p.family.length ? p.family.map(function (m) { return esc(m.name) + " " + ui.badge(m.status === "joined" ? "Joined" : "Invited", m.status === "joined" ? "ok" : "warn"); }).join("<br>") : '<button class="btn sm" data-act="invite-family" data-pid="' + p.id + '">Invite family</button>';
    var th = S.threadsFor("ferri").find(function (t) { return t.subject.indexOf(r.id) !== -1; }) || S.threadsFor("ferri").find(function (t) { return t.people.indexOf("sofia") !== -1 && r.patientId === "P-1001"; });
    var last = th && th.messages[th.messages.length - 1];
    var action = "";
    if (!r.closed) {
      if (r.stage === 2) action = '<a class="btn primary" href="#/doctor/request/' + r.id + '/documents">Prepare ethics submission →</a>';
      if (r.stage === 3) action = '<button class="btn primary" data-act="record-decision" data-id="' + r.id + '">Record approval decision</button>';
      if (r.stage === 5) action = '<button class="btn primary" data-act="adv" data-id="' + r.id + '" data-msg="Delivery confirmed at hospital pharmacy">Confirm delivery at pharmacy</button>';
      if (r.stage === 6) action = '<button class="btn primary" data-act="adv" data-id="' + r.id + '" data-msg="First dose administered">Record first dose</button>';
    }
    return '<div class="card mb"><div class="row between"><div><strong>' + esc(prg.drug) + "</strong> · " + ui.ctag(r.country) + " · " + esc(pw.type) + ' <span class="muted">· treatment ID ' + r.id.replace("REQ", "TX") + "</span></div>" + (r.closed ? ui.badge(r.closed.result, "") : ui.badge(s.stages[r.stage], r.stage === 7 ? "ok" : "info")) + "</div>" +
      '<div class="mt">' + ui.steps(s.stages, r.closed ? -1 : r.stage, dates) + "</div>" +
      '<div class="kv"><div><span>Submitted</span>' + ui.fmtDate(r.created) + "</div><div><span>Route</span>" + esc(pw.name) + "</div><div><span>Potential timeline</span>" + esc(cty.typicalTimeline) + "</div></div>" +
      (action ? '<div class="row mt">' + action + "</div>" : "") + "</div>" +
      '<div class="split"><div class="stack"><div class="card"><h3>To-do</h3>' + ((r.todo || []).length ? r.todo.map(function (t) { return '<div class="todo-item"><input type="checkbox" data-act="todo-done" data-id="' + r.id + '" data-t="' + esc(t) + '"><span class="t">' + esc(t) + "</span></div>"; }).join("") : '<p class="muted mb0">Nothing outstanding.</p>') + "</div>" +
        '<div class="card"><h3>Who\'s involved</h3><div class="involved mt">' +
          '<span class="muted">Company</span><div>' + esc(co) + " " + coStatus + "</div>" +
          '<span class="muted">Ethics committee</span><div>' + esc(S.get().physician.ethicsCommittee || "—") + " " + ec + "</div>" +
          '<span class="muted">Regulator</span><div>' + esc(cty.regulatorShort) + "</div>" +
          '<span class="muted">Hospital pharmacy</span><div>Dr. Rita Villa ' + ph + "</div>" +
          '<span class="muted">Family</span><div>' + fam + "</div>" + ((r.collaborators || []).length ? '<span class="muted">Collaborators</span><div>' + r.collaborators.map(function (c) { return esc(c.name) + ' <span class="muted small">(' + esc(c.level) + ")</span>"; }).join("<br>") + "</div>" : "") +
        "</div></div></div>" +
      '<div class="side-col"><div class="card"><h3>Key dates</h3><dl class="dl small" style="grid-template-columns:110px 1fr">' +
          "<dt>Created</dt><dd>" + ui.fmtDate(r.created) + "</dd>" + (dates[4] ? "<dt>Approved</dt><dd>" + ui.fmtDate(dates[4]) + "</dd>" : "") + (r.treatment ? "<dt>Approved until</dt><dd>" + ui.fmtDate(r.treatment.until) + "</dd>" : "") +
          (dates[7] ? "<dt>First dose</dt><dd>" + ui.fmtDate(dates[7]) + "</dd>" : "") + "<dt>Last update</dt><dd>" + ui.fmtDate(S.lastUpdated(r)) + "</dd></dl></div>" +
        '<div class="card"><h3>Supply</h3><p class="small mb0">' + (r.treatment ? esc(r.treatment.supply) : r.stage >= 2 ? "Course reserved by " + esc(co) : "Awaiting company decision") + "</p></div>" +
        '<div class="card"><h3>Latest message</h3>' + (last ? '<p class="small">"' + esc(last.text) + '"</p><div class="row between"><span class="muted xs">' + esc(S.person(last.from).name) + " · " + ui.fmtDate(last.at) + '</span><a class="small" href="#/doctor/messages/inbox/' + th.id + '">Open →</a></div>' : '<p class="muted small mb0">No messages for this treatment yet.</p>') + "</div></div></div>";
  }
  CO.act["todo-done"] = function (el) { var r = S.request(el.getAttribute("data-id")); r.todo = r.todo.filter(function (t) { return t !== el.getAttribute("data-t"); }); S.log(r, "Done: " + el.getAttribute("data-t")); S.save(); ui.toast("Marked done"); CO.render(); };
  CO.act["adv"] = function (el) { S.advance(el.getAttribute("data-id"), el.getAttribute("data-msg")); ui.toast(el.getAttribute("data-msg")); CO.render(); };
  CO.act["record-decision"] = function (el) {
    var id = el.getAttribute("data-id");
    ui.modal({ title: "Record approval decision", icon: "scale", form: "decision", formData: id, body: '<div class="form-grid"><label>Decision<select name="d"><option value="approved">Approved</option><option value="more">More information requested</option><option value="rejected">Not approved</option></select></label><label>Decision date<input type="date" name="date" value="' + CO.D(0) + '"></label><label class="span2">Reference / notes<input name="ref" placeholder="e.g. Ethics committee ref. 2026/114"></label><label class="span2">Decision letter<input type="file" name="file"></label></div>',
      footer: '<button type="button" class="btn" data-act="close-modal">Cancel</button><button class="btn primary">Save decision</button>' });
  };
  CO.form["decision"] = function (f) {
    var r = S.request(f.getAttribute("data-arg"));
    if (f.d.value === "approved") { S.advance(r.id, "Ethics committee / regulator approved" + (f.ref.value ? " (" + f.ref.value + ")" : "")); r.todo = ["Confirm pharmacy contact for shipment"]; }
    else if (f.d.value === "more") { S.log(r, "More information requested by approver" + (f.ref.value ? ": " + f.ref.value : "")); r.todo = (r.todo || []).concat(["Respond to approver's information request"]); }
    else { S.close(r.id, "Not approved by approver"); }
    if (f.file.files[0]) r.documents.push({ id: S.uid("d"), name: "Decision letter: " + f.file.files[0].name, party: "ferri", status: "received", date: CO.D(0) });
    S.save(); ui.closeModal(); ui.toast("Decision recorded"); CO.render();
  };

  // ---------- pg 33: Documents ----------
  function documents(r) {
    var dp = S.docProgress(r), docs = r.documents || [];
    var missing = docs.filter(function (d) { return d.status === "missing" || d.status === "needs-signature" || d.status === "waiting"; });
    var canSubmit = r.stage === 2;
    return '<div class="card"><div class="row between"><div class="row grow" style="max-width:520px"><strong>Documents</strong><span class="muted">' + dp.done + " of " + dp.total + '</span><div class="grow">' + ui.bar(dp.total ? dp.done / dp.total * 100 : 0) + "</div></div>" +
      '<div class="row"><button class="btn" data-act="download-all" data-id="' + r.id + '">' + icon("download", 15) + ' Download all</button><a class="btn primary" href="#/doctor/upload/' + r.id + '">' + icon("upload", 15) + " Upload new</a></div></div>" +
      (missing.length ? '<div class="card tint flat mt" style="padding:12px 16px">' + missing.map(function (d) { return '<div class="row between small"><span>' + icon("alert", 14) + " <strong>" + esc(d.name) + "</strong>: " + esc(DOC_STATUS[d.status][0].toLowerCase()) + " (" + esc(PARTY(d.party)) + ')</span><a href="#" data-act="go-fix" data-doc="' + d.id + '">Go fix →</a></div>'; }).join("") + "</div>" : "") +
      '<div class="table-wrap mt"><table class="table"><thead><tr><th>Person / party responsible</th><th>Form name</th><th>Sign / view</th><th>Status</th><th>Date received</th><th>Download</th></tr></thead><tbody>' +
      docs.map(function (d) {
        var st = DOC_STATUS[d.status];
        var act = d.status === "needs-signature" ? '<a class="btn sm primary" href="#/doctor/sign/' + r.id + "/" + d.id + '">' + icon("pen", 14) + " Sign</a>" : d.status === "missing" ? '<a class="btn sm" href="#/doctor/upload/' + r.id + '">Upload</a>' : '<a class="btn sm" href="#/doctor/sign/' + r.id + "/" + d.id + '">View</a>';
        return '<tr id="doc-' + d.id + '"><td>' + esc(PARTY(d.party)) + "</td><td><strong>" + esc(d.name) + "</strong>" + (d.autofill ? '<div class="muted xs">Autofilled from profile</div>' : "") + "</td><td>" + act + "</td><td>" + ui.badge(st[0], st[1]) + "</td><td>" + ui.fmtDate(d.date) + '</td><td><button class="iconbtn" data-act="dl-doc" data-id="' + r.id + '" data-doc="' + d.id + '" title="Download">' + icon("download", 15) + "</button></td></tr>";
      }).join("") + "</tbody></table></div>" +
      (canSubmit ? '<div class="row end mt"><button class="btn primary" data-act="submit-ethics" data-id="' + r.id + '">' + icon("send", 15) + " Submit to ethics committee</button></div>" : "") + "</div>";
  }
  CO.act["go-fix"] = function (el) { var row = document.getElementById("doc-" + el.getAttribute("data-doc")); if (row) { row.scrollIntoView({ behavior: "smooth", block: "center" }); row.style.background = "var(--warn-bg)"; } };
  CO.act["submit-ethics"] = function (el) {
    var r = S.request(el.getAttribute("data-id"));
    var blocking = r.documents.filter(function (d) { return d.status === "needs-signature" || d.status === "missing"; });
    if (blocking.length) { ui.modal({ title: "Not ready to submit yet", icon: "alert", body: "<p>These documents need attention first:</p><ul>" + blocking.map(function (d) { return "<li><strong>" + esc(d.name) + "</strong>: " + esc(DOC_STATUS[d.status][0].toLowerCase()) + "</li>"; }).join("") + "</ul>", footer: '<button class="btn primary" data-act="close-modal">OK</button>' }); return; }
    S.advance(r.id, "Packet submitted to ethics committee; " + CO.countryByCode(r.country).regulatorShort + " notified");
    r.todo = ["Wait for ethics committee opinion"]; S.save(); ui.toast("Submitted to the ethics committee"); CO.render();
  };
  function docText(r, d) {
    var f = CO.formsFor(r.country).find(function (x) { return x.id === d.autofill; });
    var ctx = CO.formContext(S.patient(r.patientId), S.program(r.programId), r.rationale || "See attached clinical summary");
    var lines = ["CORRIDOR OS · " + d.name, r.id + " · " + CO.countryByCode(r.country).name, ""];
    if (f) f.fields.forEach(function (k) { lines.push((CO.FIELD_LABELS[k] || k) + ": " + (CO.resolveField(k, ctx) || "")); });
    else lines.push("Uploaded document: " + (d.file || d.name));
    if (d.status === "signed") lines.push("", "Signed electronically: " + (d.signedBy || "on file") + " · " + d.date);
    return lines.join("\n");
  }
  function download(name, text) { var a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([text], { type: "text/plain" })); a.download = name; document.body.appendChild(a); a.click(); a.remove(); }
  CO.act["dl-doc"] = function (el) { var r = S.request(el.getAttribute("data-id")), d = r.documents.find(function (x) { return x.id === el.getAttribute("data-doc"); }); download(r.id + "-" + d.name.replace(/\W+/g, "-").toLowerCase() + ".txt", docText(r, d)); };
  CO.act["download-all"] = function (el) {
    var r = S.request(el.getAttribute("data-id"));
    download(r.id + "-all-documents.txt", r.documents.map(function (d) { return docText(r, d); }).join("\n\n------------------------------\n\n"));
    ui.toast("Downloaded (demo: production exports signed PDFs)");
  };

  // ---------- pg 34: Sign / view ----------
  pages.sign = function (rid, did) {
    var r = S.request(rid), d = r && r.documents.find(function (x) { return x.id === did; });
    if (!d) return { active: "requests", body: '<p class="empty">Document not found.</p>' };
    var f = CO.formsFor(r.country).find(function (x) { return x.id === d.autofill; });
    var ctx = CO.formContext(S.patient(r.patientId), S.program(r.programId), r.rationale || "Patient with rapidly progressive ALS and a confirmed C9ORF72 repeat expansion; not eligible for open trials. See attached clinical summary.");
    var ph = S.get().physician;
    return { active: "requests", crumbs: '<a href="#/doctor/request/' + r.id + '/documents">' + esc(r.id) + "</a> › " + esc(d.name), body:
      '<div class="row between mb"><h1 class="mb0">' + esc(d.name) + "</h1>" + ui.backBtn("#/doctor/request/" + r.id + "/documents") + "</div>" +
      '<div class="doc-viewer"><div class="row between"><span class="doc-h">' + esc(CO.countryByCode(r.country).regulatorShort) + " · " + esc(r.id) + '</span><span class="doc-h">' + (f ? esc(f.lang) : "Uploaded file") + "</span></div>" +
        '<h2 class="mt">' + esc(d.name) + "</h2>" +
        (f ? f.fields.filter(function (k) { return k !== "physician.signature"; }).map(function (k) { var v = CO.resolveField(k, ctx); return '<div class="fld"><span>' + esc(CO.FIELD_LABELS[k] || k) + "</span><span>" + (v ? esc(v) : '<span class="tbv">Missing: add to profile / record</span>') + "</span></div>"; }).join("") : '<p class="muted">' + esc(d.file || "Document received from " + PARTY(d.party)) + "</p>") +
        (d.status === "signed" ? '<div class="sigline"><span class="muted">Signed:</span><span class="signed-stamp">' + esc(d.signedBy || ph.signature || "Elena Ferri") + '</span><span class="muted small">' + ui.fmtDate(d.date) + "</span></div>" :
         d.status === "needs-signature" ? '<form class="sigline" data-form="sign" data-arg="' + r.id + "|" + d.id + '"><span style="white-space:nowrap">Dr. sign ✕</span><input name="sig" class="grow" value="' + esc(ph.signature || "") + '" placeholder="Type your full name" required><button class="btn primary">' + icon("pen", 15) + " Sign</button></form>" : "") +
      "</div>" };
  };
  CO.form["sign"] = function (f) {
    var a = f.getAttribute("data-arg").split("|");
    S.signDoc(a[0], a[1], f.sig.value); ui.toast("Signed"); location.hash = "#/doctor/request/" + a[0] + "/documents";
  };

  // ---------- pg 35: Upload ----------
  pages.upload = function (rid) {
    var r = S.request(rid);
    return { active: "requests", crumbs: '<a href="#/doctor/request/' + rid + '/documents">' + esc(rid) + "</a> › Upload", body:
      '<div class="row between mb"><h1 class="mb0">Upload a document</h1>' + ui.backBtn("#/doctor/request/" + rid + "/documents") + "</div>" +
      '<div class="card"><div class="dropzone" id="dz">' + icon("upload", 34) + '<h3 class="mt">Drag & drop files here</h3><p class="muted">or</p><label class="btn primary" style="display:inline-flex;flex-direction:row">Select from computer<input type="file" id="dz-file" multiple hidden></label>' +
      '<p class="muted small mt">PDF, JPG or PNG. ' + (r.documents.some(function (d) { return d.status === "missing" || d.status === "waiting"; }) ? "Your file will be attached to the first missing document." : "") + "</p></div></div>",
      after: function () {
        var dz = document.getElementById("dz"), inp = document.getElementById("dz-file");
        var take = function (files) { Array.prototype.forEach.call(files, function (f) { S.uploadDoc(rid, f.name); }); ui.toast("Uploaded " + files.length + " file" + (files.length > 1 ? "s" : "")); location.hash = "#/doctor/request/" + rid + "/documents"; };
        dz.addEventListener("dragover", function (e) { e.preventDefault(); dz.classList.add("over"); });
        dz.addEventListener("dragleave", function () { dz.classList.remove("over"); });
        dz.addEventListener("drop", function (e) { e.preventDefault(); take(e.dataTransfer.files); });
        inp.addEventListener("change", function () { if (inp.files.length) take(inp.files); });
      } };
  };

  // ---------- pg 36: Treatment ----------
  function treatment(r) {
    var t = r.treatment, prg = S.program(r.programId);
    if (!t) return '<div class="card empty">' + icon("flask", 30) + '<p class="mt-s">Treatment details appear here once the request is approved and the first dose is given.</p><p class="small">Program follow-up schedule: ' + esc(prg.followUp.join(" · ") || "—") + "</p></div>";
    return '<div class="card mb"><h3>Summary</h3><div class="kv"><div><span>Drug</span>' + esc(prg.drug) + "</div><div><span>Approved</span>" + ui.fmtDate(t.approved) + "</div><div><span>Approved until</span>" + ui.fmtDate(t.until) + '</div><div style="grid-column:span 2"><span>Dosage</span>' + esc(t.dosage) + "</div><div><span>Requirements</span>" + esc(t.reqs) + "</div></div></div>" +
      '<div class="split"><div class="stack"><div class="card"><h3>Flagged / updates</h3>' + (t.flagged.map(function (x) { return '<div class="list-row"><span style="color:var(--bad)">' + icon("flag") + '</span><span class="grow">' + esc(x) + "</span></div>"; }).join("") || '<p class="muted mb0">Nothing flagged.</p>') + "</div>" +
        '<div class="card"><h3>Follow-up schedule <span class="muted small">(from program)</span></h3>' + t.followUps.map(function (f, i) {
          return '<div class="todo-item' + (f.done ? " done" : "") + '"><input type="checkbox" data-act="fu" data-id="' + r.id + '" data-i="' + i + '"' + (f.done ? " checked" : "") + '><span class="t grow">' + esc(f.label) + '</span><span class="muted small">' + ui.fmtDate(f.date) + "</span></div>";
        }).join("") + "</div></div>" +
      '<div class="side-col"><div class="card"><h3>Supply</h3><p class="small mb0">' + esc(t.supply) + '</p></div><div class="card"><h3>Data collected <span class="muted small">(to outcomes database)</span></h3>' + t.data.map(function (x) { return '<div class="list-row small">' + esc(x) + "</div>"; }).join("") + "</div></div></div>" +
      (r.closed ? "" : '<div class="row mt"><button class="btn" data-act="dose-change" data-id="' + r.id + '">' + icon("pen", 15) + ' Change dosage</button><button class="btn danger" data-act="stop-tx" data-id="' + r.id + '">' + icon("stop", 15) + ' Stop treatment</button><span class="muted small">Both actions need your signature.</span></div>');
  }
  CO.act["fu"] = function (el) { var r = S.request(el.getAttribute("data-id")), f = r.treatment.followUps[Number(el.getAttribute("data-i"))]; f.done = !f.done; if (f.done) S.log(r, "Follow-up done: " + f.label); S.save(); CO.render(); };
  function sigField() { return '<div class="sigline" style="margin-top:18px"><span style="white-space:nowrap">Dr. sign ✕</span><input name="sig" class="grow" value="' + esc(S.get().physician.signature || "") + '" required></div>'; }
  CO.act["dose-change"] = function (el) {
    ui.modal({ title: "Change dosage", icon: "pen", form: "dose-change", formData: el.getAttribute("data-id"), body: '<div class="stack"><label>New dosage<input name="dose" required placeholder="e.g. Reduce to every 6 weeks"></label><label>Reason<textarea name="why" rows="2" required></textarea></label><label class="check"><input type="checkbox" name="notify" checked> Notify the company and pharmacy</label>' + sigField() + "</div>",
      footer: '<button type="button" class="btn" data-act="close-modal">Cancel</button><button class="btn primary">Sign & change dosage</button>' });
  };
  CO.form["dose-change"] = function (f) { var r = S.request(f.getAttribute("data-arg")); r.treatment.dosage = f.dose.value; S.log(r, "Dosage changed (signed): " + f.dose.value + " · " + f.why.value); S.save(); ui.closeModal(); ui.toast("Dosage changed"); CO.render(); };
  CO.act["stop-tx"] = function (el) {
    ui.modal({ title: "Stop treatment", icon: "stop", form: "stop-tx", formData: el.getAttribute("data-id"), body: '<div class="stack"><label>Reason<select name="why"><option>Adverse event</option><option>Disease progression</option><option>Patient decision</option><option>Other</option></select></label><label>Last dose date<input type="date" name="last" value="' + CO.D(0) + '"></label><label>Notes<textarea name="notes" rows="2"></textarea></label><p class="small" style="color:var(--bad)">The company, pharmacy and family will be notified. This closes the treatment.</p>' + sigField() + "</div>",
      footer: '<button type="button" class="btn" data-act="close-modal">Cancel</button><button class="btn danger solid">Sign & stop treatment</button>' });
  };
  CO.form["stop-tx"] = function (f) { S.close(f.getAttribute("data-arg"), "Stopped: " + f.why.value + " (last dose " + ui.fmtDate(f.last.value) + ")"); ui.closeModal(); ui.toast("Treatment stopped"); CO.render(); };

  // ---------- pg 37: Activity ----------
  function activity(r) {
    var show = CO.route.query.show || "all", who = CO.route.query.who || "everyone";
    var items = r.history.slice().reverse().filter(function (h) {
      var typ = /sign/i.test(h.text) ? "documents" : /ship|deliver|pharmacy|dose/i.test(h.text) ? "supply" : /approv|ethics|submit|regulat/i.test(h.text) ? "approvals" : "other";
      return (show === "all" || show === typ) && (who === "everyone" || h.who === who);
    });
    var people = r.history.map(function (h) { return h.who; }).filter(function (v, i, a) { return a.indexOf(v) === i; });
    return '<div class="card"><div class="row between mb"><h3 class="mb0">Activity · timeline</h3><div class="row"><label class="check">Show <select id="act-show" style="width:auto">' + [["all", "All"], ["approvals", "Approvals"], ["documents", "Documents"], ["supply", "Supply"], ["other", "Other"]].map(function (o) { return '<option value="' + o[0] + '"' + (show === o[0] ? " selected" : "") + ">" + o[1] + "</option>"; }).join("") + "</select></label>" +
      '<select id="act-who" style="width:auto"><option value="everyone">Everyone</option>' + people.map(function (p) { return '<option value="' + p + '"' + (who === p ? " selected" : "") + ">" + esc(p === "ethics" ? "Ethics committee" : S.person(p).name) + "</option>"; }).join("") + '</select><button class="btn" data-act="print">' + icon("printer", 15) + " Export PDF</button></div></div>" +
      '<ul class="timeline">' + (items.map(function (h) {
        return '<li><span class="when">' + ui.fmtDate(h.date) + '</span><span><span class="who">' + esc(h.who === "ethics" ? "Ethics committee" : S.person(h.who).name) + "</span> → " + esc(h.text) + "</span>" +
          (/sign|upload|submit/i.test(h.text) ? '<a class="btn sm" href="#/doctor/request/' + r.id + '/documents">View</a>' : /ship|deliver|dose/i.test(h.text) ? '<a class="btn sm" href="#/doctor/request/' + r.id + '/treatment">View</a>' : "<span></span>") + "</li>";
      }).join("") || '<li class="empty">No activity matches.</li>') + "</ul></div>";
  }
  document.addEventListener("change", function (e) {
    if (e.target.id === "act-show" || e.target.id === "act-who") location.hash = "#/doctor/request/" + CO.route.parts[2] + "/activity?keep=1&show=" + document.getElementById("act-show").value + "&who=" + document.getElementById("act-who").value;
  });

  // ---------- pg 38: "… more" side menu ----------
  function moreMenu(r) {
    var items = [["download-all", "download", "Download all documents"], ["print-summary", "printer", "Print summary (1-page overview)"], ["add-colleague", "users", "Add colleague / collaborator"], ["renew", "refresh", "Renew request"],
      ["copy-tx", "copy", "Copy treatment to another patient"], ["other-country", "globe", "Request in a different country"], ["transfer", "swap", "Transfer to another doctor"],
      ["withdraw", "x", "Withdraw request", true], ["complete", "check", "Mark as complete"], ["report-wrong", "flag", "Feedback / report wrong information"]];
    return '<div class="scrim" data-act="close-more"></div><aside class="more-menu" aria-label="More actions"><div class="row between mb"><h3 class="mb0">More actions</h3><button class="iconbtn" data-act="close-more">' + icon("x", 15) + "</button></div>" +
      items.map(function (x) { return '<button class="' + (x[3] ? "dangerous" : "") + '" data-act="' + x[0] + '" data-id="' + r.id + '"' + (r.closed && /withdraw|complete|renew|transfer/.test(x[0]) ? " disabled style=\"opacity:.4\"" : "") + ">" + icon(x[1], 17) + esc(x[2]) + "</button>"; }).join("") + "</aside>";
  }
  CO.act["open-more"] = function () { document.querySelector(".more-menu").classList.add("open"); document.querySelector(".scrim").classList.add("show"); };
  CO.act["close-more"] = function () { var m = document.querySelector(".more-menu"); if (m) { m.classList.remove("open"); document.querySelector(".scrim").classList.remove("show"); } };
  function fromMenu(fn) { return function (el, e) { CO.act["close-more"](); fn(S.request(el.getAttribute("data-id")), el, e); }; }
  var dangerNote = function (t) { return '<p class="small" style="color:var(--bad);font-weight:600">' + esc(t) + "</p>"; };

  CO.act["print-summary"] = fromMenu(function (r) {
    var p = S.patient(r.patientId), prg = S.program(r.programId), cty = CO.countryByCode(r.country);
    ui.modal({ title: "Request summary · " + r.id, icon: "printer", size: "wide", body: '<div class="doc-viewer"><div class="doc-h">Corridor OS · one-page summary · ' + ui.fmtDate(CO.D(0)) + "</div><h2 class=\"mt\">" + esc(S.patientName(p)) + " · " + esc(prg.drug) + "</h2>" +
      [["Request", r.id], ["Patient", S.patientName(p) + " · " + p.id + " · " + ui.age(p.dob) + " y"], ["Diagnosis", p.condition + " · " + p.genetic], ["Program", prg.drug + " (" + S.company(prg.companyId).name + ")"], ["Country / route", cty.name + " · " + cty.pathways[r.route || 0].name], ["Status", r.closed ? r.closed.result : S.get().stages[r.stage]], ["Documents", S.docProgress(r).done + " of " + S.docProgress(r).total + " complete"], ["Physician", "Dr. " + S.get().physician.first + " " + S.get().physician.last + ", " + S.get().physician.institution]]
        .map(function (x) { return '<div class="fld"><span>' + x[0] + "</span><span>" + esc(x[1]) + "</span></div>"; }).join("") + '<h4>Timeline</h4><div class="small" style="font-family:var(--sans)">' + r.history.map(function (h) { return ui.fmtDate(h.date) + " · " + esc(h.text); }).join("<br>") + "</div></div>",
      footer: '<button class="btn" data-act="close-modal">Close</button><button class="btn primary" data-act="print">' + icon("printer", 15) + " Print</button>" });
  });

  // pg 38 (popup): add colleague
  CO.act["add-colleague"] = fromMenu(function (r) {
    ui.modal({ title: "Add colleague / collaborator", icon: "users", form: "add-colleague", formData: r.id, body: '<div class="form-grid"><label>Colleague name<input name="name" required></label><label>Email<input type="email" name="email" required></label><label>Role<input name="role" placeholder="e.g. Research coordinator"></label><label>Hospital<input name="hospital" value="' + esc(S.get().physician.institution) + '"></label>' +
      '<label class="span2">Access type<select name="scope"><option>This request only</option><option>All requests for ' + esc(S.patientName(S.patient(r.patientId))) + "</option></select></label>" +
      '<div class="span2 checks inline"><label class="check"><input type="radio" name="level" value="View" checked> View</label><label class="check"><input type="radio" name="level" value="Edit (limited)"> Edit (limited)</label><label class="check"><input type="radio" name="level" value="Full access"> Full access</label></div>' +
      '<label class="span2">Message (optional)<textarea name="msg" rows="2"></textarea></label></div>', footer: '<button type="button" class="btn" data-act="close-modal">Cancel</button><button class="btn primary">' + icon("send", 15) + " Send invite</button>" });
  });
  CO.form["add-colleague"] = function (f) { var r = S.request(f.getAttribute("data-arg")); (r.collaborators = r.collaborators || []).push({ name: f.name.value, email: f.email.value, level: f.level.value, scope: f.scope.value }); S.log(r, "Invited " + f.name.value + " (" + f.level.value + ")"); S.save(); ui.closeModal(); ui.toast("Invite sent to " + f.email.value); CO.render(); };

  CO.act["renew"] = fromMenu(function (r) {
    ui.modal({ title: "Renew request", icon: "refresh", form: "renew", formData: r.id, body: '<p class="muted">Ask the company and approver to extend this request.</p><div class="form-grid"><label>Current end<input disabled value="' + (r.treatment ? ui.fmtDate(r.treatment.until) : "—") + '"></label><label>Extend until<input type="date" name="until" value="' + CO.D(240) + '" required></label><label class="span2">Clinical justification<textarea name="why" rows="3" required></textarea></label></div>',
      footer: '<button type="button" class="btn" data-act="close-modal">Cancel</button><button class="btn primary">Send renewal</button>' });
  });
  CO.form["renew"] = function (f) { var r = S.request(f.getAttribute("data-arg")); S.log(r, "Renewal requested until " + ui.fmtDate(f.until.value)); r.todo = (r.todo || []).concat(["Wait for renewal decision"]); S.save(); ui.closeModal(); ui.toast("Renewal sent to the company and approver"); CO.render(); };

  // pg 39: copy treatment
  CO.act["copy-tx"] = fromMenu(function (r) {
    var prg = S.program(r.programId), cty = CO.countryByCode(r.country);
    var opts = S.get().patients.filter(function (p) { return p.id !== r.patientId; }).map(function (p) { return '<option value="' + p.id + '">' + esc(S.patientName(p)) + " · " + p.id + " · " + esc(p.condition) + "</option>"; }).join("");
    ui.modal({ title: "Copy treatment to another patient", icon: "copy", form: "copy-tx", formData: r.id, size: "wide", body: '<p><strong>Copying:</strong> ' + esc(prg.drug) + " · " + esc(cty.name) + " · " + esc(cty.pathways[r.route || 0].type) + " · " + r.id + "</p>" +
      '<label>Patient<div class="row"><select name="pid" class="grow">' + opts + '</select><button type="button" class="btn" data-act="add-patient">' + icon("plus", 14) + " Add new patient</button></div></label>" +
      '<div class="grid2 mt"><div class="card tint flat"><h4 style="margin-top:0;color:var(--ok)">✓ Will be copied</h4><ul class="copy-list small"><li>Program and drug</li><li>Country and route</li><li>Your physician details (autofill)</li><li>Required document list</li></ul></div>' +
      '<div class="card flat"><h4 style="margin-top:0;color:var(--bad)">✕ Won\'t be copied</h4><ul class="copy-list small"><li>Patient details and eligibility</li><li>Consent and genetic reports</li><li>Signatures and approvals</li><li>Messages and activity</li></ul></div></div>',
      footer: '<button type="button" class="btn" data-act="close-modal">Cancel</button><button class="btn primary">Start request →</button>' });
  });
  CO.form["copy-tx"] = function (f) { var r = S.request(f.getAttribute("data-arg")); ui.closeModal(); location.hash = "#/doctor/new?patient=" + f.pid.value + "&program=" + r.programId + "&country=" + r.country + "&step=3"; };

  // pg 40: request in other country
  CO.act["other-country"] = fromMenu(function (r) {
    var p = S.patient(r.patientId), prg = S.program(r.programId);
    var opts = CO.COUNTRIES.filter(function (c) { return c.code !== r.country; }).map(function (c) { return '<option value="' + c.code + '"' + (prg.countries[c.code] === "open" ? "" : "") + ">" + esc(c.name) + (prg.countries[c.code] ? " (program " + prg.countries[c.code] + ")" : "") + "</option>"; }).join("");
    ui.modal({ title: "Request in another country", icon: "globe", form: "other-country", formData: r.id, size: "wide", body: '<p><strong>' + esc(S.patientName(p)) + "</strong> · " + esc(prg.drug) + "</p>" +
      '<label>New country<select name="c" id="oc-c">' + opts + '</select></label><div id="oc-table" class="mt"></div>' +
      '<div class="mt"><div class="small" style="font-weight:600;color:var(--ink-2)">What to do with this request</div><div class="checks inline mt-s"><label class="check"><input type="radio" name="keep" value="keep" checked> Keep active</label><label class="check"><input type="radio" name="keep" value="withdraw"> Withdraw once the new one is approved</label></div></div>' +
      '<div class="grid2 mt"><div class="small"><strong>Carries over:</strong> patient record, eligibility, clinical rationale, your profile</div><div class="small"><strong>Still needed:</strong> the new country\'s forms, consent in the local language, local approval</div></div>',
      footer: '<button type="button" class="btn" data-act="close-modal">Cancel</button><button class="btn primary">Start request →</button>',
      onOpen: function (root) {
        var sel = root.querySelector("#oc-c");
        var draw = function () {
          var a = CO.countryByCode(r.country), b = CO.countryByCode(sel.value);
          var row = function (l, fa, fb) { return "<tr><td class=\"muted\">" + l + "</td><td>" + fa + "</td><td>" + fb + "</td></tr>"; };
          root.querySelector("#oc-table").innerHTML = '<table class="table"><thead><tr><th>Compare routes</th><th>' + a.flag + " " + esc(a.name) + " (current)</th><th>" + b.flag + " " + esc(b.name) + " (new)</th></tr></thead><tbody>" +
            row("Regulator", esc(a.regulatorShort), esc(b.regulatorShort)) + row("Route", esc(a.pathways[0].name), esc(b.pathways[0].name)) + row("Approver", esc(a.pathways[0].approver), esc(b.pathways[0].approver)) +
            row("Program status", esc(prg.countries[a.code] || "not available"), esc(prg.countries[b.code] || "not available")) + row("Timeline", esc(a.typicalTimeline), esc(b.typicalTimeline)) + row("Data", ui.verifyTag(a), ui.verifyTag(b)) + "</tbody></table>";
        };
        sel.addEventListener("change", draw); draw();
      } });
  });
  CO.form["other-country"] = function (f) { var r = S.request(f.getAttribute("data-arg")); if (f.keep.value === "withdraw") S.log(r, "Will withdraw once request in " + CO.countryByCode(f.c.value).name + " is approved"); S.save(); ui.closeModal(); location.hash = "#/doctor/new?patient=" + r.patientId + "&program=" + r.programId + "&country=" + f.c.value + "&step=4"; };

  // pg 41: transfer
  CO.act["transfer"] = fromMenu(function (r) {
    ui.modal({ title: "Transfer request to another physician", icon: "swap", form: "transfer", formData: r.id, size: "wide", body: '<div class="form-grid"><label class="span2">Transfer to<div class="row"><select name="to" class="grow"><option value="greco">Dr. Luca Greco · Policlinico Demo</option><option value="moreau">Dr. Amélie Moreau · CHU Demo Lyon</option><option value="new">Someone not on Corridor…</option></select><button type="button" class="btn" data-act="copy" data-text="https://corridor.example/invite/physician">' + icon("link", 14) + " Invite doctor</button></div></label>" +
      '<div class="span2"><div class="small" style="font-weight:600;color:var(--ink-2)">What are you transferring?</div><div class="checks mt-s"><label class="check"><input type="radio" name="what" value="This request only" checked> This request only</label><label class="check"><input type="radio" name="what" value="All requests for this patient"> All requests for ' + esc(S.patientName(S.patient(r.patientId))) + '</label><label class="check"><input type="radio" name="what" value="All my patients\' requests"> All of my patients\' requests (I am leaving this hospital)</label></div></div>' +
      '<label>Reason<select name="reason"><option>Patient moving</option><option>Leave / absence</option><option>Leaving the hospital</option><option>Specialist referral</option><option>Other</option></select></label><span></span>' +
      '<label>Starting<input type="date" name="from" value="' + CO.D(0) + '"></label><label>Until<input type="date" name="until"><span class="check xs" style="font-weight:500"><input type="checkbox" name="indef" checked> Indefinitely</span></label>' +
      '<div class="span2"><div class="small" style="font-weight:600;color:var(--ink-2)">My access after transfer</div><div class="checks inline mt-s"><label class="check"><input type="radio" name="after" value="view only" checked> View only</label><label class="check"><input type="radio" name="after" value="no access"> Remove all access</label></div></div>' +
      '<label class="span2">Notes for the new physician<textarea name="notes" rows="3"></textarea></label></div>',
      footer: '<button type="button" class="btn" data-act="close-modal">Cancel</button><button class="btn primary">' + icon("send", 15) + " Send transfer</button>" });
  });
  CO.form["transfer"] = function (f) {
    var r = S.request(f.getAttribute("data-arg")), to = f.to.value === "new" ? "a new physician" : S.person(f.to.value).name;
    S.log(r, "Transfer sent to " + to + " (" + f.what.value + "; " + f.reason.value + "); my access: " + f.after.value);
    if (f.to.value !== "new") S.send("ferri", f.to.value, "Transfer: " + r.id, "I'm transferring " + f.what.value.toLowerCase() + " to you. " + f.notes.value);
    S.save(); ui.closeModal(); ui.toast("Transfer sent. They'll need to accept it."); CO.render();
  };

  // pg 42: withdraw
  CO.act["withdraw"] = fromMenu(function (r) {
    var prg = S.program(r.programId), started = r.stage >= 7;
    ui.modal({ title: "Withdraw this request", icon: "x", form: "withdraw", formData: r.id, body: '<p><strong>' + esc(prg.drug) + "</strong> · " + r.id + " · status: " + esc(S.get().stages[r.stage]) + "</p>" +
      '<div class="form-grid"><label>Reason<select name="reason"><option>Patient enrolled in a clinical trial</option><option>Patient decision</option><option>No longer clinically appropriate</option><option>Approved product now available</option><option>Other</option></select></label><label>If other, why?<input name="other"></label><label class="span2">Other notes (optional)<textarea name="notes" rows="2"></textarea></label></div>' +
      (started ? '<h4>Because treatment has started, you need to complete:</h4><div class="checks">' + ["Record the last dose given", "Arrange return of unused supply", "File a final safety report"].map(function (x) { return '<label class="check"><input type="checkbox" required> ' + x + "</label>"; }).join("") + "</div>" : "") +
      '<h4>We will notify</h4><ul class="small"><li>' + esc(S.company(prg.companyId).name) + "</li><li>Ethics committee / " + esc(CO.countryByCode(r.country).regulatorShort) + "</li><li>Hospital pharmacy</li><li>Family members with access</li></ul>" +
      dangerNote("This cannot be undone. You may start a new request later.") + '<label class="check"><input type="checkbox" required> I understand</label>',
      footer: '<button type="button" class="btn" data-act="close-modal">Cancel</button><button class="btn danger solid">Withdraw request</button>' });
  });
  CO.form["withdraw"] = function (f) { S.close(f.getAttribute("data-arg"), "Withdrawn: " + (f.reason.value === "Other" ? f.other.value || "Other" : f.reason.value)); ui.closeModal(); ui.toast("Request withdrawn"); CO.render(); };

  // pg 43: mark complete
  CO.act["complete"] = fromMenu(function (r) {
    var radios = function (name, opts) { return '<div class="checks mt-s">' + opts.map(function (o, i) { return '<label class="check"><input type="radio" name="' + name + '" value="' + o + '"' + (i ? "" : " checked") + "> " + o + "</label>"; }).join("") + "</div>"; };
    ui.modal({ title: "Mark treatment as complete", icon: "check", form: "complete", formData: r.id, body: '<div class="small" style="font-weight:600;color:var(--ink-2)">Why is it ending?</div>' + radios("why", ["Planned course completed", "Product approved and commercially available", "Patient moved to a clinical trial", "Other"]) +
      '<label class="mt">Last dose<input type="date" name="last" value="' + CO.D(0) + '" style="max-width:200px"></label>' +
      '<div class="small mt" style="font-weight:600;color:var(--ink-2)">What\'s next for the patient?</div>' + radios("next", ["Continue standard care", "Transition to commercial supply", "Enrol in a clinical trial", "Palliative / supportive care"]) +
      '<h4>To finish</h4><div class="checks">' + ["Final safety report filed", "Outcomes form completed", "Unused supply returned / documented"].map(function (x) { return '<label class="check"><input type="checkbox" required> ' + x + "</label>"; }).join("") + "</div>" +
      '<h4>We will notify</h4><p class="small mb0">The company, the ethics committee / regulator, the hospital pharmacy and the family.</p>',
      footer: '<button type="button" class="btn" data-act="close-modal">Cancel</button><button class="btn primary">Mark as complete</button>' });
  });
  CO.form["complete"] = function (f) { S.close(f.getAttribute("data-arg"), "Completed: " + f.why.value + " · next: " + f.next.value); ui.closeModal(); ui.toast("Marked as complete"); CO.render(); };

  // pg 44: report wrong information
  CO.act["report-wrong"] = fromMenu(function (r) {
    var c = CO.countryByCode(r.country);
    ui.modal({ title: "Report wrong information", icon: "flag", form: "report-wrong", formData: r.id, size: "wide", body: '<div class="form-grid"><label>Country<input name="country" value="' + esc(c.name) + '"></label><label>Route<input name="route" value="' + esc(c.pathways[r.route || 0].name) + '"></label></div>' +
      '<div class="small mt" style="font-weight:600;color:var(--ink-2)">What\'s the issue?</div><div class="checks mt-s">' + ["Information is out of date", "Wrong form or missing field", "Wrong approver or contact", "Missing step", "Other (please describe)"].map(function (o, i) { return '<label class="check"><input type="radio" name="issue" value="' + o + '"' + (i ? "" : " checked") + "> " + o + "</label>"; }).join("") + "</div>" +
      '<div class="form-grid mt"><label>Which part of Corridor?<input name="part" placeholder="e.g. Italy country page, step 4"></label><label>What should it say instead?<input name="fix"></label></div>' +
      '<div class="small mt" style="font-weight:600;color:var(--ink-2)">How do you know?</div><div class="checks inline mt-s"><label class="check"><input type="radio" name="how" value="My own experience" checked> My own experience</label><label class="check"><input type="radio" name="how" value="Regulator / ethics committee"> Regulator / ethics committee</label><label class="check"><input type="radio" name="how" value="Official document"> Official document</label></div>' +
      '<label class="mt">Upload or link a source<input name="source" placeholder="https://…"></label>' +
      '<div class="checks mt"><label class="check"><input type="checkbox" name="blocking"> This is blocking my request right now</label><label class="check"><input type="checkbox" name="contact" checked> You can contact me about this</label></div>',
      footer: '<button type="button" class="btn" data-act="close-modal">Cancel</button><button class="btn primary">' + icon("send", 15) + " Send report</button>" });
  });
  CO.form["report-wrong"] = function (f) {
    S.reportIssue("doctor", { topic: "Wrong information: " + f.country.value, text: f.issue.value + " · " + f.part.value + " → " + f.fix.value + " (source: " + f.how.value + (f.source.value ? ", " + f.source.value : "") + ")" + (f.blocking.checked ? " · BLOCKING" : "") });
    ui.closeModal(); ui.toast("Thanks! Our regulatory team will verify and update it."); CO.render();
  };

  // ---------- pg 45: New request wizard ----------
  var STEPS = ["Patient", "Treatment", "Eligibility", "Route", "Documents"];
  CO.wiz = null;
  function wizInit() {
    var q = CO.route.query, s = S.get();
    if (q.draft) {
      var d = S.request(q.draft);
      if (!CO.wiz || CO.wiz.id !== d.id) CO.wiz = { id: d.id, patientId: d.patientId, programId: d.programId, country: d.country, route: d.route || 0, urgency: d.urgency, rationale: d.rationale || "", step: d.draftStep || 1, confirmed: [] };
    } else if (!CO.wiz || CO.wiz.fresh !== location.hash.split("?")[1]) {
      var p = q.patient ? S.patient(q.patient) : null, prg = q.program ? S.program(q.program) : null;
      CO.wiz = { fresh: location.hash.split("?")[1], patientId: p ? p.id : "", programId: prg ? prg.id : "", country: q.country || (p ? p.country : "IT"), route: 0, urgency: "Medium", rationale: "",
        step: Number(q.step) || (p && prg ? 3 : p ? 2 : 1), confirmed: [] };
      if (!p && prg) CO.wiz.step = 1;
    }
    void s;
    return CO.wiz;
  }
  pages["new"] = function () {
    var w = wizInit(), s = S.get(), body;
    var p = w.patientId && S.patient(w.patientId), prg = w.programId && S.program(w.programId);
    if (w.step === 1) {
      body = '<h3>Who is this request for?</h3><div class="stack mt">' + s.patients.map(function (x) {
        return '<label class="card flat row" style="cursor:pointer;flex-direction:row;padding:14px 16px' + (x.id === w.patientId ? ";border-color:var(--c-500);background:var(--c-50)" : "") + '"><input type="radio" name="pick" data-act="wz-set" data-k="patientId" data-v="' + x.id + '"' + (x.id === w.patientId ? " checked" : "") + '><div class="grow"><strong>' + esc(S.patientName(x)) + '</strong> <span class="muted">· ' + x.id + '</span><div class="muted small">' + esc(x.condition) + " · " + esc(x.genetic) + " · " + ui.age(x.dob) + " y · " + ui.ctag(x.country) + "</div></div></label>";
      }).join("") + '<button type="button" class="btn" data-act="add-patient">' + icon("plus", 15) + " Add new patient</button></div>";
    } else if (w.step === 2) {
      body = '<h3>Which treatment?</h3><p class="muted">Programs for ' + esc(p.condition) + ", ranked by match for " + esc(S.patientName(p)) + '. <a href="#/doctor/programs">Search all programs</a></p><div class="stack">' +
        s.programs.filter(function (x) { return x.condition === p.condition; }).map(function (x) {
          var m = CO.match(p, x, w.country);
          return '<label class="card flat row" style="cursor:pointer;flex-direction:row;padding:14px 16px' + (x.id === w.programId ? ";border-color:var(--c-500);background:var(--c-50)" : "") + '"><input type="radio" data-act="wz-set" data-k="programId" data-v="' + x.id + '"' + (x.id === w.programId ? " checked" : "") + '><div class="grow"><strong>' + esc(x.drug) + '</strong> <span class="muted">· ' + esc(S.company(x.companyId).name) + '</span><div class="muted small">' + esc(x.indication) + " · " + esc(x.phase) + " · " + esc(x.type) + "</div></div>" + ui.badge(m.label, m.tone) + "</label>";
        }).join("") + "</div>";
    } else if (w.step === 3) {
      var m = CO.match(p, prg, w.country);
      body = '<div class="row between"><h3 class="mb0">Eligibility: ' + esc(S.patientName(p)) + " × " + esc(prg.drug) + "</h3>" + ui.badge(m.label, m.tone) + "</div>" +
        '<label class="mt" style="max-width:300px">Country of treatment<select data-wz="country">' + CO.COUNTRIES.map(function (c) { return '<option value="' + c.code + '"' + (c.code === w.country ? " selected" : "") + ">" + esc(c.name) + (prg.countries[c.code] ? " · program " + prg.countries[c.code] : "") + "</option>"; }).join("") + "</select></label>" +
        '<h4>Checked automatically</h4><div class="stack">' + m.checks.map(function (c) { return '<div class="row"><span style="color:var(--' + (c.ok ? "ok" : c.soft ? "warn" : "bad") + ')">' + icon(c.ok ? "check" : c.soft ? "alert" : "x") + "</span>" + esc(c.label) + "</div>"; }).join("") + "</div>" +
        '<h4>Confirm clinically</h4><div class="checks">' + m.toConfirm.map(function (t, i) { return '<label class="check"><input type="checkbox" data-act="wz-confirm" data-i="' + i + '"' + (w.confirmed.indexOf(i) !== -1 ? " checked" : "") + "> " + esc(t) + "</label>"; }).join("") + "</div>" +
        (m.status !== "yes" ? '<div class="card tint flat mt" style="padding:12px 16px;color:var(--warn)">' + icon("alert", 15) + " This program isn't open to this patient in " + esc(CO.countryByCode(w.country).name) + ". Pick another country, or save the draft and we'll alert you if it opens.</div>" : "");
    } else if (w.step === 4) {
      var cty = CO.countryByCode(w.country);
      body = '<div class="row between"><h3 class="mb0">Route in ' + cty.flag + " " + esc(cty.name) + "</h3>" + ui.verifyTag(cty) + '</div><div class="split mt"><div class="stack">' + cty.pathways.map(function (pw, i) {
        return '<label class="card flat" style="cursor:pointer;padding:16px 18px' + (i === w.route ? ";border-color:var(--c-500);background:var(--c-50)" : "") + '"><span class="row"><input type="radio" data-act="wz-set" data-k="route" data-v="' + i + '"' + (i === w.route ? " checked" : "") + '><strong style="color:var(--ink)">' + esc(pw.type) + '</strong></span><dl class="dl small mt-s" style="font-weight:400"><dt>Name</dt><dd>' + esc(pw.name) + "</dd><dt>Legal basis</dt><dd>" + esc(pw.legalBasis) + "</dd><dt>Who applies</dt><dd>" + esc(pw.whoApplies) + "</dd><dt>Approver</dt><dd>" + esc(pw.approver) + "</dd><dt>Cost</dt><dd>" + esc(pw.cost) + "</dd></dl></label>";
      }).join("") + '<label style="max-width:240px">Urgency<select data-wz="urgency">' + ["High", "Medium", "Low"].map(function (u) { return "<option" + (u === w.urgency ? " selected" : "") + ">" + u + "</option>"; }).join("") + "</select></label></div>" +
        '<div class="card flat"><h3>Steps in ' + esc(cty.name) + "</h3>" + (cty.steps.length ? '<ol class="small">' + cty.steps.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ol>" : '<p class="muted small">Step-by-step process still being verified for ' + esc(cty.name) + ". Corridor uses the EU generic packet.</p>") + '<p class="muted small">Timeline: ' + esc(cty.typicalTimeline) + '</p><details><summary>Official forms & sources (' + (cty.officialForms || []).length + ")</summary>" + CO.formsList(cty) + "</details></div></div>";
    } else {
      var forms = CO.formsFor(w.country), ctx = CO.formContext(p, prg, w.rationale), total = 0, filled = 0;
      body = '<h3>Documents</h3><p class="muted">Forms are filled from your profile and the patient record. Add your clinical rationale and attachments.</p>' +
        forms.map(function (f) {
          var rows = f.fields.map(function (k) { total++; var v = CO.resolveField(k, ctx); if (v) filled++; return '<div class="fld" style="display:grid;grid-template-columns:200px 1fr;padding:5px 0;border-bottom:1px dotted var(--line);font-size:.88rem"><span class="muted">' + esc(CO.FIELD_LABELS[k] || k) + "</span><span>" + (k === "rationale" ? '<span class="muted">From your rationale below</span>' : v ? "✓ " + esc(v) : '<span class="tbv">Missing: <a href="#/doctor/profile">add to profile</a></span>') + "</span></div>"; }).join("");
          return '<details class="card flat mb" style="padding:12px 16px"><summary><strong>' + esc(f.name) + '</strong> <span class="muted small">· ' + esc(f.lang) + "</span></summary>" + rows + "</details>";
        }).join("") + '<p class="small"><span class="badge ok">' + filled + " of " + total + " fields autofilled</span></p>" +
        '<label class="mt">Clinical rationale <span class="req">*</span><textarea id="wz-rat" data-wz="rationale" rows="4" placeholder="Diagnosis, progression, treatments tried, why no trial is possible…">' + esc(w.rationale || (p.notes ? "Patient with " + p.condition + " (" + p.genetic + "). " + p.notes : "")) + "</textarea></label>" + ui.micBtn("wz-rat") +
        '<h4>Attachments</h4><div class="checks">' + ["Genetic test report", "Recent clinical summary", "ALSFRS-R / FVC results"].map(function (a, i) { return '<label class="check"><input type="checkbox" name="att" value="' + a + '"' + (i < 2 ? " checked" : "") + "> " + a + "</label>"; }).join("") + '<label class="check">Other file <input type="file" id="wz-file" style="width:auto"></label></div>';
    }
    var canNext = w.step === 1 ? !!w.patientId : w.step === 2 ? !!w.programId : w.step === 3 ? CO.match(p, prg, w.country).status === "yes" : true;
    return { active: "requests", crumbs: '<a href="#/doctor/requests">Requests</a> › New request', body:
      '<div class="row between mb"><h1 class="mb0">New request</h1><button class="btn" data-act="wz-save">' + icon("back", 15) + " Save / exit</button></div>" +
      '<div class="wizard-steps">' + STEPS.map(function (l, i) { var n = i + 1; return (i ? '<span class="wline' + (n <= w.step ? " done" : "") + '"></span>' : "") + '<span class="wstep' + (n < w.step ? " done" : n === w.step ? " cur" : "") + '"><span class="n">' + (n < w.step ? "✓" : n) + "</span>" + l + "</span>"; }).join("") + "</div>" +
      (p && w.step > 1 ? '<p class="muted small">Patient: <strong>' + esc(S.patientName(p)) + "</strong>" + (prg && w.step > 2 ? " · Treatment: <strong>" + esc(prg.drug) + "</strong>" : "") + "</p>" : "") +
      '<div class="card" id="wz-body">' + body + "</div>" +
      '<div class="row between mt"><button class="btn" data-act="wz-back"' + (w.step === 1 ? " disabled" : "") + ">← Back</button>" +
      '<div class="row"><span class="muted small" id="wz-saved">' + (w.id ? "Draft saved ✓" : "") + "</span>" +
      (w.step < 5 ? '<button class="btn primary" data-act="wz-next"' + (canNext ? "" : " disabled") + ">Next →</button>" : '<button class="btn primary" data-act="wz-submit">' + icon("send", 15) + " Submit request</button>") + "</div></div>",
      after: function () {
        document.querySelectorAll("[data-wz]").forEach(function (el) {
          el.addEventListener(el.tagName === "TEXTAREA" ? "input" : "change", function () { CO.wiz[el.getAttribute("data-wz")] = el.value; if (el.tagName !== "TEXTAREA") { if (el.getAttribute("data-wz") === "country") CO.wiz.route = 0; wzRender(); } });
        });
      } };
  };
  function wzRender() { var y = window.scrollY; CO.render(); window.scrollTo(0, y); }
  CO.act["wz-set"] = function (el) { var k = el.getAttribute("data-k"), v = el.getAttribute("data-v"); CO.wiz[k] = k === "route" ? Number(v) : v; if (k === "patientId") CO.wiz.country = S.patient(v).country; wzRender(); };
  CO.act["wz-confirm"] = function (el) { var i = Number(el.getAttribute("data-i")), c = CO.wiz.confirmed, j = c.indexOf(i); if (j === -1) c.push(i); else c.splice(j, 1); };
  CO.act["wz-next"] = function () {
    var w = CO.wiz;
    if (w.step === 3) { var m = CO.match(S.patient(w.patientId), S.program(w.programId), w.country); if (w.confirmed.length < m.toConfirm.length) { ui.toast("Confirm each clinical criterion to continue"); return; } }
    w.step++; autosave(); wzRender();
  };
  CO.act["wz-back"] = function () { if (CO.wiz.step > 1) { CO.wiz.step--; wzRender(); } };
  function autosave() {
    var w = CO.wiz; if (!w.patientId || !w.programId) return;
    w.id = S.saveDraft({ id: w.id, patientId: w.patientId, programId: w.programId, country: w.country, route: w.route, urgency: w.urgency, rationale: w.rationale, draftStep: w.step });
  }
  CO.act["wz-save"] = function () {
    var w = CO.wiz;
    if (w.patientId && w.programId) { autosave(); ui.toast("Draft saved"); } else ui.toast("Nothing to save yet");
    CO.wiz = null; location.hash = "#/doctor/requests/progress";
  };
  CO.act["wz-submit"] = function () {
    var w = CO.wiz;
    if (!w.rationale || w.rationale.trim().length < 10) { var t = document.getElementById("wz-rat"); w.rationale = t.value; if (w.rationale.trim().length < 10) { ui.toast("Add a short clinical rationale"); t.focus(); return; } }
    var att = Array.prototype.map.call(document.querySelectorAll("input[name=att]:checked"), function (x) { return x.value; });
    var fi = document.getElementById("wz-file"); if (fi && fi.files[0]) att.push(fi.files[0].name);
    var r = S.createRequest({ patientId: w.patientId, programId: w.programId, country: w.country, route: w.route, urgency: w.urgency, rationale: w.rationale, attachments: att, replaceId: w.id });
    CO.wiz = null; location.hash = "#/doctor/sent/" + r.id;
  };

  // ---------- pg 46: Confirmation ----------
  pages.sent = function (id) {
    var r = S.request(id), p = S.patient(r.patientId), prg = S.program(r.programId), cty = CO.countryByCode(r.country);
    return { active: "requests", crumbs: "Request sent", body: '<div class="card center" style="max-width:760px;margin:20px auto;padding:44px 36px">' +
      '<div style="width:64px;height:64px;border-radius:50%;background:var(--ok-bg);color:var(--ok);display:grid;place-items:center;margin:0 auto">' + icon("send", 28) + '</div><h1 class="mt">Request sent!</h1><p class="muted">' + esc(S.patientName(p)) + " · " + esc(prg.drug) + " · " + cty.flag + " " + esc(cty.name) + " · " + r.id + "</p>" +
      '<div class="card tint flat mt" style="text-align:left"><h3>What happens next</h3><ol class="small">' +
        "<li>" + esc(S.company(prg.companyId).name) + " reviews the request and confirms supply (usually within a few days).</li>" +
        "<li>You sign anything outstanding and Corridor prepares the " + esc(cty.ethicsCommitteeRequired ? "ethics committee" : "regulator") + " submission.</li>" +
        "<li>Once approved, the company ships to your hospital pharmacy and you record the first dose.</li></ol></div>" +
      '<div class="card flat mt"><strong>We will notify you at each step.</strong></div>' +
      '<div class="row mt" style="justify-content:center"><a class="btn" href="#/doctor/dashboard">Exit</a><button class="btn" data-act="invite-family" data-pid="' + p.id + '">' + icon("users", 15) + ' Invite family</button><a class="btn primary" href="#/doctor/request/' + r.id + '">View request →</a></div></div>' };
  };
})();
