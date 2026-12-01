/*
 * Pages and actions shared by every interface:
 * messages (pg 15/52), calendar (pg 17/55), settings (pg 19), report issue, .ics export.
 */
window.CO = window.CO || {};
CO.views = CO.views || {};

(function () {
  var ui = CO.ui, esc = ui.esc, icon = ui.icon, S = CO.store;

  var CONTACTS = {
    patient: ["ferri", "nurse", "support"],
    doctor: ["sofia", "anna", "nurse", "villa", "lukas", "freja", "support"],
    biotech: ["ines", "clara", "jonas", "moreau", "kruger", "greco", "navarro", "ferri", "support"],
    regulator: ["support"]
  };
  CO.contacts = CONTACTS;

  // ---------- Messages ----------
  CO.views.messages = function (role, box, threadId) {
    var s = S.get(), me = s.users[role];
    box = box || "inbox";
    var threads = S.threadsFor(me);
    var inbox = threads.filter(function (t) { var m = t.messages[t.messages.length - 1]; return m && m.from !== me; });
    var outbox = threads.filter(function (t) { var m = t.messages[t.messages.length - 1]; return m && m.from === me; });
    var drafts = s.drafts.filter(function (d) { return d.owner === me; });
    var list = box === "outbox" ? outbox : box === "drafts" ? [] : inbox;
    var current = threadId ? threads.find(function (t) { return t.id === threadId; }) : list[0];
    if (current) s.seen[me + current.id] = current.messages.length;
    S.save();

    var other = function (t) { var o = t.people.filter(function (p) { return p !== me; })[0]; return S.person(o); };
    var rows = box === "drafts"
      ? (drafts.map(function (d) {
          return '<a class="thread" href="#" data-act="open-draft" data-id="' + d.id + '"><div class="avatar sm">' + ui.initials(S.person(d.to).name) + '</div><div class="tx"><div class="nm">To: ' + esc(S.person(d.to).name) + '<span class="badge warn">Draft</span></div><div class="sj">' + esc(d.subject) + "</div></div></a>";
        }).join("") || '<p class="empty">No drafts.</p>')
      : (list.map(function (t) {
          var o = other(t), last = t.messages[t.messages.length - 1];
          var unread = last.from !== me && !(s.seen[me + t.id] >= t.messages.length);
          return '<a class="thread' + (current && t.id === current.id ? " on" : "") + '" href="#/' + CO.route.role + "/messages/" + box + "/" + t.id + '">' +
            '<div class="avatar sm">' + ui.initials(o.name) + '</div><div class="tx"><div class="nm">' + esc(o.name) + '<span class="muted xs">' + esc(last.at.slice(5, 10)) + "</span></div>" +
            '<div class="sj">' + esc(t.subject) + "</div></div>" + (unread ? '<span class="unread"></span>' : "") + "</a>";
        }).join("") || '<p class="empty">No conversations here.</p>');

    var conv = current && box !== "drafts" ? (
      '<div class="conv-head"><div><h3 class="mb0">' + esc(current.subject) + '</h3><span class="muted small">With ' + esc(other(current).name) + " · " + esc(other(current).role) + "</span></div></div>" +
      '<div class="conv-body">' + current.messages.map(function (m) {
        return '<div class="msg ' + (m.from === me ? "mine" : "") + '"><div class="meta">' + esc(m.from === me ? "You" : S.person(m.from).name) + " · " + ui.fmtDate(m.at) + " " + esc(m.at.slice(11)) + '</div><div class="bubble">' + esc(m.text) + "</div></div>";
      }).join("") + "</div>" +
      '<form class="composer" data-form="reply" data-arg="' + current.id + '"><input id="reply-text" name="text" placeholder="Write a reply…" autocomplete="off" required>' + ui.micBtn("reply-text") + '<button class="btn primary">' + icon("send", 15) + " Send</button></form>"
    ) : '<div class="empty" style="margin:auto">' + icon("mail", 34) + '<p class="mt-s">' + (box === "drafts" ? "Open a draft to keep writing." : "Select a conversation") + "</p></div>";

    return ui.pageHead("Messages", "Secure messages, linked to each request.", '<button class="btn primary" data-act="compose">' + icon("plus", 15) + " New message</button>") +
      '<div class="mail"><div class="mail-list"><div class="pills">' +
        ["inbox", "outbox", "drafts"].map(function (b) {
          var n = b === "inbox" ? inbox.filter(function (t) { return !(s.seen[me + t.id] >= t.messages.length); }).length : b === "drafts" ? drafts.length : 0;
          return '<a class="pill' + (b === box ? " on" : "") + '" href="#/' + CO.route.role + "/messages/" + b + '">' + b[0].toUpperCase() + b.slice(1) + (n ? " (" + n + ")" : "") + "</a>";
        }).join("") + "</div>" + rows + '</div><div class="conv">' + conv + "</div></div>";
  };

  function composeWin(role, d) {
    d = d || {};
    var me = S.get().users[role];
    var opts = CONTACTS[role].map(function (c) { return '<option value="' + c + '"' + (d.to === c ? " selected" : "") + ">" + esc(S.person(c).name) + " · " + esc(S.person(c).role) + "</option>"; }).join("");
    var old = document.querySelector(".compose-win"); if (old) old.remove();
    var w = document.createElement("div"); w.className = "compose-win";
    w.innerHTML = '<div class="hd">New message<button data-act="close-compose" aria-label="Close">×</button></div>' +
      '<form class="bd" data-form="compose" data-arg="' + esc(d.id || "") + '"><label>To<select name="to">' + opts + '</select></label>' +
      '<input name="subject" placeholder="Subject" value="' + esc(d.subject || "") + '">' +
      '<textarea id="compose-text" name="text" rows="6" placeholder="Write your message…">' + esc(d.text || "") + "</textarea>" +
      '<div class="row between"><button type="button" class="btn sm" data-act="save-draft">Save draft</button><div class="row">' + ui.micBtn("compose-text") + '<button class="btn primary sm">' + icon("send", 14) + " Send</button></div></div></form>";
    document.body.appendChild(w);
    w.querySelector("textarea").focus();
    void me;
  }
  CO.composeWin = composeWin;
  CO.act["compose"] = function (el) { composeWin(CO.route.role, { to: el.getAttribute("data-to") || undefined, subject: el.getAttribute("data-subject") || "" }); };
  CO.act["close-compose"] = function () { var w = document.querySelector(".compose-win"); if (w) w.remove(); };
  CO.act["open-draft"] = function (el, e) { e.preventDefault(); var d = S.get().drafts.find(function (x) { return x.id === el.getAttribute("data-id"); }); composeWin(CO.route.role, d); };
  CO.act["save-draft"] = function (el) {
    var f = el.closest("form"), s = S.get(), id = f.getAttribute("data-arg");
    var d = s.drafts.find(function (x) { return x.id === id; });
    if (!d) { d = { id: S.uid("dr"), owner: s.users[CO.route.role] }; s.drafts.push(d); }
    d.to = f.to.value; d.subject = f.subject.value || "(no subject)"; d.text = f.text.value; S.save();
    document.querySelector(".compose-win").remove(); ui.toast("Draft saved"); CO.render();
  };
  CO.form["compose"] = function (f) {
    var s = S.get(), me = s.users[CO.route.role];
    if (!f.text.value.trim()) { ui.toast("Write a message first"); return; }
    var t = S.send(me, f.to.value, f.subject.value, f.text.value);
    var draftId = f.getAttribute("data-arg"); if (draftId) s.drafts = s.drafts.filter(function (d) { return d.id !== draftId; });
    S.save(); document.querySelector(".compose-win").remove(); ui.toast("Message sent");
    location.hash = "#/" + CO.route.role + "/messages/outbox/" + t.id;
  };
  CO.form["reply"] = function (f) {
    var me = S.get().users[CO.route.role];
    S.send(me, null, null, f.text.value, f.getAttribute("data-arg"));
    CO.render();
    var b = document.querySelector(".conv-body"); if (b) b.scrollTop = b.scrollHeight;
  };

  // ---------- Calendar ----------
  function eventsFor(role) {
    var s = S.get(), ev = [];
    var mine = role === "patient" ? s.appointments.filter(function (a) { return a.patientId === s.patientAccount.patientId; }) : role === "doctor" ? s.appointments : [];
    mine.forEach(function (a) {
      var p = S.patient(a.patientId);
      if (a.date) ev.push({ date: a.date, time: a.time, title: (role === "doctor" ? S.patientName(p) + ": " : "") + a.type, cls: "" });
      if (a.dueBy) ev.push({ date: a.dueBy, title: "Due: " + a.type + (role === "doctor" ? " (" + p.first + ")" : ""), cls: "req" });
    });
    if (role === "doctor") s.requests.forEach(function (r) { if (r.treatment) r.treatment.followUps.forEach(function (f) { if (!f.done) ev.push({ date: f.date, title: f.label + " · " + r.id, cls: "req" }); }); });
    (s.calendarEvents[role] || []).forEach(function (e) { ev.push({ date: e.date, title: e.title, cls: "" }); });
    return ev;
  }
  CO.views.calendar = function (role, ym) {
    var now = new Date(), y = now.getFullYear(), m = now.getMonth();
    if (ym) { y = Number(ym.slice(0, 4)); m = Number(ym.slice(5, 7)) - 1; }
    var first = new Date(y, m, 1), start = new Date(first); start.setDate(1 - ((first.getDay() + 6) % 7));
    var ev = eventsFor(role), cells = "";
    for (var i = 0; i < 42; i++) {
      var d = new Date(start); d.setDate(start.getDate() + i);
      var iso = d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
      var isToday = iso === CO.D(0);
      cells += '<div class="day' + (d.getMonth() !== m ? " out" : "") + (isToday ? " today" : "") + '"><span class="num">' + d.getDate() + "</span>" +
        ev.filter(function (e) { return e.date === iso; }).map(function (e) { return '<span class="ev ' + e.cls + '" title="' + esc(e.title) + '">' + (e.time ? esc(e.time) + " " : "") + esc(e.title) + "</span>"; }).join("") + "</div>";
    }
    var prev = new Date(y, m - 1, 1), next = new Date(y, m + 1, 1);
    var key = function (d) { return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0"); };
    var monthName = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"][m];
    return ui.pageHead("Calendar", "Appointments, follow-ups and due dates.",
        (role !== "patient" ? '<button class="btn" data-act="add-event">' + icon("plus", 15) + " Add event</button>" : "") +
        '<button class="btn primary" data-act="ics-all">' + icon("download", 15) + " Sync to personal calendar</button>") +
      '<div class="row between mb"><div class="row"><a class="btn sm" href="#/' + role + "/calendar/" + key(prev) + '">‹</a><h2 class="mb0" style="min-width:220px;text-align:center">' + monthName + ' <span class="muted">' + y + '</span></h2><a class="btn sm" href="#/' + role + "/calendar/" + key(next) + '">›</a></div>' +
        '<a class="btn sm ghost" href="#/' + role + '/calendar">Today</a></div>' +
      '<div class="cal">' + ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map(function (d) { return '<div class="dow">' + d + "</div>"; }).join("") + cells + "</div>" +
      '<p class="muted small mt">"Sync to personal calendar" downloads an .ics file that Apple Calendar, Google Calendar and Outlook can import.</p>';
  };
  function ics(events, name) {
    var lines = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Corridor OS//MVP//EN"];
    events.forEach(function (e, i) {
      var d = e.date.replace(/-/g, "");
      lines.push("BEGIN:VEVENT", "UID:corridor-" + d + "-" + i + "@corridor.example", "DTSTAMP:" + CO.D(0).replace(/-/g, "") + "T000000Z");
      if (e.time) { var t = e.time.replace(":", "") + "00"; lines.push("DTSTART:" + d + "T" + t, "DURATION:PT1H"); }
      else lines.push("DTSTART;VALUE=DATE:" + d);
      lines.push("SUMMARY:" + e.title.replace(/[,;]/g, " "), "END:VEVENT");
    });
    lines.push("END:VCALENDAR");
    var a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([lines.join("\r\n")], { type: "text/calendar" }));
    a.download = name || "corridor-calendar.ics"; document.body.appendChild(a); a.click(); a.remove();
  }
  CO.ics = ics;
  CO.act["ics-all"] = function () { ics(eventsFor(CO.route.role)); ui.toast("Calendar file downloaded"); };
  CO.act["add-event"] = function () {
    ui.modal({ title: "Add event", icon: "cal", form: "add-event", body: '<div class="form-grid"><label class="span2">Title<input name="title" required></label><label>Date<input type="date" name="date" value="' + CO.D(1) + '" required></label><label>Time<input type="time" name="time"></label></div>',
      footer: '<button type="button" class="btn" data-act="close-modal">Cancel</button><button class="btn primary">Add</button>' });
  };
  CO.form["add-event"] = function (f) {
    var s = S.get(); (s.calendarEvents[CO.route.role] = s.calendarEvents[CO.route.role] || []).push({ date: f.date.value, title: (f.time.value ? f.time.value + " " : "") + f.title.value });
    S.save(); ui.closeModal(); ui.toast("Event added"); CO.render();
  };

  // ---------- Settings (pg 19) ----------
  CO.views.settings = function () {
    var p = S.get().prefs;
    var sel = function (name, opts, val) { return '<select name="' + name + '" data-pref="' + name + '">' + opts.map(function (o) { var v = Array.isArray(o) ? o[0] : o, l = Array.isArray(o) ? o[1] : o; return '<option value="' + v + '"' + (String(val) === String(v) ? " selected" : "") + ">" + esc(l) + "</option>"; }).join("") + "</select>"; };
    return ui.pageHead("Settings", "Applies across Corridor on this device. Changes save automatically.") +
      '<div class="grid2"><div class="card"><h3>Language & region</h3><div class="stack mt">' +
        "<label>Language preference" + sel("language", ["English", "Italiano", "Français", "Deutsch", "Español", "Nederlands", "Polski", "Português"], p.language) + '<span class="field-hint">Interface translation coming soon. Your preference is saved.</span></label>' +
        "<label>Time zone" + sel("timezone", ["Europe/Lisbon", "Europe/Dublin", "Europe/Paris", "Europe/Rome", "Europe/Berlin", "Europe/Madrid", "Europe/Warsaw", "Europe/Athens", "Europe/Helsinki"], p.timezone) + "</label>" +
        "<label>Date display format" + sel("dateFormat", [["dmy", "DD/MM/YYYY"], ["mdy", "MM/DD/YYYY"], ["ymd", "YYYY/MM/DD"]], p.dateFormat) + "</label>" +
        "<label>Notification preference" + sel("notify", ["Email + in-app", "In-app only", "Email only", "SMS + in-app", "Daily digest"], p.notify) + "</label>" +
      "</div></div>" +
      '<div class="card"><h3>Display & accessibility</h3><div class="stack mt">' +
        '<label>Text size <span class="muted xs">A – A</span><input type="range" min="0.85" max="1.35" step="0.05" value="' + p.textScale + '" data-pref="textScale"></label>' +
        '<label>Button size<input type="range" min="0.9" max="1.4" step="0.05" value="' + p.btnScale + '" data-pref="btnScale"></label>' +
        '<div><div class="small" style="font-weight:600;color:var(--ink-2);margin-bottom:6px">Appearance</div><div class="pills"><button class="pill' + (p.theme !== "dark" ? " on" : "") + '" data-act="theme" data-v="light">Light</button><button class="pill' + (p.theme === "dark" ? " on" : "") + '" data-act="theme" data-v="dark">Dark</button></div></div>' +
        '<label class="check"><input type="checkbox" data-pref="voice"' + (p.voice ? " checked" : "") + "> Voice-to-text (microphone button on message fields)</label>" +
        '<label class="check"><input type="checkbox" data-pref="readAloud"' + (p.readAloud ? " checked" : "") + "> Read-aloud (speaker button in the top bar)</label>" +
      "</div></div></div>";
  };
  CO.act["theme"] = function (el) { S.setPref("theme", el.getAttribute("data-v")); CO.render(); };
  document.addEventListener("input", function (e) {
    var k = e.target.getAttribute && e.target.getAttribute("data-pref");
    if (!k) return;
    var v = e.target.type === "checkbox" ? e.target.checked : e.target.type === "range" ? Number(e.target.value) : e.target.value;
    S.setPref(k, v);
    if (e.target.type === "checkbox" || e.target.tagName === "SELECT") { ui.toast("Saved"); CO.render(); }
  });

  // ---------- Report issue (any dashboard) ----------
  CO.act["report-issue"] = function () {
    ui.modal({ title: "Report an issue to Corridor", icon: "alert", form: "report-issue",
      body: '<div class="stack"><label>What is it about?<select name="topic"><option>Something isn\'t working</option><option>Information looks wrong</option><option>Account or access</option><option>Feedback / idea</option></select></label>' +
        '<label>Describe it<textarea name="text" rows="5" required placeholder="What happened, and where?"></textarea></label><p class="muted small mb0">This opens a message thread with the Corridor team; replies appear in Messages.</p></div>',
      footer: '<button type="button" class="btn" data-act="close-modal">Cancel</button><button class="btn primary">' + icon("send", 15) + " Send</button>" });
  };
  CO.form["report-issue"] = function (f) {
    S.reportIssue(CO.route.role, { topic: f.topic.value, text: f.text.value });
    ui.closeModal(); ui.toast("Sent. The Corridor team will reply in Messages."); CO.render();
  };

  // ---------- generic actions ----------
  CO.act["close-modal"] = function () { ui.closeModal(); };
  CO.act["modal-bg"] = function (el, e) { if (e.target === el) ui.closeModal(); };
  CO.act["sort"] = function (el) { ui.sortTable(el); };
  CO.act["go"] = function (el) { location.hash = el.getAttribute("data-href"); };
  CO.act["copy"] = function (el) { ui.copy(el.getAttribute("data-text")); };
  CO.act["toast"] = function (el) { ui.toast(el.getAttribute("data-msg")); };
})();
