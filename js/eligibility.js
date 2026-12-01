/*
 * Eligibility matching: patient record x program criteria x country availability.
 * Rule-based and transparent on purpose: every result lists the reasons.
 */
window.CO = window.CO || {};

CO.match = function (patient, program, countryOverride) {
  var country = countryOverride || patient.country;
  var c = program.criteria;
  var checks = [];
  var age = patient.dob ? CO.ui.age(patient.dob) : null;

  checks.push({ label: "Diagnosis: " + c.diagnoses.join(" / "), ok: c.diagnoses.indexOf(patient.condition || patient.diagnosis) !== -1 });
  if (c.genetic) {
    var key = c.genetic.split(" ")[0].toLowerCase();
    var g = (patient.genetic || "").toLowerCase();
    checks.push({ label: "Genetics: " + c.genetic, ok: g.indexOf(key) !== -1 });
  }
  if (age !== null) {
    var ageOk = age >= (c.minAge || 0) && (c.maxAge == null || age <= c.maxAge);
    checks.push({ label: "Age " + (c.minAge || 0) + (c.maxAge ? "–" + c.maxAge : "+") + " (patient " + age + ")", ok: ageOk });
  }
  var avail = program.countries[country] || "none";
  checks.push({ label: "Program in " + (CO.countryByCode(country) || { name: country }).name + ": " + avail, ok: avail === "open", soft: avail === "planned" });

  var hardFail = checks.some(function (x) { return !x.ok && !x.soft; });
  var status = hardFail ? "no" : avail === "open" ? "yes" : "planned";
  return {
    status: status,
    label: status === "yes" ? "Likely eligible" : status === "planned" ? "Eligible · not yet open here" : "Not eligible",
    tone: status === "yes" ? "green" : status === "planned" ? "amber" : "red",
    checks: checks,
    toConfirm: c.include.concat(c.exclude.map(function (x) { return "Exclude if: " + x; }))
  };
};
