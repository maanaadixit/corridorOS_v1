/*
 * Corridor OS — demo seed data.
 * Every person, company and drug here is FICTIONAL. No real patient data.
 * Dates are relative to today so the demo always looks current.
 */
window.CO = window.CO || {};

CO.D = function (days) {
  var d = new Date(); d.setDate(d.getDate() + (days || 0));
  return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
};

CO.buildSeed = function () {
  var D = CO.D;
  return {
    // People in the demo network (for messaging and "who's involved")
    people: {
      sofia:   { name: "Sofia Conti", role: "Caregiver · daughter of Marco Conti", email: "sofia.conti@example.com" },
      ferri:   { name: "Dr. Elena Ferri", role: "Neurologist · Ospedale Demo San Carlo", email: "e.ferri@demo-hospital.it" },
      nurse:   { name: "Luca Bassi", role: "ALS nurse coordinator · Ospedale Demo San Carlo", email: "l.bassi@demo-hospital.it" },
      villa:   { name: "Dr. Rita Villa", role: "Hospital pharmacist · Ospedale Demo San Carlo", email: "farmacia@demo-hospital.it" },
      lukas:   { name: "Lukas Brandt", role: "Expanded Access Lead · Vantera Bio", email: "l.brandt@vantera.example" },
      ines:    { name: "Inês Duarte", role: "Supply Manager · Vantera Bio", email: "i.duarte@vantera.example" },
      jonas:   { name: "Jonas Weber", role: "Pharmacovigilance · Vantera Bio", email: "j.weber@vantera.example" },
      clara:   { name: "Clara Visser", role: "Medical Reviewer · Vantera Bio", email: "c.visser@vantera.example" },
      freja:   { name: "Freja Holm", role: "Medical Affairs · Nordlys Pharma", email: "f.holm@nordlys.example" },
      moreau:  { name: "Dr. Amélie Moreau", role: "Neurologist · CHU Demo Lyon", email: "a.moreau@chu-demo.fr" },
      kruger:  { name: "Dr. Tobias Krüger", role: "Neurologist · Uniklinik Demo", email: "t.krueger@uk-demo.de" },
      greco:   { name: "Dr. Luca Greco", role: "Neurologist · Policlinico Demo", email: "l.greco@policlinico-demo.it" },
      navarro: { name: "Dr. Marta Navarro", role: "Neurologist · Hospital Demo Valencia", email: "m.navarro@hdemo.es" },
      anna:    { name: "Anna Rinaldi", role: "Caregiver · wife of Paolo Rinaldi", email: "anna.r@example.com" },
      support: { name: "Corridor Support", role: "Corridor OS team", email: "support@corridor.example" },
      lind:    { name: "Hanna Lind", role: "Regulatory reviewer (demo)", email: "h.lind@authority.example" }
    },

    // Which person each interface signs in as
    users: { patient: "sofia", doctor: "ferri", biotech: "lukas", regulator: "lind" },

    // Patient/caregiver account (pg 11, 13)
    patientAccount: {
      first: "Sofia", middle: "", last: "Conti", suffix: "",
      relationship: "Caregiver", managesFor: "Marco Conti (father)", patientId: "P-1001",
      country: "IT", language: "Italian", email: "sofia.conti@example.com", phone: "+39 333 000 0000", phoneType: "Mobile",
      contactMethod: "Email", notifyType: "Email + push", notifyFreq: "Immediately",
      twoStep: true, q1: "Name of your first school?", q2: "City you were born in?"
    },

    // Doctor profile (pg 25, 28): every field any country form asks for, entered once
    physician: {
      first: "Elena", middle: "", last: "Ferri", title: "MD, PhD",
      specialty: "Neurology", subspecialty: "Neuromuscular / ALS",
      licenseNumber: "OMCeO-MI 41872", licenseCountry: "IT", licenseExpiry: "2029-12-31", licenseFile: "license-ferri.pdf",
      institution: "Ospedale Demo San Carlo", hospitalType: "University hospital", department: "ALS Centre, Dept. of Neurology",
      address: "Via Esempio 12", city: "Milano", postcode: "20100", country: "IT",
      email: "e.ferri@demo-hospital.it", phone: "+39 02 0000 0000", fax: "",
      ethicsCommittee: "Comitato Etico Territoriale Demo Lombardia",
      gcpDate: "2025-03-14", gcpFile: "", languages: "Italian, English",
      paperwork: "Me + research coordinator", delegate: "Luca Bassi (nurse coordinator)",
      signature: "Elena Ferri"
    },
    doctorSurvey: {},

    companies: {
      "c-vantera": { name: "Vantera Bio", hq: "Basel (fictional)" },
      "c-hollis":  { name: "Hollis Therapeutics", hq: "Dublin (fictional)" },
      "c-nordlys": { name: "Nordlys Pharma", hq: "Copenhagen (fictional)" }
    },
    biotechCompany: "c-vantera",

    programs: [
      { id: "prg-101", drug: "VNT-101", modality: "Antisense oligonucleotide", companyId: "c-vantera",
        indication: "C9ORF72-associated ALS", condition: "ALS", phase: "Phase 3 (enrolment closed)", type: "Named patient + cohort",
        treatmentType: "Gene-targeted", dose: "Intrathecal, per program protocol",
        criteria: { diagnoses: ["ALS"], genetic: "C9ORF72 repeat expansion", minAge: 18, maxAge: null,
          include: ["Confirmed C9ORF72 repeat expansion", "Not eligible for an open clinical trial", "Able to undergo lumbar puncture"],
          exclude: ["Currently enrolled in another interventional trial"] },
        countries: { IT: "open", FR: "open", DE: "open", ES: "open", NL: "planned", BE: "planned" },
        requiredDocs: ["Physician request", "Genetic test report", "Signed patient consent", "Ethics committee opinion (where required)"],
        followUp: ["Week 2: safety bloods", "Week 4: ALSFRS-R + CSF sample", "Week 8: clinical review", "Week 12: safety review", "Every 12 weeks: outcomes report"],
        supply: { available: 140, reserved: 22 } },
      { id: "prg-204", drug: "VNT-204", modality: "Small molecule", companyId: "c-vantera",
        indication: "Sporadic ALS", condition: "ALS", phase: "Phase 2", type: "Named patient", treatmentType: "Small molecule", dose: "Oral, once daily",
        criteria: { diagnoses: ["ALS"], genetic: null, minAge: 18, maxAge: 80,
          include: ["Symptom onset under 24 months", "FVC at least 60% predicted"], exclude: ["Tracheostomy"] },
        countries: { IT: "open", DE: "planned" },
        requiredDocs: ["Physician request", "Recent FVC result", "Signed patient consent"],
        followUp: ["Week 4: safety bloods", "Week 12: clinical review"],
        supply: { available: 60, reserved: 9 } },
      { id: "prg-330", drug: "HLT-330", modality: "AAV gene therapy", companyId: "c-hollis",
        indication: "Duchenne muscular dystrophy", condition: "DMD", phase: "Phase 3", type: "Cohort", treatmentType: "Gene therapy", dose: "Single IV infusion",
        criteria: { diagnoses: ["DMD"], genetic: "Confirmed DMD mutation", minAge: 4, maxAge: 12, include: ["Ambulatory"], exclude: ["AAV antibodies above threshold"] },
        countries: { IE: "open", NL: "open", IT: "planned" }, requiredDocs: [], followUp: [], supply: { available: 8, reserved: 3 } },
      { id: "prg-512", drug: "NRD-512", modality: "Monoclonal antibody", companyId: "c-nordlys",
        indication: "SOD1-associated ALS", condition: "ALS", phase: "Phase 2", type: "Named patient", treatmentType: "Antibody", dose: "IV every 4 weeks",
        criteria: { diagnoses: ["ALS"], genetic: "SOD1 mutation", minAge: 18, maxAge: null, include: ["Confirmed SOD1 mutation"], exclude: ["Prior gene therapy"] },
        countries: { DK: "open", SE: "open", FI: "planned", IT: "open" }, requiredDocs: [], followUp: [], supply: { available: 35, reserved: 4 } }
    ],

    patients: [
      { id: "P-1001", first: "Marco", last: "Conti", dob: "1961-05-02", sex: "Male", pronouns: "he/him", country: "IT",
        condition: "ALS", genetic: "C9ORF72 repeat expansion", diagnosed: "2025-11-20", weightKg: 74, alsfrs: 38, fvc: 78,
        treatment: "VNT-101 (expanded access)", notes: "Not eligible for the open regional trial (distance and timing).",
        family: [
          { name: "Sofia Conti", relationship: "Daughter · primary caregiver", email: "sofia.conti@example.com", status: "joined", date: D(-30), canView: ["Request status", "Appointments", "Forms", "Messages"] },
          { name: "Marta Conti", relationship: "Wife", email: "marta.c@example.com", status: "invited", date: D(-3), canView: ["Request status", "Appointments"] }
        ],
        forms: [
          { week: 1, name: "Baseline quality-of-life questionnaire", status: "done" },
          { week: 2, name: "ALSFRS-R self-report", status: "done" },
          { week: 4, name: "Side-effect diary", status: "flagged", note: "Mild headache reported after dose 2" },
          { week: 8, name: "Pre-visit questionnaire", status: "waiting" }
        ] },
      { id: "P-1002", first: "Giulia", last: "Marchetti", dob: "1978-09-17", sex: "Female", pronouns: "she/her", country: "IT",
        condition: "ALS", genetic: "None identified", diagnosed: "2026-06-03", weightKg: 58, alsfrs: 41, fvc: 86, treatment: "Riluzole",
        notes: "", family: [], forms: [] },
      { id: "P-1003", first: "Paolo", last: "Rinaldi", dob: "1955-01-28", sex: "Male", pronouns: "he/him", country: "IT",
        condition: "ALS", genetic: "SOD1 mutation", diagnosed: "2026-02-11", weightKg: 81, alsfrs: 35, fvc: 70, treatment: "Riluzole",
        notes: "", family: [{ name: "Anna Rinaldi", relationship: "Wife", email: "anna.r@example.com", status: "invited", date: D(-6), canView: ["Request status"] }], forms: [] },
      { id: "P-1004", first: "Chiara", last: "Esposito", dob: "1969-04-09", sex: "Female", pronouns: "she/her", country: "IT",
        condition: "ALS", genetic: "C9ORF72 repeat expansion", diagnosed: "2025-07-30", weightKg: 62, alsfrs: 33, fvc: 72, treatment: "Enrolled in clinical trial",
        notes: "", family: [], forms: [] },
      { id: "P-1005", first: "Davide", last: "Ricci", dob: "1972-12-01", sex: "Male", pronouns: "he/him", country: "IT",
        condition: "ALS", genetic: "C9ORF72 repeat expansion", diagnosed: "2026-08-14", weightKg: 88, alsfrs: 42, fvc: 91, treatment: "Riluzole",
        notes: "Rapid progression over the last 3 months.", family: [], forms: [] }
    ],

    stages: ["Draft", "Sent to company", "Company approved", "Submitted to ethics / regulator", "Approved", "Shipped", "Delivered", "On treatment"],

    requests: [
      { id: "REQ-0141", patientId: "P-1001", programId: "prg-101", country: "IT", route: 0, stage: 7, urgency: "Medium", created: D(-42), owner: "ines",
        history: [
          { stage: 0, date: D(-42), who: "ferri", text: "Request drafted; forms autofilled from profile" },
          { stage: 1, date: D(-41), who: "ferri", text: "Sent to Vantera Bio" },
          { stage: 2, date: D(-38), who: "lukas", text: "Vantera Bio approved supply" },
          { stage: 3, date: D(-35), who: "ferri", text: "Submitted to ethics committee; AIFA notified" },
          { stage: 4, date: D(-18), who: "ethics", text: "Ethics committee approved" },
          { stage: 5, date: D(-15), who: "ines", text: "Shipped from EU depot, batch VB-2611" },
          { stage: 6, date: D(-13), who: "villa", text: "Received at hospital pharmacy (2–8 °C log OK)" },
          { stage: 7, date: D(-12), who: "ferri", text: "First dose administered" } ],
        documents: [
          { id: "d1", name: "Ethics committee request (therapeutic use)", party: "ferri", status: "signed", date: D(-36), autofill: "IT-EC" },
          { id: "d2", name: "Company supply request + physician declaration", party: "ferri", status: "signed", date: D(-41), autofill: "IT-CO" },
          { id: "d3", name: "Patient informed consent", party: "sofia", status: "signed", date: D(-14), autofill: "IT-IC" },
          { id: "d4", name: "Supply agreement", party: "lukas", status: "signed", date: D(-38) },
          { id: "d5", name: "Genetic test report", party: "ferri", status: "received", date: D(-42) },
          { id: "d6", name: "Pharmacy receipt & cold-chain log", party: "villa", status: "received", date: D(-13) } ],
        todo: ["Review week-4 side-effect diary (flagged)", "Write notes for dose-2 visit"],
        treatment: { approved: D(-18), until: D(162), dosage: "Intrathecal, per program protocol (loading doses, then every 4 weeks)",
          reqs: "Lumbar puncture capability on site; safety bloods before each dose", supply: "6 of 6 doses reserved · 2 administered · next dose at the week-8 visit",
          flagged: ["Week 4: mild headache after dose 2 (patient diary)", "Week 4 CSF sample result pending"],
          followUps: [ { label: "Week 2: safety bloods", date: D(2 - 14), done: true }, { label: "Week 4: ALSFRS-R + CSF sample", date: D(-1), done: true },
            { label: "Week 8: clinical review", date: D(9), done: false }, { label: "Week 12: safety review", date: D(37), done: false } ],
          data: ["ALSFRS-R: 38 → 38 (week 4)", "FVC: 78% → 77%", "Adverse events: 1 mild (headache)", "Doses given: 2"] } },
      { id: "REQ-0155", patientId: "P-1005", programId: "prg-101", country: "IT", route: 0, stage: 2, urgency: "High", created: D(-9), owner: "ines",
        history: [ { stage: 0, date: D(-9), who: "ferri", text: "Request drafted" }, { stage: 1, date: D(-8), who: "ferri", text: "Sent to Vantera Bio" },
          { stage: 2, date: D(-4), who: "lukas", text: "Vantera Bio approved supply" } ],
        documents: [
          { id: "d1", name: "Ethics committee request (therapeutic use)", party: "ferri", status: "needs-signature", date: "", autofill: "IT-EC" },
          { id: "d2", name: "Company supply request + physician declaration", party: "ferri", status: "signed", date: D(-8), autofill: "IT-CO" },
          { id: "d3", name: "Patient informed consent", party: "patient", status: "missing", date: "", autofill: "IT-IC" },
          { id: "d4", name: "Supply agreement", party: "lukas", status: "signed", date: D(-4) },
          { id: "d5", name: "Genetic test report", party: "ferri", status: "received", date: D(-9) },
          { id: "d6", name: "Pharmacy acknowledgement", party: "villa", status: "waiting", date: "" } ],
        todo: ["Sign the ethics committee request", "Collect signed patient consent at next visit", "Submit packet to ethics committee"] },
      { id: "REQ-0152", patientId: "P-1003", programId: "prg-512", country: "IT", route: 0, stage: 1, urgency: "Medium", created: D(-7),
        history: [ { stage: 0, date: D(-8), who: "ferri", text: "Request drafted" }, { stage: 1, date: D(-7), who: "ferri", text: "Sent to Nordlys Pharma" } ],
        documents: [ { id: "d1", name: "Ethics committee request (therapeutic use)", party: "ferri", status: "signed", date: D(-7), autofill: "IT-EC" },
          { id: "d2", name: "Company supply request + physician declaration", party: "ferri", status: "signed", date: D(-7), autofill: "IT-CO" },
          { id: "d3", name: "Patient informed consent", party: "patient", status: "waiting", date: "", autofill: "IT-IC" } ],
        todo: ["Wait for Nordlys Pharma supply decision"] },
      { id: "REQ-0160", patientId: "P-1002", programId: "prg-204", country: "IT", route: 0, stage: 0, urgency: "Low", created: D(-1), draftStep: 3,
        history: [ { stage: 0, date: D(-1), who: "ferri", text: "Draft started" } ], documents: [], todo: ["Finish eligibility check", "Choose route"] },
      { id: "REQ-0118", patientId: "P-1004", programId: "prg-101", country: "IT", route: 0, stage: 1, urgency: "Low", created: D(-120),
        closed: { result: "Withdrawn: patient enrolled in a clinical trial", date: D(-96) },
        history: [ { stage: 1, date: D(-120), who: "ferri", text: "Sent to Vantera Bio" }, { stage: 1, date: D(-96), who: "ferri", text: "Withdrawn: patient enrolled in a clinical trial" } ],
        documents: [], todo: [] },
      // Requests from other physicians (visible to the company only, de-identified)
      { id: "REQ-0133", external: { initials: "J.L.", age: 58, doctor: "moreau", site: "CHU Demo Lyon", diagnosis: "ALS", genetic: "C9ORF72 repeat expansion" },
        programId: "prg-101", country: "FR", route: 0, stage: 1, urgency: "High", created: D(-2), owner: "clara",
        history: [ { stage: 1, date: D(-2), who: "moreau", text: "Received from Dr. Amélie Moreau" } ] },
      { id: "REQ-0138", external: { initials: "R.B.", age: 66, doctor: "greco", site: "Policlinico Demo", diagnosis: "ALS", genetic: "None identified" },
        programId: "prg-204", country: "IT", route: 0, stage: 1, urgency: "Medium", created: D(-3), owner: "ines",
        history: [ { stage: 1, date: D(-3), who: "greco", text: "Received from Dr. Luca Greco" } ] },
      { id: "REQ-0145", external: { initials: "P.D.", age: 49, doctor: "moreau", site: "CHU Demo Lyon", diagnosis: "ALS", genetic: "C9ORF72 repeat expansion" },
        programId: "prg-101", country: "FR", route: 0, stage: 4, urgency: "Medium", created: D(-20), owner: "ines",
        history: [ { stage: 1, date: D(-20), who: "moreau", text: "Received" }, { stage: 2, date: D(-17), who: "lukas", text: "Supply approved" },
          { stage: 3, date: D(-15), who: "moreau", text: "Submitted to ANSM" }, { stage: 4, date: D(-2), who: "moreau", text: "ANSM authorised (AAC)" } ] },
      { id: "REQ-0129", external: { initials: "K.S.", age: 61, doctor: "kruger", site: "Uniklinik Demo", diagnosis: "ALS", genetic: "C9ORF72 repeat expansion" },
        programId: "prg-101", country: "DE", route: 0, stage: 5, urgency: "Medium", created: D(-34), owner: "ines",
        history: [ { stage: 5, date: D(-1), who: "ines", text: "Shipped, batch VB-2614" } ] },
      { id: "REQ-0127", external: { initials: "M.G.", age: 55, doctor: "navarro", site: "Hospital Demo Valencia", diagnosis: "ALS", genetic: "C9ORF72 repeat expansion" },
        programId: "prg-101", country: "ES", route: 0, stage: 7, urgency: "Medium", created: D(-80), owner: "clara",
        history: [ { stage: 7, date: D(-44), who: "navarro", text: "On treatment" } ] }
    ],

    // Shared appointments: doctor and patient views read the same records (pg 16, 50, 51)
    appointments: [
      { id: "a1", patientId: "P-1001", type: "Dose 1 (intrathecal)", date: D(-12), time: "09:30", status: "past", notes: "Dose well tolerated. No immediate adverse events.", notesSubmitted: true },
      { id: "a2", patientId: "P-1001", type: "Dose 2 + week-4 review", date: D(-1), time: "10:00", status: "past", notes: "", notesSubmitted: false },
      { id: "a3", patientId: "P-1001", type: "Week 8 clinical review + dose 3", date: D(9), time: "09:00", status: "upcoming",
        form: { name: "Pre-visit questionnaire", status: "Not started" }, details: ["Bring current medication list", "Fasting blood test: no food after midnight", "Allow 3 hours (dose + observation)"], drNotes: "" },
      { id: "a4", patientId: "P-1001", type: "Week 12 safety review", dueBy: D(37), status: "to-schedule" },
      { id: "a5", patientId: "P-1001", type: "Swallowing assessment", status: "requested", reason: "Swallowing has become harder this week", preference: "Weekday mornings, next 2 weeks", requested: D(-1) },
      { id: "a6", patientId: "P-1005", type: "Consent visit", date: D(2), time: "14:30", status: "upcoming", form: { name: "Consent information sheet", status: "Sent" }, details: ["Family member welcome"] },
      { id: "a7", patientId: "P-1003", type: "Eligibility consult", status: "requested", reason: "Questions about the SOD1 program", preference: "Any afternoon", requested: D(-2) },
      { id: "a8", patientId: "P-1002", type: "FVC test", dueBy: D(10), status: "to-schedule" },
      { id: "a9", patientId: "P-1003", type: "Routine review", date: D(-20), time: "11:00", status: "past", notes: "Stable. Discussed expanded access options.", notesSubmitted: true }
    ],

    // Patient/caregiver tasks (pg 14)
    tasks: [
      { id: "k1", text: "Complete the week-8 pre-visit questionnaire", link: "#/patient/appointments", done: false },
      { id: "k2", text: "Fill in this week's side-effect diary", link: "#/patient/tasks", done: false },
      { id: "k3", text: "Read the updated patient information sheet", link: "#/patient/info", done: true },
      { id: "k4", text: "Accept the invite for Marta Conti (family access)", link: "#/patient/info", done: false }
    ],

    threads: [
      { id: "t1", subject: "Week 8 visit: what to bring", people: ["ferri", "sofia"], messages: [
        { from: "ferri", at: D(-2) + " 09:12", text: "Hi Sofia, Marco's week-8 review is booked. Please bring his medication list. We'll do bloods first, so no breakfast that morning." },
        { from: "sofia", at: D(-2) + " 11:40", text: "Thank you. Should he keep taking riluzole as usual?" },
        { from: "ferri", at: D(-2) + " 12:05", text: "Yes, no change to riluzole." } ] },
      { id: "t2", subject: "VNT-101 supply · REQ-0141", people: ["ferri", "lukas"], messages: [
        { from: "lukas", at: D(-38) + " 15:20", text: "Supply confirmed for a 6-dose course. Please confirm the receiving pharmacy contact." },
        { from: "ferri", at: D(-38) + " 16:02", text: "Pharmacy contact: Dr. Rita Villa, farmacia@demo-hospital.it." } ] },
      { id: "t3", subject: "Dose 3 delivery for Marco Conti", people: ["ferri", "villa"], messages: [
        { from: "villa", at: D(-1) + " 08:30", text: "Dose 3 is in the fridge, logger OK. Ready for the week-8 visit." } ] },
      { id: "t4", subject: "REQ-0133 · eligibility question", people: ["lukas", "moreau"], messages: [
        { from: "lukas", at: D(-1) + " 10:00", text: "Could you confirm the patient is not currently enrolled in another interventional trial?" } ] },
      { id: "t5", subject: "Swallowing question", people: ["sofia", "nurse"], messages: [
        { from: "sofia", at: D(-1) + " 18:10", text: "Dad is finding it harder to swallow pills this week. Is that expected?" },
        { from: "nurse", at: D(0) + " 08:45", text: "Thanks for telling us. I've asked Dr. Ferri to book a swallowing assessment. If he coughs or chokes while eating, call the ward." } ] },
      { id: "t6", subject: "Welcome to Corridor OS", people: ["support", "ferri"], messages: [
        { from: "support", at: D(-60) + " 09:00", text: "Welcome! Use the ? Help button for a walkthrough, and ! Report issue if anything looks wrong." } ] },
      { id: "t7", subject: "REQ-0155 urgency", people: ["ferri", "lukas"], messages: [
        { from: "lukas", at: D(-4) + " 14:00", text: "Approved supply for REQ-0155. Given the urgency we've reserved a course already." } ] },
      { id: "t8", subject: "Batch allocation this week", people: ["lukas", "ines"], messages: [
        { from: "ines", at: D(-1) + " 16:30", text: "REQ-0145 (FR) is authorised. Shipping from the Venlo depot tomorrow if you approve." } ] }
    ],
    drafts: [ { id: "dr1", owner: "ferri", to: "lukas", subject: "Supply timeline for REQ-0155", text: "Hi Lukas, quick question on the expected shipping time once the ethics committee" } ],

    // Biotech (pg 59–66)
    team: [
      { id: "lukas", role: "Admin · EAP lead", countries: ["All countries"] },
      { id: "ines", role: "Supply manager", countries: ["IT", "ES", "FR", "DE"] },
      { id: "clara", role: "Medical reviewer", countries: ["FR", "ES", "NL", "BE"] },
      { id: "jonas", role: "Pharmacovigilance", countries: ["All countries"] }
    ],
    invites: [],
    biotechTasks: {
      mine: [ { text: "Review new request REQ-0133 (FR)", done: false }, { text: "Approve batch allocation for REQ-0145", done: false }, { text: "Sign Q4 supply forecast", done: true } ],
      team: [ { text: "Clara: eligibility review REQ-0133", done: false }, { text: "Inês: ship REQ-0145 to CHU Demo Lyon", done: false }, { text: "Jonas: file safety report for REQ-0127", done: false } ]
    },
    shipments: [
      { id: "S-301", requestId: "REQ-0145", batch: "VB-2617", due: CO.D(1), status: "due" },
      { id: "S-298", requestId: "REQ-0129", batch: "VB-2614", shipped: CO.D(-1), arrival: CO.D(2), status: "in-transit" },
      { id: "S-290", requestId: "REQ-0141", batch: "VB-2611", shipped: CO.D(-15), arrival: CO.D(-13), status: "delivered" },
      { id: "S-286", requestId: "REQ-0127", batch: "VB-2602", shipped: CO.D(-46), arrival: CO.D(-44), status: "delivered" },
      { id: "S-302", requestId: "REQ-0133", batch: "—", status: "permit", permit: null }
    ],
    safety: [
      { id: "sf1", requestId: "REQ-0127", flagged: true, concern: "Grade 2 headache after dose 3", due: CO.D(5), status: "open" },
      { id: "sf2", requestId: "REQ-0141", flagged: true, concern: "Mild headache after dose 2 (patient diary)", due: CO.D(12), status: "open" },
      { id: "sf3", requestId: "REQ-0141", flagged: false, week: 2, received: CO.D(-10) },
      { id: "sf4", requestId: "REQ-0127", flagged: false, week: 4, received: CO.D(-30) },
      { id: "sf5", requestId: "REQ-0127", flagged: false, week: 12, received: CO.D(-3) }
    ],

    calendarEvents: {
      doctor: [ { date: CO.D(4), title: "Ethics committee meeting" }, { date: CO.D(15), title: "ALS centre team meeting" } ],
      patient: [], biotech: [ { date: CO.D(3), title: "Weekly supply review" }, { date: CO.D(10), title: "Safety committee" } ]
    },

    issues: []
  };
};
