/*
 * Corridor OS — public website copy & resource content.
 * Edit text here; pages read from this file.
 * Items marked DRAFT are Claude's suggested copy: replace with your own.
 */
window.CO = window.CO || {};

CO.CONTENT = {
  // DRAFT (pg 1): replace with your tagline + mission
  tagline: "Every route to treatment, in one corridor.",
  mission: "When a clinical trial isn't an option, expanded access can be. Corridor OS brings the 27 national systems of the EU into one place, so doctors can file faster, families can see what's happening, and drug developers can supply patients wherever they are.",

  // DRAFT (pg 8): replace with your own About us text
  about: {
    purpose: "Expanded access in Europe runs through 27 separate national systems, each with its own forms, approvers and timelines. Most physicians file a request only a handful of times in their career, so every request starts from zero. Patients wait while paperwork moves.",
    how: "Corridor OS keeps one shared, sourced database of every national pathway and turns it into a guided workflow. A doctor's details are entered once and fill every country's paperwork. Each request is tracked from first draft to first dose, with the family and the supplying company seeing the same status in real time.",
    services: ["Program search and eligibility matching across the EU", "Country-by-country pathway rules, forms and timelines", "Autofilled request packets and e-signature", "Request, treatment and follow-up tracking", "Secure messaging between doctors, families and companies", "Supply, shipping and safety reporting for drug developers"]
  },

  // pg 20: PLACEHOLDERS: fill in real details
  contact: { email: "[your email]", phone: "[phone number]", address: "[location / address]", fax: "[fax number]" },

  roles: {
    patients: {
      title: "For patients & families",
      blurb: "If a clinical trial isn't open to you, an investigational medicine may still be possible through expanded access. Corridor OS helps you understand the options in your country, keeps you in the loop on every step your doctor takes, and gives your family one place for appointments, forms and messages.",
      features: ["Plain-language status for every request", "How expanded access works in your country", "Appointments, pre-visit forms and reminders", "Messages with your care team", "Shared access for caregivers and family", "Accessibility settings: text size, read-aloud, voice-to-text"]
    },
    doctors: {
      title: "For doctors",
      blurb: "Filing an expanded-access request shouldn't take weeks of research. Corridor OS matches your patient to open programs, tells you which national route applies, fills every form from your profile, and tracks the request through company, ethics committee and regulator to the first dose.",
      features: ["Program search with transparent eligibility checks", "Country pathway rules, side by side", "One profile that autofills every country's forms", "Documents, e-signature and ethics submission", "Treatment tracking and follow-up schedules", "Transfer, copy or re-route a request in a few clicks"]
    },
    biotech: {
      title: "For biotech & pharma",
      blurb: "Requests for your investigational product arrive from 27 countries in 27 formats. Corridor OS gives your expanded-access team one inbox, structured eligibility data, and the tools to approve, ship and follow every patient, without seeing identifying patient data you don't need.",
      features: ["One de-identified request queue across the EU", "Eligibility checked against your program criteria", "Program setup: criteria, countries, documents, follow-up", "Shipping, batches and import permits", "Safety and outcome reporting", "Team roles by country"]
    },
    regulators: {
      title: "For regulators & ethics committees",
      blurb: "Expanded-access requests reach national authorities and ethics committees incomplete and in inconsistent formats. Corridor OS is building a reviewer workspace that receives complete, structured packets. This depends on national rules and will be developed together with authorities over several years.",
      features: ["Complete, structured submissions", "Consistent documentation across sites", "Status visibility for requesting physicians", "Aggregate, de-identified reporting"]
    }
  },

  guides: [
    { id: "g1", title: "How expanded access works in the EU", mins: 6, body: "Expanded access lets a patient receive an investigational medicine outside a clinical trial. In the EU, Article 83 of Regulation (EC) No 726/2004 sets a framework for compassionate-use programmes, but each member state runs its own national rules for individual (named-patient) and group access. In almost every system three parties have to agree: the treating doctor, the company that makes the medicine, and a national authority and/or ethics committee." },
    { id: "g2", title: "Named-patient vs. group programmes", mins: 4, body: "A named-patient request is filed by a doctor for one specific patient. A group (cohort) programme is usually set up by the company for a defined patient population, and doctors enrol patients into it. Which route is available depends on the country and the medicine. Corridor's country pages show both where they exist." },
    { id: "g3", title: "Writing a clinical rationale", mins: 5, body: "Most authorities ask why this patient needs this medicine and why no alternative exists. A strong rationale covers: diagnosis and how it was confirmed; disease stage and trajectory; treatments already tried; why available trials are not an option (eligibility, distance, closed enrolment); the evidence for the investigational product; and how you will monitor safety." },
    { id: "g4", title: "Approaching a company about supply", mins: 4, body: "Companies are not obliged to supply. Contact the company's medical information or expanded-access team early, share de-identified eligibility details, and ask whether a programme already exists in your country. Corridor sends requests in a consistent format the company can review quickly." },
    { id: "g5", title: "Preparing for ethics committee review", mins: 5, body: "Where an ethics committee opinion is required, submissions typically include the request form, the clinical rationale, the patient information and consent sheet in the patient's language, the investigator's brochure or product information, and evidence of company agreement to supply. Check the country page for what applies." },
    { id: "g6", title: "Shipping, import permits and cold chain", mins: 3, body: "Investigational products often ship from a depot outside the treating country and may need an import permit or customs documentation. Many require temperature-controlled (2–8 °C) transport. The hospital pharmacy is usually the receiving point." }
  ],

  templates: [
    { id: "t1", title: "Physician request letter", body: "To: [Authority / Ethics committee]\nRe: Request for expanded access to [Investigational product] for patient [Initials], DOB [Date of birth]\n\nI am requesting access to [Investigational product], supplied by [Company], for my patient, who has [Diagnosis] confirmed on [Date of diagnosis].\n\nClinical rationale:\n[Rationale]\n\nNo satisfactory authorised alternative is available, and the patient is not eligible for an open clinical trial because [Reason].\n\n[Physician name], [Title]\n[Institution], [Department]\nLicence no. [Licence number]\n[Signature]" },
    { id: "t2", title: "Company supply request", body: "To: [Company] Expanded Access Team\n\nWe request supply of [Investigational product] for one patient (ID [Patient ID], [Country]) under [Pathway].\n\nEligibility summary:\n- Diagnosis: [Diagnosis]\n- Key criteria met: [Criteria]\n\nReceiving pharmacy: [Pharmacy name, address, contact]\nRequesting physician: [Physician name], [Institution]" },
    { id: "t3", title: "Patient information & consent sheet (outline)", body: "1. What this medicine is and why it is being offered\n2. That it is investigational and not yet approved\n3. Known benefits and risks\n4. How it is given and how often\n5. Monitoring and follow-up visits\n6. Your right to stop at any time\n7. How your data is used and protected\n8. Who to contact with questions\n\nSignature of patient / legal representative: ______  Date: ____\nSignature of physician: ______  Date: ____" },
    { id: "t4", title: "Clinical rationale outline", body: "Diagnosis & confirmation:\nDisease stage & trajectory:\nTreatments tried:\nWhy trials are not an option:\nEvidence for this product:\nMonitoring plan:" },
    { id: "t5", title: "Treating-physician declaration", body: "I, [Physician name], declare that I am the treating physician of patient [Initials], that I will supervise the use of [Investigational product] personally, and that I will report adverse events as required by national pharmacovigilance rules.\n\n[Signature]  [Date]" },
    { id: "t6", title: "Follow-up safety report", body: "Patient ID: [ID]   Week: [#]\nCurrent dose: [Dose]\nAdverse events since last report: [None / describe]\nSerious adverse events: [None / describe + date reported]\nClinical status: [Summary]\nPhysician: [Name]   Date: [Date]" }
  ],

  // Corridor product updates only: no external news is invented here.
  news: [
    { id: "n1", date: "2026-11-30", tag: "Product", title: "Corridor OS MVP: doctor, family and biotech workspaces", body: "The first version of Corridor OS brings request filing, tracking, documents and messaging into one place for physicians, patients and families, and drug developers." },
    { id: "n2", date: "2026-12-01", tag: "Data", title: "All 27 EU countries now in the rules database", body: "Every member state now has its routes, eligibility rules, the roles of doctor, company, regulator and ethics committee, costs, and the official forms and sources behind them. We have contacted each national regulator to confirm the details. Italy's forms are also mapped for autofill." },
    { id: "n3", date: "2026-11-25", tag: "Tools", title: "New: country-by-country comparison", body: "Pick any EU countries on the map to compare regulators, routes, approvers and timelines side by side." },
    { id: "n4", date: "2026-11-20", tag: "Research", title: "Shaping Corridor with clinicians", body: "We are speaking with physicians who have filed expanded-access requests to learn what slows them down. Doctors can opt in to a 15-minute call during onboarding." }
  ],

  glossary: [
    { term: "Expanded access", cat: "Core concept", country: "EU", def: "Use of an investigational medicine outside a clinical trial for patients with serious conditions who have no satisfactory alternative." },
    { term: "Compassionate use", cat: "Core concept", country: "EU", def: "The term most EU systems use for expanded access. Article 83 of Regulation (EC) No 726/2004 covers compassionate-use programmes for groups of patients." },
    { term: "Named-patient use", cat: "Route", country: "EU", def: "Access requested by a physician for one specific patient, usually under national law." },
    { term: "Cohort / group programme", cat: "Route", country: "EU", def: "A programme, usually set up by the company, that makes a medicine available to a defined group of patients." },
    { term: "Early access", cat: "Route", country: "EU", def: "Access before marketing authorisation, sometimes with public reimbursement, often for products with promising late-stage data." },
    { term: "National competent authority", cat: "Organisation", country: "EU", def: "The national medicines regulator in each member state (e.g. AIFA in Italy, ANSM in France, BfArM in Germany)." },
    { term: "Ethics committee", cat: "Organisation", country: "EU", def: "An independent body that reviews whether a proposed use of a medicine on a patient is ethically acceptable." },
    { term: "Investigational medicinal product (IMP)", cat: "Product", country: "EU", def: "A medicine being tested, or used as a reference, in a clinical trial." },
    { term: "Informed consent", cat: "Patient rights", country: "EU", def: "A patient's voluntary agreement to treatment after being told its purpose, risks, benefits and alternatives." },
    { term: "Pharmacovigilance", cat: "Safety", country: "EU", def: "Monitoring, assessing and reporting the side effects of medicines." },
    { term: "Adverse event", cat: "Safety", country: "EU", def: "Any unwanted medical occurrence in a patient taking a medicine, whether or not caused by it." },
    { term: "Good Clinical Practice (GCP)", cat: "Professional", country: "EU", def: "The international standard for the ethical and scientific quality of clinical research. Many forms ask for a physician's GCP training date." },
    { term: "Import permit", cat: "Logistics", country: "EU", def: "Authorisation needed in some countries to bring an unauthorised medicine across the border." },
    { term: "Cold chain", cat: "Logistics", country: "EU", def: "Temperature-controlled storage and transport, often 2–8 °C, required for many biologics." },
    { term: "Uso terapeutico", cat: "Route", country: "Italy", def: "Italy's route for therapeutic use of an investigational medicine outside a trial (DM 7 September 2017)." },
    { term: "Law 648/1996 list", cat: "Route", country: "Italy", def: "An Italian list of medicines reimbursed by the national health service for uses not yet authorised." },
    { term: "AAC", cat: "Route", country: "France", def: "Autorisation d'accès compassionnel: France's named-patient compassionate-access authorisation, granted by ANSM." },
    { term: "AAP", cat: "Route", country: "France", def: "Autorisation d'accès précoce: France's early-access authorisation, decided by HAS after ANSM's opinion." },
    { term: "Härtefallprogramm", cat: "Route", country: "Germany", def: "Germany's compassionate-use programme framework, notified to BfArM or PEI." },
    { term: "Uso compasivo", cat: "Route", country: "Spain", def: "Spain's compassionate use of investigational medicines under Real Decreto 1015/2009, overseen by AEMPS." }
  ]
};

// Glossary from the research sheet (Glossary tab): acronyms of authorities, programmes and ethics bodies
CO.CONTENT.glossary = CO.CONTENT.glossary.concat([
 {
  "term": "FDA",
  "cat": "Regulatory authority",
  "country": "USA",
  "def": "Food and Drug Administration"
 },
 {
  "term": "BASG",
  "cat": "Regulatory authority",
  "country": "Austria",
  "def": "Bundesamt für Sicherheit im Gesundheitswesen / Austrian Federal Office for Safety in Health Care"
 },
 {
  "term": "FAMHP / FAGG",
  "cat": "Regulatory authority",
  "country": "Belgium",
  "def": "Federal Agency for Medicines and Health Products / Federaal Agentschap voor Geneesmiddelen en Gezondheidsproducten"
 },
 {
  "term": "BDA",
  "cat": "Regulatory authority",
  "country": "Bulgaria",
  "def": "Bulgarian Drug Agency"
 },
 {
  "term": "HALMED",
  "cat": "Regulatory authority",
  "country": "Croatia",
  "def": "Agencija za lijekove i medicinske proizvode / Agency for Medicinal Products and Medical Devices"
 },
 {
  "term": "CYPHS",
  "cat": "Regulatory authority",
  "country": "Cyprus",
  "def": "Cyprus Pharmaceutical Services"
 },
 {
  "term": "SÚKL",
  "cat": "Regulatory authority",
  "country": "Czechia & Slovakia",
  "def": "Státní ústav pro kontrolu léčiv / State Institute for Drug Control (Slovakia's ŠÚKL is a separate institute with the same name)"
 },
 {
  "term": "MZCR",
  "cat": "Regulatory authority",
  "country": "Czechia",
  "def": "Ministerstvo zdravotnictví České republiky / Ministry of Health of the Czech Republic"
 },
 {
  "term": "DKMA",
  "cat": "Regulatory authority",
  "country": "Denmark",
  "def": "Danish Medicines Agency / Lægemiddelstyrelsen"
 },
 {
  "term": "SAM",
  "cat": "Regulatory authority",
  "country": "Estonia",
  "def": "State Agency of Medicines / Ravimiamet"
 },
 {
  "term": "Fimea",
  "cat": "Regulatory authority",
  "country": "Finland",
  "def": "Finnish Medicines Agency / Lääkealan turvallisuus- ja kehittämiskeskus"
 },
 {
  "term": "HAS",
  "cat": "Regulatory authority",
  "country": "France",
  "def": "Haute Autorité de Santé / French National Authority for Health"
 },
 {
  "term": "ANSM",
  "cat": "Regulatory authority",
  "country": "France",
  "def": "Agence nationale de sécurité du médicament et des produits de santé / National Agency for the Safety of Medicines and Health Products"
 },
 {
  "term": "BfArM",
  "cat": "Regulatory authority",
  "country": "Germany",
  "def": "Bundesinstitut für Arzneimittel und Medizinprodukte / Federal Institute for Drugs and Medical Devices"
 },
 {
  "term": "PEI",
  "cat": "Regulatory authority",
  "country": "Germany",
  "def": "Paul-Ehrlich-Institut / Federal Institute for Vaccines and Biomedicines"
 },
 {
  "term": "EOF",
  "cat": "Regulatory authority",
  "country": "Greece",
  "def": "National Organization for Medicines / Eθνικός Oργανισμός Φαρμάκων"
 },
 {
  "term": "IFET",
  "cat": "Regulatory authority",
  "country": "Greece",
  "def": "Institute of Pharmaceutical Research and Technology"
 },
 {
  "term": "OGYÉI / NNK",
  "cat": "Regulatory authority",
  "country": "Hungary",
  "def": "Országos Gyógyszerészeti és Élelmezés-egészségügyi Intézet / National Institute of Pharmacy and Nutrition. Renamed OGYI from 1 Nov 2026"
 },
 {
  "term": "HPRA",
  "cat": "Regulatory authority",
  "country": "Ireland",
  "def": "Health Products Regulatory Authority"
 },
 {
  "term": "AIFA",
  "cat": "Regulatory authority",
  "country": "Italy",
  "def": "Agenzia Italiana del Farmaco / Italian Medicines Agency"
 },
 {
  "term": "ZVA",
  "cat": "Regulatory authority",
  "country": "Latvia",
  "def": "Zāļu valsts aģentūra / State Agency of Medicines of the Republic of Latvia"
 },
 {
  "term": "VVKT",
  "cat": "Regulatory authority",
  "country": "Lithuania",
  "def": "Valstybinė vaistų kontrolės tarnyba / State Medicines Control Agency"
 },
 {
  "term": "MEB / CBG",
  "cat": "Regulatory authority",
  "country": "Netherlands",
  "def": "Medicines Evaluation Board / College ter Beoordeling van Geneesmiddelen"
 },
 {
  "term": "IGJ",
  "cat": "Regulatory authority",
  "country": "Netherlands",
  "def": "Inspectie Gezondheidszorg en Jeugd / Health and Youth Care Inspectorate"
 },
 {
  "term": "GIF",
  "cat": "Regulatory authority",
  "country": "Poland",
  "def": "Główny Inspektorat Farmaceutyczny / Main Pharmaceutical Inspectorate"
 },
 {
  "term": "INFARMED",
  "cat": "Regulatory authority",
  "country": "Portugal",
  "def": "Autoridade Nacional do Medicamento e Produtos de Saúde / National Authority of Medicines and Health Products"
 },
 {
  "term": "ANMDMR",
  "cat": "Regulatory authority",
  "country": "Romania",
  "def": "National Agency for Medicines and Medical Devices of Romania"
 },
 {
  "term": "JAZMP",
  "cat": "Regulatory authority",
  "country": "Slovenia",
  "def": "Javna agencija RS za zdravila in medicinske pripomočke / Agency for Medicinal Products and Medical Devices"
 },
 {
  "term": "AEMPS",
  "cat": "Regulatory authority",
  "country": "Spain",
  "def": "Agencia Española de Medicamentos y Productos Sanitarios / Spanish Agency of Medicines and Medical Devices"
 },
 {
  "term": "Läkemedelsverket",
  "cat": "Regulatory authority",
  "country": "Sweden",
  "def": "Swedish Medical Products Agency"
 },
 {
  "term": "EAP",
  "cat": "Programme / legal framework",
  "country": "EU",
  "def": "Expanded Access Program"
 },
 {
  "term": "CUP",
  "cat": "Programme / legal framework",
  "country": "EU",
  "def": "Compassionate Use Program"
 },
 {
  "term": "CUPs",
  "cat": "Programme / legal framework",
  "country": "EU",
  "def": "Compassionate Use Programs"
 },
 {
  "term": "MNP",
  "cat": "Programme / legal framework",
  "country": "EU",
  "def": "Medical Need Program"
 },
 {
  "term": "NPP",
  "cat": "Programme / legal framework",
  "country": "EU",
  "def": "Named Patient Program"
 },
 {
  "term": "CPC",
  "cat": "Programme / legal framework",
  "country": "France",
  "def": "Cadre de prescription compassionnelle / Compassionate Prescription Framework"
 },
 {
  "term": "AMG",
  "cat": "Programme / legal framework",
  "country": "Germany",
  "def": "Arzneimittelgesetz / German Medicinal Products Act"
 },
 {
  "term": "AMHV",
  "cat": "Programme / legal framework",
  "country": "Germany",
  "def": "Arzneimittel-Härtefall-Verordnung / Compassionate Use Regulation"
 },
 {
  "term": "RDTL",
  "cat": "Programme / legal framework",
  "country": "Poland",
  "def": "Ratunkowy Dostęp do Terapii Lekowych / Emergency Access to Drug Therapies"
 },
 {
  "term": "AUE",
  "cat": "Programme / legal framework",
  "country": "Portugal",
  "def": "Autorização de Utilização Excecional / Exceptional Use Authorisation"
 },
 {
  "term": "IND",
  "cat": "Programme / legal framework",
  "country": "USA",
  "def": "Investigational New Drug application"
 },
 {
  "term": "IDE",
  "cat": "Programme / legal framework",
  "country": "USA",
  "def": "Investigational Device Exemption"
 },
 {
  "term": "MA / MAA",
  "cat": "Programme / legal framework",
  "country": "EU",
  "def": "Marketing Authorization / Marketing Authorization Application"
 },
 {
  "term": "IRB",
  "cat": "Ethics committee / body",
  "country": "EU",
  "def": "Institutional Review Board"
 },
 {
  "term": "EC",
  "cat": "Ethics committee / body",
  "country": "EU",
  "def": "Ethics Committee"
 },
 {
  "term": "CPP",
  "cat": "Ethics committee / body",
  "country": "France",
  "def": "Comité de Protection des Personnes / Committee for the Protection of Persons"
 },
 {
  "term": "CEIm",
  "cat": "Ethics committee / body",
  "country": "Spain",
  "def": "Comité de Ética de la Investigación con medicamentos / Research Ethics Committee with medicines"
 },
 {
  "term": "CEIC",
  "cat": "Ethics committee / body",
  "country": "Portugal",
  "def": "Comissão de Ética para a Investigação Clínica / Ethics Committee for Clinical Research"
 },
 {
  "term": "METC / MREC",
  "cat": "Ethics committee / body",
  "country": "Netherlands",
  "def": "Medisch-Ethische Toetsingscommissie / Medical Research Ethics Committee"
 },
 {
  "term": "CNBC",
  "cat": "Ethics committee / body",
  "country": "Cyprus",
  "def": "Cyprus National Bioethics Committee"
 },
 {
  "term": "CNER",
  "cat": "Ethics committee / body",
  "country": "Luxembourg",
  "def": "Comité National d'Éthique de Recherche / National Research Ethics Committee"
 },
 {
  "term": "TUKIJA",
  "cat": "Ethics committee / body",
  "country": "Finland",
  "def": "Valtakunnallinen lääketieteellinen tutkimuseettinen toimikunta / National Committee on Medical Research Ethics"
 },
 {
  "term": "ETT-TUKEB",
  "cat": "Ethics committee / body",
  "country": "Hungary",
  "def": "Egészségügyi Tudományos Tanács Klinikai Farmakológiai Etikai Bizottsága / Medical Research Council Ethics Committee"
 },
 {
  "term": "ICF",
  "cat": "Administrative term",
  "country": "EU",
  "def": "Informed Consent Form"
 },
 {
  "term": "LOA",
  "cat": "Administrative term",
  "country": "EU",
  "def": "Letter of Authorization"
 },
 {
  "term": "PUT",
  "cat": "Administrative term",
  "country": "France",
  "def": "Protocole d'Utilisation Thérapeutique / Protocol for Therapeutic Use"
 },
 {
  "term": "CEPS",
  "cat": "Administrative term",
  "country": "France",
  "def": "Comité Économique des Produits de Santé / Economic Committee for Health Products"
 },
 {
  "term": "NFZ",
  "cat": "Administrative term",
  "country": "Poland",
  "def": "Narodowy Fundusz Zdrowia / National Health Fund"
 },
 {
  "term": "NEAK",
  "cat": "Administrative term",
  "country": "Hungary",
  "def": "Nemzeti Egészségbiztosítási Alapkezelő / National Health Insurance Fund Manager"
 },
 {
  "term": "CESP",
  "cat": "Administrative term",
  "country": "EU",
  "def": "Common European Submission Portal"
 },
 {
  "term": "EU Directive 2001/83/EC Article 5(1)",
  "cat": "Programme / legal framework",
  "country": "EU",
  "def": "Legal basis for named patient access"
 },
 {
  "term": "Regulation (EC) No 726/2004 Article 83",
  "cat": "Programme / legal framework",
  "country": "EU",
  "def": "Legal basis for cohort compassionate use access"
 }
]);
