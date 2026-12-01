/*
 * Form autofill: field labels, the EU generic packet, and value resolution.
 * Country-specific forms live in js/data/countries.js (forms: [{ fields: [...] }]).
 */
window.CO = window.CO || {};

CO.GENERIC_FORMS = [
  { id: "GEN-REQ", name: "Physician request letter (EU generic packet)", lang: "English + local translation",
    fields: ["physician.fullName", "physician.title", "physician.specialty", "physician.licenseNumber", "physician.institution", "physician.institutionAddress", "physician.email", "physician.phone", "patient.initials", "patient.dob", "patient.diagnosis", "patient.diagnosisDate", "program.drug", "program.company", "rationale", "physician.signature"] },
  { id: "GEN-CO", name: "Company supply request", lang: "English",
    fields: ["physician.fullName", "physician.institution", "physician.institutionAddress", "patient.initials", "patient.weightKg", "program.drug", "program.dose"] },
  { id: "GEN-IC", name: "Patient information & consent", lang: "Patient's language",
    fields: ["patient.fullName", "patient.dob", "program.drug", "physician.fullName", "physician.institution"] }
];

CO.FIELD_LABELS = {
  "physician.fullName": "Physician name", "physician.title": "Title", "physician.specialty": "Specialty",
  "physician.licenseNumber": "Licence number", "physician.institution": "Institution", "physician.institutionAddress": "Institution address",
  "physician.department": "Department", "physician.email": "Email", "physician.phone": "Phone", "physician.gcpDate": "GCP training date",
  "physician.signature": "Signature", "physician.ethicsCommittee": "Ethics committee",
  "patient.initials": "Patient initials", "patient.fullName": "Patient name", "patient.dob": "Date of birth", "patient.diagnosis": "Diagnosis",
  "patient.diagnosisDate": "Date of diagnosis", "patient.weightKg": "Weight (kg)",
  "program.drug": "Investigational product", "program.company": "Supplying company", "program.dose": "Dose / route", "rationale": "Clinical rationale"
};

// Build the values a form can draw on, from the physician profile + patient record + program
CO.formContext = function (patient, program, rationale) {
  var s = CO.store.get(), ph = s.physician;
  return {
    physician: {
      fullName: [ph.first, ph.middle, ph.last].filter(Boolean).join(" "), title: ph.title, specialty: [ph.specialty, ph.subspecialty].filter(Boolean).join(", "),
      licenseNumber: ph.licenseNumber, institution: ph.institution, department: ph.department,
      institutionAddress: [ph.address, ph.postcode + " " + ph.city, (CO.countryByCode(ph.country) || {}).name].filter(Boolean).join(", "),
      email: ph.email, phone: ph.phone, gcpDate: ph.gcpDate, ethicsCommittee: ph.ethicsCommittee,
      signature: ph.signature ? "On file (e-signature)" : ""
    },
    patient: patient ? {
      fullName: patient.first + " " + patient.last, initials: patient.first[0] + "." + patient.last[0] + ".", dob: patient.dob,
      diagnosis: patient.condition + (patient.genetic && patient.genetic !== "None identified" ? " (" + patient.genetic + ")" : ""),
      diagnosisDate: patient.diagnosed, weightKg: patient.weightKg
    } : {},
    program: program ? { drug: program.drug + " (" + program.modality + ")", company: CO.store.company(program.companyId).name, dose: program.dose } : {},
    rationale: rationale
  };
};
CO.resolveField = function (path, ctx) {
  if (path === "rationale") return ctx.rationale;
  var v = ctx; path.split(".").forEach(function (k) { v = v ? v[k] : undefined; }); return v;
};
CO.formsFor = function (code) { var c = CO.countryByCode(code); return c && c.forms.length ? c.forms : CO.GENERIC_FORMS; };
