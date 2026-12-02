/*
 * Store: one shared state object that every interface reads and writes.
 * MVP: saved in the browser's localStorage. Production: replace with an API + database.
 */
window.CO = window.CO || {};

(function () {
  var KEY = "corridor-os-v2";
  var state;

  function fresh() {
    var s = CO.buildSeed();
    s.session = null;
    s.prefs = { theme: "light", textScale: 1, btnScale: 1, language: "English", notify: "Email + in-app", timezone: "Europe/Rome", dateFormat: "dmy", voice: false, readAloud: false };
    s.seen = {};
    return s;
  }
  function load() {
    try { var raw = localStorage.getItem(KEY); if (raw) { state = JSON.parse(raw); return; } } catch (e) { /* storage unavailable */ }
    state = fresh();
  }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* ignore */ } }
  function now() { var d = new Date(); return CO.D(0) + " " + d.toTimeString().slice(0, 5); }
  function nextReqId() { var m = 0; state.requests.forEach(function (r) { var n = parseInt(r.id.slice(4), 10); if (n > m) m = n; }); return "REQ-0" + (m + 1); }
  function uid(p) { return p + Math.random().toString(36).slice(2, 7); }

  var S = CO.store = {
    get: function () { return state; },
    save: save,
    reset: function () { state = fresh(); save(); },
    now: now, uid: uid,

    // ---------- lookups ----------
    person: function (id) { return state.people[id] || { name: id, role: "" }; },
    me: function (role) { return state.users[role]; },
    patient: function (id) { return state.patients.find(function (p) { return p.id === id; }); },
    patientName: function (p) { return p ? p.first + " " + p.last : "—"; },
    program: function (id) { return state.programs.find(function (p) { return p.id === id; }); },
    company: function (id) { return state.companies[id] || { name: id }; },
    request: function (id) { return state.requests.find(function (r) { return r.id === id; }); },
    appt: function (id) { return state.appointments.find(function (a) { return a.id === id; }); },

    // Category used by the doctor's request tabs (pg 29)
    category: function (r) {
      if (r.closed) return "closed";
      if (r.stage === 0) return "draft";
      if (r.stage === 7) return "treatment";
      return "progress";
    },
    needsAction: function (r) {
      if (r.closed || r.external) return false;
      if (r.stage === 0 || r.stage === 2 || r.stage === 6) return true;
      return (r.documents || []).some(function (d) { return d.party === "ferri" && (d.status === "needs-signature" || d.status === "missing"); }) ||
        ((r.treatment && r.treatment.flagged && r.treatment.flagged.length) ? true : false);
    },
    docProgress: function (r) {
      var docs = r.documents || [];
      var done = docs.filter(function (d) { return d.status === "signed" || d.status === "received"; }).length;
      return { done: done, total: docs.length };
    },
    lastUpdated: function (r) { return r.history.length ? r.history[r.history.length - 1].date : r.created; },
    doctorRequests: function () { return state.requests.filter(function (r) { return !r.external; }); },
    companyRequests: function () {
      var co = state.biotechCompany;
      return state.requests.filter(function (r) { var p = S.program(r.programId); return p && p.companyId === co; });
    },
    threadsFor: function (pid) { return state.threads.filter(function (t) { return t.people.indexOf(pid) !== -1; }); },

    // ---------- actions ----------
    setPref: function (k, v) { state.prefs[k] = v; save(); CO.applyPrefs(); },
    signIn: function (role) { state.session = { role: role }; save(); },
    signOut: function () { state.session = null; save(); },

    log: function (r, text, who, stage) {
      r.history.push({ stage: stage == null ? r.stage : stage, date: CO.D(0), who: who || "ferri", text: text });
    },
    advance: function (id, text, who) {
      var r = S.request(id);
      if (!r || r.stage >= 7) return;
      r.stage += 1;
      S.log(r, text || state.stages[r.stage], who);
      if (r.stage === 4 && !state.shipments.some(function (s) { return s.requestId === id; })) {
        // approved by the regulator / ethics committee: queue a shipment for the company
        state.shipments.unshift({ id: uid("S-"), requestId: id, batch: "VB-" + (2620 + state.shipments.length), due: CO.D(2), status: "due" });
      }
      if (r.stage === 7 && !r.treatment) {
        // first dose recorded: start the treatment record from the program's follow-up schedule
        var prg = S.program(r.programId);
        r.treatment = { approved: CO.D(0), until: CO.D(180), dosage: prg.dose, reqs: "Per program protocol",
          supply: "Course reserved · 1 dose administered", flagged: [],
          followUps: prg.followUp.map(function (f, i) { return { label: f, date: CO.D(14 * (i + 1)), done: false }; }),
          data: ["Baseline recorded at first dose"] };
        r.todo = [];
      }
      if (r.stage === 5) {
        var sh = state.shipments.find(function (s) { return s.requestId === id; });
        if (sh) { sh.status = "in-transit"; sh.shipped = CO.D(0); sh.arrival = CO.D(3); }
        else state.shipments.unshift({ id: uid("S-"), requestId: id, batch: "VB-" + (2620 + state.shipments.length), shipped: CO.D(0), arrival: CO.D(3), status: "in-transit" });
      }
      if (r.stage === 6) state.shipments.forEach(function (s) { if (s.requestId === id) s.status = "delivered"; });
      save();
    },
    close: function (id, result, who) {
      var r = S.request(id); r.closed = { result: result, date: CO.D(0) }; S.log(r, result, who); save();
    },
    signDoc: function (rid, did, name) {
      var r = S.request(rid), d = r.documents.find(function (x) { return x.id === did; });
      d.status = "signed"; d.date = CO.D(0); d.signedBy = name;
      S.log(r, "Signed: " + d.name); r.todo = (r.todo || []).filter(function (t) { return !/^Sign/.test(t); }); save();
    },
    uploadDoc: function (rid, fileName, party) {
      var r = S.request(rid);
      var missing = r.documents.find(function (d) { return d.status === "missing" || d.status === "waiting"; });
      if (missing && !party) { missing.status = "received"; missing.date = CO.D(0); missing.file = fileName; S.log(r, "Uploaded " + fileName + " → " + missing.name); }
      else { r.documents.push({ id: uid("d"), name: fileName, party: party || "ferri", status: "received", date: CO.D(0), file: fileName }); S.log(r, "Uploaded " + fileName); }
      save();
    },

    createRequest: function (data) {
      var r = { id: nextReqId(), patientId: data.patientId, programId: data.programId, country: data.country, route: data.route || 0,
        stage: 1, urgency: data.urgency || "Medium", created: CO.D(0), rationale: data.rationale || "", owner: "ines",
        history: [ { stage: 0, date: CO.D(0), who: "ferri", text: "Request drafted; forms autofilled from profile" },
                   { stage: 1, date: CO.D(0), who: "ferri", text: "Sent to " + S.company(S.program(data.programId).companyId).name } ],
        documents: [], todo: ["Wait for company supply decision"] };
      var cty = CO.countryByCode(data.country);
      var forms = (cty && cty.forms.length) ? cty.forms : CO.GENERIC_FORMS;
      forms.forEach(function (f, i) {
        var patientForm = /consent/i.test(f.name);
        r.documents.push({ id: "d" + (i + 1), name: f.name, party: patientForm ? "patient" : "ferri", status: patientForm ? "waiting" : "signed", date: patientForm ? "" : CO.D(0), autofill: f.id });
      });
      (data.attachments || []).forEach(function (a, i) { r.documents.push({ id: "a" + i, name: a, party: "ferri", status: "received", date: CO.D(0) }); });
      if (data.replaceId) state.requests = state.requests.filter(function (x) { return x.id !== data.replaceId; });
      state.requests.unshift(r);
      var co = S.program(data.programId).companyId === state.biotechCompany ? "lukas" : (S.program(data.programId).companyId === "c-nordlys" ? "freja" : "support");
      state.threads.unshift({ id: uid("t"), subject: S.program(data.programId).drug + " · " + r.id, people: ["ferri", co],
        messages: [{ from: "ferri", at: now(), text: "New expanded-access request submitted through Corridor. Forms attached." }] });
      save(); return r;
    },
    saveDraft: function (draft) {
      var existing = draft.id && S.request(draft.id);
      if (existing) { Object.assign(existing, draft); existing.history.push({ stage: 0, date: CO.D(0), who: "ferri", text: "Draft saved" }); }
      else {
        draft.id = nextReqId(); draft.stage = 0; draft.created = CO.D(0); draft.urgency = draft.urgency || "Medium";
        draft.history = [{ stage: 0, date: CO.D(0), who: "ferri", text: "Draft started" }]; draft.documents = []; draft.todo = ["Finish new request"];
        state.requests.unshift(draft);
      }
      save(); return draft.id;
    },

    addPatient: function (p) {
      p.id = "P-" + (1001 + state.patients.length);
      p.family = p.family || []; p.forms = []; p.treatment = p.treatment || "—";
      state.patients.push(p); save(); return p;
    },

    send: function (from, to, subject, text, threadId) {
      var t = threadId ? state.threads.find(function (x) { return x.id === threadId; }) : null;
      if (!t) { t = { id: uid("t"), subject: subject || "(no subject)", people: [from, to], messages: [] }; state.threads.unshift(t); }
      t.messages.push({ from: from, at: now(), text: text });
      state.threads = [t].concat(state.threads.filter(function (x) { return x !== t; }));
      save(); return t;
    },
    reportIssue: function (role, data) {
      state.issues.push(Object.assign({ role: role, date: CO.D(0) }, data));
      S.send(state.users[role], "support", "Issue report: " + (data.topic || "General"), data.text || "(see report)");
      var t = state.threads[0];
      t.messages.push({ from: "support", at: now(), text: "Thanks, we've logged this and will reply within one working day." });
      save();
    }
  };

  load();
})();
