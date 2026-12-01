/*
 * Patient & family interface (sketch pages 12–19). Plain language first.
 */
window.CO = window.CO || {};
CO.pages = CO.pages || {};

(function () {
  var ui = CO.ui, esc = ui.esc, icon = ui.icon, S = CO.store;

  var PLAIN = ["Your doctor is preparing the request", "Sent to the drug company", "The company agreed to supply", "Under review by the ethics committee / authorities", "Approved", "Medicine on its way", "Arrived at the hospital", "Treatment started"];
  var NEXT = ["Your doctor is filling in the paperwork. Corridor fills most of it automatically.",
    "The company is checking whether it can supply the medicine. This usually takes days, not weeks.",
    "The company said yes. Your doctor is now sending the request for approval.",
    "An ethics committee and/or the national regulator is reviewing the request. Your doctor will tell you as soon as there's a decision.",
    "Approved! The company is preparing the medicine for shipment to the hospital pharmacy.",
    "The medicine is travelling to the hospital pharmacy, kept cold the whole way.",
    "The medicine has arrived. The care team will schedule the first treatment.",
    "Treatment has started. The care team will follow up at each scheduled visit."];

  function acct() { return S.get().patientAccount; }
  function pt() { return S.patient(acct().patientId); }
  function myReq() { return S.get().requests.filter(function (r) { return r.patientId === acct().patientId && !r.closed; })[0]; }
  function myAppts() { return S.get().appointments.filter(function (a) { return a.patientId === acct().patientId; }); }
  function greet() { var h = new Date().getHours(); return h < 12 ? "Good morning" : h < 18 ? "Good afternoon" : "Good evening"; }

  var pages = CO.pages.patient = {};

  // pg 12: Dashboard
  pages.dashboard = function () {
    var a = acct(), p = pt(), r = myReq(), s = S.get();
    var prg = r ? S.program(r.programId) : null;
    var next = myAppts().filter(function (x) { return x.status === "upcoming"; }).sort(function (x, y) { return x.date.localeCompare(y.date); })[0];
    var tasks = s.tasks.filter(function (t) { return !t.done; });
    var th = S.threadsFor(s.users.patient)[0], last = th && th.messages[th.messages.length - 1];
    var dates = r ? s.stages.map(function (_, i) { var h = r.history.filter(function (x) { return x.stage === i; })[0]; return h && h.date; }) : [];
    return { crumbs: "My dashboard", body:
      '<div class="greeting">' + greet() + ", " + esc(a.first) + "</div>" +
      '<p class="muted">' + (a.relationship === "Patient" ? "Here's where your treatment access stands." : "You're following " + esc(S.patientName(p)) + "'s treatment access.") + "</p>" +
      (r ? '<div class="statusband mt"><div class="eyebrow">Where things stand</div><h2>' + esc(PLAIN[r.stage]) + "</h2><p style=\"max-width:720px\">" + esc(NEXT[r.stage]) + "</p>" +
        '<div style="max-width:720px">' + ui.bar(Math.round(r.stage / 7 * 100)) + "</div>" +
        '<p class="small mt-s mb0" style="color:var(--c-200)">Step ' + (r.stage + 1) + " of 8 · " + esc(prg.drug) + " (investigational) · " + ui.ctag(r.country) + "</p>" +
        '<details class="mt"><summary class="small" style="cursor:pointer;color:#fff;font-weight:650">See every step</summary><div class="card mt-s" style="color:var(--ink)">' + ui.steps(PLAIN, r.stage, dates) + "</div></details></div>"
        : '<div class="card mt"><p class="mb0">No request yet. Your doctor will start one if expanded access is right for you.</p></div>') +
      '<div class="grid3 mt">' +
        '<div class="card"><div class="card-head"><h3>Next appointment</h3><a class="small" href="#/patient/appointments">All →</a></div>' +
          (next ? '<div class="greeting" style="font-size:1.4rem">' + ui.niceDate(next.date) + " · " + esc(next.time) + '</div><p class="mb0">' + esc(next.type) + '</p><ul class="small muted">' + (next.details || []).map(function (d) { return "<li>" + esc(d) + "</li>"; }).join("") + "</ul>" +
            (next.form && next.form.status !== "Completed" ? '<button class="btn sm accent" data-act="previsit" data-id="' + next.id + '">' + icon("clip", 14) + " " + esc(next.form.name) + "</button>" : "") : '<p class="muted">Nothing booked.</p>') + "</div>" +
        '<div class="card"><div class="card-head"><h3>My tasks</h3><a class="small" href="#/patient/tasks">All →</a></div>' +
          (tasks.length ? tasks.slice(0, 3).map(function (t) { return '<div class="todo-item"><input type="checkbox" data-act="task" data-id="' + t.id + '"><span class="t small">' + esc(t.text) + "</span></div>"; }).join("") : '<p class="allclear"><span class="big">All caught up!</span></p>') + "</div>" +
        '<div class="card"><div class="card-head"><h3>Care team</h3><a class="small" href="#/patient/messages">Messages →</a></div>' +
          '<div class="row"><div class="avatar">EF</div><div><strong>Dr. Elena Ferri</strong><div class="muted small">Neurologist · ALS Centre</div></div></div>' +
          (last ? '<p class="small mt mb0" style="border-left:3px solid var(--c-300);padding-left:10px">"' + esc(last.text.slice(0, 120)) + (last.text.length > 120 ? "…" : "") + '"</p><span class="muted xs">' + esc(S.person(last.from).name) + " · " + ui.fmtDate(last.at) + "</span>" : "") +
          '<div class="mt"><button class="btn sm" data-act="compose" data-to="ferri">' + icon("mail", 14) + " Message</button></div></div>" +
      "</div>" };
  };

  // pg 13: My info / account
  pages.info = function (mode) {
    var a = acct(), p = pt(), edit = mode === "edit";
    var f = function (label, name, val, type) {
      return "<label>" + label + (edit ? '<input name="' + name + '" type="' + (type || "text") + '" value="' + esc(val || "") + '">' : '<div class="view-val" style="font-weight:500;color:var(--ink)">' + esc(val || "—") + "</div>") + "</label>";
    };
    var sel = function (label, name, opts, val) {
      return "<label>" + label + (edit ? '<select name="' + name + '">' + opts.map(function (o) { return "<option" + (o === val ? " selected" : "") + ">" + esc(o) + "</option>"; }).join("") + "</select>" : '<div class="view-val" style="font-weight:500;color:var(--ink)">' + esc(val || "—") + "</div>") + "</label>";
    };
    var fam = p.family || [];
    return { active: "info", crumbs: "My info", body:
      ui.pageHead("My info / about me", "Your account and who can see this dashboard.", edit ? '<a class="btn" href="#/patient/info">Cancel</a>' : '<a class="btn primary" href="#/patient/info/edit">' + icon("pen", 15) + " Edit</a>") +
      '<form data-form="patient-info"><div class="grid2"><div class="stack">' +
        '<div class="card"><h3>About you</h3><div class="form-grid three mt">' + f("First name", "first", a.first) + f("Middle name", "middle", a.middle) + f("Last name", "last", a.last) + "</div>" +
          '<div class="form-grid mt">' + sel("Relationship to patient", "relationship", ["Patient", "Caregiver", "Parent", "Legal guardian"], a.relationship) +
          sel("Country of residence", "country", CO.COUNTRIES.map(function (c) { return c.name; }), (CO.countryByCode(a.country) || {}).name) + "</div>" +
          (a.relationship !== "Patient" ? '<div class="card tint flat mt" style="padding:14px 16px"><div class="small muted">Managing this profile for</div><strong>' + esc(S.patientName(p)) + "</strong> · " + esc(a.relationship) + "</div>" : "") + "</div>" +
        '<div class="card"><h3>Contact</h3><div class="form-grid mt">' + f("Email", "email", a.email, "email") + f("Phone", "phone", a.phone) + sel("Phone type", "phoneType", ["Mobile", "Home", "Work"], a.phoneType) +
          sel("Preferred contact method", "contactMethod", ["Email", "Phone call", "SMS", "In-app message"], a.contactMethod) + sel("Notification type", "notifyType", ["Email + push", "Email only", "SMS", "In-app only"], a.notifyType) +
          sel("Notification frequency", "notifyFreq", ["Immediately", "Daily summary", "Weekly summary"], a.notifyFreq) + "</div></div>" +
      '</div><div class="stack">' +
        '<div class="card"><div class="card-head"><h3>Shared access</h3><button type="button" class="btn sm" data-act="share-dash">' + icon("plus", 14) + " Invite</button></div>" +
          fam.map(function (m) { return '<div class="list-row"><div class="avatar sm">' + ui.initials(m.name) + '</div><div class="grow"><strong>' + esc(m.name) + '</strong><div class="muted xs">' + esc(m.relationship) + "</div></div>" + ui.badge(m.status === "joined" ? "Joined" : "Invited " + ui.fmtDate(m.date), m.status === "joined" ? "ok" : "warn") + "</div>"; }).join("") +
          '<div class="row mt"><button type="button" class="btn sm ghost" data-act="copy" data-text="https://corridor.example/join/' + p.id + '">' + icon("link", 14) + " Copy share link</button></div></div>" +
        '<div class="card"><h3>Linked clinician</h3><div class="row mt-s"><div class="avatar">EF</div><div class="grow"><strong>Dr. Elena Ferri</strong><div class="muted small">Ospedale Demo San Carlo · linked</div></div>' + ui.badge("Linked", "ok") + "</div></div>" +
        '<div class="card"><h3>Password & security</h3><div class="stack mt">' +
          '<label class="check"><input type="checkbox" name="twoStep"' + (a.twoStep ? " checked" : "") + (edit ? "" : " disabled") + "> Two-step verification at sign-in</label>" +
          sel("Security question 1", "q1", ["Name of your first school?", "City you were born in?", "Your first pet's name?", "Your favourite teacher's name?"], a.q1) + (edit ? '<input type="password" placeholder="Answer" name="a1">' : "") +
          sel("Security question 2", "q2", ["City you were born in?", "Name of your first school?", "Your first pet's name?", "Your favourite teacher's name?"], a.q2) + (edit ? '<input type="password" placeholder="Answer" name="a2">' : "") +
          '<button type="button" class="btn sm" data-act="toast" data-msg="Password reset link sent to your email">Change password</button></div></div>' +
      "</div></div>" + (edit ? '<div class="row end mt"><a class="btn" href="#/patient/info">Cancel</a><button class="btn primary">Save changes</button></div>' : "") + "</form>" };
  };
  CO.form["patient-info"] = function (f) {
    var a = acct();
    ["first", "middle", "last", "relationship", "email", "phone", "phoneType", "contactMethod", "notifyType", "notifyFreq", "q1", "q2"].forEach(function (k) { if (f[k]) a[k] = f[k].value; });
    var c = CO.COUNTRIES.find(function (x) { return x.name === f.country.value; }); if (c) a.country = c.code;
    a.twoStep = f.twoStep.checked;
    S.get().people.sofia.name = a.first + " " + a.last;
    S.save(); ui.toast("Saved"); location.hash = "#/patient/info";
  };
  CO.act["share-dash"] = function () {
    ui.modal({ title: "Share this dashboard", icon: "users", form: "share-dash", body: '<div class="form-grid"><label>Name<input name="name" required></label><label>Email<input type="email" name="email" required></label><label>Relationship<input name="rel" placeholder="e.g. Son"></label>' +
      '<label>They can see<select name="scope"><option>Request status + appointments</option><option>Everything (status, appointments, forms, messages)</option><option>Request status only</option></select></label></div>',
      footer: '<button type="button" class="btn" data-act="copy" data-text="https://corridor.example/join/' + pt().id + '">' + icon("link", 15) + ' Copy link</button><button class="btn primary">' + icon("send", 15) + " Send invite</button>" });
  };
  CO.form["share-dash"] = function (f) {
    pt().family.push({ name: f.name.value, relationship: f.rel.value || "Family", email: f.email.value, status: "invited", date: CO.D(0), canView: [f.scope.value] });
    S.save(); ui.closeModal(); ui.toast("Invite sent to " + f.email.value); CO.render();
  };

  // pg 14: My tasks
  pages.tasks = function () {
    var t = S.get().tasks, open = t.filter(function (x) { return !x.done; });
    return { crumbs: "My tasks", body: ui.pageHead("My tasks", "Things the care team needs from you.") +
      '<div class="card" style="max-width:760px">' + (open.length ? "" : '<div class="allclear"><div class="big">All caught up!</div><p class="muted">Nothing needs you right now.</p></div>') +
      t.map(function (x) {
        var diary = /diary/i.test(x.text) && !x.done;
        return '<div class="todo-item' + (x.done ? " done" : "") + '"><input type="checkbox" data-act="task" data-id="' + x.id + '"' + (x.done ? " checked" : "") + '><div class="grow"><div class="t">' + esc(x.text) + "</div></div>" +
          (diary ? '<button class="btn sm accent" data-act="diary" data-id="' + x.id + '">Fill in</button>' : x.done ? "" : '<a class="btn sm ghost" href="' + x.link + '">Open</a>') + "</div>";
      }).join("") + "</div>" };
  };
  CO.act["task"] = function (el) {
    var t = S.get().tasks.find(function (x) { return x.id === el.getAttribute("data-id"); });
    t.done = !t.done; S.save();
    if (S.get().tasks.every(function (x) { return x.done; })) ui.toast("All caught up!");
    CO.render();
  };
  CO.act["diary"] = function (el) {
    ui.modal({ title: "Weekly side-effect diary", icon: "clip", form: "diary", formData: el.getAttribute("data-id"),
      body: '<div class="stack"><label>How has this week been overall?<select name="overall"><option>Good</option><option>About the same</option><option>Harder than usual</option></select></label>' +
        '<div><div class="small" style="font-weight:600;color:var(--ink-2)">Any of these since the last dose?</div><div class="chipset mt-s">' + ["Headache", "Back pain", "Nausea", "Fever", "Tiredness", "None"].map(function (x) { return '<label class="chip"><input type="checkbox" name="sx" value="' + x + '">' + x + "</label>"; }).join("") + "</div></div>" +
        '<label>Anything else the team should know?<textarea id="diary-notes" name="notes" rows="3"></textarea></label>' + ui.micBtn("diary-notes") + "</div>",
      footer: '<button type="button" class="btn" data-act="close-modal">Cancel</button><button class="btn primary">Submit diary</button>' });
  };
  CO.form["diary"] = function (f) {
    var t = S.get().tasks.find(function (x) { return x.id === f.getAttribute("data-arg"); }); t.done = true;
    var p = pt(); p.forms.push({ week: 8, name: "Side-effect diary (week 8)", status: "done" });
    S.send("sofia", "ferri", "Side-effect diary submitted", "Diary submitted: " + f.overall.value + ". " + f.notes.value);
    S.save(); ui.closeModal(); ui.toast("Diary sent to the care team"); CO.render();
  };

  // pg 16: Appointments
  pages.appointments = function (tab) {
    tab = tab || "upcoming";
    var all = myAppts();
    var up = all.filter(function (a) { return a.status === "upcoming"; }).sort(function (x, y) { return x.date.localeCompare(y.date); });
    var past = all.filter(function (a) { return a.status === "past"; }).sort(function (x, y) { return y.date.localeCompare(x.date); });
    var reqd = all.filter(function (a) { return a.status === "requested" || a.status === "to-schedule"; });
    var rows = tab === "upcoming" ? up : past;
    return { crumbs: "Appointments", body: ui.pageHead("Appointments", "Visits, what to prepare, and notes from the care team.", '<a class="btn primary" href="#/patient/request-appointment">' + icon("plus", 15) + " Request an appointment</a>") +
      '<div class="tabs"><a class="tab' + (tab === "upcoming" ? " on" : "") + '" href="#/patient/appointments/upcoming">Upcoming<span class="count">' + up.length + '</span></a><a class="tab' + (tab === "past" ? " on" : "") + '" href="#/patient/appointments/past">Past<span class="count">' + past.length + "</span></a></div>" +
      (tab === "upcoming" && reqd.length ? '<div class="card tint flat mb">' + reqd.map(function (a) { return '<div class="list-row">' + icon("cal") + '<div class="grow"><strong>' + esc(a.type) + '</strong><div class="muted small">' + (a.status === "requested" ? "You requested this " + ui.fmtDate(a.requested) + " · " + esc(a.preference) : "Due by " + ui.fmtDate(a.dueBy) + " · the care team will propose a time") + "</div></div>" + ui.badge(a.status === "requested" ? "Awaiting confirmation" : "To be scheduled", "warn") + "</div>"; }).join("") + "</div>" : "") +
      '<div class="card table-wrap"><table class="table"><thead><tr><th title="Adds the visit to your personal calendar">Add to calendar</th><th>Visit date</th><th>Visit</th>' + (tab === "upcoming" ? "<th>Pre-visit form</th><th>Details / requirements</th>" : "") + "<th>Notes from doctor</th></tr></thead><tbody>" +
      (rows.map(function (a) {
        return '<tr><td><input type="checkbox" data-act="ics-one" data-id="' + a.id + '" title="Add to my calendar"></td><td class="nowrap"><strong>' + ui.niceDate(a.date) + '</strong><div class="muted xs">' + ui.fmtDate(a.date) + " · " + esc(a.time) + "</div></td><td>" + esc(a.type) + "</td>" +
          (tab === "upcoming" ? "<td>" + (a.form ? '<button class="linkbtn" data-act="previsit" data-id="' + a.id + '">' + esc(a.form.name) + "</button><div>" + ui.badge(a.form.status, a.form.status === "Completed" ? "ok" : "warn") + "</div>" : '<span class="muted">—</span>') + '</td><td class="small">' + (a.details || []).map(esc).join("<br>") + "</td>" : "") +
          '<td class="small">' + (a.notesSubmitted ? esc(a.notes) : '<span class="muted">' + (tab === "past" ? "Notes not yet shared" : "After the visit") + "</span>") + "</td></tr>";
      }).join("") || '<tr><td colspan="6" class="empty">No ' + tab + " appointments.</td></tr>") + "</tbody></table></div>" +
      '<p class="muted small">Ticking "Add to calendar" downloads the visit for your own calendar (Apple, Google or Outlook), not the Corridor calendar.</p>' };
  };
  CO.act["ics-one"] = function (el) {
    var a = S.appt(el.getAttribute("data-id"));
    if (el.checked) { CO.ics([{ date: a.date, time: a.time, title: a.type + " · Ospedale Demo San Carlo" }], "corridor-" + a.id + ".ics"); ui.toast("Added: calendar file downloaded"); }
  };
  CO.act["previsit"] = function (el) {
    var a = S.appt(el.getAttribute("data-id"));
    ui.modal({ title: a.form.name, icon: "clip", form: "previsit", formData: a.id, body: '<p class="muted">For: ' + esc(a.type) + " · " + ui.niceDate(a.date) + "</p><div class=\"stack\">" +
      '<label>Current medications<textarea name="meds" rows="2" placeholder="e.g. Riluzole 50 mg twice daily"></textarea></label>' +
      '<label>Any new symptoms since the last visit?<textarea name="sx" rows="2"></textarea></label>' +
      '<label>Questions for the doctor<textarea name="q" rows="2"></textarea></label><label class="check"><input type="checkbox" required> I\'ve read the preparation instructions</label></div>',
      footer: '<button type="button" class="btn" data-act="close-modal">Cancel</button><button class="btn primary">Submit form</button>' });
  };
  CO.form["previsit"] = function (f) {
    var a = S.appt(f.getAttribute("data-arg")); a.form.status = "Completed";
    S.get().tasks.forEach(function (t) { if (/pre-visit/i.test(t.text)) t.done = true; });
    var p = S.patient(a.patientId); (p.forms || []).forEach(function (x) { if (/pre-visit/i.test(x.name)) x.status = "done"; });
    S.save(); ui.closeModal(); ui.toast("Form submitted to the care team"); CO.render();
  };

  // pg 18: Request an appointment
  pages["request-appointment"] = function () {
    var chips = function (name, opts) { return '<div class="chipset">' + opts.map(function (o) { return '<label class="chip"><input type="checkbox" name="' + name + '" value="' + o + '">' + o + "</label>"; }).join("") + "</div>"; };
    return { active: "appointments", crumbs: '<a href="#/patient/appointments">Appointments</a> › Request', body: ui.pageHead("Request an appointment", "Your request goes to the hospital team, who will confirm a time.", ui.backBtn("#/patient/appointments")) +
      '<form class="card stack" style="max-width:760px" data-form="req-appt">' +
        '<label>Reason for appointment <span class="req">*</span><select name="reason" required><option value="">Choose…</option><option>New or worse symptoms</option><option>Side effects</option><option>Questions about treatment</option><option>Swallowing or breathing</option><option>Paperwork / forms</option><option>Other</option></select></label>' +
        '<label>Specifics, details or concerns<div class="row"><textarea id="appt-details" name="details" rows="3" class="grow"></textarea>' + ui.micBtn("appt-details") + "</div></label>" +
        '<div><div class="small" style="font-weight:600;color:var(--ink-2);margin-bottom:6px">Week preference (pick any)</div>' + chips("week", ["This week", "Next week", "In 2 weeks", "Any time"]) + "</div>" +
        '<div><div class="small" style="font-weight:600;color:var(--ink-2);margin-bottom:6px">Day preference</div>' + chips("day", ["Mon", "Tue", "Wed", "Thu", "Fri"]) + "</div>" +
        '<div><div class="small" style="font-weight:600;color:var(--ink-2);margin-bottom:6px">Time preference</div>' + chips("time", ["Morning", "Midday", "Afternoon"]) + "</div>" +
        '<div class="row end"><button class="btn primary">' + icon("send", 15) + " Send request</button></div></form>" };
  };
  CO.form["req-appt"] = function (f) {
    var fd = new FormData(f), pref = ["week", "day", "time"].map(function (k) { return fd.getAll(k).join("/"); }).filter(Boolean).join(" · ") || "Any time";
    S.get().appointments.push({ id: S.uid("a"), patientId: acct().patientId, type: f.reason.value, status: "requested", reason: f.details.value || f.reason.value, preference: pref, requested: CO.D(0) });
    S.save(); ui.toast("Request sent to the hospital team"); location.hash = "#/patient/appointments";
  };
})();
