"use strict";

const byId = id => document.getElementById(id);
const sectionFor = crn => sections.find(section => section.crn === crn);
const storeKey = "csce436-spring2027-plan";
const dayNames = { M: "Mon", T: "Tue", W: "Wed", R: "Thu", F: "Fri" };
const dayList = new Intl.ListFormat("en-US", { style: "short", type: "conjunction" });
const weekdayLabel = days => dayList.format([...days].map(day => dayNames[day]));
const baseCredits = studyPlan.courses.reduce((sum, item) => sum + item.credits, 0);
let selection = [];
let plannedCrn = readPlan();

function readPlan() {
  try {
    return sectionFor(localStorage.getItem(storeKey))?.crn ?? null;
  } catch {
    return null;
  }
}

function writePlan(crn) {
  plannedCrn = crn;
  try {
    if (crn) localStorage.setItem(storeKey, crn);
    else localStorage.removeItem(storeKey);
    return true;
  } catch {
    return false;
  }
}

function announce(message) {
  byId("status").textContent = message;
}

function clock(time) {
  const [hour, minute] = time.split(":").map(Number);
  return `${hour % 12 || 12}:${String(minute).padStart(2, "0")} ${hour < 12 ? "AM" : "PM"}`;
}

function meetingTime(meeting) {
  const start = clock(meeting.start);
  const end = clock(meeting.end);
  const earlier = start.slice(-2) === end.slice(-2) ? start.slice(0, -3) : start;
  return `${weekdayLabel(meeting.days)} · ${earlier}–${end}`;
}

function conflicts(section) {
  return section.meetings.flatMap(meeting => studyPlan.courses.flatMap(item =>
    item.meetings.filter(existing =>
      [...meeting.days].some(day => existing.days.includes(day)) &&
      meeting.start < existing.end && existing.start < meeting.end
    ).map(existing => ({ meeting, existing, courseCode: item.code }))
  ));
}

function blockers(section) {
  const reasons = [];
  if (section.honors && !studyPlan.honors) reasons.push("Honors section. The sample student is in the regular track.");
  if (section.campus !== studyPlan.campus) reasons.push(`This section meets in ${section.campus}. The sample plan is for ${studyPlan.campus}.`);
  for (const { meeting, existing, courseCode } of conflicts(section)) {
    const days = [...meeting.days].filter(day => existing.days.includes(day)).join("");
    reasons.push(`${meeting.type} overlaps ${courseCode} on ${weekdayLabel(days)}.`);
  }
  return reasons;
}

function badges(section) {
  const labels = [];
  if (section.honors) labels.push('<span class="badge">Honors</span>');
  if (section.campus !== studyPlan.campus) labels.push(`<span class="badge">${section.campus}</span>`);
  if (conflicts(section).length) labels.push('<span class="badge bad">Time conflict</span>');
  if (!blockers(section).length) labels.push('<span class="badge good">Fits plan</span>');
  if (section.crn === plannedCrn) labels.push('<span class="badge good">In plan</span>');
  return `<div class="badges">${labels.join("")}</div>`;
}

function meetings(section, showRooms = false) {
  return section.meetings.map(meeting => `<div class="meet"><b>${meeting.type}</b> ${meetingTime(meeting)}${showRooms ? `<div class="room">${meeting.room}</div>` : ""}</div>`).join("");
}

function rating(section) {
  const { rating: score, reviews, rmpId } = instructors[section.instructor];
  return `<strong class="rating-value">${score.toFixed(1)}</strong><span class="subtle"> / 5 · ${reviews} ratings</span>
    <div><a href="https://www.ratemyprofessors.com/professor/${rmpId}" target="_blank" rel="noopener">Rate My Professors</a></div>`;
}

function grades(section) {
  const history = gradeHistory[section.instructor];
  if (!history) return '<p class="subtle">No verified CSCE 221 grades for this instructor in the snapshot.</p>';

  const sectionLabel = history.sections.length === 1 ? "Section" : "Sections";
  const total = history.counts.reduce((sum, count) => sum + count, 0);
  const bars = history.counts.map((count, index) => {
    const letter = "ABCDF"[index];
    const percent = (count * 100 / total).toFixed(1);
    return `<div class="grade-line"><strong>${letter}</strong>
      <meter min="0" max="${total}" value="${count}" aria-label="${letter}: ${count} of ${total} grades"></meter><span>${percent}%</span></div>`;
  });
  return `<p class="subtle">${history.term} · ${total} A–F grades</p>
    <p class="subtle">${sectionLabel} ${history.sections.join(", ")}</p>
    <div class="grade-bars">${bars.join("")}</div>
    <a href="${history.url}" target="_blank" rel="noopener">${history.source}</a>`;
}

function renderSections() {
  const instructor = byId("instructor").value;
  const onlyFits = byId("fit-only").checked;
  const visible = sections.filter(section => (!instructor || section.instructor === instructor) &&
    (!onlyFits || !blockers(section).length));
  byId("results").textContent = `${visible.length} of ${sections.length} sections · Howdy ${course.term}`;
  byId("sections").innerHTML = visible.length ? visible.map(section => `
    <article class="section-row" aria-labelledby="section-${section.crn}">
      <div class="row-id"><h3 id="section-${section.crn}">Section ${section.number}</h3>
        <p class="subtle">CRN ${section.crn}</p>${badges(section)}</div>
      <div class="row-times">${meetings(section)}</div>
      <div class="row-rating"><strong>${instructors[section.instructor].name}</strong>
        <p class="subtle">RMP ${instructors[section.instructor].rating.toFixed(1)}/5</p></div>
      <button type="button" class="button secondary row-compare" data-compare="${section.crn}"
        aria-label="Compare section ${section.number}" aria-pressed="${selection.includes(section.crn)}" aria-describedby="compare-help">Compare</button>
    </article>`).join("") : '<p class="guidance">No sections match these filters.</p>';
}

function renderComparison() {
  const count = selection.length;
  byId("compare-panel").hidden = !count;
  byId("tray").hidden = !count;
  byId("compare-count").textContent = `${count} of 2 selected`;
  byId("compare-ids").textContent = selection.map(crn => sectionFor(crn).number).join(" · ");
  byId("comparison").innerHTML = selection.map(crn => {
    const section = sectionFor(crn);
    const reasons = blockers(section);
    const alreadyPlanned = crn === plannedCrn;
    const action = alreadyPlanned ? "In your plan" : plannedCrn ? "Replace planned section" : "Add to plan";
    return `<article class="compare-card">
      <h3>Section ${section.number} · ${instructors[section.instructor].name}</h3>
      <p class="subtle">CRN ${crn} · ${section.campus}</p>
      ${badges(section)}
      <div>${meetings(section, true)}</div>
      ${reasons.length ? `<ul>${reasons.map(reason => `<li>${reason}</li>`).join("")}</ul>` : ""}
      <div class="rating-details"><strong>Instructor rating</strong><div>${rating(section)}</div></div>
      <div class="grade-details"><strong>Historical grade distribution</strong>${grades(section)}</div>
      <p class="plan-confirmation" ${alreadyPlanned ? "" : "hidden"}>Added to your semester plan.</p>
      <div class="card-actions">
        <button type="button" class="button primary" data-add="${crn}" aria-label="${action}, section ${section.number}" ${reasons.length || alreadyPlanned ? "disabled" : ""}>${action}</button>
        <button type="button" class="button secondary" data-uncompare="${crn}" aria-label="Remove section ${section.number} from comparison">Remove comparison</button>
      </div>
    </article>`;
  }).join("");
}

function renderPlan() {
  const planned = sectionFor(plannedCrn);
  const requirement = byId("requirement-status");
  requirement.textContent = planned ? "Planned" : "Needed";
  requirement.classList.toggle("good", Boolean(planned));
  byId("credits").textContent = `${baseCredits + (planned ? course.credits : 0)} credits`;
  byId("reset").disabled = !planned && !selection.length && !byId("instructor").value && !byId("fit-only").checked;
  byId("planned").innerHTML = planned ? `<div class="plan-item">
    <strong>${course.code} · Section ${planned.number}</strong>
    <span>${instructors[planned.instructor].name} · CRN ${planned.crn}</span>
    ${meetings(planned, true)}
    <button type="button" class="button secondary" id="remove-section">Remove section</button>
  </div>` : "";
}

function render() {
  renderSections();
  renderComparison();
  renderPlan();
}

function toggleCompare(crn) {
  const number = sectionFor(crn).number;
  const selected = selection.includes(crn);
  if (!selected && selection.length === 2) {
    byId("compare-help").textContent = "Two sections are selected. Deselect one to compare another.";
    announce(byId("compare-help").textContent);
    return;
  }
  selection = selected ? selection.filter(item => item !== crn) : [...selection, crn];
  byId("compare-help").textContent = "Select up to two sections to compare side by side.";
  render();
  const rowButton = document.querySelector(`[data-compare="${crn}"]`);
  const heading = byId(selection.length ? "compare-heading" : "sections-heading");
  (rowButton ?? heading).focus();
  announce(`Section ${number} ${selected ? "removed from" : "added to"} comparison. ${selection.length} selected.`);
}

for (const [key, instructor] of Object.entries(instructors)) {
  byId("instructor").add(new Option(instructor.name, key));
}

for (const filter of [byId("instructor"), byId("fit-only")]) {
  filter.addEventListener("change", () => {
    renderSections();
    renderPlan();
    announce(byId("results").textContent);
  });
}

byId("sections").addEventListener("click", event => {
  const button = event.target.closest("[data-compare]");
  if (button) toggleCompare(button.dataset.compare);
});

byId("jump-compare").addEventListener("click", () => byId("compare-heading").focus());
byId("clear-compare").addEventListener("click", () => {
  selection = [];
  byId("compare-help").textContent = "Select up to two sections to compare side by side.";
  render();
  byId("sections-heading").focus();
  announce("Comparison cleared.");
});

byId("comparison").addEventListener("click", event => {
  const removeButton = event.target.closest("[data-uncompare]");
  if (removeButton) {
    toggleCompare(removeButton.dataset.uncompare);
    return;
  }
  const button = event.target.closest("[data-add]");
  const section = sectionFor(button?.dataset.add);
  if (!section || blockers(section).length || section.crn === plannedCrn) return;
  const replacing = Boolean(plannedCrn);
  const saved = writePlan(section.crn);
  render();
  byId("plan-heading").focus();
  announce(`Section ${section.number} ${replacing ? "replaced the previous section in" : "added to"} your plan. ${saved ? "Saved on this device." : "Browser storage is unavailable."}`);
});

byId("planned").addEventListener("click", event => {
  if (event.target.id !== "remove-section") return;
  writePlan(null);
  render();
  byId("sections-heading").focus();
  announce("CSCE 221 removed from your plan.");
});

byId("reset").addEventListener("click", () => {
  writePlan(null);
  selection = [];
  byId("instructor").value = "";
  byId("fit-only").checked = false;
  byId("compare-help").textContent = "Select up to two sections to compare side by side.";
  render();
  byId("sections-heading").focus();
  announce("Study session reset.");
});

render();
