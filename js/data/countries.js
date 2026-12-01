/*
 * Corridor OS — shared country database (27 EU member states)
 * ------------------------------------------------------------
 * SOURCE: "Comparative Regulatory Framework of Expanded Access Programs Across
 * European Union Member States" (Program Comparison Table + Doctor Audit Form Info tabs).
 * Generated from the research sheet; edit the sheet and re-export, or edit here.
 *
 * Not regulatory advice. Regulators were emailed for confirmation (Nov 2026).
 *
 * Per country:
 *   pathways[]      routes, typed "Single patient" or "Group programme" (drives the EU map colours)
 *   officialForms[] real forms/sources from the Doctor Audit tab (name, issuer, who fills it in, URL, notes)
 *   forms[]         Corridor autofill maps (field lists). Only Italy is mapped so far, with placeholder
 *                   fields until the doctor-audit field extraction is done; other countries use the
 *                   EU generic packet in js/forms.js.
 */
window.CO = window.CO || {};

CO.COUNTRIES = [
 {
  "code": "AT",
  "name": "Austria",
  "flag": "🇦🇹",
  "languages": [
   "German"
  ],
  "regulator": "Austrian Federal Office for Safety in Health Care (BASG)",
  "regulatorShort": "BASG",
  "verification": "researched",
  "programName": "Compassionate Use/Named Patient Use Programs (CUP)",
  "eligibility": "Potential risks < disease, all other options excercised, does not qualify for clinical trials, life-threatening / serious w/ no alternate treatments",
  "physicianRole": "Submits unsolicited request to pharmaceutical company, informs patient of risks/benefits, handles supply paperwork. [NAMED PATIENT: No BASG notification/approval required; sole responsibility of physician (except gene therapies/GMOs, which require Ministry of Health approval)]",
  "companyRole": "Files the formal application, willing to provide product",
  "regulatorRole": "Evaluates and grants compassionate use approvals",
  "ethicsCommittee": "Ethics Committee (Ethikkommission)",
  "ethicsRole": "Not legally mandatory for CUP/NPU; consulted only if requested by BASG or required by local hospital policy",
  "cost": "Must be provided free of charge by company for CUPs",
  "sourceLabel": "BASG CUP Guidelines",
  "ethicsCommitteeRequired": false,
  "pathways": [
   {
    "type": "Single patient",
    "name": "Named Patient (Individual)",
    "legalBasis": "Compassionate Use/Named Patient Use Programs (CUP)",
    "whoApplies": "Submits unsolicited request to pharmaceutical company, informs patient of risks/benefits, handles supply paperwork. [NAMED PATIENT: No BASG notification/approval required; sole responsibility of physician (except gene therapies/GMOs, which require Ministry of Health approval)]",
    "approver": "Evaluates and grants compassionate use approvals",
    "cost": "Must be provided free of charge by company for CUPs"
   },
   {
    "type": "Group programme",
    "name": "Compassionate Use (defined group)",
    "legalBasis": "Compassionate Use/Named Patient Use Programs (CUP)",
    "whoApplies": "Files the formal application, willing to provide product",
    "approver": "Evaluates and grants compassionate use approvals",
    "cost": "Must be provided free of charge by company for CUPs"
   }
  ],
  "officialForms": [
   {
    "name": "Leitfaden Compassionate Use Programme in Österreich (L_I216)",
    "nameEn": "Guideline for compassionate use programmes in Austria",
    "issuer": "BASG",
    "whoFills": "Company / sponsor (reference)",
    "type": "PDF guideline",
    "lang": "German",
    "version": "Valid from 28 Aug 2026",
    "url": "https://www.basg.gv.at/fileadmin/redakteure/01_Formulare_Listen/I/L_I216_Compassionate_use_AT_de.pdf",
    "notes": "Cohort only (§ 8a AMG). No application form: sponsor emails the dossier to compassionate-use@basg.gv.at or uses CESP."
   },
   {
    "name": "Guideline for Compassionate Use in Austria (L_I217)",
    "nameEn": "Guideline for compassionate use in Austria",
    "issuer": "BASG",
    "whoFills": "Company / sponsor (reference)",
    "type": "PDF guideline",
    "lang": "English",
    "version": "Valid from 28 Aug 2026",
    "url": "https://www.basg.gv.at/fileadmin/redakteure/01_Formulare_Listen/I/L_I217_Compassionate_use_AT_en.pdf",
    "notes": "English version of L_I216."
   },
   {
    "name": "Information on Named Patient Use (Heilversuch) in Austria (L_I236)",
    "nameEn": "Information on named patient use",
    "issuer": "BASG",
    "whoFills": "Treating physician + hospital pharmacy (guidance)",
    "type": "PDF information note",
    "lang": "English (quotes German law)",
    "version": "Valid from 16 Jun 2015",
    "url": "https://www.basg.gv.at/fileadmin/redakteure/01_Formulare_Listen/I/L_I236_Information_Named_Patient_Use_en.pdf",
    "notes": "Heilversuch needs no BASG form, notification or ethics approval – just the doctor's certificate under § 8(1)(2) AMG. GMO/gene therapy needs separate ministry approval."
   },
   {
    "name": "Arzneimittelgesetz § 8 Abs. 1 Z 2 & § 8a",
    "nameEn": "Medicines Act – named patient use & compassionate use",
    "issuer": "Republik Österreich (RIS)",
    "whoFills": "Legal basis",
    "type": "Law",
    "lang": "German",
    "version": "Consolidated 2026",
    "url": "https://www.ris.bka.gv.at/GeltendeFassung.wxe?Abfrage=Bundesnormen&Gesetzesnummer=10010441",
    "notes": "§ 8(1)(2) sets the doctor's certification wording; § 8a covers cohort programmes."
   },
   {
    "name": "Arzneiwareneinfuhrgesetz 2010 (AWEG) § 11 Abs. 1 Z 2 & Z 3",
    "nameEn": "Medicinal Products Import Act 2010",
    "issuer": "Republik Österreich (RIS)",
    "whoFills": "Pharmacy (relies on the doctor's certificate)",
    "type": "Law",
    "lang": "German",
    "version": "BGBl. I Nr. 79/2010 (consolidated)",
    "url": "https://www.ris.bka.gv.at/GeltendeFassung.wxe?Abfrage=Bundesnormen&Gesetzesnummer=20006848",
    "notes": "Heilversuch and approved-CUP imports need no BASG import permit if the doctor's certificate exists."
   },
   {
    "name": "Klinikanforderung Prüfpräparate (F_I63)",
    "nameEn": "Hospital requisition for investigational products",
    "issuer": "BASG",
    "whoFills": "Hospital pharmacy (uploaded in BASG eServices)",
    "type": "PDF / eServices attachment",
    "lang": "German",
    "version": "26 May 2021 (page updated 8 Feb 2024)",
    "url": "https://www.basg.gv.at/fuer-unternehmen/arzneiwaren-ein-und-ausfuhr/arzneiwareneinfuhr",
    "notes": "Only for hospital stock not tied to one patient. Not part of the named-patient flow."
   },
   {
    "name": "Anforderung Heilversuch (Krankenhaus-Vorlage)",
    "nameEn": "Hospital template: named-patient use order / certificate",
    "issuer": "Individual hospitals (e.g. AKH Wien, LKH-Univ. Klinikum Graz, Tirol Kliniken)",
    "whoFills": "Treating physician",
    "type": "Internal hospital form",
    "lang": "German",
    "version": "Varies by hospital",
    "url": "",
    "notes": "Where the doctor fields actually live. Includes the § 8(1)(2) AMG certification wording. Need a real hospital example."
   }
  ],
  "forms": [],
  "steps": [],
  "typicalTimeline": "Not stated in research yet"
 },
 {
  "code": "BE",
  "name": "Belgium",
  "flag": "🇧🇪",
  "languages": [
   "Dutch",
   "French",
   "German"
  ],
  "regulator": "Federal Agency for Medicines and Health Products (FAMHP / FAGG)",
  "regulatorShort": "FAMHP / FAGG",
  "verification": "researched",
  "programName": "Compassionate Use Program (CUP) / Medical Need Program (MNP)",
  "eligibility": "Chronically or severely debilitating disease or life-threatening condition; no satisfactory alternative; ineligible for clinical trials",
  "physicianRole": "Submits request to company & FAMHP, obtains signed informed consent, oversees treatment and safety reporting",
  "companyRole": "Voluntarily sets up program, submits dossier to FAMHP, supplies product free of charge",
  "regulatorRole": "Evaluates and approves/rejects program notification and dossier within 55 working days",
  "ethicsCommittee": "Ethics Committee (Comité d'Éthique)",
  "ethicsRole": "Reviews and issues opinion on program protocol, ICF, and patient safety",
  "cost": "Medicinal product must be provided free of charge by applicant/company",
  "sourceLabel": "FAMHP Guidance",
  "ethicsCommitteeRequired": true,
  "pathways": [
   {
    "type": "Group programme",
    "name": "Compassionate Use (unauthorized products)",
    "legalBasis": "Compassionate Use Program (CUP) / Medical Need Program (MNP)",
    "whoApplies": "Voluntarily sets up program, submits dossier to FAMHP, supplies product free of charge",
    "approver": "Evaluates and approves/rejects program notification and dossier within 55 working days",
    "cost": "Medicinal product must be provided free of charge by applicant/company"
   },
   {
    "type": "Group programme",
    "name": "Medical Need Program (authorized for different indication)",
    "legalBasis": "Compassionate Use Program (CUP) / Medical Need Program (MNP)",
    "whoApplies": "Voluntarily sets up program, submits dossier to FAMHP, supplies product free of charge",
    "approver": "Evaluates and approves/rejects program notification and dossier within 55 working days",
    "cost": "Medicinal product must be provided free of charge by applicant/company"
   }
  ],
  "officialForms": [
   {
    "name": "Guidance on Compassionate Use and Medical Need Programs (CUP-UMN guidance)",
    "nameEn": "Guidance on compassionate use and medical need programmes",
    "issuer": "FAMHP / AFMPS / FAGG (Unmet Medical Need unit)",
    "whoFills": "Sponsor + treating physician (reference)",
    "type": "PDF guidance",
    "lang": "English",
    "version": "v1.17 (20 Nov 2023)",
    "url": "https://www.afmps.be/sites/default/files/guidance%20V1.17_unmet%20need_clean_0.pdf",
    "notes": "Master procedure. Section IV: doctor enrols a patient by sending the sponsor's responsible physician 4 things – patient ID/social security no., medical motivation, signed ICF, signed Annex VII or VIII."
   },
   {
    "name": "Annex II – Application form to request a CUP or MNP",
    "nameEn": "Application form for a compassionate use or medical need programme",
    "issuer": "FAMHP / AFMPS / FAGG",
    "whoFills": "Company / sponsor",
    "type": "Word / PDF (via CESP)",
    "lang": "English",
    "version": "Active Nov 2026",
    "url": "https://www.famhp.be/en/human_use/medicines/medicines/research_development/compassionate_use_medical_need",
    "notes": "Sponsor only. FAMHP sends the programme to an ethics committee."
   },
   {
    "name": "Annex VII – CUP Physician Declaration",
    "nameEn": "Compassionate use programme physician declaration",
    "issuer": "FAMHP / AFMPS / FAGG",
    "whoFills": "Treating physician",
    "type": "Word / PDF",
    "lang": "English (FR/NL in programme dossiers)",
    "version": "Active Nov 2026",
    "url": "https://www.famhp.be/en/human_use/medicines/medicines/research_development/compassionate_use_medical_need",
    "notes": "Signed per patient to join a CUP (unapproved drugs, Art. 106). Sent to the sponsor, not FAMHP. Direct file link not found."
   },
   {
    "name": "Annex VIII – MNP Physician Declaration",
    "nameEn": "Medical need programme physician declaration",
    "issuer": "FAMHP / AFMPS / FAGG",
    "whoFills": "Treating physician",
    "type": "Word / PDF",
    "lang": "English (FR/NL in programme dossiers)",
    "version": "Active Nov 2026",
    "url": "https://www.famhp.be/en/human_use/medicines/medicines/research_development/compassionate_use_medical_need",
    "notes": "Same as Annex VII, for drugs approved in Belgium for another indication or not yet marketed (Art. 108)."
   },
   {
    "name": "Information pour le patient et formulaire de consentement (template ICF)",
    "nameEn": "Template patient information and consent form",
    "issuer": "FAMHP / AFMPS / FAGG",
    "whoFills": "Treating physician + patient",
    "type": "PDF / Word",
    "lang": "French / Dutch",
    "version": "Active",
    "url": "https://www.fagg-afmps.be/sites/default/files/content/annex_i_icf_nl_fr2.pdf",
    "notes": "Has a 'Déclaration du médecin' block the doctor signs next to the patient."
   },
   {
    "name": "Annexe VI / Bijlage VI – Déclaration du médecin / Artsverklaring (Art. 105 AR 14/12/2006)",
    "nameEn": "Physician's declaration for import of a foreign-authorised medicine",
    "issuer": "FAMHP / AFMPS / FAGG (Royal Decree 14 Dec 2006)",
    "whoFills": "Prescribing physician",
    "type": "Statutory annex (Word / PDF)",
    "lang": "French / Dutch",
    "version": "Consolidated, active 2026",
    "url": "https://www.afmps.be/fr/items-HOME/Lois_et_Arretes",
    "notes": "Doctor gives it + a prescription to a community or hospital pharmacist, who imports with no FAMHP approval. Valid up to 1 year. Stamp required."
   },
   {
    "name": "Arrêté royal du 14 décembre 2006 relatif aux médicaments à usage humain et vétérinaire (Art. 105, 106, 108)",
    "nameEn": "Royal Decree on medicines for human and veterinary use",
    "issuer": "SPF Santé publique / FAMHP",
    "whoFills": "Legal basis",
    "type": "Law / royal decree",
    "lang": "French / Dutch / English",
    "version": "2006, amended 2014",
    "url": "https://www.famhp.be/sites/default/files/downloads/AR-KB-2006-12-14_en.pdf",
    "notes": "Art. 105 named-patient import; Art. 106 CUP; Art. 108 MNP. No named-patient route for drugs unapproved everywhere – those need a sponsor CUP."
   },
   {
    "name": "Usage compassionnel – Comité d'Éthique (e.g. Hôpital Erasme)",
    "nameEn": "Local hospital ethics committee notification for CUP/MNP",
    "issuer": "Local hospital ethics committees (e.g. Erasme)",
    "whoFills": "Sponsor / treating physician",
    "type": "Hospital SOP / portal",
    "lang": "French",
    "version": "Active",
    "url": "https://www.erasme.be/fr/enseignement-recherche/comite-d-ethique/usage-compassionnel",
    "notes": "Some hospitals want local notice/approval before giving the drug, on top of the central review."
   }
  ],
  "forms": [],
  "steps": [],
  "typicalTimeline": "FAMHP decides on programme notifications within 55 working days"
 },
 {
  "code": "BG",
  "name": "Bulgaria",
  "flag": "🇧🇬",
  "languages": [
   "Bulgarian"
  ],
  "regulator": "Bulgarian Drug Agency (BDA)",
  "regulatorShort": "BDA",
  "verification": "researched",
  "programName": "Compassionate Use / Named Patient Access",
  "eligibility": "Life-threatening or serious debilitating condition; no therapeutic alternative available in Bulgaria",
  "physicianRole": "Applies to BDA or manufacturer, oversees treatment, obtains informed consent, reports adverse reactions",
  "companyRole": "Provides drug dossier and product, agrees to voluntary supply",
  "regulatorRole": "Evaluates and issues official authorization for importation/use",
  "ethicsCommittee": "Ethics Committee for Multicentre Trials / Local EC",
  "ethicsRole": "Assesses safety protocols and patient consent documents",
  "cost": "Usually supplied free of charge by manufacturer",
  "sourceLabel": "BDA Portal",
  "ethicsCommitteeRequired": null,
  "pathways": [
   {
    "type": "Group programme",
    "name": "Compassionate Use (group cohort)",
    "legalBasis": "Compassionate Use / Named Patient Access",
    "whoApplies": "Provides drug dossier and product, agrees to voluntary supply",
    "approver": "Evaluates and issues official authorization for importation/use",
    "cost": "Usually supplied free of charge by manufacturer"
   },
   {
    "type": "Single patient",
    "name": "Named Patient Use (individual)",
    "legalBasis": "Compassionate Use / Named Patient Access",
    "whoApplies": "Applies to BDA or manufacturer, oversees treatment, obtains informed consent, reports adverse reactions",
    "approver": "Evaluates and issues official authorization for importation/use",
    "cost": "Usually supplied free of charge by manufacturer"
   }
  ],
  "officialForms": [
   {
    "name": "Закон за лекарствените продукти в хуманната медицина (ЗЛПХМ) – чл. 9",
    "nameEn": "Medicinal Products in Human Medicine Act – Art. 9",
    "issuer": "Народно събрание / Министерство на здравеопазването",
    "whoFills": "Legal basis",
    "type": "Law",
    "lang": "Bulgarian (EN translation on BDA)",
    "version": "Consolidated 2026",
    "url": "https://www.mh.government.bg/upload/20341/%D0%97%D0%B0%D0%BA%D0%BE%D0%BD-%D0%B7%D0%B0-%D0%BB%D0%B5%D0%BA%D0%B0%D1%80%D1%81%D1%82%D0%B2%D0%B5%D0%BD%D0%B8%D1%82%D0%B5-%D0%BF%D1%80%D0%BE%D0%B4%D1%83%D0%BA%D1%82%D0%B8-%D0%B2-%D1%85%D1%83%D0%BC%D0%B0%D0%BD%D0%BD%D0%B0%D1%82%D0%B0-%D0%BC%D0%B5%D0%B4%D0%B8%D1%86%D0%B8.doc",
    "notes": "Art. 9(1): hospital treatment of a specific patient with an unauthorised drug, under a Ministry ordinance."
   },
   {
    "name": "Наредба № 10 от 17 ноември 2011 г. (вкл. Приложение № 1 и № 2)",
    "nameEn": "Ordinance No. 10 of 17 Nov 2011 on treatment with unauthorised medicines (incl. Annexes 1 & 2)",
    "issuer": "Министерство на здравеопазването & ИАЛ (BDA)",
    "whoFills": "3-physician hospital commission + hospital pharmacy",
    "type": "Ordinance with annex protocols",
    "lang": "Bulgarian",
    "version": "17 Nov 2011 (consolidated Oct 2026)",
    "url": "https://www.bda.bg/images/stories/documents/regulations/naredbi/20261028/%D0%9D%D0%B0%D1%80%D0%B5%D0%B4%D0%B1%D0%B0%2010.pdf",
    "notes": "Annex 1 = protocol for one patient; Annex 2 = hospital stock protocol. Prescribed by a commission of 3 hospital doctors, not one. Inpatient hospitals only. Annex field labels not extracted – download and read. Alt copy: https://www.mh.government.bg/upload/4379/naredba10-ot-2011-lechenie-s-nerazreshenie-lekarstva.pdf"
   },
   {
    "name": "Заявление за съгласуване на програма за състрадателна употреба",
    "nameEn": "Application to approve a compassionate use programme",
    "issuer": "ИАЛ (Bulgarian Drug Agency)",
    "whoFills": "Programme applicant / sponsor",
    "type": "Template (v1) on BDA web page",
    "lang": "Bulgarian",
    "version": "Version 1",
    "url": "https://www.bda.bg/bg/192-business-info/%D1%81%D1%8A%D1%81%D1%82%D1%80%D0%B0%D0%B4%D0%B0%D1%82%D0%B5%D0%BB%D0%BD%D0%B0-%D1%83%D0%BF%D0%BE%D1%82%D1%80%D0%B5%D0%B1%D0%B0",
    "notes": "Cohort programmes. Direct file link not found."
   }
  ],
  "forms": [],
  "steps": [],
  "typicalTimeline": "Not stated in research yet"
 },
 {
  "code": "HR",
  "name": "Croatia",
  "flag": "🇭🇷",
  "languages": [
   "Croatian"
  ],
  "regulator": "Agency for Medicinal Products and Medical Devices of Croatia (HALMED)",
  "regulatorShort": "HALMED",
  "verification": "researched",
  "programName": "Compassionate Use / Named Patient Access",
  "eligibility": "Life-threatening or severe disease; no registered alternative available on the market",
  "physicianRole": "Requests special import approval via HALMED, obtains patient ICF, takes clinical responsibility",
  "companyRole": "Provides product and LOA, files dossier for cohort access programs",
  "regulatorRole": "Grants import license / authorization for unauthorized medicinal product",
  "ethicsCommittee": "Central Ethics Committee (Centralno etičko povjerenstvo)",
  "ethicsRole": "Reviews ethical compliance and patient protection measures",
  "cost": "Provided free of charge for CUP; hospital/insurer may cover named patient imports",
  "sourceLabel": "HALMED Portal",
  "ethicsCommitteeRequired": null,
  "pathways": [
   {
    "type": "Single patient",
    "name": "Named Patient Import Exemption",
    "legalBasis": "Compassionate Use / Named Patient Access",
    "whoApplies": "Requests special import approval via HALMED, obtains patient ICF, takes clinical responsibility",
    "approver": "Grants import license / authorization for unauthorized medicinal product",
    "cost": "Provided free of charge for CUP; hospital/insurer may cover named patient imports"
   },
   {
    "type": "Group programme",
    "name": "Cohort Compassionate Use",
    "legalBasis": "Compassionate Use / Named Patient Access",
    "whoApplies": "Provides product and LOA, files dossier for cohort access programs",
    "approver": "Grants import license / authorization for unauthorized medicinal product",
    "cost": "Provided free of charge for CUP; hospital/insurer may cover named patient imports"
   }
  ],
  "officialForms": [
   {
    "name": "Suglasnost za unošenje i uvoz lijekova",
    "nameEn": "Consent for entry and import of medicines",
    "issuer": "HALMED",
    "whoFills": "Wholesaler / importer (reference)",
    "type": "Web guidance",
    "lang": "Croatian",
    "version": "Active",
    "url": "https://www.halmed.hr/Promet-proizvodnja-i-inspekcija/Promet/Suglasnosti/",
    "notes": "Consent for bringing in from the EU/EEA (unošenje) and from outside (uvoz)."
   },
   {
    "name": "Suglasnosti za uvoz lijekova – Ekstranet portal",
    "nameEn": "Import consents – Extranet portal",
    "issuer": "HALMED",
    "whoFills": "Wholesaler (veleprodaja) / importer (uvoznik)",
    "type": "Online portal (HALMED Extranet)",
    "lang": "Croatian",
    "version": "Active",
    "url": "https://www.halmed.hr/Promet-proizvodnja-i-inspekcija/Promet/Suglasnosti/Suglasnosti-za-uvoz-lijekova-Ekstranet-portal/",
    "notes": "Wholesaler files, not the doctor or hospital."
   },
   {
    "name": "Zakon o lijekovima",
    "nameEn": "Medicinal Products Act",
    "issuer": "Hrvatski sabor / HALMED",
    "whoFills": "Legal basis",
    "type": "Law",
    "lang": "Croatian / English",
    "version": "NN 76/13, 90/14, 100/18, 136/25",
    "url": "https://www.zakon.hr/z/399/zakon-o-lijekovima",
    "notes": "Defines compassionate use; gives HALMED power to consent to extraordinary entry/import. EN text: https://www.halmed.hr/fdsak3jnFsk1Kfa/zakoni/zakoni_48_en_m-1-en.pdf. Exact articles not found."
   },
   {
    "name": "FAQ – HALMED",
    "nameEn": "HALMED FAQ",
    "issuer": "HALMED",
    "whoFills": "General (reference)",
    "type": "Web FAQ",
    "lang": "Croatian",
    "version": "Active",
    "url": "https://www.halmed.hr/FAQ/",
    "notes": "Confirms the wholesaler submits extraordinary import requests."
   },
   {
    "name": "Zahtjev liječnika / bolnice za izvanredni unos ili uvoz lijeka",
    "nameEn": "Physician / hospital request for extraordinary entry or import",
    "issuer": "Hospital (zdravstvena ustanova)",
    "whoFills": "Prescribing physician / hospital clinic",
    "type": "Hospital / pharmacy document",
    "lang": "Croatian",
    "version": "Varies",
    "url": "",
    "notes": "No public form. Doctor raises the need at hospital/pharmacy level; wholesaler files with HALMED. Need a real hospital example – no doctor fields mapped yet."
   }
  ],
  "forms": [],
  "steps": [],
  "typicalTimeline": "Not stated in research yet"
 },
 {
  "code": "CY",
  "name": "Cyprus",
  "flag": "🇨🇾",
  "languages": [
   "Greek",
   "English"
  ],
  "regulator": "Pharmaceutical Services of the Ministry of Health (CYPHS)",
  "regulatorShort": "CYPHS",
  "verification": "researched",
  "programName": "Named Patient Import / Special Authorization",
  "eligibility": "Life-threatening or severe conditions; no alternative registered or marketed in Cyprus",
  "physicianRole": "Submits justification and request to Named Patient Committee / CYPHS, secures patient consent",
  "companyRole": "Supplies drug and supporting documentation on quality/safety",
  "regulatorRole": "Reviews application and issues individual import/prescription license",
  "ethicsCommittee": "National Bioethics Committee (CNBC)",
  "ethicsRole": "Consulted on ethical considerations and unapproved drug usage",
  "cost": "Covered via Ministry of Health special funds or supplied free by sponsor",
  "sourceLabel": "Ministry of Health CY",
  "ethicsCommitteeRequired": null,
  "pathways": [
   {
    "type": "Single patient",
    "name": "Named Patient Special License",
    "legalBasis": "Named Patient Import / Special Authorization",
    "whoApplies": "Submits justification and request to Named Patient Committee / CYPHS, secures patient consent",
    "approver": "Reviews application and issues individual import/prescription license",
    "cost": "Covered via Ministry of Health special funds or supplied free by sponsor"
   },
   {
    "type": "Group programme",
    "name": "Compassionate Use",
    "legalBasis": "Named Patient Import / Special Authorization",
    "whoApplies": "Supplies drug and supporting documentation on quality/safety",
    "approver": "Reviews application and issues individual import/prescription license",
    "cost": "Covered via Ministry of Health special funds or supplied free by sponsor"
   }
  ],
  "officialForms": [
   {
    "name": "Φαρμακευτικές Υπηρεσίες – Έγγραφα",
    "nameEn": "Pharmaceutical Services – documents portal",
    "issuer": "Pharmaceutical Services, Ministry of Health",
    "whoFills": "General (reference)",
    "type": "Web portal",
    "lang": "English / Greek",
    "version": "Updated 13 Mar 2026",
    "url": "https://www.gov.cy/moh-phs/en/documents/",
    "notes": "No named-patient or compassionate use form listed."
   },
   {
    "name": "Marketing Authorisations for Medicinal Products",
    "nameEn": "Marketing authorisation procedures",
    "issuer": "Pharmaceutical Services, Ministry of Health",
    "whoFills": "MA / import applicants",
    "type": "Web guidance",
    "lang": "English / Greek",
    "version": "Posted 13 Mar 2026",
    "url": "https://www.gov.cy/moh-phs/en/documents/marketing-authorisations-for-medicinal-products/",
    "notes": "Not relevant to named-patient access; listed for completeness."
   },
   {
    "name": "Application Form for Import for Personal Use (Ph.S. 21.6.02.02)",
    "nameEn": "Application to import controlled drugs for personal use",
    "issuer": "Pharmaceutical Services, Ministry of Health",
    "whoFills": "Patient (with doctor's prescription + letter)",
    "type": "PDF form",
    "lang": "English",
    "version": "03/2026",
    "url": "https://www.gov.cy/media/sites/98/2026/03/Application-Form-for-Import-for-Personal-Use-2.pdf",
    "notes": "Controlled drugs carried by patients only – NOT compassionate use. Only source of Cyprus doctor fields so far."
   },
   {
    "name": "Instructions – Bringing Controlled Drugs into the Republic of Cyprus (Ph.S. 21.6.02.02(2))",
    "nameEn": "Instructions for bringing controlled drugs into Cyprus",
    "issuer": "Pharmaceutical Services, Ministry of Health",
    "whoFills": "Patient / prescribing doctor",
    "type": "PDF instructions",
    "lang": "English",
    "version": "03/2026",
    "url": "https://www.gov.cy/media/sites/98/2026/03/instructions-2020.pdf",
    "notes": "Says what the prescription and doctor's letter must include."
   },
   {
    "name": "Named-patient / unlicensed medicine request",
    "nameEn": "Named-patient / unlicensed medicine request",
    "issuer": "Pharmaceutical Services, Ministry of Health",
    "whoFills": "Prescribing physician / hospital pharmacy",
    "type": "Not found",
    "lang": "Greek / English",
    "version": "Not found",
    "url": "",
    "notes": "No official form found. Secondary sources: prescription from a Cyprus-registered doctor + medical report (Ιατρική Έκθεση) sent to Pharmaceutical Services. Worth emailing them directly."
   }
  ],
  "forms": [],
  "steps": [],
  "typicalTimeline": "Not stated in research yet"
 },
 {
  "code": "CZ",
  "name": "Czechia",
  "flag": "🇨🇿",
  "languages": [
   "Czech"
  ],
  "regulator": "State Institute for Drug Control (SÚKL) & Ministry of Health (MZCR)",
  "regulatorShort": "SÚKL / MZCR",
  "verification": "researched",
  "programName": "Specific Treatment Programme (STP) / Individual Use",
  "eligibility": "Life-threatening or serious disabling condition; lack of suitable registered medicine",
  "physicianRole": "Submits justification to Ministry of Health / SÚKL, manages patient informed consent",
  "companyRole": "Provides medicinal product, files program proposal with Ministry of Health",
  "regulatorRole": "SÚKL provides opinion; Ministry of Health issues formal approval",
  "ethicsCommittee": "Ethics Committee (Etická komisie)",
  "ethicsRole": "Evaluates safety and patient consent documentation",
  "cost": "Manufacturer supplies free or hospital/health insurance reimburses under STP rules",
  "sourceLabel": "SÚKL Portal",
  "ethicsCommitteeRequired": null,
  "pathways": [
   {
    "type": "Group programme",
    "name": "Specific Treatment Programme (cohort)",
    "legalBasis": "Specific Treatment Programme (STP) / Individual Use",
    "whoApplies": "Provides medicinal product, files program proposal with Ministry of Health",
    "approver": "SÚKL provides opinion; Ministry of Health issues formal approval",
    "cost": "Manufacturer supplies free or hospital/health insurance reimburses under STP rules"
   },
   {
    "type": "Single patient",
    "name": "Individual Named Patient Use",
    "legalBasis": "Specific Treatment Programme (STP) / Individual Use",
    "whoApplies": "Submits justification to Ministry of Health / SÚKL, manages patient informed consent",
    "approver": "SÚKL provides opinion; Ministry of Health issues formal approval",
    "cost": "Manufacturer supplies free or hospital/health insurance reimburses under STP rules"
   }
  ],
  "officialForms": [
   {
    "name": "UST-20 verze 2 – Žádost o vydání stanoviska k návrhu specifického léčebného programu",
    "nameEn": "Application for SÚKL opinion on a specific therapeutic programme (SLP)",
    "issuer": "SÚKL",
    "whoFills": "Applicant (company, healthcare provider or individual)",
    "type": "PDF guideline + web form (formulare.sukl.cz)",
    "lang": "Czech / English",
    "version": "v2, effective 19 Dec 2024",
    "url": "https://sukl.gov.cz/wp-content/uploads/2024/12/UST-20_version2_Application_for_Opinion_on_STP.pdf",
    "notes": "SLP = Czech cohort compassionate use; approved by the Ministry of Health with a SÚKL opinion. Web form: https://formulare.sukl.cz/form/specificky-lecebny-program. Qualified e-signature (eSigner / datová schránka)."
   },
   {
    "name": "Pokyny a formuláře ke specifickým léčebným programům",
    "nameEn": "SLP guidelines and forms",
    "issuer": "SÚKL",
    "whoFills": "Applicant (reference)",
    "type": "Web guidance",
    "lang": "Czech",
    "version": "Active",
    "url": "https://sukl.gov.cz/prumysl/leciva/dostupnost-leciv/specificke-lecebne-programy/pokyny-a-formulare-ke-specifickym-lecebnym-programum/",
    "notes": "Links to the web form, eSigner and ePortál SÚKL."
   },
   {
    "name": "Informace pro předkladatele SLP",
    "nameEn": "Guidance for SLP applicants (Ministry approval request)",
    "issuer": "Ministerstvo zdravotnictví ČR",
    "whoFills": "Applicant (legal or natural person)",
    "type": "PDF guidance (no fixed form)",
    "lang": "Czech",
    "version": "2017",
    "url": "https://mzd.gov.cz/wp-content/uploads/2017/03/Informace-pro-predkladatele-SLP.pdf",
    "notes": "No Ministry form: signed cover letter to the Department of Pharmaceuticals and Medical Devices, plus the SÚKL opinion."
   },
   {
    "name": "Hlášení o použití neregistrovaného léčivého přípravku",
    "nameEn": "Notification of use of an unregistered medicine",
    "issuer": "SÚKL",
    "whoFills": "Treating physician or healthcare provider",
    "type": "Online web form",
    "lang": "Czech",
    "version": "Active (§ 8 Act 378/2007, § 18 Decree 228/2008)",
    "url": "https://sukl.gov.cz/hlaseni/hlaseni-o-pouziti-neregistrovaneho-leciveho-pripravku/",
    "notes": "Named-patient route: NO prior approval. Doctor prescribes, then must notify SÚKL within 7 days (fines if missed). Field labels not extracted."
   },
   {
    "name": "Vyhláška č. 228/2008 Sb., o registraci léčivých přípravků (§ 2 & § 18)",
    "nameEn": "Decree 228/2008 on registration of medicines",
    "issuer": "Ministerstvo zdravotnictví / Ministerstvo zemědělství",
    "whoFills": "Legal basis",
    "type": "Law / decree",
    "lang": "Czech",
    "version": "2008, amended through 2022",
    "url": "https://e-sbirka.gov.cz/sb/2008/228/2018-11-01?odkazId=41309983",
    "notes": "§ 2 = SLP; § 18 = what the unregistered-use notification must contain. Read § 18 for the exact field list."
   }
  ],
  "forms": [],
  "steps": [],
  "typicalTimeline": "Not stated in research yet"
 },
 {
  "code": "DK",
  "name": "Denmark",
  "flag": "🇩🇰",
  "languages": [
   "Danish"
  ],
  "regulator": "Danish Medicines Agency (DKMA / Lægemiddelstyrelsen)",
  "regulatorShort": "DKMA",
  "verification": "researched",
  "programName": "Compassionate Use Permit (Enkelttilladelse) / Named Patient",
  "eligibility": "Serious or life-threatening disease; no authorized treatment available in Denmark",
  "physicianRole": "Applies electronically to DKMA for single-patient permit, oversees care and pharmacovigilance",
  "companyRole": "Supplies product upon receipt of approved DKMA permit",
  "regulatorRole": "Grants individual or cohort compassionate use permits",
  "ethicsCommittee": "Scientific Ethics Committees (National Videnskabsetisk Komité)",
  "ethicsRole": "Ensures compliance with patient protection principles",
  "cost": "Manufacturer provides free or patient applies for regional reimbursement",
  "sourceLabel": "DKMA Guidance",
  "ethicsCommitteeRequired": null,
  "pathways": [
   {
    "type": "Single patient",
    "name": "Compassionate Use Permit (individual)",
    "legalBasis": "Compassionate Use Permit (Enkelttilladelse) / Named Patient",
    "whoApplies": "Applies electronically to DKMA for single-patient permit, oversees care and pharmacovigilance",
    "approver": "Grants individual or cohort compassionate use permits",
    "cost": "Manufacturer provides free or patient applies for regional reimbursement"
   },
   {
    "type": "Group programme",
    "name": "Group Compassionate Use",
    "legalBasis": "Compassionate Use Permit (Enkelttilladelse) / Named Patient",
    "whoApplies": "Supplies product upon receipt of approved DKMA permit",
    "approver": "Grants individual or cohort compassionate use permits",
    "cost": "Manufacturer provides free or patient applies for regional reimbursement"
   }
  ],
  "officialForms": [
   {
    "name": "Ansøgning om udleveringstilladelse til medicin til mennesker (Enkelt Human / Generel Human)",
    "nameEn": "Application for a supply permit for human medicines (single-patient / general)",
    "issuer": "Lægemiddelstyrelsen",
    "whoFills": "Applying physician, dentist, practice, hospital department or hospital",
    "type": "Online portal (NemLog-In) + paper form",
    "lang": "Danish",
    "version": "Active 2026",
    "url": "https://laegemiddelstyrelsen.dk/da/godkendelse/udleveringstilladelser/mennesker/",
    "notes": "Doctor applies directly. Single-patient (enkelt) or group (generel) permit. Digital via NemLog-In login; paper form signed + emailed as one scanned file. Pre-filled forms exist for some drugs. Direct paper form links not found."
   },
   {
    "name": "Vejledning til ansøgningsskema om human enkelt og human generel udleveringstilladelse",
    "nameEn": "Guidance for the single / general supply permit application",
    "issuer": "Lægemiddelstyrelsen",
    "whoFills": "Applying physician (reference)",
    "type": "Web guidance",
    "lang": "Danish",
    "version": "Active",
    "url": "https://laegemiddelstyrelsen.dk/da/godkendelse/udleveringstilladelser/mennesker/vejledning-til-ansoegningsskema-om-human-enkelt-og-human-generel-udleveringstilladelse/",
    "notes": "Write 'HASTER' after the applicant's name for 24-hour weekday handling. Explains indication and justification fields."
   },
   {
    "name": "Udleveringstilladelser",
    "nameEn": "Supply permits – overview",
    "issuer": "Lægemiddelstyrelsen",
    "whoFills": "Applicants / pharmacies (reference)",
    "type": "Web guidance",
    "lang": "Danish",
    "version": "Active",
    "url": "https://laegemiddelstyrelsen.dk/da/godkendelse/udleveringstilladelser/",
    "notes": "§ 29(1) Medicines Act. Pharmacy needs both the permit and a prescription; doctor sends a copy to the pharmacy. Compounded drugs use a separate process."
   },
   {
    "name": "Application for compassionate use permits for human use",
    "nameEn": "Compassionate use permit application",
    "issuer": "Lægemiddelstyrelsen",
    "whoFills": "Applicant (not confirmed who)",
    "type": "Form (listed in forms index)",
    "lang": "English (index)",
    "version": "Index updated 26 May 2026",
    "url": "https://laegemiddelstyrelsen.dk/en/about/digital-services/forms/",
    "notes": "Separate from udleveringstilladelse. Form not opened – download to see who fills it in."
   }
  ],
  "forms": [],
  "steps": [],
  "typicalTimeline": "Not stated in research yet"
 },
 {
  "code": "EE",
  "name": "Estonia",
  "flag": "🇪🇪",
  "languages": [
   "Estonian"
  ],
  "regulator": "State Agency of Medicines (SAM / Ravimiamet)",
  "regulatorShort": "Ravimiamet (SAM)",
  "verification": "researched",
  "programName": "Named Patient Use / Special Authorization",
  "eligibility": "Life-threatening or severe disease; no suitable authorized alternative in Estonia",
  "physicianRole": "Submits application and clinical rationale to SAM, obtains informed consent",
  "companyRole": "Supplies drug and technical documentation upon request",
  "regulatorRole": "Evaluates clinical justification and issues import/use permit within 30 days",
  "ethicsCommittee": "Medical Ethics Committee for Clinical Trials",
  "ethicsRole": "Consulted on clinical safety and ethical parameters",
  "cost": "Supplied free by manufacturer or covered by Estonian Health Insurance Fund",
  "sourceLabel": "Ravimiamet Portal",
  "ethicsCommitteeRequired": null,
  "pathways": [
   {
    "type": "Single patient",
    "name": "Named Patient Special Authorization",
    "legalBasis": "Named Patient Use / Special Authorization",
    "whoApplies": "Submits application and clinical rationale to SAM, obtains informed consent",
    "approver": "Evaluates clinical justification and issues import/use permit within 30 days",
    "cost": "Supplied free by manufacturer or covered by Estonian Health Insurance Fund"
   },
   {
    "type": "Single patient",
    "name": "Exceptional Import",
    "legalBasis": "Named Patient Use / Special Authorization",
    "whoApplies": "Submits application and clinical rationale to SAM, obtains informed consent",
    "approver": "Evaluates clinical justification and issues import/use permit within 30 days",
    "cost": "Supplied free by manufacturer or covered by Estonian Health Insurance Fund"
   }
  ],
  "officialForms": [
   {
    "name": "Müügiloata ravimid (juhend ja taotlemise kord)",
    "nameEn": "Unauthorised medicines – guidance and application procedure",
    "issuer": "Ravimiamet",
    "whoFills": "Treating physician, institution physician, specialty society",
    "type": "Web guidance",
    "lang": "Estonian",
    "version": "Active",
    "url": "https://www.ravimiamet.ee/ravimid-ja-ohutus/ravimitest/muugiloata-ravimid",
    "notes": "Single patient: doctor issues a digital prescription with justification in Retseptikeskus; Ravimiamet decides and emails the doctor. Institution / society / national programme requests go through the Client Portal."
   },
   {
    "name": "Ravimiameti Kliendiportaal",
    "nameEn": "Ravimiamet client portal",
    "issuer": "Ravimiamet",
    "whoFills": "Physician, healthcare institution, specialty society",
    "type": "Online portal",
    "lang": "Estonian",
    "version": "Active",
    "url": "https://ravimiamet.ee/ravimiameti-kliendiportaalist",
    "notes": "For institution-wide or society-wide requests. Signed paper fallback only if electronic submission impossible."
   },
   {
    "name": "Compassionate Use Program (CUP)",
    "nameEn": "Compassionate use programme guidance",
    "issuer": "Ravimiamet",
    "whoFills": "Treating physician / manufacturer / MAH (reference)",
    "type": "Web guidance",
    "lang": "English",
    "version": "Published 6 Jan 2026",
    "url": "https://www.ravimiamet.ee/en/medicines/marketing-authorisations/compassionate-use-program",
    "notes": "Drugs past phase II for life-threatening/chronic disease. Doctor informs patient, gets consent, records adverse reactions."
   },
   {
    "name": "Ravimiseadus",
    "nameEn": "Medicinal Products Act",
    "issuer": "Riigi Teataja",
    "whoFills": "Legal basis",
    "type": "Law",
    "lang": "Estonian",
    "version": "Consolidated RT I 2026",
    "url": "https://www.riigiteataja.ee/akt/107012026025",
    "notes": "Exact articles on unauthorised-medicine requests not found."
   },
   {
    "name": "Retseptikeskuse teenused ja liidestumise juhend",
    "nameEn": "Prescription Centre services and integration guide",
    "issuer": "Tervisekassa",
    "whoFills": "Prescribing physicians / EHR integrators",
    "type": "PDF technical guide",
    "lang": "Estonian",
    "version": "v3.6",
    "url": "https://tervisekassa.ee/sites/default/files/IT_juhised/dr_liidestamise_juhend_3.6.pdf",
    "notes": "Technical spec for the e-prescription incl. the justification field (põhjendus). Useful for an API integration later."
   }
  ],
  "forms": [],
  "steps": [],
  "typicalTimeline": "Ravimiamet decides within 30 days"
 },
 {
  "code": "FI",
  "name": "Finland",
  "flag": "🇫🇮",
  "languages": [
   "Finnish",
   "Swedish"
  ],
  "regulator": "Finnish Medicines Agency (Fimea)",
  "regulatorShort": "Fimea",
  "verification": "researched",
  "programName": "Special Licence / Compassionate Use (Erityislupa)",
  "eligibility": "Special therapeutic reasons; no authorized product available in Finland",
  "physicianRole": "Submits Special Licence application to Fimea, obtains patient consent, assumes responsibility",
  "companyRole": "Provides medicine and product data sheet to physician/Fimea",
  "regulatorRole": "Evaluates and grants Special Licences for compassionate or off-label use",
  "ethicsCommittee": "National Committee on Medical Research Ethics (TUKIJA)",
  "ethicsRole": "Reviews general clinical standards and ethical framework",
  "cost": "Manufacturer provides free for CUP; hospital covers costs for Special Licences",
  "sourceLabel": "Fimea Portal",
  "ethicsCommitteeRequired": null,
  "pathways": [
   {
    "type": "Single patient",
    "name": "Special Licence (individual patient)",
    "legalBasis": "Special Licence / Compassionate Use (Erityislupa)",
    "whoApplies": "Submits Special Licence application to Fimea, obtains patient consent, assumes responsibility",
    "approver": "Evaluates and grants Special Licences for compassionate or off-label use",
    "cost": "Manufacturer provides free for CUP; hospital covers costs for Special Licences"
   },
   {
    "type": "Group programme",
    "name": "Compassionate Use Programme",
    "legalBasis": "Special Licence / Compassionate Use (Erityislupa)",
    "whoApplies": "Provides medicine and product data sheet to physician/Fimea",
    "approver": "Evaluates and grants Special Licences for compassionate or off-label use",
    "cost": "Manufacturer provides free for CUP; hospital covers costs for Special Licences"
   }
  ],
  "officialForms": [
   {
    "name": "Erityislupahakemus: Ihmisten lääkkeet",
    "nameEn": "Special permit application: human medicines",
    "issuer": "Fimea",
    "whoFills": "Prescriber drafts; releasing pharmacy/wholesaler checks and submits",
    "type": "PDF form",
    "lang": "Finnish",
    "version": "Updated 25 Nov 2025",
    "url": "https://www.fimea.fi/documents/147152901/159465704/21153_Erityislupahakemus.pdf/5558157b-5775-410c-a9d5-4b1e4b89d3aa?t=1764073049738",
    "notes": "Fallback to ERKKA. Nov 2025 update added Fimea-ID, patient ID, weight under 12, prescriber contact columns, decision language. Doctor CANNOT send it to Fimea – pharmacy sends via secure mail."
   },
   {
    "name": "ERKKA – Erityislupien sähköinen asiointipalvelu",
    "nameEn": "ERKKA e-service for special permits",
    "issuer": "Fimea",
    "whoFills": "Prescriber drafts; releasing entity submits",
    "type": "Online portal (asiointi.fimea.fi / Suomi.fi login)",
    "lang": "Finnish / Swedish / English",
    "version": "Launched Feb 2025",
    "url": "https://www.suomi.fi/services/eservice/electronic-service-for-special-permits-finnish-medicines-agency-fimea/03948324-0a91-415e-95ca-acd7bedc048b",
    "notes": "If drafted in ERKKA, the pharmacy must submit through ERKKA."
   },
   {
    "name": "Erityisluvan hakeminen – tietoa lääkkeen määrääjälle",
    "nameEn": "Applying for a special permit – information for prescribers",
    "issuer": "Fimea",
    "whoFills": "Prescriber (guidance)",
    "type": "Web guidance",
    "lang": "Finnish (EN page exists)",
    "version": "Active",
    "url": "https://fimea.fi/apteekit/erityisluvat/erityisluvan-hakeminen-tietoa-laakkeen-maaraajalle",
    "notes": "Permit valid up to 1 year, by brand name. Cost or lack of reimbursement isn't a valid reason. Lists a PDF of filling instructions (link not found)."
   },
   {
    "name": "Erityisluvat",
    "nameEn": "Special permits – overview",
    "issuer": "Fimea",
    "whoFills": "Prescribers + releasing entities (reference)",
    "type": "Web guidance",
    "lang": "Finnish (EN page exists)",
    "version": "Active",
    "url": "https://fimea.fi/apteekit/erityisluvat",
    "notes": "Three scopes: named patient, institution-wide (laitoskohtainen), pro auctore (for the doctor's own practice)."
   },
   {
    "name": "Erityislupahakemuslomake (Suomi.fi)",
    "nameEn": "Special permit application form – service page",
    "issuer": "Suomi.fi / Fimea",
    "whoFills": "Prescriber + releasing entity (reference)",
    "type": "Service directory page",
    "lang": "Finnish",
    "version": "Active",
    "url": "https://www.suomi.fi/palvelut/lomake/erityislupahakemuslomake-laakealan-turvallisuus-ja-kehittamiskeskus-fimea/642823fe-f6a2-4c5f-9ffc-825dd4351cc6",
    "notes": "PDF submission channels: erityisluvat@fimea.fi (secure mail), fax, post (PL 55, 00034 Fimea)."
   }
  ],
  "forms": [],
  "steps": [],
  "typicalTimeline": "Special permits valid up to 1 year"
 },
 {
  "code": "FR",
  "name": "France",
  "flag": "🇫🇷",
  "languages": [
   "French"
  ],
  "regulator": "Haute Autorité de Santé (HAS) & ANSM",
  "regulatorShort": "HAS & ANSM",
  "verification": "researched",
  "programName": "Early Access (AAP) / Compassionate Access (AAC)",
  "eligibility": "Serious, rare, or debilitating disease; no therapeutic alternative; treatment cannot be delayed; efficacy/safety presumed",
  "physicianRole": "Requests authorization via ANSM portal (for AAC), provides patient information, obtains consent, collects real-world data (PUT)",
  "companyRole": "Files application with HAS/ANSM, commits to submit MAA or reimbursement file, provides product, collects protocol data",
  "regulatorRole": "HAS issues decision on early access and funding; ANSM assesses safety, efficacy, and issues compassionate access authorisations",
  "ethicsCommittee": "Ethics Committees / CPP (Comité de Protection des Personnes)",
  "ethicsRole": "Consulted during clinical development; HAS/ANSM handle central early access approval",
  "cost": "Reimbursed by French National Health Insurance (100%); maximum price ceiling set with HAS/CEPS",
  "sourceLabel": "HAS Early Access",
  "ethicsCommitteeRequired": null,
  "pathways": [
   {
    "type": "Group programme",
    "name": "Early Access (AAP cohort)",
    "legalBasis": "Early Access (AAP) / Compassionate Access (AAC)",
    "whoApplies": "Files application with HAS/ANSM, commits to submit MAA or reimbursement file, provides product, collects protocol data",
    "approver": "HAS issues decision on early access and funding; ANSM assesses safety, efficacy, and issues compassionate access authorisations",
    "cost": "Reimbursed by French National Health Insurance (100%); maximum price ceiling set with HAS/CEPS"
   },
   {
    "type": "Single patient",
    "name": "Compassionate Access (AAC named patient)",
    "legalBasis": "Early Access (AAP) / Compassionate Access (AAC)",
    "whoApplies": "Requests authorization via ANSM portal (for AAC), provides patient information, obtains consent, collects real-world data (PUT)",
    "approver": "HAS issues decision on early access and funding; ANSM assesses safety, efficacy, and issues compassionate access authorisations",
    "cost": "Reimbursed by French National Health Insurance (100%); maximum price ceiling set with HAS/CEPS"
   }
  ],
  "officialForms": [
   {
    "name": "Portail e-Saturne – Demande d'Autorisation d'Accès Compassionnel (AAC)",
    "nameEn": "e-Saturne portal – compassionate access (AAC) request",
    "issuer": "ANSM",
    "whoFills": "Prescribing hospital physician + hospital pharmacist (PUI)",
    "type": "Online portal (CPS smartcard login)",
    "lang": "French",
    "version": "Active 2024–2026",
    "url": "https://icsaturne.ansm.sante.fr/",
    "notes": "Mandatory for all named-patient AAC requests and renewals. Doctor creates request; hospital pharmacy validates and forwards to ANSM. CPS card login acts as legal signature."
   },
   {
    "name": "e-Saturne – Manuel Utilisateur Prescripteur (PDTAUT_DOC028)",
    "nameEn": "e-Saturne prescriber user manual",
    "issuer": "ANSM",
    "whoFills": "Prescribing physician (reference)",
    "type": "PDF manual",
    "lang": "French",
    "version": "2024 (published 2024-07-05)",
    "url": "https://ansm.sante.fr/uploads/2025/12/05/20240705-e-saturne-manuel-prescripteur-2024.pdf",
    "notes": "Shows user profile (Fiche utilisateur) and request tabs. Some field labels are screenshots only."
   },
   {
    "name": "e-Saturne – Manuel Utilisateur Pharmacien (PDTAUT_DOC027)",
    "nameEn": "e-Saturne pharmacist user manual",
    "issuer": "ANSM",
    "whoFills": "Hospital pharmacist",
    "type": "PDF manual",
    "lang": "French",
    "version": "V.03 (2023-04-17)",
    "url": "https://ansm.sante.fr/uploads/2023/04/17/20230417-esaturne-manuel-pharmaciens.pdf",
    "notes": "How the pharmacy verifies and sends the doctor's request."
   },
   {
    "name": "PUT-RD – Fiche d'accès au traitement / Fiche d'instauration de traitement",
    "nameEn": "Early access protocol – treatment access form / treatment initiation form",
    "issuer": "HAS & ANSM (standard template per drug)",
    "whoFills": "Prescribing physician + pharmacist",
    "type": "PDF / eCRF inside each drug's protocol",
    "lang": "French",
    "version": "Active 2025–2026 (e.g. AP591 Oct 2026)",
    "url": "https://ansm.sante.fr/uploads/2026/10/13/20261013-aap-ribavirine-skyepharma-preamm-put-rd-ct-ap591.pdf",
    "notes": "Group early access (AAP): doctors enrol each patient with this form; same template for every AAP drug. HAS example: https://www.has-sante.fr/upload/docs/application/pdf/2026-03/dir1/imcivree_put-rd_vcellule_renouv_ap517.pdf"
   },
   {
    "name": "PUT-SP AAC – Fiche de demande d'accès au traitement / Fiche d'initiation",
    "nameEn": "Compassionate access protocol – treatment access / initiation form",
    "issuer": "ANSM (template PDTAUT_FOR128 v03)",
    "whoFills": "Prescribing physician + pharmacist",
    "type": "PDF / web eCRF",
    "lang": "French",
    "version": "PDTAUT_FOR128 v03 (example 2023-10-31)",
    "url": "https://ansm.sante.fr/uploads/2023/10/31/20231031-aac-relyvrio-amx0035-put.pdf",
    "notes": "Used with e-Saturne when an AAC drug has a monitoring protocol. Example is Relyvrio (AMX0035), an ALS drug – useful for the demo."
   },
   {
    "name": "BaMaRa / BNDMR – Set de Données Minimal Traitement (SDM-T)",
    "nameEn": "Rare disease registry – minimum treatment dataset for early access",
    "issuer": "HAS, ANSM, DGOS & BNDMR",
    "whoFills": "Physicians at rare disease reference centres",
    "type": "Registry portal",
    "lang": "French",
    "version": "Active",
    "url": "https://www.bndmr.fr/les-donnees-collectees/le-sdm-t-traitement/",
    "notes": "Replaces paper PUT-RD forms for rare-disease early access drugs. Possible integration target later."
   },
   {
    "name": "Formulaire SI – Assistance Applicatifs ANSM (e-Saturne)",
    "nameEn": "ANSM IT support form (register hospital/department/pharmacy in e-Saturne)",
    "issuer": "ANSM",
    "whoFills": "Physician / pharmacist / hospital staff",
    "type": "Web form",
    "lang": "French",
    "version": "Updated 2026-07-07",
    "url": "https://ansm.sante.fr/page/formulaire-si",
    "notes": "Only needed if the doctor's hospital, department or pharmacy isn't in e-Saturne yet."
   }
  ],
  "forms": [],
  "steps": [],
  "typicalTimeline": "Not stated in research yet"
 },
 {
  "code": "DE",
  "name": "Germany",
  "flag": "🇩🇪",
  "languages": [
   "German"
  ],
  "regulator": "Federal Institute for Drugs and Medical Devices (BfArM) / PEI",
  "regulatorShort": "BfArM / PEI",
  "verification": "researched",
  "programName": "Compassionate Use / Härtefallprogramme (Section 21(2) AMG & AMHV)",
  "eligibility": "Seriously debilitating or life-threatening disease; no satisfactory treatment with authorized product available",
  "physicianRole": "Treats patient under personal medical responsibility, obtains informed consent, follows protocol/safety reporting. [INDIVIDUAL HEILVERSUCH: Not regulated under AMHV; requires no BfArM/PEI notification]",
  "companyRole": "Submits notification of programme via CESP, provides medicinal product free of charge, reports adverse events",
  "regulatorRole": "Evaluates and confirms cohort CUP notifications within 2 weeks (up to 60 days for complex cases); maintains public registry. Does not review individual Heilversuch",
  "ethicsCommittee": "Ethics Committee (Ethikkommission)",
  "ethicsRole": "Not legally mandatory under German AMHV for CUP notification (though sponsors often obtain an opinion voluntarily)",
  "cost": "Must be provided free of charge to patients according to German AMG/AMHV law",
  "sourceLabel": "BfArM Guidance",
  "ethicsCommitteeRequired": false,
  "pathways": [
   {
    "type": "Group programme",
    "name": "Compassionate Use Programme (Cohort / Group basis)",
    "legalBasis": "Compassionate Use / Härtefallprogramme (Section 21(2) AMG & AMHV)",
    "whoApplies": "Submits notification of programme via CESP, provides medicinal product free of charge, reports adverse events",
    "approver": "Evaluates and confirms cohort CUP notifications within 2 weeks (up to 60 days for complex cases); maintains public registry. Does not review individual Heilversuch",
    "cost": "Must be provided free of charge to patients according to German AMG/AMHV law"
   },
   {
    "type": "Single patient",
    "name": "Individual treatment (Heilversuch)",
    "legalBasis": "Compassionate Use / Härtefallprogramme (Section 21(2) AMG & AMHV)",
    "whoApplies": "Treats patient under personal medical responsibility, obtains informed consent, follows protocol/safety reporting. [INDIVIDUAL HEILVERSUCH: Not regulated under AMHV; requires no BfArM/PEI notification]",
    "approver": "Evaluates and confirms cohort CUP notifications within 2 weeks (up to 60 days for complex cases); maintains public registry. Does not review individual Heilversuch",
    "cost": "Must be provided free of charge to patients according to German AMG/AMHV law"
   }
  ],
  "officialForms": [
   {
    "name": "Arzneimittel-Härtefall-Verordnung (AMHV)",
    "nameEn": "Compassionate Use Ordinance",
    "issuer": "Bundesministerium für Gesundheit",
    "whoFills": "Legal basis",
    "type": "Law / ordinance",
    "lang": "German",
    "version": "In force since 22 Jul 2010",
    "url": "https://www.gesetze-im-internet.de/amhv/",
    "notes": "Cohort programmes only, notified by the company. No named-patient route at BfArM/PEI; no ethics committee."
   },
   {
    "name": "Anzeige eines Arzneimittel-Härtefallprogramms (§ 21 Abs. 2 Nr. 6 AMG i.V.m. § 3 AMHV)",
    "nameEn": "Compassionate use programme notification",
    "issuer": "BfArM",
    "whoFills": "Company / sponsor",
    "type": "PDF / Word (BfArM portal / CESP)",
    "lang": "German",
    "version": "Active 2024–2026",
    "url": "https://www.bfarm.de/DE/Arzneimittel/Klinische-Pruefung/Haertefallprogramme/_node.html",
    "notes": "Sponsor only. Asks about the sponsor's responsible person, not treating doctors (not mapped). Doctors join via the sponsor's own enrolment form."
   },
   {
    "name": "Anzeige eines Härtefallprogramms (PEI)",
    "nameEn": "Compassionate use programme notification – biologics / vaccines",
    "issuer": "Paul-Ehrlich-Institut (PEI)",
    "whoFills": "Company / sponsor",
    "type": "PDF / electronic (CESP / Eudralink)",
    "lang": "German / English",
    "version": "Active",
    "url": "https://www.pei.de/DE/arzneimittel/klinische-pruefung/haertefallprogramme/haertefallprogramme-node.html",
    "notes": "Same as BfArM, for antibodies, ATMPs and vaccines."
   },
   {
    "name": "Arzneimittelgesetz § 73 Abs. 3 – Einzelimport",
    "nameEn": "Medicines Act §73(3) – individual import",
    "issuer": "Bundesamt für Justiz (statute)",
    "whoFills": "Legal basis",
    "type": "Law",
    "lang": "German",
    "version": "Consolidated 2026",
    "url": "https://www.gesetze-im-internet.de/amg_1976/__73.html",
    "notes": "Foreign-approved drugs: prescription + justification, ordered through a German pharmacy. Overseen by the 16 state authorities, not BfArM. Drugs unapproved everywhere: individueller Heilversuch, no form at all."
   },
   {
    "name": "Bestellformular / Ärztliche Begründung für Einzelimport nach § 73 Abs. 3 AMG",
    "nameEn": "Order form / physician justification for individual import",
    "issuer": "Hospital pharmacies & importers",
    "whoFills": "Prescribing physician + pharmacist",
    "type": "PDF / internal form",
    "lang": "German",
    "version": "Varies by pharmacy",
    "url": "",
    "notes": "No national template. The field list is Gemini's reconstruction from the law, not a real form – need a real hospital pharmacy example."
   }
  ],
  "forms": [],
  "steps": [],
  "typicalTimeline": "BfArM/PEI confirm cohort programme notifications within 2 weeks (up to 60 days if complex)"
 },
 {
  "code": "GR",
  "name": "Greece",
  "flag": "🇬🇷",
  "languages": [
   "Greek"
  ],
  "regulator": "National Organization for Medicines (EOF) & IFET",
  "regulatorShort": "EOF & IFET",
  "verification": "researched",
  "programName": "Named Patient Program (NPP) / Special Import / Compassionate Use",
  "eligibility": "Unmet medical need; life-threatening or severe condition; lack of alternative in Greece",
  "physicianRole": "Submits request via EOF electronic portal, obtains patient consent, monitors progress",
  "companyRole": "Provides product dossier and agrees to supply drug",
  "regulatorRole": "EOF evaluates clinical rationale; IFET manages importation and distribution",
  "ethicsCommittee": "EOF Ethics Committee / Hospital EC",
  "ethicsRole": "Reviews compassionate protocols and patient information forms",
  "cost": "Provided free by company or funded through IFET special import scheme",
  "sourceLabel": "EOF Portal",
  "ethicsCommitteeRequired": null,
  "pathways": [
   {
    "type": "Single patient",
    "name": "Named Patient Program",
    "legalBasis": "Named Patient Program (NPP) / Special Import / Compassionate Use",
    "whoApplies": "Submits request via EOF electronic portal, obtains patient consent, monitors progress",
    "approver": "EOF evaluates clinical rationale; IFET manages importation and distribution",
    "cost": "Provided free by company or funded through IFET special import scheme"
   },
   {
    "type": "Group programme",
    "name": "Cohort Compassionate Use",
    "legalBasis": "Named Patient Program (NPP) / Special Import / Compassionate Use",
    "whoApplies": "Provides product dossier and agrees to supply drug",
    "approver": "EOF evaluates clinical rationale; IFET manages importation and distribution",
    "cost": "Provided free by company or funded through IFET special import scheme"
   }
  ],
  "officialForms": [
   {
    "name": "Παρηγορητική χρήση",
    "nameEn": "Compassionate use – portal & categories",
    "issuer": "ΕΟΦ (EOF)",
    "whoFills": "Treating physician / sponsor (reference)",
    "type": "Web portal",
    "lang": "Greek (EN portal exists)",
    "version": "Updated 2024–2026",
    "url": "https://www.eof.gr/category/farmaka/parigoritiki-xrisi-farmaka/",
    "notes": "Individual early access (Ατομικό πρόγραμμα) and group programmes (Ομαδικό πρόγραμμα)."
   },
   {
    "name": "Δικαιολογητικά για χορήγηση από τον ΕΟΦ προσωρινής ατομικής άδειας πρώιμης πρόσβασης σε φάρμακα (παρηγορητική θεραπεία)",
    "nameEn": "Required documents for an EOF temporary individual early access permit (compassionate use)",
    "issuer": "ΕΟΦ (EOF)",
    "whoFills": "Applicant / treating physicians",
    "type": "Word (.doc) checklist",
    "lang": "Greek",
    "version": "Uploaded 03/2025",
    "url": "https://www.eof.gr/wp-content/uploads/2025/03/DikaiologitikaParigoritikis.doc",
    "notes": "Directly downloadable – open it to get the full list. Only headings extracted so far."
   },
   {
    "name": "Διαδικασίες και δικαιολογητικά – Παρηγορητική χρήση (Αίτηση προς τον ΕΟΦ, Έντυπο πληροφόρησης, Έντυπο συγκατάθεσης)",
    "nameEn": "Procedures & documents – compassionate use (application to EOF, patient information form, consent form)",
    "issuer": "ΕΟΦ (EOF)",
    "whoFills": "Applicant / physician / patient",
    "type": "Web forms directory",
    "lang": "Greek (EN page exists)",
    "version": "Active",
    "url": "https://www.eof.gr/farmaka-diadikasies-dikaiologitika/",
    "notes": "Links to the actual application form – download it; that's where the doctor fields will be."
   },
   {
    "name": "Διαδικασία ατομικών παραγγελιών φαρμάκων εντός εγκεκριμένων ενδείξεων από το εξωτερικό μέσω ΕΟΠΥΥ ή φαρμακείων (Ιατρική Γνωμάτευση – έντυπο Α)",
    "nameEn": "Procedure for individual orders from abroad via EOPYY or pharmacies (medical opinion – Form A)",
    "issuer": "ΙΦΕΤ (IFET)",
    "whoFills": "Treating physician + patient + pharmacy / EOPYY",
    "type": "PDF procedure",
    "lang": "Greek",
    "version": "Uploaded 09/2026",
    "url": "https://www.ifet.gr/wp-content/uploads/2026/09/%CE%94%CE%B9%CE%B1%CE%B4%CE%B9%CE%BA%CE%B1%CF%83%CE%AF%CE%B1-%CE%B1%CF%84%CE%BF%CE%BC%CE%B9%CE%BA%CF%8E%CE%BD-%CF%80%CE%B1%CF%81%CE%B1%CE%B3%CE%B3%CE%B5%CE%BB%CE%B9%CF%8E%CE%BD-%CF%86%CE%B1%CF%81%CE%BC%CE%AC%CE%BA%CF%89%CE%BD-%CE%B5%CE%BD%CF%84%CF%8C%CF%82-%CE%B5%CE%B3%CE%BA%CE%B5%CE%BA%CF%81%CE%B9%CE%BC%CE%AD%CE%BD%CF%89%CE%BD-%CE%B5%CE%BD%CE%B4%CE%B5%CE%AF%CE%BE%CE%B5%CF%89%CE%BD-%CE%B1%CF%80%CF%8C-%CF%84%CE%BF-%CE%B5%CE%BE%CF%89%CF%84%CE%B5%CC%81%CE%B9%CE%BA%CF%8C-%CE%BC%CE%AD%CF%83%CF%89-%CE%95%CE%9F%CE%A0%CE%A5%CE%A5-%CE%AE-%CF%86%CE%B1%CF%81%CE%BC%CE%B1%CE%BA%CE%B5%CE%AF%CF%89%CE%BD-002.pdf",
    "notes": "Foreign-sourced drugs within approved indications. Doctor fills Form A, dates it (must be recent), signs and stamps. May also need EOF and/or EOPYY (Σ.Η.Π.) approval. Blank Form A not found."
   },
   {
    "name": "Αίτηση Ειδικής Παραγγελίας φαρμάκων",
    "nameEn": "IFET special order application",
    "issuer": "ΙΦΕΤ (IFET)",
    "whoFills": "Physician / pharmacy / applicant",
    "type": "Web portal",
    "lang": "Greek",
    "version": "Updated 08/2026",
    "url": "https://www.ifet.gr/",
    "notes": "IFET (state institute) sources and imports the drug once approvals are in."
   }
  ],
  "forms": [],
  "steps": [],
  "typicalTimeline": "Not stated in research yet"
 },
 {
  "code": "HU",
  "name": "Hungary",
  "flag": "🇭🇺",
  "languages": [
   "Hungarian"
  ],
  "regulator": "National Institute of Pharmacy (OGYI; OGYÉI/NNGYK until 1 Nov 2026)",
  "regulatorShort": "OGYI (formerly OGYÉI / NNGYK)",
  "verification": "researched",
  "programName": "Named Patient Import / Compassionate Use (Egyedi Gyógyszerigénylés)",
  "eligibility": "Life-threatening or severe illness; no authorized equivalent in Hungary",
  "physicianRole": "Submits named-patient application to OGYÉI, obtains patient informed consent",
  "companyRole": "Supplies drug and safety information to regulatory agency",
  "regulatorRole": "Evaluates clinical necessity and grants individual import permissions",
  "ethicsCommittee": "Medical Research Council Ethics Committee (ETT-TUKEB)",
  "ethicsRole": "Evaluates safety protocols and ethical parameters",
  "cost": "Manufacturer supplies free or covered via NEAK special funding",
  "sourceLabel": "OGYÉI Portal",
  "ethicsCommitteeRequired": null,
  "pathways": [
   {
    "type": "Single patient",
    "name": "Individual Named Patient Authorization",
    "legalBasis": "Named Patient Import / Compassionate Use (Egyedi Gyógyszerigénylés)",
    "whoApplies": "Submits named-patient application to OGYÉI, obtains patient informed consent",
    "approver": "Evaluates clinical necessity and grants individual import permissions",
    "cost": "Manufacturer supplies free or covered via NEAK special funding"
   },
   {
    "type": "Group programme",
    "name": "Cohort Access",
    "legalBasis": "Named Patient Import / Compassionate Use (Egyedi Gyógyszerigénylés)",
    "whoApplies": "Supplies drug and safety information to regulatory agency",
    "approver": "Evaluates clinical necessity and grants individual import permissions",
    "cost": "Manufacturer supplies free or covered via NEAK special funding"
   }
  ],
  "officialForms": [
   {
    "name": "448/2017. (XII. 27.) Korm. rendelet az emberi felhasználásra kerülő gyógyszerek egyedi rendelésének és felhasználásának engedélyezéséről",
    "nameEn": "Government Decree 448/2017 on authorising individual ordering and use of medicines",
    "issuer": "Kormány (NJT)",
    "whoFills": "Legal basis",
    "type": "Law / government decree",
    "lang": "Hungarian",
    "version": "27 Dec 2017 (consolidated)",
    "url": "https://njt.jog.gov.hu/jogszabaly/2017-448-20-22",
    "notes": "Core rules for individual ordering and pre-approval use. Read it for the request's required contents."
   },
   {
    "name": "2005. évi XCV. törvény az emberi felhasználásra kerülő gyógyszerekről",
    "nameEn": "Medicinal Products Act (2005)",
    "issuer": "Országgyűlés (NJT)",
    "whoFills": "Legal basis",
    "type": "Law",
    "lang": "Hungarian",
    "version": "Consolidated 2026",
    "url": "https://njt.jog.gov.hu/jogszabaly/2005-95-00-00.47",
    "notes": "Treating physician must justify pre-approval use in the request."
   },
   {
    "name": "44/2004. (IV. 28.) ESZCSM rendelet az emberi alkalmazásra kerülő gyógyszerek rendeléséről és kiadásáról",
    "nameEn": "Ministerial Decree on prescribing and dispensing medicines",
    "issuer": "ESZCSM (NJT)",
    "whoFills": "Prescribing physician + pharmacy",
    "type": "Law / ministerial decree",
    "lang": "Hungarian",
    "version": "Consolidated",
    "url": "https://njt.jog.gov.hu/jogszabaly/2004-44-20-0M",
    "notes": "Paper prescriptions need initials + stamp impression."
   },
   {
    "name": "Gyógyszerellátás – Különös méltánylást érdemlő betegellátási érdekből engedélyezés előtti gyógyszeralkalmazás",
    "nameEn": "Pre-approval medicine use in exceptional patient-care interest",
    "issuer": "NEAK",
    "whoFills": "Treating physician (guidance)",
    "type": "Web guidance",
    "lang": "Hungarian",
    "version": "Posted 25 Jan 2021",
    "url": "https://www.neak.gov.hu/felso_menu/lakossagnak/ellatas_magyarorszagon/gyogyszer_segedeszkoz_gyogyfuro_tamogatas/gyogyszer_tamogatas/gyogyszerellatas",
    "notes": "Still names the old agency (OGYÉI)."
   },
   {
    "name": "Egyedi támogatás – Gyógyszer egyedi méltányossági kérelem (szakorvosi igénylőlap)",
    "nameEn": "Individual reimbursement request – specialist requisition sheet",
    "issuer": "NEAK",
    "whoFills": "Treating specialist + patient",
    "type": "Web forms page",
    "lang": "Hungarian",
    "version": "Active",
    "url": "https://www.neak.gov.hu/felso_menu/lakossagnak/ellatas_magyarorszagon/gyogyszer_segedeszkoz_gyogyfuro_tamogatas/egyedi_tamogatas/egyedi_tamogatas",
    "notes": "Separate reimbursement step (who pays), not access approval. Often needs the drug authority's permit first. Possible second flow for Corridor OS."
   },
   {
    "name": "Az NNGYK új elnevezése Országos Népegészségügyi Intézetre (ONI)",
    "nameEn": "Notice: NNGYK renamed ONI; OGYI re-established",
    "issuer": "NNGYK",
    "whoFills": "Informational",
    "type": "Official notice",
    "lang": "Hungarian",
    "version": "Published 3 Nov 2026 (effective 1 Nov 2026)",
    "url": "https://nngyk.gov.hu/hu/tovabbi-hirek/az-nngyk-uj-elnevezese-orszagos-nepegeszsegugyi-intezetre-oni.html",
    "notes": "As of 1 Nov 2026 the drug authority is OGYI again. Older forms and pages still say OGYÉI or NNGYK – don't hard-code the agency name."
   },
   {
    "name": "Engedélyezés előtti gyógyszeralkalmazás – kérelem (OGYI)",
    "nameEn": "Application for pre-approval medicine use",
    "issuer": "OGYI (formerly OGYÉI / NNGYK)",
    "whoFills": "Treating physician / hospital physician",
    "type": "Not found",
    "lang": "Hungarian",
    "version": "Not found",
    "url": "",
    "notes": "The actual doctor application form wasn't found – likely moving to the new OGYI site. Priority to find."
   }
  ],
  "forms": [],
  "steps": [],
  "typicalTimeline": "Not stated in research yet"
 },
 {
  "code": "IE",
  "name": "Ireland",
  "flag": "🇮🇪",
  "languages": [
   "English",
   "Irish"
  ],
  "regulator": "Health Products Regulatory Authority (HPRA)",
  "regulatorShort": "HPRA",
  "verification": "researched",
  "programName": "Compassionate Use Program / Named Patient Supply",
  "eligibility": "Life-threatening or serious disease; no authorized treatment available in Ireland",
  "physicianRole": "Prescribes on named-patient basis, notifies HPRA if required, manages informed consent",
  "companyRole": "Provides product on voluntary basis, supplies product technical details",
  "regulatorRole": "Maintains oversight of unregistered product imports and cohort notifications",
  "ethicsCommittee": "Research Ethics Committee (REC)",
  "ethicsRole": "Reviews patient consent and protocol standards at hospital level",
  "cost": "Manufacturer supplies free of charge or hospital purchasing covers costs",
  "sourceLabel": "HPRA Portal",
  "ethicsCommitteeRequired": null,
  "pathways": [
   {
    "type": "Single patient",
    "name": "Named Patient Supply",
    "legalBasis": "Compassionate Use Program / Named Patient Supply",
    "whoApplies": "Prescribes on named-patient basis, notifies HPRA if required, manages informed consent",
    "approver": "Maintains oversight of unregistered product imports and cohort notifications",
    "cost": "Manufacturer supplies free of charge or hospital purchasing covers costs"
   },
   {
    "type": "Group programme",
    "name": "Cohort Compassionate Use",
    "legalBasis": "Compassionate Use Program / Named Patient Supply",
    "whoApplies": "Provides product on voluntary basis, supplies product technical details",
    "approver": "Maintains oversight of unregistered product imports and cohort notifications",
    "cost": "Manufacturer supplies free of charge or hospital purchasing covers costs"
   }
  ],
  "officialForms": [
   {
    "name": "Exempt medicinal products (EMP) – portal & notification spreadsheet",
    "nameEn": "Exempt medicinal products – notification system",
    "issuer": "HPRA",
    "whoFills": "Wholesalers & manufacturers",
    "type": "Web guidance + Excel template",
    "lang": "English",
    "version": "Spreadsheet updated 13 Jan 2026",
    "url": "https://www.hpra.ie/regulation/human-medicine/wholesalers-and-retailers/exempt-medicinal-products",
    "notes": "No approval step for doctors: doctor writes a bona fide unsolicited order/prescription; wholesaler reports supply to HPRA after the fact (for recall tracing)."
   },
   {
    "name": "Guide to the notification system for exempt medicinal products (AUT-G0090-6)",
    "nameEn": "Guide to the exempt medicines notification system",
    "issuer": "HPRA",
    "whoFills": "Wholesalers & manufacturers",
    "type": "PDF guidance",
    "lang": "English",
    "version": "v6 (17 Sep 2025)",
    "url": "https://assets.hpra.ie/data/docs/default-source/external-guidance-document/aut-g0090-guide-to-the-notification-system-for-exempt-medicinal-products-v6.pdf?sfvrsn=cb8b4578_11",
    "notes": "No doctor fields in the notification; customer name/address optional."
   },
   {
    "name": "Compassionate use applications (medical devices & IVDs)",
    "nameEn": "Compassionate use applications – medical devices",
    "issuer": "HPRA",
    "whoFills": "Clinician + manufacturer",
    "type": "Web guidance (email devices@hpra.ie)",
    "lang": "English",
    "version": "Active",
    "url": "https://www.hpra.ie/regulation/medical-devices/health-institutions-and-healthcare-professionals/using-medical-devices---ivds-in-ireland/compassionate-use-applications",
    "notes": "Devices only, not drugs. Out of scope unless Corridor OS covers devices."
   }
  ],
  "forms": [],
  "steps": [],
  "typicalTimeline": "Not stated in research yet"
 },
 {
  "code": "IT",
  "name": "Italy",
  "flag": "🇮🇹",
  "languages": [
   "Italian"
  ],
  "regulator": "Italian Medicines Agency (AIFA)",
  "regulatorShort": "AIFA",
  "verification": "researched",
  "programName": "Compassionate Use (Uso Compassionevole) / Law 648/96",
  "eligibility": "Life-threatening or serious condition, no valid therapeutic alternative, patient ineligible for ongoing clinical trials",
  "physicianRole": "Submits application to local Ethics Committee and pharma company, obtains informed consent, manages administration and pharmacovigilance",
  "companyRole": "Decides to supply drug, provides product free of charge under DM 07/09/2017, submits technical dossier",
  "regulatorRole": "AIFA oversees national registry, approves Law 648 lists and 5% fund allocations; local EC approves individual requests",
  "ethicsCommittee": "Local Ethics Committee (Comitato Etico)",
  "ethicsRole": "Must give formal approval for individual and cohort compassionate use requests at hospital level",
  "cost": "Provided free of charge by company under DM 07/09/2017; funded via AIFA 5% fund for orphan drugs",
  "sourceLabel": "AIFA Guidance",
  "ethicsCommitteeRequired": true,
  "pathways": [
   {
    "type": "Single patient",
    "name": "Named Patient / Individual Use",
    "legalBasis": "Compassionate Use (Uso Compassionevole) / Law 648/96",
    "whoApplies": "Submits application to local Ethics Committee and pharma company, obtains informed consent, manages administration and pharmacovigilance",
    "approver": "AIFA oversees national registry, approves Law 648 lists and 5% fund allocations; local EC approves individual requests",
    "cost": "Provided free of charge by company under DM 07/09/2017; funded via AIFA 5% fund for orphan drugs"
   },
   {
    "type": "Group programme",
    "name": "Cohort / Group Program",
    "legalBasis": "Compassionate Use (Uso Compassionevole) / Law 648/96",
    "whoApplies": "Decides to supply drug, provides product free of charge under DM 07/09/2017, submits technical dossier",
    "approver": "AIFA oversees national registry, approves Law 648 lists and 5% fund allocations; local EC approves individual requests",
    "cost": "Provided free of charge by company under DM 07/09/2017; funded via AIFA 5% fund for orphan drugs"
   },
   {
    "type": "Group programme",
    "name": "Law 648 List",
    "legalBasis": "Compassionate Use (Uso Compassionevole) / Law 648/96",
    "whoApplies": "Decides to supply drug, provides product free of charge under DM 07/09/2017, submits technical dossier",
    "approver": "AIFA oversees national registry, approves Law 648 lists and 5% fund allocations; local EC approves individual requests",
    "cost": "Provided free of charge by company under DM 07/09/2017; funded via AIFA 5% fund for orphan drugs"
   },
   {
    "type": "Group programme",
    "name": "AIFA 5% Fund",
    "legalBasis": "Compassionate Use (Uso Compassionevole) / Law 648/96",
    "whoApplies": "Decides to supply drug, provides product free of charge under DM 07/09/2017, submits technical dossier",
    "approver": "AIFA oversees national registry, approves Law 648 lists and 5% fund allocations; local EC approves individual requests",
    "cost": "Provided free of charge by company under DM 07/09/2017; funded via AIFA 5% fund for orphan drugs"
   }
  ],
  "officialForms": [
   {
    "name": "Decreto 7 settembre 2017 – Disciplina dell'uso terapeutico di medicinale sottoposto a sperimentazione clinica",
    "nameEn": "Decree of 7 Sept 2017 – therapeutic use of investigational medicines",
    "issuer": "Ministero della Salute",
    "whoFills": "Legal basis (physician + company)",
    "type": "Law / decree",
    "lang": "Italian",
    "version": "2017-09-07 (G.U. n. 256, 2 Nov 2017)",
    "url": "https://www.aosp.bo.it/files/decreto_7_settembre_2017_ut.pdf",
    "notes": "No national form: Art. 4 lists what every request must contain. AIFA FAQ (15 Apr 2025) confirms no AIFA form."
   },
   {
    "name": "Modello di richiesta di farmaco ad uso compassionevole",
    "nameEn": "Request template for a compassionate use drug",
    "issuer": "Comitato Etico Campania Centro – ASL Napoli 1 Centro",
    "whoFills": "Requesting physician",
    "type": "PDF (4 pages)",
    "lang": "Italian",
    "version": "Undated",
    "url": "https://www.aslnapoli1centro.it/documents/20121/673532/Modello+richiesta+di+farmaco+ad+uso+compassionevole.pdf/1eb0caa5-8863-62ba-dcb7-f3d5d3189b15?t=1665568628518",
    "notes": "Covers named patient and programmes; includes clinical summary and physician declaration."
   },
   {
    "name": "POS CT1 002 – Allegato 1: Modulo di richiesta al Comitato Etico e dichiarazione di assunzione di responsabilità",
    "nameEn": "Ethics committee request form and declaration of responsibility",
    "issuer": "AOU Policlinico Rodolico-San Marco, Catania (CE Catania 1)",
    "whoFills": "Requesting physician + Health Director cover letter",
    "type": "PDF",
    "lang": "Italian",
    "version": "2023-10-04",
    "url": "https://www.policlinicorodolicosanmarco.it/azienda/organizzazione/allegati-pdf/POS_CT1_002_finale_04.10.2023.pdf",
    "notes": "Hospital SOP with annex structure."
   },
   {
    "name": "Uso terapeutico di medicinale sottoposto a sperimentazione clinica (ex uso compassionevole)",
    "nameEn": "Submission procedure and requirements",
    "issuer": "AOU Careggi – CE Regione Toscana Area Vasta Centro (CEAVC)",
    "whoFills": "Requesting physician",
    "type": "PDF / instructions",
    "lang": "Italian",
    "version": "Updated 2026-11-11",
    "url": "https://www.aou-careggi.toscana.it/internet/ricerca-scientifica/comitato-etico-regione-toscana-area-vasta-centro-ceavc/ceavc-uso-terapeutico-di-medicinale-sottoposto-a-sperimentazione-clinica-ex-uso-compassionevole?action=genpdf&id=7186",
    "notes": "8 required items; which must be dated, signed and stamped. Annex 1 file not found."
   },
   {
    "name": "Modulistica richiesta di autorizzazione all'uso terapeutico (All. 1–6)",
    "nameEn": "Authorisation request forms, annexes 1–6",
    "issuer": "AOU Città della Salute e della Scienza di Torino (CET)",
    "whoFills": "Requesting physician",
    "type": "Web page with downloadable forms",
    "lang": "Italian",
    "version": "In force from 2024-02-01",
    "url": "https://www.cittadellasalute.to.it/index.php?option=com_content&view=article&id=27196%3Arichiesta-di-autorizzazione-alluso-terapeutico-di-medicinale-sottoposto-a-sperimentazione-clinica&catid=505&Itemid=715",
    "notes": "Download All. 1–6 manually; Gemini couldn't read them. All. 1 request, 2–3 proposal, 4 responsibility, 5 clinical report, 6 comparability declaration."
   },
   {
    "name": "Richiesta di importazione di medicinali ai sensi del D.M. 11/02/1997",
    "nameEn": "Import request for medicines authorised abroad",
    "issuer": "Ministero della Salute – USMAF-SASN",
    "whoFills": "Treating physician",
    "type": "PDF (circular + template)",
    "lang": "Italian",
    "version": "D.M. 11/02/1997 as amended",
    "url": "https://www.omceosiena.it/docman/notizie/77-circolare-del-ministero-della-salute-su-importazione-di-medicinali-esteri-e-modello-per-richiesta/file",
    "notes": "Separate route: drugs approved abroad, not investigational drugs."
   }
  ],
  "forms": [],
  "steps": [],
  "typicalTimeline": "Not stated in research yet"
 },
 {
  "code": "LV",
  "name": "Latvia",
  "flag": "🇱🇻",
  "languages": [
   "Latvian"
  ],
  "regulator": "State Agency of Medicines of Latvia (ZVA)",
  "regulatorShort": "ZVA",
  "verification": "researched",
  "programName": "Named Patient Access / Special Import Permit",
  "eligibility": "Severe or life-threatening disease; lack of suitable authorized alternatives in Latvia",
  "physicianRole": "Submits application with rationale to ZVA, obtains signed patient consent",
  "companyRole": "Provides product quality documentation and agrees to supply",
  "regulatorRole": "Evaluates clinical necessity and issues special import authorization",
  "ethicsCommittee": "Central Medical Ethics Committee",
  "ethicsRole": "Consulted on clinical safety and patient rights",
  "cost": "Manufacturer supplies free or patient pays / NHS reimburses under exceptional rules",
  "sourceLabel": "ZVA Portal",
  "ethicsCommitteeRequired": null,
  "pathways": [
   {
    "type": "Single patient",
    "name": "Named Patient Permit",
    "legalBasis": "Named Patient Access / Special Import Permit",
    "whoApplies": "Submits application with rationale to ZVA, obtains signed patient consent",
    "approver": "Evaluates clinical necessity and issues special import authorization",
    "cost": "Manufacturer supplies free or patient pays / NHS reimburses under exceptional rules"
   },
   {
    "type": "Group programme",
    "name": "Compassionate Use",
    "legalBasis": "Named Patient Access / Special Import Permit",
    "whoApplies": "Provides product quality documentation and agrees to supply",
    "approver": "Evaluates clinical necessity and issues special import authorization",
    "cost": "Manufacturer supplies free or patient pays / NHS reimburses under exceptional rules"
   }
  ],
  "officialForms": [
   {
    "name": "Ministru kabineta 2007. gada 26. jūnija noteikumi Nr. 416 \"Zāļu izplatīšanas un kvalitātes kontroles kārtība\" (t.sk. 7. pielikums)",
    "nameEn": "Cabinet Regulation No. 416 on distribution and quality control of medicines (incl. Annex 7)",
    "issuer": "Ministru kabinets (likumi.lv)",
    "whoFills": "Legal basis + statutory Annex 7",
    "type": "Law / regulation + annex",
    "lang": "Latvian",
    "version": "26 Jun 2007, amended through 2025",
    "url": "https://likumi.lv/ta/id/159645-zalu-izplatisanas-un-kvalitates-kontroles-kartiba",
    "notes": "Annex 7 is the permit application; a request from the hospital or pharmacy is attached. Annex text should be on this page – read it for fields."
   },
   {
    "name": "Iesniegums nereģistrētu zāļu izplatīšanas atļaujas saņemšanai (7. pielikums)",
    "nameEn": "Application for a distribution permit for individually supplied unauthorised medicines",
    "issuer": "Zāļu valsts aģentūra (ZVA)",
    "whoFills": "Wholesaler (with hospital/pharmacy request attached)",
    "type": "Form",
    "lang": "Latvian / English",
    "version": "Active",
    "url": "https://www.zva.gov.lv/en/industry/marketing-authorisation-holders/pre-authorisation/medicinal-products-available-compassionate-use",
    "notes": "Wholesaler applies, not the doctor. Direct file link not found (listed under Documents on this page)."
   },
   {
    "name": "Zāles lietošanai līdzjūtības dēļ",
    "nameEn": "Medicines for compassionate use",
    "issuer": "ZVA",
    "whoFills": "Applicant / healthcare professionals (reference)",
    "type": "Web guidance",
    "lang": "Latvian",
    "version": "Active",
    "url": "https://www.zva.gov.lv/lv/industrijai/zalu-registracijas-apliecibu-ipasnieki/pirms-registracijas/zales-lietosanai-lidzjutibas-del",
    "notes": "Cohort compassionate use needs a programme prepared by the company."
   },
   {
    "name": "Nereģistrētās zāles",
    "nameEn": "Unregistered medicines",
    "issuer": "ZVA",
    "whoFills": "Healthcare professionals & institutions (guidance)",
    "type": "Web guidance",
    "lang": "Latvian",
    "version": "Active",
    "url": "https://www.zva.gov.lv/lv/veselibas-aprupes-specialistiem-un-iestadem/zales/zalu-iegade-un-lietosana/neregistretas-zales",
    "notes": "Guidance for doctors and hospitals on getting unregistered medicines."
   }
  ],
  "forms": [],
  "steps": [],
  "typicalTimeline": "Not stated in research yet"
 },
 {
  "code": "LT",
  "name": "Lithuania",
  "flag": "🇱🇹",
  "languages": [
   "Lithuanian"
  ],
  "regulator": "State Medicines Control Agency (VVKT)",
  "regulatorShort": "VVKT",
  "verification": "researched",
  "programName": "Named Patient Import / Exceptional Use",
  "eligibility": "Life-threatening or severely disabling disease; no therapeutic alternative in Lithuania",
  "physicianRole": "Submits request to VVKT, obtains patient ICF, takes clinical responsibility",
  "companyRole": "Supplies drug and quality dossier upon request",
  "regulatorRole": "Evaluates application and issues named-patient import approval",
  "ethicsCommittee": "Lithuanian Bioethics Committee (LMBEK)",
  "ethicsRole": "Assesses protocol standards and patient protection",
  "cost": "Free from manufacturer or funded through special state healthcare schemes",
  "sourceLabel": "VVKT Portal",
  "ethicsCommitteeRequired": null,
  "pathways": [
   {
    "type": "Single patient",
    "name": "Named Patient Exemption",
    "legalBasis": "Named Patient Import / Exceptional Use",
    "whoApplies": "Submits request to VVKT, obtains patient ICF, takes clinical responsibility",
    "approver": "Evaluates application and issues named-patient import approval",
    "cost": "Free from manufacturer or funded through special state healthcare schemes"
   },
   {
    "type": "Group programme",
    "name": "Compassionate Use",
    "legalBasis": "Named Patient Import / Exceptional Use",
    "whoApplies": "Supplies drug and quality dossier upon request",
    "approver": "Evaluates application and issues named-patient import approval",
    "cost": "Free from manufacturer or funded through special state healthcare schemes"
   }
  ],
  "officialForms": [
   {
    "name": "V-374 Dėl Vardinių vaistinių preparatų įsigijimo taisyklių patvirtinimo",
    "nameEn": "Order V-374 on rules for acquiring named-patient medicines",
    "issuer": "Sveikatos apsaugos ministerija (e-TAR)",
    "whoFills": "Legal basis",
    "type": "Law / ministerial order",
    "lang": "Lithuanian",
    "version": "2005, amended through 2025",
    "url": "https://www.e-tar.lt/portal/lt/legalAct/TAR.AF51C77F4145/sfRCENGfcJ",
    "notes": "Main rules for named-patient medicines (vardiniai vaistiniai preparatai). Read for any request contents."
   },
   {
    "name": "Kokios pagrindinės vardinių vaistinių preparatų tiekimo ir skyrimo sąlygos?",
    "nameEn": "Main conditions for supplying and prescribing named-patient medicines",
    "issuer": "VVKT",
    "whoFills": "Physicians, pharmacies, institutions (guidance)",
    "type": "Web FAQ",
    "lang": "Lithuanian",
    "version": "Published 3 Mar 2026",
    "url": "https://vvkt.lrv.lt/lt/kokios-pagrindines-vardiniu-vaistiniu-preparatu-tiekimo-ir-skyrimo-salygos/",
    "notes": "Drug must be registered in at least one other EEA country. Unapproved-anywhere drugs: no route found."
   },
   {
    "name": "Kokie pagrindiniai reikalavimai nustatyti įsigyjant vardinius vaistinius preparatus ASPĮ?",
    "nameEn": "Requirements for hospitals acquiring named-patient medicines",
    "issuer": "VVKT",
    "whoFills": "Healthcare institutions + physicians (guidance)",
    "type": "Web FAQ",
    "lang": "Lithuanian",
    "version": "Published 3 Mar 2026",
    "url": "https://vvkt.lrv.lt/lt/kokie-pagrindiniai-reikalavimai-nustatyti-isigyjant-vardinius-vaistinius-preparatus-aspi/",
    "notes": "Hospital may only acquire named-patient drugs on a list approved by the head of the institution."
   },
   {
    "name": "Kokie neregistruoti vaistiniai preparatai gali būti tiekiami Lietuvoje?",
    "nameEn": "Which unregistered medicines can be supplied in Lithuania",
    "issuer": "VVKT",
    "whoFills": "General (guidance)",
    "type": "Web FAQ",
    "lang": "Lithuanian",
    "version": "Published 3 Mar 2026",
    "url": "https://vvkt.lrv.lt/lt/kokie-neregistruoti-vaistiniai-preparatai-gali-buti-tiekiami-lietuvoje/",
    "notes": "Overview under Pharmacy Law Art. 8(3) and (5)."
   },
   {
    "name": "Requirements applied for writing of prescriptions of other EU countries and dispensing of medicinal products",
    "nameEn": "Prescription requirements (EU / non-EU prescriptions)",
    "issuer": "VVKT",
    "whoFills": "Prescribers + pharmacists (guidance)",
    "type": "Web guidance",
    "lang": "English",
    "version": "Updated 18 May 2026",
    "url": "https://vvkt.lrv.lt/en/important-information/requirements-applied-for-writing-of-prescriptions-of-other-eu-countries-and-dispensing-of-medicinal-products/",
    "notes": "Mandatory prescription elements; original signed prescription required."
   },
   {
    "name": "Vardinio vaistinio preparato prašymas / forma",
    "nameEn": "Named-patient / compassionate use application form",
    "issuer": "VVKT",
    "whoFills": "Prescribing physician / applicant",
    "type": "Not found",
    "lang": "Lithuanian / English",
    "version": "Not found",
    "url": "",
    "notes": "No standalone form found – the route runs on a prescription marked 'Vardinis vaistas' plus the hospital's approved list."
   }
  ],
  "forms": [],
  "steps": [],
  "typicalTimeline": "Not stated in research yet"
 },
 {
  "code": "LU",
  "name": "Luxembourg",
  "flag": "🇱🇺",
  "languages": [
   "Luxembourgish",
   "French",
   "German"
  ],
  "regulator": "Ministry of Health Luxembourg (Direction de la Santé)",
  "regulatorShort": "Direction de la Santé (DPM)",
  "verification": "researched",
  "programName": "Compassionate Use / Named Patient Authorization",
  "eligibility": "Severe or life-threatening condition; no alternative authorized in Luxembourg or Belgium",
  "physicianRole": "Submits request to Direction de la Santé, manages patient consent",
  "companyRole": "Supplies product upon regulatory approval",
  "regulatorRole": "Issues special import permission for named patients",
  "ethicsCommittee": "National Research Ethics Committee (CNER)",
  "ethicsRole": "Evaluates ethical aspects and patient safety documents",
  "cost": "Provided free of charge by manufacturer or covered by CNS health insurance",
  "sourceLabel": "Sante Luxembourg",
  "ethicsCommitteeRequired": null,
  "pathways": [
   {
    "type": "Single patient",
    "name": "Named Patient Supply",
    "legalBasis": "Compassionate Use / Named Patient Authorization",
    "whoApplies": "Submits request to Direction de la Santé, manages patient consent",
    "approver": "Issues special import permission for named patients",
    "cost": "Provided free of charge by manufacturer or covered by CNS health insurance"
   },
   {
    "type": "Group programme",
    "name": "Cohort Compassionate Use",
    "legalBasis": "Compassionate Use / Named Patient Authorization",
    "whoApplies": "Supplies product upon regulatory approval",
    "approver": "Issues special import permission for named patients",
    "cost": "Provided free of charge by manufacturer or covered by CNS health insurance"
   }
  ],
  "officialForms": [
   {
    "name": "Demande d'avis pour programme d'usage compassionnel (CUP, MNP)",
    "nameEn": "Opinion request for a compassionate use or medical need programme",
    "issuer": "CNER (Comité National d'Éthique de Recherche)",
    "whoFills": "Applicant / sponsor / physician (programme dossier)",
    "type": "Web procedure + downloadable sheet",
    "lang": "French / English",
    "version": "Updated 21 Nov 2025",
    "url": "https://cner.gouvernement.lu/en/procedures/demande-avis-cup-mnp.html",
    "notes": "Cohort programmes only. CNER answers within 35 days, including when new doctors are added (each needs a CV). Named-patient requests must NOT go to CNER."
   },
   {
    "name": "Fiche synthétique pour CUPs/MNP",
    "nameEn": "Synthetic sheet for CUPs/MNPs",
    "issuer": "CNER",
    "whoFills": "Applicant / sponsor",
    "type": "Downloadable form",
    "lang": "French / English",
    "version": "Active (referenced Oct 2026)",
    "url": "https://cner.gouvernement.lu/en/publications.html",
    "notes": "Part of the CNER dossier. Fields not extracted – download it."
   },
   {
    "name": "Division de la pharmacie et des médicaments (DPM) – demande nominative",
    "nameEn": "Named-patient compassionate use request to the DPM",
    "issuer": "Direction de la santé – DPM",
    "whoFills": "Treating physician",
    "type": "Email intake (secretariatdpm@ms.etat.lu)",
    "lang": "French / German / English",
    "version": "Active",
    "url": "https://sante.public.lu/",
    "notes": "Named-patient requests go by email to secretariatdpm@ms.etat.lu (2a rue Thomas Edison, L-1445 Strassen). No form found – ask DPM what they expect."
   },
   {
    "name": "Formulaire DPM – usage compassionnel nominatif",
    "nameEn": "Named-patient compassionate use form (DPM)",
    "issuer": "Direction de la santé – DPM",
    "whoFills": "Treating physician",
    "type": "Not found",
    "lang": "French / English",
    "version": "Not found",
    "url": "",
    "notes": "No standalone form found; possibly free-form letter."
   }
  ],
  "forms": [],
  "steps": [],
  "typicalTimeline": "CNER answers programme requests within 35 days"
 },
 {
  "code": "MT",
  "name": "Malta",
  "flag": "🇲🇹",
  "languages": [
   "Maltese",
   "English"
  ],
  "regulator": "Medicines Authority Malta",
  "regulatorShort": "Medicines Authority / SPH",
  "verification": "researched",
  "programName": "Named Patient Import / Special Authorization",
  "eligibility": "Life-threatening or severe disease; no suitable alternative on the Maltese market",
  "physicianRole": "Submits Named Patient Request Form to Medicines Authority, manages consent",
  "companyRole": "Supplies medicine and dossier to regulatory authority",
  "regulatorRole": "Evaluates application and grants named patient authorization",
  "ethicsCommittee": "National Health Ethics Committee",
  "ethicsRole": "Reviews patient protection and clinical governance",
  "cost": "Manufacturer provides free or government special scheme covers costs",
  "sourceLabel": "Medicines Authority MT",
  "ethicsCommitteeRequired": null,
  "pathways": [
   {
    "type": "Single patient",
    "name": "Named Patient Exemption",
    "legalBasis": "Named Patient Import / Special Authorization",
    "whoApplies": "Submits Named Patient Request Form to Medicines Authority, manages consent",
    "approver": "Evaluates application and grants named patient authorization",
    "cost": "Manufacturer provides free or government special scheme covers costs"
   },
   {
    "type": "Group programme",
    "name": "Compassionate Use Program",
    "legalBasis": "Named Patient Import / Special Authorization",
    "whoApplies": "Supplies medicine and dossier to regulatory authority",
    "approver": "Evaluates application and grants named patient authorization",
    "cost": "Manufacturer provides free or government special scheme covers costs"
   }
  ],
  "officialForms": [
   {
    "name": "Form I: Request for the use of an unlicensed medicinal product on a named patient basis, for a specific patient (Government Health Services)",
    "nameEn": "Form I – named-patient request (public sector)",
    "issuer": "Superintendence of Public Health – Pharmaceutical Unit",
    "whoFills": "Doctor or dentist registered in Malta",
    "type": "Application form",
    "lang": "English",
    "version": "Active",
    "url": "https://superintendencepublichealth.gov.mt/en/pharmaceutical-unit/application-forms/",
    "notes": "Doctor applies directly. Patient must sign that they know the drug is unlicensed (or the doctor justifies why not). Direct file links not found."
   },
   {
    "name": "Form II: Request for the use of an unlicensed medicinal product by a Hospital Department within the Government Health Services",
    "nameEn": "Form II – hospital department request (public sector)",
    "issuer": "Superintendence of Public Health – Pharmaceutical Unit",
    "whoFills": "Registered doctor / hospital department",
    "type": "Application form",
    "lang": "English",
    "version": "Active",
    "url": "https://superintendencepublichealth.gov.mt/en/pharmaceutical-unit/application-forms/",
    "notes": "Department-wide, not one patient."
   },
   {
    "name": "Form III: Request for the use of an unlicensed medicinal product by a Hospital / Clinic in the private practice",
    "nameEn": "Form III – private hospital / clinic request",
    "issuer": "Superintendence of Public Health – Pharmaceutical Unit",
    "whoFills": "Registered doctor in private practice / hospital / clinic",
    "type": "Application form",
    "lang": "English",
    "version": "Active",
    "url": "https://superintendencepublichealth.gov.mt/en/pharmaceutical-unit/application-forms/",
    "notes": "Private sector version."
   },
   {
    "name": "Unlicenced Medicinal Products – The Department",
    "nameEn": "Unlicensed medicines – Pharmaceutical Unit hub",
    "issuer": "Superintendence of Public Health",
    "whoFills": "Prescribers & hospitals (reference)",
    "type": "Web portal",
    "lang": "English",
    "version": "Active",
    "url": "https://superintendencepublichealth.gov.mt/en/pharmaceutical-unit/unlicenced-medicinal-products/",
    "notes": "Legislation, circulars and routing. Separate from Exceptional Medicinal Treatment (EMT, SL 528.08), which covers non-formulary treatment."
   },
   {
    "name": "Online Applications (E-Forms)",
    "nameEn": "Malta Medicines Authority e-forms",
    "issuer": "Malta Medicines Authority",
    "whoFills": "Licensing applicants",
    "type": "Web portal",
    "lang": "English",
    "version": "Active",
    "url": "https://medicinesauthority.gov.mt/onlineapplications",
    "notes": "Licensing only; doesn't host Forms I–III. Not relevant for doctors."
   }
  ],
  "forms": [],
  "steps": [],
  "typicalTimeline": "Not stated in research yet"
 },
 {
  "code": "NL",
  "name": "Netherlands",
  "flag": "🇳🇱",
  "languages": [
   "Dutch"
  ],
  "regulator": "Medicines Evaluation Board (MEB / CBG) & IGJ",
  "regulatorShort": "CBG-MEB & IGJ",
  "verification": "researched",
  "programName": "Compassionate Use Program (CUP) / Named Patient Provision",
  "eligibility": "Life-threatening or serious debilitating condition, no therapeutic alternative, patient cannot participate in clinical trial",
  "physicianRole": "Writes Doctor's Declaration (artsenverklaring) and sends to company/pharmacist, obtains patient informed consent, oversees treatment",
  "companyRole": "Submits CUP dossier to MEB (group) or submits Doctor's Declaration to IGJ alongside pharmacist/wholesaler (named patient); provides CUP product free of charge",
  "regulatorRole": "MEB evaluates scientific safety/efficacy data for CUPs; IGJ approves doctor exemptions for named patients",
  "ethicsCommittee": "Medical Research Ethics Committees (METC)",
  "ethicsRole": "Reviews protocols where applicable and ensures patient rights and safety standards",
  "cost": "CUP products must be provided free of charge by the manufacturer",
  "sourceLabel": "CBG-MEB Guidance",
  "ethicsCommitteeRequired": null,
  "pathways": [
   {
    "type": "Group programme",
    "name": "Compassionate Use Program (group/cohort)",
    "legalBasis": "Compassionate Use Program (CUP) / Named Patient Provision",
    "whoApplies": "Submits CUP dossier to MEB (group) or submits Doctor's Declaration to IGJ alongside pharmacist/wholesaler (named patient); provides CUP product free of charge",
    "approver": "MEB evaluates scientific safety/efficacy data for CUPs; IGJ approves doctor exemptions for named patients",
    "cost": "CUP products must be provided free of charge by the manufacturer"
   },
   {
    "type": "Single patient",
    "name": "Named Patient Exemption (artsenverklaring)",
    "legalBasis": "Compassionate Use Program (CUP) / Named Patient Provision",
    "whoApplies": "Writes Doctor's Declaration (artsenverklaring) and sends to company/pharmacist, obtains patient informed consent, oversees treatment",
    "approver": "MEB evaluates scientific safety/efficacy data for CUPs; IGJ approves doctor exemptions for named patients",
    "cost": "CUP products must be provided free of charge by the manufacturer"
   }
  ],
  "officialForms": [
   {
    "name": "Artsenverklaring – verzoek tot aflevering van een niet-geregistreerd geneesmiddel",
    "nameEn": "Physician's statement – request for delivery of an unregistered medicine",
    "issuer": "IGJ",
    "whoFills": "Treating physician",
    "type": "PDF (fillable)",
    "lang": "Dutch",
    "version": "Version not confirmed",
    "url": "https://www.igj.nl/onderwerpen/levering-op-artsenverklaring",
    "notes": "Doctor signs and hands it to the pharmacy/wholesaler. BIG number + signature only: no stamp, no director sign-off, no ethics committee. Direct PDF link not found."
   },
   {
    "name": "Online aanvraagformulier levering op artsenverklaring",
    "nameEn": "Online application – delivery on physician's statement",
    "issuer": "IGJ",
    "whoFills": "Pharmacist, hospital pharmacist or wholesaler",
    "type": "Online portal (formulier.igj.nl)",
    "lang": "Dutch",
    "version": "Active",
    "url": "https://www.igj.nl/onderwerpen/levering-op-artsenverklaring",
    "notes": "Pharmacist submits, retyping the doctor's details and uploading the signed statement. Not needed per patient if IGJ has a blanket approval (generieke toestemming) for that drug."
   },
   {
    "name": "Regeling Geneesmiddelenwet – artikel 3.17",
    "nameEn": "Medicines Act Regulation, Art. 3.17",
    "issuer": "Ministerie van VWS",
    "whoFills": "Legal basis",
    "type": "Law / regulation",
    "lang": "Dutch",
    "version": "Consolidated 2026",
    "url": "https://wetten.overheid.nl/BWBR0022160/",
    "notes": "Gemini says an annex holds the model statement – not confirmed. Check the statement wording against this."
   },
   {
    "name": "Aanvraagformulier compassionate use programma",
    "nameEn": "Compassionate use programme application (cohort)",
    "issuer": "CBG-MEB",
    "whoFills": "Company / sponsor",
    "type": "Word / PDF",
    "lang": "Dutch / English",
    "version": "Active",
    "url": "https://www.cbg-meb.nl/onderwerpen/medicijninformatie-compassionate-use-programma",
    "notes": "Company applies, not the doctor. Once approved, doctors enrol patients with no IGJ statement; enrolment forms come from the sponsor."
   },
   {
    "name": "Aanvraag Opiumwetontheffing",
    "nameEn": "Opium Act exemption application",
    "issuer": "CIBG / Farmatec",
    "whoFills": "Pharmacist / hospital",
    "type": "Online portal (farmatec.nl)",
    "lang": "Dutch",
    "version": "Active",
    "url": "https://www.farmatec.nl/opiumwetontheffing",
    "notes": "Only for controlled substances (Opium Act lists I/II), on top of the IGJ route."
   }
  ],
  "forms": [],
  "steps": [],
  "typicalTimeline": "Not stated in research yet"
 },
 {
  "code": "PL",
  "name": "Poland",
  "flag": "🇵🇱",
  "languages": [
   "Polish"
  ],
  "regulator": "Ministry of Health (MZ) & National Health Fund (NFZ)",
  "regulatorShort": "MZ & NFZ",
  "verification": "researched",
  "programName": "Emergency Access to Drug Therapies (RDTL) / Named Patient Import",
  "eligibility": "Life-threatening condition or severe health deterioration; all available registered options exhausted",
  "physicianRole": "Issues clinical justification/recommendation; hospital submits RDTL application to NFZ/MZ, or physician/patient submits Target Import request to MZ; obtains informed consent",
  "companyRole": "Supplies medicine and safety data sheet",
  "regulatorRole": "Ministry of Health evaluates and issues Target Import (Import Docelowy) approvals; NFZ/MZ handles RDTL authorization and funding",
  "ethicsCommittee": "Bioethics Committee (Komisja Bioetyczna)",
  "ethicsRole": "Consulted regarding ethical standards and unapproved drug use",
  "cost": "RDTL/Target Import reimbursed by National Health Fund (NFZ); CUP free from company",
  "sourceLabel": "Gov.pl Health Portal",
  "ethicsCommitteeRequired": null,
  "pathways": [
   {
    "type": "Single patient",
    "name": "Emergency Access to Drug Therapies (RDTL)",
    "legalBasis": "Emergency Access to Drug Therapies (RDTL) / Named Patient Import",
    "whoApplies": "Issues clinical justification/recommendation; hospital submits RDTL application to NFZ/MZ, or physician/patient submits Target Import request to MZ; obtains informed consent",
    "approver": "Ministry of Health evaluates and issues Target Import (Import Docelowy) approvals; NFZ/MZ handles RDTL authorization and funding",
    "cost": "RDTL/Target Import reimbursed by National Health Fund (NFZ); CUP free from company"
   },
   {
    "type": "Single patient",
    "name": "Target Import (Import Docelowy)",
    "legalBasis": "Emergency Access to Drug Therapies (RDTL) / Named Patient Import",
    "whoApplies": "Issues clinical justification/recommendation; hospital submits RDTL application to NFZ/MZ, or physician/patient submits Target Import request to MZ; obtains informed consent",
    "approver": "Ministry of Health evaluates and issues Target Import (Import Docelowy) approvals; NFZ/MZ handles RDTL authorization and funding",
    "cost": "RDTL/Target Import reimbursed by National Health Fund (NFZ); CUP free from company"
   }
  ],
  "officialForms": [
   {
    "name": "System Obsługi Importu Docelowego (SOID)",
    "nameEn": "Target import system",
    "issuer": "Ministerstwo Zdrowia / Centrum e-Zdrowia",
    "whoFills": "Treating physician, medical consultant, Ministry, pharmacies, wholesalers",
    "type": "Online portal (soid.ezdrowie.gov.pl)",
    "lang": "Polish",
    "version": "Since 1 Jan 2021",
    "url": "https://soid.ezdrowie.gov.pl/",
    "notes": "Doctor issues the request (zapotrzebowanie) here. Paper only if SOID is down. Info: https://ezdrowie.gov.pl/portal/home/systemy-it/system-obslugi-importu-docelowego"
   },
   {
    "name": "Import docelowy – sprowadź z zagranicy produkty lecznicze",
    "nameEn": "Target import guidance",
    "issuer": "Ministerstwo Zdrowia",
    "whoFills": "Physicians, patients (reference)",
    "type": "Web guidance",
    "lang": "Polish",
    "version": "Active",
    "url": "https://www.gov.pl/web/zdrowie/sprowadzac-leki-z-zagranicy-import-docelowy-",
    "notes": "Chain: doctor → national/regional consultant confirms (7 days) → Minister decides (21 days). Confirmed request valid 60 days. Hospital director co-signs for inpatients. Reimbursement is a separate patient request."
   },
   {
    "name": "Rozporządzenie Ministra Zdrowia w sprawie sprowadzania z zagranicy produktów leczniczych niezbędnych dla ratowania życia lub zdrowia pacjenta (Załącznik nr 1 – wzór zapotrzebowania)",
    "nameEn": "Regulation on importing life-saving medicines (Annex 1 – request template)",
    "issuer": "Minister Zdrowia (Dziennik Ustaw)",
    "whoFills": "Treating physician / hospital + medical consultant",
    "type": "Law / regulation + annex",
    "lang": "Polish",
    "version": "Consolidated",
    "url": "https://sip.lex.pl/akty-prawne/dzu-dziennik-ustaw/sprowadzanie-z-zagranicy-produktow-leczniczych-niezbednych-dla-17784339",
    "notes": "Annex 1 is the statutory template – best source for the full field list."
   },
   {
    "name": "Wzór zapotrzebowania (Załącznik nr 1) – blank file",
    "nameEn": "Blank paper request template",
    "issuer": "Ministerstwo Zdrowia",
    "whoFills": "Treating physician / hospital",
    "type": "Not found",
    "lang": "Polish",
    "version": "Not found",
    "url": "",
    "notes": "Paper fallback only."
   }
  ],
  "forms": [],
  "steps": [],
  "typicalTimeline": "Consultant confirms within 7 days, then the Minister decides within 21 days"
 },
 {
  "code": "PT",
  "name": "Portugal",
  "flag": "🇵🇹",
  "languages": [
   "Portuguese"
  ],
  "regulator": "National Authority of Medicines and Health Products (INFARMED)",
  "regulatorShort": "INFARMED",
  "verification": "researched",
  "programName": "Compassionate Use Program / Special Utilization Authorization (AUE)",
  "eligibility": "Serious or life-threatening condition; no authorized alternative available in Portugal",
  "physicianRole": "Submits AUE request via INFARMED online platform, obtains patient consent",
  "companyRole": "Agrees to supply product free of charge for CUPs, provides dossier",
  "regulatorRole": "Evaluates and grants AUE permit for specified patient / cohort",
  "ethicsCommittee": "Ethics Committee for Clinical Research (CEIC)",
  "ethicsRole": "Evaluates patient consent and clinical safety protocols",
  "cost": "Provided free of charge by manufacturer under CUP regulations",
  "sourceLabel": "INFARMED Portal",
  "ethicsCommitteeRequired": null,
  "pathways": [
   {
    "type": "Single patient",
    "name": "AUE – named patient",
    "legalBasis": "Compassionate Use Program / Special Utilization Authorization (AUE)",
    "whoApplies": "Submits AUE request via INFARMED online platform, obtains patient consent",
    "approver": "Evaluates and grants AUE permit for specified patient / cohort",
    "cost": "Provided free of charge by manufacturer under CUP regulations"
   },
   {
    "type": "Group programme",
    "name": "AUE – cohort",
    "legalBasis": "Compassionate Use Program / Special Utilization Authorization (AUE)",
    "whoApplies": "Agrees to supply product free of charge for CUPs, provides dossier",
    "approver": "Evaluates and grants AUE permit for specified patient / cohort",
    "cost": "Provided free of charge by manufacturer under CUP regulations"
   }
  ],
  "officialForms": [
   {
    "name": "Deliberação n.º 840/2023 – Regulamento sobre Autorização de Utilização Excecional (AUE)",
    "nameEn": "Regulation on exceptional use authorisation (AUE)",
    "issuer": "INFARMED (Diário da República)",
    "whoFills": "Legal basis",
    "type": "Law / regulatory deliberation",
    "lang": "Portuguese",
    "version": "31 Aug 2023 (in force 15 Sep 2023)",
    "url": "https://diariodarepublica.pt/dr/detalhe/deliberacao/840-2023-221101485",
    "notes": "Named-patient AUE is requested by the hospital (entity with direct-purchase authorisation), not the doctor. Max 12 months' quantity. Group AUE also covers shortages."
   },
   {
    "name": "SIATS – Módulo «Autorização para doente específico» (Circular Informativa – Submissão de Pedidos de AUE)",
    "nameEn": "SIATS portal – named-patient authorisation module (+ 2018 submission circular)",
    "issuer": "INFARMED",
    "whoFills": "Hospital / authorised institution (prescriber's data entered)",
    "type": "Online portal module + PDF circular",
    "lang": "Portuguese",
    "version": "Circular 4 Sep 2018; portal active",
    "url": "https://www.infarmed.pt/documents/15786/2532307/Submiss%C3%A3o+de+Pedidos+de+Autoriza%C3%A7%C3%A3o+de+Utiliza%C3%A7%C3%A3o+Excecional+%28AUE%29/f045a92b-dd76-4fdc-964d-d7f31aebdd3b?version=1.0",
    "notes": "Sections: patient, medicine(s), treatment, associated medicines, documentation. Post-2023 user manual not found."
   },
   {
    "name": "Deliberação n.º 91/CD/2018 (revogada)",
    "nameEn": "Former AUE regulation (superseded)",
    "issuer": "INFARMED",
    "whoFills": "Superseded",
    "type": "Law / deliberation",
    "lang": "Portuguese",
    "version": "14 Dec 2018",
    "url": "https://www.infarmed.pt/documents/15786/2415691/Deliberacao_91CD2018_rev_RegulamentoAUE_SAR/3c69a31a-710b-43a6-8529-ad05f1587d7b",
    "notes": "Replaced by 840/2023. Keep for reference only."
   }
  ],
  "forms": [],
  "steps": [],
  "typicalTimeline": "Not stated in research yet"
 },
 {
  "code": "RO",
  "name": "Romania",
  "flag": "🇷🇴",
  "languages": [
   "Romanian"
  ],
  "regulator": "National Agency for Medicines and Medical Devices (ANMDMR)",
  "regulatorShort": "ANMDMR",
  "verification": "researched",
  "programName": "Compassionate Use Program / Named Patient Import",
  "eligibility": "Life-threatening or severe disease; no authorized treatment available in Romania",
  "physicianRole": "Submits application to ANMDMR, obtains patient consent, assumes clinical care",
  "companyRole": "Provides product and quality certification",
  "regulatorRole": "Grants special import authorization / approves CUP protocol",
  "ethicsCommittee": "National Bioethics Committee / Hospital EC",
  "ethicsRole": "Reviews protocol and patient information leaflets",
  "cost": "Provided free by manufacturer for CUP; public hospital funds for urgent named patient import",
  "sourceLabel": "ANMDMR Portal",
  "ethicsCommitteeRequired": null,
  "pathways": [
   {
    "type": "Single patient",
    "name": "Named Patient Import",
    "legalBasis": "Compassionate Use Program / Named Patient Import",
    "whoApplies": "Submits application to ANMDMR, obtains patient consent, assumes clinical care",
    "approver": "Grants special import authorization / approves CUP protocol",
    "cost": "Provided free by manufacturer for CUP; public hospital funds for urgent named patient import"
   },
   {
    "type": "Group programme",
    "name": "Cohort Compassionate Use",
    "legalBasis": "Compassionate Use Program / Named Patient Import",
    "whoApplies": "Provides product and quality certification",
    "approver": "Grants special import authorization / approves CUP protocol",
    "cost": "Provided free by manufacturer for CUP; public hospital funds for urgent named patient import"
   }
  ],
  "officialForms": [
   {
    "name": "Tratamente de ultimă instanță",
    "nameEn": "Last-resort treatments – portal & approved list",
    "issuer": "ANMDMR",
    "whoFills": "Physicians, companies, ANMDMR",
    "type": "Web portal + approved register",
    "lang": "Romanian",
    "version": "Active 2026",
    "url": "https://www.anm.ro/medicamente-de-uz-uman/tratamente-de-ultima-instanta/",
    "notes": "Hosts both application forms and the list of approved treatments."
   },
   {
    "name": "CERERE PENTRU AUTORIZAREA FOLOSIRII UNUI MEDICAMENT ÎN TRATAMENTUL DE ULTIMĂ INSTANȚĂ – MEDIC",
    "nameEn": "Application to authorise last-resort treatment – physician",
    "issuer": "ANMDMR",
    "whoFills": "Treating / requesting physician",
    "type": "Downloadable form",
    "lang": "Romanian",
    "version": "Active",
    "url": "https://www.anm.ro/medicamente-de-uz-uman/tratamente-de-ultima-instanta/",
    "notes": "Doctor applies directly to ANMDMR. Authorisation lasts 6 months, renewable. Download it – fields not extracted. High priority."
   },
   {
    "name": "CERERE PENTRU AUTORIZAREA FOLOSIRII UNUI MEDICAMENT IN TRATAMENTUL DE ULTIMĂ INSTANȚĂ – COMPANIE PRODUCATOARE",
    "nameEn": "Application to authorise last-resort treatment – manufacturer",
    "issuer": "ANMDMR",
    "whoFills": "Manufacturer",
    "type": "Downloadable form",
    "lang": "Romanian",
    "version": "Active",
    "url": "https://www.anm.ro/medicamente-de-uz-uman/tratamente-de-ultima-instanta/",
    "notes": "Company version."
   },
   {
    "name": "ORDIN Nr. 1018 din 3 septembrie 2014 (tratamente de ultimă instanță)",
    "nameEn": "Order 1018/2014 on last-resort treatment authorisation",
    "issuer": "Ministerul Sănătății / ANMDMR",
    "whoFills": "Legal basis",
    "type": "Law / ministerial order",
    "lang": "Romanian",
    "version": "3 Sep 2014 (amended 2017)",
    "url": "https://www.anm.ro/_/ORDINE/ORDIN%20%20%20Nr.%201018%20din%203.09.2014.pdf",
    "notes": "6-month authorisation, renewable (Art. 14)."
   },
   {
    "name": "ORDIN Nr. 85/2013 – furnizarea de medicamente pentru nevoi speciale (art. 703 Legea 95/2006)",
    "nameEn": "Order 85/2013 on supply of medicines for special needs",
    "issuer": "Ministerul Sănătății / ANMDMR",
    "whoFills": "Legal basis (physician prescription + justification)",
    "type": "Law / ministerial order",
    "lang": "Romanian",
    "version": "7 Feb 2013 (consolidated 2016)",
    "url": "https://www.anm.ro/_/ORDINE/ORDIN%2085_2013%20modif%20si%20completat%20in%202016.pdf",
    "notes": "Separate 'special needs' route for foreign-approved drugs: doctor prescribes and justifies."
   }
  ],
  "forms": [],
  "steps": [],
  "typicalTimeline": "Authorisation lasts 6 months, renewable"
 },
 {
  "code": "SK",
  "name": "Slovakia",
  "flag": "🇸🇰",
  "languages": [
   "Slovak"
  ],
  "regulator": "State Institute for Drug Control (ŠÚKL) & Ministry of Health",
  "regulatorShort": "MZ SR & ŠÚKL",
  "verification": "researched",
  "programName": "Exceptional Drug Authorization / Named Patient Use",
  "eligibility": "Life-threatening or severe disabling disease; no therapeutic equivalent in Slovakia",
  "physicianRole": "Submits application to Ministry of Health, obtains informed patient consent",
  "companyRole": "Supplies medicine upon approval of the Ministry",
  "regulatorRole": "Ministry of Health approves application upon opinion from ŠÚKL",
  "ethicsCommittee": "Ethics Committee (Etická komisia)",
  "ethicsRole": "Reviews patient rights and consent parameters",
  "cost": "Provided free by manufacturer or covered via health insurance special approval",
  "sourceLabel": "ŠÚKL Portal",
  "ethicsCommitteeRequired": null,
  "pathways": [
   {
    "type": "Single patient",
    "name": "Exceptional Use Authorization",
    "legalBasis": "Exceptional Drug Authorization / Named Patient Use",
    "whoApplies": "Submits application to Ministry of Health, obtains informed patient consent",
    "approver": "Ministry of Health approves application upon opinion from ŠÚKL",
    "cost": "Provided free by manufacturer or covered via health insurance special approval"
   },
   {
    "type": "Single patient",
    "name": "Named Patient Exemption",
    "legalBasis": "Exceptional Drug Authorization / Named Patient Use",
    "whoApplies": "Submits application to Ministry of Health, obtains informed patient consent",
    "approver": "Ministry of Health approves application upon opinion from ŠÚKL",
    "cost": "Provided free by manufacturer or covered via health insurance special approval"
   }
  ],
  "officialForms": [
   {
    "name": "Zákon č. 362/2011 Z. z. o liekoch a zdravotníckych pomôckach (§ 46)",
    "nameEn": "Act 362/2011 on medicines and medical devices – § 46",
    "issuer": "Národná rada SR (Slov-Lex)",
    "whoFills": "Legal basis",
    "type": "Law",
    "lang": "Slovak",
    "version": "Consolidated (31 Jan 2025 version)",
    "url": "https://static.slov-lex.sk/pdf/SK/ZZ/2011/362/20250131.pdf",
    "notes": "§ 46: therapeutic/diagnostic use of unregistered medicines, authorised by the Ministry of Health (MZ SR), not SÚKL. Read § 46 for what the request must contain."
   },
   {
    "name": "MZ SR – Terapeutické použitie neregistrovaného lieku (SARAP 2024 M2)",
    "nameEn": "Therapeutic use of an unregistered medicine – presentation",
    "issuer": "SÚKL / MZ SR",
    "whoFills": "Prescribers (education)",
    "type": "PDF presentation",
    "lang": "Slovak",
    "version": "16 Oct 2024",
    "url": "https://www.sukl.sk/buxus/docs/07b_SARAP_2024_M2_Pouzitie_neregistrovaneho_lieku.pdf",
    "notes": "Covers § 46(3)(b)–(c) in approved and unapproved indications. May show the request contents."
   },
   {
    "name": "Neregistrované lieky a lieky s neregistrovanými indikáciami – situácia v EÚ a v SR",
    "nameEn": "Unregistered medicines and off-label indications – EU and Slovakia",
    "issuer": "SÚKL",
    "whoFills": "Healthcare professionals (presentation)",
    "type": "PDF presentation",
    "lang": "Slovak",
    "version": "Active",
    "url": "https://www.sukl.sk/buxus/docs/O_nas/Vzdelavanie/Prezentacie/Neregistrovane_lieky_a_lieky_s_neregistrovanymi__indikaciami_%E2%80%93_situacia_v_EU_a_v_SR..pdf",
    "notes": "Separates unregistered drugs (§ 46) from off-label use and from reimbursement (kategorizácia)."
   },
   {
    "name": "Rozhodnutie MZ SR o povolení terapeutického použitia neregistrovaného lieku (§ 46 ods. 3 a 4)",
    "nameEn": "Example Ministry decision authorising therapeutic use",
    "issuer": "Ministerstvo zdravotníctva SR",
    "whoFills": "MZ SR (issuer)",
    "type": "Decision PDF",
    "lang": "Slovak",
    "version": "Example (Lagevrio)",
    "url": "https://www.health.gov.sk/Zdroje?/Sources/Covid-19/Dokumenty/Rozhodnutie_MZSR_Lagevrio.pdf",
    "notes": "A decision, not a request form – but shows what the ministry records about the applicant."
   },
   {
    "name": "Žiadosť o povolenie terapeutického použitia neregistrovaného lieku",
    "nameEn": "Application for authorisation of therapeutic use",
    "issuer": "MZ SR / SÚKL",
    "whoFills": "Requesting physician / applicant",
    "type": "Not found",
    "lang": "Slovak",
    "version": "Not found",
    "url": "",
    "notes": "No form found. Worth asking MZ SR directly."
   }
  ],
  "forms": [],
  "steps": [],
  "typicalTimeline": "Not stated in research yet"
 },
 {
  "code": "SI",
  "name": "Slovenia",
  "flag": "🇸🇮",
  "languages": [
   "Slovenian"
  ],
  "regulator": "Agency for Medicinal Products and Medical Devices (JAZMP)",
  "regulatorShort": "JAZMP",
  "verification": "researched",
  "programName": "Compassionate Use Program / Exceptional Import",
  "eligibility": "Life-threatening or severe condition; no registered alternative in Slovenia",
  "physicianRole": "Submits proposal to JAZMP, manages patient informed consent",
  "companyRole": "Files CUP dossier, provides medicinal product free of charge",
  "regulatorRole": "Evaluates dossier and issues compassionate use approval",
  "ethicsCommittee": "National Medical Ethics Committee (KME RS)",
  "ethicsRole": "Reviews patient information forms and ethical considerations",
  "cost": "Must be provided free of charge by manufacturer for CUP",
  "sourceLabel": "JAZMP Portal",
  "ethicsCommitteeRequired": null,
  "pathways": [
   {
    "type": "Group programme",
    "name": "Compassionate Use (cohort)",
    "legalBasis": "Compassionate Use Program / Exceptional Import",
    "whoApplies": "Files CUP dossier, provides medicinal product free of charge",
    "approver": "Evaluates dossier and issues compassionate use approval",
    "cost": "Must be provided free of charge by manufacturer for CUP"
   },
   {
    "type": "Single patient",
    "name": "Exceptional Import (named patient)",
    "legalBasis": "Compassionate Use Program / Exceptional Import",
    "whoApplies": "Submits proposal to JAZMP, manages patient informed consent",
    "approver": "Evaluates dossier and issues compassionate use approval",
    "cost": "Must be provided free of charge by manufacturer for CUP"
   }
  ],
  "officialForms": [
   {
    "name": "Sočutna uporaba zdravil (+ seznam izdanih dovoljenj)",
    "nameEn": "Compassionate use – guidance and list of issued authorisations",
    "issuer": "JAZMP",
    "whoFills": "Sponsor applies; prescribing physician monitors + reports",
    "type": "Web guidance + published lists",
    "lang": "Slovenian",
    "version": "Lists through 30 Jun 2026",
    "url": "https://www.jazmp.si/humana-zdravila/socutna-uporaba-zdravil/",
    "notes": "Cohort programmes only, applied for by the sponsor (12-item dossier, drug supplied free). Doctor's role is monitoring and reporting."
   },
   {
    "name": "Zakon o zdravilih (ZZdr-2)",
    "nameEn": "Medicinal Products Act (Art. 41 compassionate use)",
    "issuer": "Državni zbor RS (PISRS)",
    "whoFills": "Legal basis",
    "type": "Law",
    "lang": "Slovenian",
    "version": "2014, amended through 2025+",
    "url": "https://pisrs.si/pregledPredpisa?id=ZAKO6295",
    "notes": "Art. 41 = compassionate use. Interventional import (interventni uvoz) article not found."
   },
   {
    "name": "Obrazci – Humana zdravila",
    "nameEn": "Forms – human medicines",
    "issuer": "JAZMP",
    "whoFills": "Applicants (reference)",
    "type": "Web forms hub",
    "lang": "Slovenian",
    "version": "Active",
    "url": "https://www.jazmp.si/humana-zdravila/obrazci/",
    "notes": "No compassionate use or interventional import form listed."
   },
   {
    "name": "Interventni uvoz – vloga",
    "nameEn": "Interventional import request (named patient)",
    "issuer": "JAZMP",
    "whoFills": "Treating physician (with clinic proposal)",
    "type": "Not found",
    "lang": "Slovenian",
    "version": "Not found",
    "url": "",
    "notes": "Named-patient route: treating doctor proposes on own responsibility, clinic confirms, JAZMP authorises. Only secondary sources – no form found."
   }
  ],
  "forms": [],
  "steps": [],
  "typicalTimeline": "Not stated in research yet"
 },
 {
  "code": "ES",
  "name": "Spain",
  "flag": "🇪🇸",
  "languages": [
   "Spanish"
  ],
  "regulator": "Spanish Agency of Medicines and Medical Devices (AEMPS)",
  "regulatorShort": "AEMPS",
  "verification": "researched",
  "programName": "Compassionate Use (Uso Compasivo / RD 1015/2009)",
  "eligibility": "Chronically or severely debilitating disease or life-threatening condition; no satisfactory authorized alternative; ineligible for clinical trials",
  "physicianRole": "Requests individual named-patient drug via AEMPS electronic portal with clinical rationale, hospital director sign-off, and patient informed consent",
  "companyRole": "Initiates and submits Temporary Group Access (Acceso Temporal) requests to AEMPS; provides authorization letter, technical dossier, and supply",
  "regulatorRole": "AEMPS evaluates individual/group applications and grants electronic authorization",
  "ethicsCommittee": "Research Ethics Committee (CEIm)",
  "ethicsRole": "Informed per hospital governance; main approval by AEMPS and hospital director",
  "cost": "Typically provided free of charge by manufacturer or covered by regional health authority",
  "sourceLabel": "AEMPS Portal",
  "ethicsCommitteeRequired": null,
  "pathways": [
   {
    "type": "Single patient",
    "name": "Individual Named Patient Authorization",
    "legalBasis": "Compassionate Use (Uso Compasivo / RD 1015/2009)",
    "whoApplies": "Requests individual named-patient drug via AEMPS electronic portal with clinical rationale, hospital director sign-off, and patient informed consent",
    "approver": "AEMPS evaluates individual/group applications and grants electronic authorization",
    "cost": "Typically provided free of charge by manufacturer or covered by regional health authority"
   },
   {
    "type": "Group programme",
    "name": "Temporary Group Access (Acceso Temporal)",
    "legalBasis": "Compassionate Use (Uso Compasivo / RD 1015/2009)",
    "whoApplies": "Initiates and submits Temporary Group Access (Acceso Temporal) requests to AEMPS; provides authorization letter, technical dossier, and supply",
    "approver": "AEMPS evaluates individual/group applications and grants electronic authorization",
    "cost": "Typically provided free of charge by manufacturer or covered by regional health authority"
   }
  ],
  "officialForms": [
   {
    "name": "Real Decreto 1015/2009, de 19 de junio, por el que se regula la disponibilidad de medicamentos en situaciones especiales",
    "nameEn": "Royal Decree 1015/2009 on the availability of medicines in special situations",
    "issuer": "Ministerio de Sanidad y Política Social (BOE)",
    "whoFills": "Legal basis",
    "type": "Law / decree",
    "lang": "Spanish",
    "version": "BOE-A-2009-12002 (BOE 20 Jul 2009, consolidated)",
    "url": "https://www.boe.es/buscar/act.php?id=BOE-A-2009-12002",
    "notes": "Art. 10: what an individual compassionate use request must contain. Art. 19: foreign-approved medicines. Off-label use (Art. 13–16) stays in the hospital, no AEMPS step. No ethics committee needed for individual access."
   },
   {
    "name": "Aplicación de Gestión de Medicamentos en Situaciones Especiales (MSE)",
    "nameEn": "MSE portal – medicines in special situations",
    "issuer": "AEMPS",
    "whoFills": "Hospital pharmacy (or regional health authority for outpatients), typing in the doctor's details",
    "type": "Online portal (digital certificate login)",
    "lang": "Spanish",
    "version": "Active 2024–2026",
    "url": "https://mse.aemps.es/mse",
    "notes": "Doctor does NOT submit. Pharmacy logs in, enters the prescriber block and uploads the signed clinical report, consent and director approval. One portal for individual compassionate use, ATU cohorts and foreign medicines."
   },
   {
    "name": "Manual del Usuario de la Aplicación MSE – Centros Sanitarios y Comunidades Autónomas",
    "nameEn": "MSE portal user manual for hospitals and regions",
    "issuer": "AEMPS",
    "whoFills": "Hospital pharmacists (reference)",
    "type": "PDF manual",
    "lang": "Spanish",
    "version": "Version not confirmed",
    "url": "https://www.aemps.gob.es/medicamentosUsoHumano/medSituacionesEspeciales/docs/manual-usuario-MSE-centros.pdf",
    "notes": "Should show the 'Datos del Médico Prescriptor' screen. Gemini couldn't open it, so the MSE field list is unverified until downloaded."
   },
   {
    "name": "Acceso a medicamentos en situaciones especiales (página AEMPS)",
    "nameEn": "AEMPS guidance on medicines in special situations",
    "issuer": "AEMPS",
    "whoFills": "Physician + hospital pharmacy (reference)",
    "type": "Web guidance",
    "lang": "Spanish",
    "version": "Active",
    "url": "https://www.aemps.gob.es/medicamentos-de-uso-humano/acceso-a-medicamentos-en-situaciones-especiales/",
    "notes": "Workflow: doctor writes clinical report + gets consent; hospital management approves; pharmacy files in MSE."
   },
   {
    "name": "Informe clínico / Conformidad de la Dirección (plantilla del hospital)",
    "nameEn": "Hospital template: clinical report + management approval",
    "issuer": "Each hospital (e.g. La Paz, Ramón y Cajal, Clínic)",
    "whoFills": "Prescribing physician + head of department + medical director",
    "type": "PDF / Word (internal)",
    "lang": "Spanish",
    "version": "Varies by hospital",
    "url": "",
    "notes": "No national template; each hospital has its own, scanned and uploaded to MSE. Contents fixed by Art. 10. Need a real hospital example."
   }
  ],
  "forms": [],
  "steps": [],
  "typicalTimeline": "Not stated in research yet"
 },
 {
  "code": "SE",
  "name": "Sweden",
  "flag": "🇸🇪",
  "languages": [
   "Swedish"
  ],
  "regulator": "Swedish Medical Products Agency (Läkemedelsverket)",
  "regulatorShort": "Läkemedelsverket",
  "verification": "researched",
  "programName": "Compassionate Use / Named Patient Exemption (Licens)",
  "eligibility": "Unmet medical need; severe condition; no registered treatment available in Sweden",
  "physicianRole": "Submits license application electronically to Läkemedelsverket via pharmacy, obtains consent",
  "companyRole": "Supplies product upon license approval",
  "regulatorRole": "Evaluates and grants individual/group license permissions",
  "ethicsCommittee": "Ethical Review Authority (Etikprövningsmyndigheten)",
  "ethicsRole": "Ensures protection of human subjects and reviews ethics protocols",
  "cost": "Manufacturer provides free for CUP; region/pharmacy covers costs for approved Licens",
  "sourceLabel": "Läkemedelsverket",
  "ethicsCommitteeRequired": null,
  "pathways": [
   {
    "type": "Single patient",
    "name": "Named Patient License (Licens)",
    "legalBasis": "Compassionate Use / Named Patient Exemption (Licens)",
    "whoApplies": "Submits license application electronically to Läkemedelsverket via pharmacy, obtains consent",
    "approver": "Evaluates and grants individual/group license permissions",
    "cost": "Manufacturer provides free for CUP; region/pharmacy covers costs for approved Licens"
   },
   {
    "type": "Group programme",
    "name": "Compassionate Use Program",
    "legalBasis": "Compassionate Use / Named Patient Exemption (Licens)",
    "whoApplies": "Supplies product upon license approval",
    "approver": "Evaluates and grants individual/group license permissions",
    "cost": "Manufacturer provides free for CUP; region/pharmacy covers costs for approved Licens"
   }
  ],
  "officialForms": [
   {
    "name": "KLAS – Kommunikationslösning för licensansökan",
    "nameEn": "KLAS – licence application system",
    "issuer": "E-hälsomyndigheten (system) / Läkemedelsverket (decisions)",
    "whoFills": "Prescriber writes justification; pharmacy submits application",
    "type": "Online system (SITHS card / e-ID login)",
    "lang": "Swedish",
    "version": "v1.2 (18 Feb 2026)",
    "url": "https://www.ehalsomyndigheten.se/verksamhet/nmi/klas/",
    "notes": "Doctor creates the licensmotivering; pharmacy sends the licensansökan. KLAS already has a 'Profil' that autofills prescriber details. Reserve routine for hospital pharmacies not on KLAS."
   },
   {
    "name": "Licenser",
    "nameEn": "Licences – guidance",
    "issuer": "Läkemedelsverket",
    "whoFills": "Prescribers, patients, pharmacies",
    "type": "Web guidance + quick guide",
    "lang": "Swedish",
    "version": "Updated 2025+",
    "url": "https://www.lakemedelsverket.se/sv/behandling-och-forskrivning/forskrivning/licenser",
    "notes": "7 working days (same day if urgent), 235 SEK fee, valid 1 year, exact product only. Individual (enskild) or general (generell) licence."
   },
   {
    "name": "Söka licens",
    "nameEn": "Applying for a licence",
    "issuer": "Läkemedelsverket",
    "whoFills": "Prescribers + pharmacies",
    "type": "Web guidance",
    "lang": "Swedish",
    "version": "11 Nov 2025",
    "url": "https://www.lakemedelsverket.se/sv/behandling-och-forskrivning/forskrivning/licenser/soka-licens",
    "notes": "Product search vs manual entry (then give approval country + product info); supplementing a justification; 'Mina ärenden' status."
   },
   {
    "name": "Ansökan om licens för läkemedel",
    "nameEn": "Licence application – form info page",
    "issuer": "Läkemedelsverket",
    "whoFills": "Prescribers + pharmacies (routing)",
    "type": "Web info page",
    "lang": "Swedish",
    "version": "2 May 2022",
    "url": "https://www.lakemedelsverket.se/sv/blanketter/ansokan-om-licens-for-lakemedel",
    "notes": "Points everyone to KLAS; no paper form."
   },
   {
    "name": "Vanliga frågor och svar – Förskrivare (KLAS)",
    "nameEn": "KLAS FAQ for prescribers",
    "issuer": "E-hälsomyndigheten",
    "whoFills": "Prescribers",
    "type": "Web FAQ",
    "lang": "Swedish",
    "version": "10 Dec 2025",
    "url": "https://www.ehalsomyndigheten.se/verksamhet/tjanster/klas/klas_vanliga-fragor-och-svar_forskrivare/",
    "notes": "Login, profile autofill, urgency, ADHD stimulant attachment."
   }
  ],
  "forms": [],
  "steps": [],
  "typicalTimeline": "7 working days (same day if urgent); licence valid 1 year"
 }
];

// Italy: Corridor autofill map (placeholder field lists, from the hospital ethics-committee templates) + step-by-step
(function () {
  var it = CO.COUNTRIES.find(function (c) { return c.code === "IT"; });
  var mapped = { forms: [
      { id: "IT-EC", name: "Ethics committee request for therapeutic use", lang: "Italian",
        fields: ["physician.fullName","physician.title","physician.specialty","physician.licenseNumber","physician.institution","physician.institutionAddress","physician.department","physician.email","physician.phone","patient.initials","patient.dob","patient.diagnosis","patient.diagnosisDate","program.drug","program.company","rationale","physician.gcpDate","physician.signature"] },
      { id: "IT-CO", name: "Company supply request + physician declaration", lang: "Italian / English",
        fields: ["physician.fullName","physician.licenseNumber","physician.institution","physician.institutionAddress","patient.initials","patient.weightKg","program.drug","program.dose","physician.signature"] },
      { id: "IT-IC", name: "Patient informed consent (therapeutic use)", lang: "Italian",
        fields: ["patient.fullName","patient.dob","program.drug","physician.fullName","physician.institution"] }
    ],
    steps: ["Confirm no suitable trial is open to the patient","Company agrees to supply","Submit to local ethics committee","Ethics committee opinion","Notify AIFA","Company ships to hospital pharmacy","Treatment start + safety reporting"] };
  it.forms = mapped.forms; it.steps = mapped.steps;
  it.forms[0].name = "Ethics committee request + declaration of responsibility (hospital template)";
  it.typicalTimeline = "Set by each local ethics committee";
  it.verification = "mapped";
})();

CO.countryByCode = function (code) {
  return CO.COUNTRIES.find(function (c) { return c.code === code; });
};

/* Tile-map positions [column, row] for the interactive EU map (7 x 7 grid). */
CO.TILE_POS = {
  SE: [4, 0], FI: [5, 0],
  IE: [0, 1], DK: [3, 1], EE: [5, 1],
  NL: [2, 2], DE: [3, 2], PL: [4, 2], LV: [5, 2],
  BE: [1, 3], LU: [2, 3], CZ: [3, 3], SK: [4, 3], LT: [5, 3],
  FR: [1, 4], AT: [3, 4], HU: [4, 4], RO: [5, 4],
  PT: [0, 5], ES: [1, 5], IT: [2, 5], SI: [3, 5], HR: [4, 5], BG: [5, 5],
  MT: [2, 6], GR: [5, 6], CY: [6, 6]
};

/* Which access routes a country offers: single-patient, group (programme/cohort), both, or none recorded. */
CO.accessType = function (c) {
  var single = c.pathways.some(function (p) { return p.type === "Single patient"; });
  var group = c.pathways.some(function (p) { return p.type === "Group programme"; });
  return single && group ? "both" : single ? "single" : group ? "group" : "na";
};
CO.ACCESS_LABEL = { both: "Single + group", single: "Single patient", group: "Group programme", na: "Not yet mapped" };
