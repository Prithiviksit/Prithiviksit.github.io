import { activateSession, submit, finish, isReady } from "./logic.js";
import {
  createProgressStore,
  emptyProgress,
  reconcileContent,
} from "./progress.js";
import { createContentLoader, validateManifest } from "./content.js";
import { loadMath, renderMath } from "./math.js";
import { pwa, webRuntime } from "./pwa.js";

const app = document.querySelector("#app");
const dialog = document.querySelector("#dialog");
const announce = (message) => {
  document.querySelector("#announcer").textContent = message;
};
const esc = (value) =>
  String(value).replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ],
  );
const paths = {
  coin: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="6" stroke-opacity=".55"/><path d="m9 15 6-6m-4 0h4v4"/>',
  path: '<path d="M5 19h4a4 4 0 0 0 0-8H8a3 3 0 0 1 0-6h9"/><path d="m14 2 3 3-3 3"/>',
  review: '<path d="M4 10a8 8 0 1 1 1 8M4 4v6h6"/><path d="M12 8v5l3 2"/>',
  trophy:
    '<path d="M8 3h8v7a4 4 0 0 1-8 0ZM8 5H4v3a4 4 0 0 0 4 4m8-7h4v3a4 4 0 0 1-4 4M12 14v6m-4 1h8"/>',
  book: '<path d="M12 5C8 2 4 3 3 4v15c4-2 7-1 9 1 2-2 5-3 9-1V4c-3-2-6-1-9 1Zm0 0v15"/>',
  settings:
    '<circle cx="12" cy="12" r="4"/><path d="M12 2v3m0 14v3M2 12h3m14 0h3M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2"/>',
  chart: '<path d="M4 20V4m0 16h17M8 15l4-5 4 2 5-8"/>',
  radar:
    '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4"/><path d="m12 12 7-7"/>',
  layers: '<path d="m12 3 10 5-10 5L2 8Zm-10 9 10 5 10-5M2 17l10 5 10-5"/>',
  bolt: '<path d="m13 2-9 12h7l-1 8 10-13h-8Z"/>',
  heart:
    '<path d="M20.8 4.6a5.4 5.4 0 0 0-7.6 0L12 5.8l-1.2-1.2a5.4 5.4 0 0 0-7.6 7.6L12 21l8.8-8.8a5.4 5.4 0 0 0 0-7.6Z"/>',
  check: '<path d="m5 12 4 4L19 6"/>',
  lock: '<rect x="5" y="10" width="14" height="11" rx="3"/><path d="M8 10V6a4 4 0 0 1 8 0v4m-4 4v3"/>',
  arrow: '<path d="M4 12h16m-6-6 6 6-6 6"/>',
  close: '<path d="m6 6 12 12M6 18 18 6"/>',
  up: '<path d="m6 15 6-6 6 6"/>',
  down: '<path d="m6 9 6 6 6-6"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 6v6l4 2"/>',
  sparkle: '<path d="m12 2 3 7 7 3-7 3-3 7-3-7-7-3 7-3Z"/>',
  shield:
    '<path d="m12 2 8 4v6c0 5-8 10-8 10S4 17 4 12V6Z"/><path d="m8 12 3 3 5-6"/>',
};
const icon = (name, className = "") =>
  `<svg class="icon ${className}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[name] || paths.book}</svg>`;
let course,
  lessons,
  questions,
  progress,
  view = "learn",
  selectedPair = null,
  storageError = "",
  loadError = false,
  store,
  content,
  loadRequest = 0,
  loadingLesson = false;

function math(root = app) {
  renderMath(root);
}

function persist() {
  try {
    store.save(progress);
    storageError = "";
  } catch {
    storageError =
      "Progress could not be saved. Check browser storage before closing this page.";
    announce(storageError);
  }
  const savedLabel = document.querySelector(".saved-label");
  if (savedLabel)
    savedLabel.innerHTML = `<i></i> ${storageError ? "Not saved yet" : "Saved on this device"}`;
  const notice = document.querySelector("#storage-notice");
  if (notice) {
    notice.hidden = !storageError;
    notice.textContent = storageError;
  }
}

const completed = () =>
  lessons.filter((l) => progress.lessons[l.id]?.completed).length;
const unfinished = (id) =>
  progress.active?.lessonId === id && progress.active.mode === "lesson"
    ? progress.active
    : progress.paused[`lesson:${id}`];
const nextLesson = () =>
  lessons.find((l) => !progress.lessons[l.id]?.completed) || lessons[0];
const button = (action, label, cls = "button secondary", extra = "") =>
  `<button class="${cls}" data-action="${action}" ${extra}>${label}</button>`;

function nav() {
  return `<nav class="navigation" aria-label="Practice navigation">${[
    ["learn", "path", "Learn"],
    ["review", "review", "Review"],
    ["progress", "trophy", "Progress"],
  ]
    .map(
      ([id, i, label]) =>
        `<button data-action="nav" data-view="${id}" class="nav-link ${view === id ? "active" : ""}" ${view === id ? 'aria-current="page"' : ""}>${icon(i)}<span>${label}</span>${id === "review" && progress.review.length ? `<small>${progress.review.length}</small>` : ""}</button>`,
    )
    .join("")}</nav>`;
}

function shell(content) {
  app.innerHTML = `<aside class="sidebar"><a class="brand" href="./" aria-label="Finpath home"><img src="assets/mark.svg" alt="" width="38" height="38">finpath<span class="brand-dot">.</span></a><div class="sidebar-caption">A LITTLE PRACTICE. A LOT OF POSSIBILITY.</div>${nav()}<div class="sidebar-bottom"><div class="course-label">YOUR CLASSROOM</div><strong>Corporate Finance</strong><span>From concepts to confidence.</span><button class="text-button" data-action="notes">${icon("book")} Field notes</button>${webRuntime ? button("app-options", "Install & offline", "text-button") : ""}<button class="text-button" data-action="settings">${icon("settings")} Settings</button><a class="back-site" href="../">← Academic website</a></div></aside><div class="workspace"><header class="topbar"><div class="mobile-brand"><img src="assets/mark.svg" alt="" width="28" height="28">finpath.</div><div class="breadcrumb">Corporate Finance <span>/</span> <strong>Practice</strong></div><div class="top-meta"><span class="saved-label"><i></i> Saved on this device</span><span class="xp-chip">${icon("coin")} ${progress.xp} <small>XP</small></span><button class="avatar" aria-label="Open settings" data-action="settings">CF</button></div></header><div id="storage-notice" class="storage-notice" role="alert" ${storageError ? "" : "hidden"}>${esc(storageError)}</div><main id="main" tabindex="-1">${content}</main><footer class="site-footer">Small steps. Stronger intuition.<span>Corporate Finance · ${esc(course.topic)}</span></footer></div><div class="mobile-nav">${nav()}</div>`;
  math();
}

function illustration() {
  return `<svg class="hero-art" viewBox="0 0 300 230" aria-hidden="true"><defs><linearGradient id="coin" x2=".8" y2="1"><stop stop-color="#c4b5fd"/><stop offset="1" stop-color="#7c3aed"/></linearGradient><linearGradient id="glass"><stop stop-color="#a78bfa" stop-opacity=".25"/><stop offset="1" stop-color="#a78bfa" stop-opacity=".03"/></linearGradient></defs><ellipse cx="161" cy="119" rx="118" ry="78" fill="none" stroke="#a78bfa" stroke-opacity=".2" stroke-dasharray="4 7" transform="rotate(-24 161 119)"/><path d="M37 170h230" stroke="#a78bfa" stroke-opacity=".12"/><rect x="66" y="112" width="37" height="58" rx="9" fill="url(#glass)" stroke="#a78bfa" stroke-opacity=".3"/><rect x="121" y="78" width="37" height="92" rx="9" fill="url(#glass)" stroke="#a78bfa" stroke-opacity=".5"/><rect x="176" y="38" width="37" height="132" rx="9" fill="url(#glass)" stroke="#a78bfa" stroke-opacity=".7"/><path d="m47 120 47-36 39 17 56-63 43 9" fill="none" stroke="#c4b5fd" stroke-width="3" stroke-linecap="round"/><circle cx="230" cy="46" r="5" fill="#c4b5fd"/><g transform="translate(179 128) rotate(-12)"><rect x="-32" y="-32" width="74" height="74" rx="23" fill="#4c1d95"/><rect x="-34" y="-39" width="74" height="74" rx="23" fill="url(#coin)" stroke="#c4b5fd"/><path d="m-13 9 30-23m-17 0h17V3" fill="none" stroke="white" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></g><circle cx="61" cy="57" r="17" fill="#f59e0b" fill-opacity=".12" stroke="#fbbf24" stroke-opacity=".5"/><path d="m61 48 2 7 7 2-7 2-2 7-2-7-7-2 7-2Z" fill="#fbbf24"/><path d="m258 119 2 5 5 2-5 2-2 5-2-5-5-2 5-2Z" fill="#a78bfa"/></svg>`;
}

function momentum() {
  const total = lessons.reduce((sum, l) => sum + l.questions.length, 0);
  const mastered = [...questions.keys()].filter(
    (id) => progress.questions[id]?.correct > 0,
  ).length;
  return `<aside class="right-column"><section class="panel momentum"><div class="eyebrow">YOUR MOMENTUM ${icon("coin")}</div><div class="ring" style="--percent:${(100 * completed()) / lessons.length}"><div><strong>${completed()}<span>/${lessons.length}</span></strong><small>lessons complete</small></div></div><div class="stat-pair"><div><strong class="amber">${progress.xp}</strong><span>Total XP</span></div><div><strong>${mastered}<small>/${total}</small></strong><span>Practiced correctly</span></div></div></section><section class="panel daily-note"><div class="note-icon">${icon("book")}</div><div class="eyebrow">A THOUGHT TO KEEP</div><h3>Risk is about<br>the company it keeps.</h3><p>An asset’s role in your portfolio matters as much as its risk on its own.</p><button class="text-button violet" data-action="notes">Open field notes ${icon("arrow")}</button></section><section class="gentle-note">${icon("heart")}<p>Room to make mistakes.<br><span>Retry freely. Keep your progress.</span></p></section></aside>`;
}

function marketPath(pathLessons) {
  const points = pathLessons.map((lesson, i) => {
    const t = pathLessons.length === 1 ? 0.5 : i / (pathLessons.length - 1);
    return {
      lesson,
      x: 48 + 504 * t,
      y:
        155 -
        120 * t +
        (i > 0 && i < pathLessons.length - 1 ? (i % 2 ? -28 : 28) : 0),
    };
  });
  const line = points.map((p) => `${p.x},${p.y}`).join(" ");
  return `<section class="market-path" aria-label="Choose any lesson"><div class="market-caption"><span>${icon("chart")} YOUR LEARNING PORTFOLIO</span><small>Start anywhere</small></div><div class="market-scroll" tabindex="0" role="region" aria-label="Lecture map. Scroll horizontally to explore all topics."><div class="market-chart" style="min-width:${Math.max(540, pathLessons.length * 110)}px"><svg viewBox="0 0 600 200" preserveAspectRatio="none" aria-hidden="true"><path d="M0 45H600M0 105H600M0 165H600" stroke="currentColor" opacity=".12"/><polygon points="${points[0].x},195 ${line} ${points.at(-1).x},195" fill="#7c3aed" opacity=".08"/><polyline points="${line}" fill="none" stroke="#a78bfa" stroke-width="2.5" stroke-linejoin="round" vector-effect="non-scaling-stroke"/></svg>${points.map(({ lesson, x, y }, i) => `<button class="market-node ${progress.lessons[lesson.id]?.completed ? "complete" : ""}" data-label="${esc(lesson.title)}" style="left:${x / 6}%;top:${y / 2}%" data-action="start" data-id="${lesson.id}" aria-label="${esc(lesson.title)}, ${unfinished(lesson.id) ? "resume" : "start"} lesson">${progress.lessons[lesson.id]?.completed ? icon("check") : lesson.id.match(/^lec(\d+)/)[1]}</button>`).join("")}</div></div><p>Growth has its ups and downs. Keep investing in yourself.</p></section>`;
}

function lessonStop(l, i, next, exam = false) {
  const done = progress.lessons[l.id];
  const saved = unfinished(l.id);
  const current = !done && l.id === next.id;
  return `<div class="lesson-stop ${exam ? "prep-stop" : i % 2 ? "offset" : ""} ${current ? "current" : done ? "complete" : "available"}"><button class="lesson-node" data-action="start" data-id="${esc(l.id)}" aria-label="${esc(l.title)}${saved ? ", resume lesson" : done ? ", completed, best " + done.best + "%" : ", start lesson"}">${icon(saved ? "review" : done ? "check" : l.icon)}</button><div class="lesson-copy">${current ? '<span class="start-label">SUGGESTED NEXT</span>' : ""}<h3>${esc(l.title)}</h3><p>${esc(l.description)}</p><span class="lesson-meta">${saved ? `${icon("review")} Resume · question ${saved.index + 1} of ${saved.cards.length}` : done ? `${icon("check")} ${done.best}% best · practice again` : `${icon("clock")} About ${l.minutes} min · ${l.questions.length} questions`}</span></div>${current && !exam ? button("start", icon("arrow"), "node-go", `data-id="${esc(l.id)}" aria-label="Start ${esc(l.title)}"`) : ""}</div>`;
}

function home() {
  const next = nextLesson();
  const active = progress.active;
  const prepUnits = course.units.filter((unit) => unit.kind === "exam-prep");
  const lectureUnits = course.units.filter((unit) => unit.kind === "lecture");
  const lectureLessons = lectureUnits.flatMap((unit) => unit.lessons);
  const lectureComplete = lectureLessons.filter(
    (l) => progress.lessons[l.id]?.completed,
  ).length;
  const examSection = prepUnits.map((prep) => {
    const prepComplete = prep.lessons.filter((l) => progress.lessons[l.id]?.completed).length;
    return `<section class="exam-prep" data-unit="${esc(prep.id)}" aria-labelledby="${esc(prep.id)}-title"><div class="section-heading"><div><div class="eyebrow">FOCUS YOUR PREPARATION</div><h2 id="${esc(prep.id)}-title">${esc(prep.title)}</h2></div><span class="section-count">${prepComplete} of ${prep.lessons.length} sets</span></div><p class="prep-intro">${esc(prep.description)}</p><aside class="exam-scope" aria-label="Exam scope"><strong>About exam coverage</strong><p>${esc(prep.notice)}</p></aside><div class="prep-sets">${prep.lessons.map((l, i) => lessonStop(l, i, next, true)).join("")}</div></section>`;
  }).join("");
  const path = lectureUnits
    .map(
      (unit, i) =>
        `<section class="unit"><div class="unit-heading"><span class="unit-number">${String(i + 1).padStart(2, "0")}</span><div><h2>${esc(unit.title)}</h2><p>${esc(unit.description)}</p></div></div><div class="lesson-path">${unit.lessons.map((l) => lessonStop(l, i, next)).join("")}</div></section>`,
    )
    .join("");
  shell(
    `<section class="hero"><div class="hero-copy"><div class="eyebrow"><span class="tiny-line"></span> THE PRACTICE LAB</div><h1>Small steps.<br><span>Sharper instincts.</span></h1><p>Prepare for the exam or explore your lecture topics.<br>Build confidence, one short session at a time.</p><button data-action="${active ? "resume" : "start"}" data-id="${esc(next.id)}" class="button primary">${active ? "Resume lesson" : completed() === lessons.length ? "Practice again" : "Let’s practice"} ${icon("arrow")}</button><span class="hero-time">${icon("clock")} 3–5 minutes · Start anywhere</span></div>${illustration()}</section><div class="learning-grid"><div>${examSection}<section aria-labelledby="lecture-practice-title"><div class="section-heading"><div><div class="eyebrow">EXPLORE YOUR LECTURES</div><h2 id="lecture-practice-title">Lecture practice</h2></div><span class="section-count">${lectureComplete} of ${lectureLessons.length} complete</span></div><div class="course-progress" role="progressbar" aria-label="Lecture completion" aria-valuenow="${lectureComplete}" aria-valuemin="0" aria-valuemax="${lectureLessons.length}"><span style="width:${(100 * lectureComplete) / lectureLessons.length}%"></span></div>${marketPath(lectureLessons)}${path}</section><div class="path-finish">${icon("trophy")}<span>${completed() === lessons.length ? "Path complete. Keep your intuition sharp with review." : "A stronger financial instinct starts here."}</span></div></div>${momentum()}</div>`,
  );
}

function reviewPage() {
  const ids = progress.review;
  const saved =
    progress.active?.mode === "review" || progress.paused["review:review"];
  shell(
    `<div class="page-heading"><div class="eyebrow">MAKE IT STICK</div><h1>A second look.</h1><p>Small mistakes are useful clues. Revisit them at your own pace.</p></div><section class="panel review-panel"><div class="large-symbol">${icon(ids.length ? "review" : "check")}</div><h2>${ids.length ? `${ids.length} question${ids.length > 1 ? "s" : ""} to revisit` : "A clear review queue"}</h2><p>${saved ? "Your unfinished review is saved. Pick up exactly where you left off." : ids.length ? "Each correct answer clears a question from your queue. Your lesson progress stays with you." : "Missed questions will appear here. Start a lesson and let curiosity lead."}</p>${button(saved || ids.length ? "start-review" : "nav", (saved ? "Resume review " : ids.length ? "Start review " : "Back to learning ") + icon("arrow"), "button primary", 'data-view="learn"')}</section>${ids.length ? `<div class="review-list">${ids.map((id) => `<div>${icon("review")}<span>${esc(questions.get(id).topic)}</span></div>`).join("")}</div>` : ""}`,
  );
}

function progressPage() {
  shell(
    `<div class="page-heading"><div class="eyebrow">SEE HOW FAR YOU’VE COME</div><h1>Progress, earned.</h1><p>Every question is another rep for your financial intuition.</p></div><div class="progress-summary"><section class="panel"><span class="amber">${icon("coin")}</span><strong>${progress.xp}</strong><p>Total XP earned</p></section><section class="panel"><span class="violet">${icon("trophy")}</span><strong>${completed()} / ${lessons.length}</strong><p>Lessons completed</p></section><section class="panel"><span class="mint">${icon("review")}</span><strong>${progress.review.length}</strong><p>Questions to revisit</p></section></div>${Object.keys(progress.lessons).some((id) => !lessons.some((l) => l.id === id)) || progress.archivedContent?.sessions.length || progress.archivedContent?.review.length ? '<p class="muted">The practice topics have been updated. Earlier XP, scores, answers, and saved attempts are preserved in your progress export. The new topics have their own completion records.</p>' : ""}<div class="section-heading"><h2>Your lesson record</h2><span class="muted">Best first-pass scores</span></div>${lessons
      .map((l, i) => {
        const record = progress.lessons[l.id];
        return `<section class="record panel"><div class="record-icon">${icon(l.icon)}</div><div><h3>${esc(l.title)}</h3><p>${record ? `${record.attempts} attempt${record.attempts > 1 ? "s" : ""} · ${record.best === 100 ? "Full marks" : record.best >= 80 ? "Strong foundation" : "Keep building"}` : "Your progress starts with a first try."}</p></div><strong>${record ? record.best + "%" : "—"}</strong>${button("start", unfinished(l.id) ? "Resume" : record ? "Practice" : "Start", "button secondary small", `data-id="${l.id}"`)}</section>`;
      })
      .join("")}`,
  );
}

function render() {
  if (view === "lesson") renderLesson();
  else if (view === "review") reviewPage();
  else if (view === "progress") progressPage();
  else home();
}

function goHome(target = "learn") {
  view = target;
  render();
  window.scrollTo(0, 0);
  document.querySelector("#main")?.focus({ preventScroll: true });
}

async function start(id, mode = "lesson") {
  const metadata =
    mode === "review"
      ? { id: "review", title: "A second look" }
      : lessons.find((l) => l.id === id);
  if (!metadata) return;
  const key = `${mode}:${id}`;
  const saved =
    progress.active?.mode === mode && progress.active.lessonId === id
      ? progress.active
      : progress.paused[key];
  const ids = saved
    ? saved.cards.map((c) => c.id)
    : mode === "review"
      ? progress.review.slice(0, 5)
      : metadata.questions.map((q) => q.id);
  if (!ids.length) return;
  const request = ++loadRequest;
  loadingLesson = true;
  openDialog(
    "Getting your lesson ready",
    "<p>Loading this short practice session…</p>",
  );
  try {
    const [items] = await Promise.all([content.questions(ids), loadMath()]);
    if (request !== loadRequest) return;
    for (const q of items) questions.set(q.id, q);
    const previous = progress.active;
    activateSession(progress, metadata, items, mode);
    selectedPair = null;
    if (progress.active !== previous) persist();
    loadingLesson = false;
    dialog.close();
    view = "lesson";
    render();
    window.scrollTo(0, 0);
    document.querySelector("#question-title")?.focus();
  } catch (error) {
    if (request !== loadRequest) return;
    loadingLesson = false;
    openDialog(
      "This lesson could not load",
      `<p>Your progress is safe. Reconnect to download a lesson you have not opened on this device, then try again.</p><p class="small">${esc(error.message)}</p>${button("start", "Try again", "button primary", `data-id="${esc(id)}" data-mode="${mode}"`)}${button("close-dialog", "Back to the path", "button secondary")}`,
    );
  }
}

function current() {
  const session = progress.active;
  const card = session.cards[session.index];
  return { session, card, q: questions.get(card.id) };
}

function answerLabel(q) {
  if (q.type === "multiple-choice")
    return q.options.find((o) => o.id === q.answer).text;
  if (q.type === "true-false") return q.answer ? "True" : "False";
  if (q.type === "numerical") return `${q.answer} ${q.unit}`;
  if (q.type === "sequence")
    return q.answer
      .map(
        (id, i) => `${i + 1}. ${q.items.find((item) => item.id === id).text}`,
      )
      .join(" → ");
  return q.pairs.map((p) => `${p.left}: ${p.right}`).join(" • ");
}

function answers(q, card) {
  const checked = !!card.feedback;
  if (q.type === "multiple-choice" || q.type === "true-false")
    return `<div class="options ${q.type === "true-false" ? "binary" : ""}" role="group" aria-label="Answer choices">${card.order
      .map((id, i) => {
        const chosen = card.draft === id;
        const right = checked && id === q.answer;
        const wrong = checked && chosen && !right;
        return `<button class="option ${chosen ? "selected" : ""} ${right ? "correct" : ""} ${wrong ? "incorrect" : ""}" data-action="choose" data-index="${i}" aria-pressed="${chosen}" ${checked ? "disabled" : ""}><span class="key">${i + 1}</span><span>${esc(q.type === "true-false" ? (id ? "True" : "False") : q.options.find((o) => o.id === id).text)}</span>${right ? icon("check") : wrong ? icon("close") : ""}<span class="sr-only">${right ? "Correct answer" : wrong ? "Incorrect answer" : ""}</span></button>`;
      })
      .join("")}</div>`;
  if (q.type === "numerical")
    return `<label class="number-label" for="number-answer">Your answer <span>in ${esc(q.unit)}</span></label><div class="number-wrap ${checked ? (card.feedback.correct ? "correct" : "incorrect") : ""}"><input id="number-answer" type="text" inputmode="decimal" autocomplete="off" placeholder="Type a number" value="${esc(card.draft ?? "")}" ${checked ? "disabled" : ""} aria-describedby="number-help"><span>${q.unit === "percentage points" ? "pp" : esc(q.unit)}</span><button class="sign-toggle" data-action="toggle-sign" aria-label="Toggle positive or negative" ${checked ? "disabled" : ""}>±</button></div><p class="input-help" id="number-help">${q.unit === "%" ? "Enter 8 for 8%. Use ± for a negative return." : q.unit === "percentage points" ? "Enter the difference in percentage points, for example 6." : `Enter a number in ${esc(q.unit)}. Use ± to change its sign.`}</p>`;
  if (q.type === "sequence")
    return `<ol class="sequence">${card.draft.map((id, i) => `<li class="${checked ? (id === q.answer[i] ? "correct" : "incorrect") : ""}"><span class="key">${checked ? icon(id === q.answer[i] ? "check" : "close") : i + 1}</span><span>${esc(q.items.find((item) => item.id === id).text)}${checked ? `<span class="sr-only">${id === q.answer[i] ? "Correct position" : "Incorrect position"}</span>` : ""}</span><div class="move-buttons"><button class="icon-button" data-action="move" data-index="${i}" data-step="-1" aria-label="Move ${esc(q.items.find((item) => item.id === id).text)} up" ${checked || i === 0 ? "disabled" : ""}>${icon("up")}</button><button class="icon-button" data-action="move" data-index="${i}" data-step="1" aria-label="Move ${esc(q.items.find((item) => item.id === id).text)} down" ${checked || i === card.draft.length - 1 ? "disabled" : ""}>${icon("down")}</button></div></li>`).join("")}</ol>`;
  return `<p class="input-help">Tap a concept, then its match. Paired tiles share a number. Select again to change.</p><div class="matching"><div>${q.pairs.map((p, i) => `<button class="match-tile ${selectedPair === p.id ? "selected" : ""} ${card.draft[p.id] ? "paired" : ""} ${checked ? (card.draft[p.id] === p.id ? "correct" : "incorrect") : ""}" data-action="pair-left" data-id="${p.id}" aria-pressed="${selectedPair === p.id}" ${checked ? "disabled" : ""}><span class="pair-tag">${i + 1}</span>${esc(p.left)}${checked ? `<small>${card.draft[p.id] === p.id ? "✓ Correct pair" : "× Revisit this pair"}</small>` : ""}</button>`).join("")}</div><div>${card.order
    .map((id) => {
      const pair = q.pairs.find((p) => p.id === id);
      const left = Object.keys(card.draft).find(
        (key) => card.draft[key] === id,
      );
      return `<button class="match-tile ${left ? "paired" : ""} ${checked ? (left === id ? "correct" : "incorrect") : ""}" data-action="pair-right" data-id="${id}" ${checked ? "disabled" : ""}><span class="pair-tag">${left ? q.pairs.findIndex((p) => p.id === left) + 1 : "·"}</span>${esc(pair.right)}</button>`;
    })
    .join("")}</div></div>`;
}

function renderLesson() {
  if (!progress.active) return goHome();
  const { session: s, card, q } = current();
  const checked = !!card.feedback;
  const typeLabels = {
    "multiple-choice": "Choose the best answer",
    "true-false": "True or false?",
    numerical: "Work the numbers",
    matching: "Connect the ideas",
    sequence: "Put it in order",
  };
  app.innerHTML = `<div class="lesson-screen"><header class="lesson-top"><button class="icon-button exit" data-action="exit" aria-label="Save and exit lesson">${icon("close")}</button><div class="lesson-progress-wrap"><div class="lesson-top-title"><span>${esc(s.title)}</span><span>${s.index + 1} / ${s.cards.length}</span></div><div class="lesson-progress" role="progressbar" aria-label="Lesson progress" aria-valuenow="${s.index + (checked ? 1 : 0)}" aria-valuemin="0" aria-valuemax="${s.cards.length}"><span style="width:${(100 * (s.index + (checked ? 1 : 0))) / s.cards.length}%"></span></div></div><span class="heart-count" aria-label="${s.hearts} hearts remaining">${icon("heart")} ${s.hearts}</span><span class="xp-chip">${icon("coin")} ${s.xp}<small> XP</small></span></header><div id="storage-notice" class="storage-notice" role="alert" ${storageError ? "" : "hidden"}>${esc(storageError)}</div><main id="main" class="exercise"><div class="exercise-kicker"><span>${card.review ? icon("review") + " SECOND LOOK" : esc(q.topic)}</span><span>${icon("book")} ${esc(s.title)}</span></div>${s.hearts === 0 ? '<div class="practice-mode">Practice mode · Keep going at your own pace. Your XP is safe.</div>' : ""}<div class="question-type">${typeLabels[q.type]}</div><h1 id="question-title" tabindex="-1">${esc(q.prompt)}</h1>${q.context ? `<p class="question-context">${esc(q.context)}</p>` : ""}${q.table ? `<div class="case-table" tabindex="0" role="region" aria-label="Question scenario table"><table><caption class="sr-only">Question scenario</caption><thead><tr>${q.table.headers.map((h) => `<th scope="col">${esc(h)}</th>`).join("")}</tr></thead><tbody>${q.table.rows.map((row) => `<tr>${row.map((cell, i) => (i === 0 ? `<th scope="row">${esc(cell)}</th>` : `<td>${esc(cell)}</td>`)).join("")}</tr>`).join("")}</tbody></table></div>` : ""}${answers(q, card)}</main><footer class="exercise-footer ${checked ? (card.feedback.correct ? "success-footer" : "error-footer") : ""}"><div class="footer-inner">${checked ? `<div class="feedback" role="status"><span class="feedback-symbol">${icon(card.feedback.correct ? "check" : "review")}</span><div><h2>${card.feedback.correct ? ["Nicely reasoned.", "You’ve got it.", "That’s the idea."][s.index % 3] : "A useful one to revisit."}</h2><p>${esc(q.explanation)}</p>${!card.feedback.correct ? `<div class="correct-answer"><strong>Correct answer:</strong> ${esc(answerLabel(q))}</div>` : ""}<span class="reward">${card.feedback.xp ? `${icon("coin")} +${card.feedback.xp} XP${s.combo > 1 ? ` · ${s.combo} in a row` : ""}` : "Saved for review · Mistakes are part of learning"}</span></div></div><div class="feedback-actions">${button("why", "Why? " + icon("book"), "button secondary")}${button("continue", "Continue " + icon("arrow"), "button primary", 'id="continue-button"')}</div>` : `<span class="keyboard-hint">${q.type === "multiple-choice" || q.type === "true-false" ? "Number keys to choose · " : ""}<kbd>Enter</kbd> to check</span>${button("check", "Check answer", "button primary", 'id="check-button" ' + (isReady(q, card.draft) ? "" : "disabled"))}`}</div></footer></div>`;
  math();
}

function showResult(result) {
  view = "complete";
  shell(
    `<section class="completion"><div class="celebration" aria-hidden="true"><i></i><i></i><i></i><i></i><div class="achievement">${icon("trophy")}</div></div><div class="eyebrow">${result.mode === "review" ? "REVIEW COMPLETE" : "LESSON COMPLETE"}</div><h1>One step sharper.</h1><p>${esc(result.title)} is in the books.<br>${result.score === 100 ? "Careful thinking looks good on you." : "Keep the insight. Come back to the tricky parts."}</p><div class="result-stats"><div><span>Total earned</span><strong class="amber">${icon("coin")} ${result.xp} XP</strong></div><div><span>First-pass accuracy</span><strong>${result.score}%</strong></div></div>${progress.review.length ? `<p>${progress.review.length} question${progress.review.length > 1 ? "s" : ""} waiting in your review queue.</p>` : ""}<div class="completion-actions">${button("nav", "Back to the path " + icon("arrow"), "button primary", 'data-view="learn"')}${progress.review.length ? button("start-review", "Review missed questions", "button secondary") : ""}</div><p class="small muted">Pick any lesson next, or revisit a favorite.</p></section>`,
  );
  document.querySelector("#main")?.focus();
}

function openDialog(title, content, kind = "") {
  dialog.className = kind;
  dialog.innerHTML = `<div class="dialog-top"><span class="dialog-brand">${icon(kind === "explanation-dialog" ? "book" : "settings")}</span><button class="icon-button" data-action="close-dialog" aria-label="Close dialog">${icon("close")}</button></div><h2 id="dialog-title">${esc(title)}</h2>${content}`;
  math(dialog);
  if (!dialog.open) dialog.showModal();
}

function showWhy() {
  const { q, card } = current();
  if (!card.feedback) return;
  openDialog(
    "Let’s unpack it.",
    `<div class="eyebrow">${esc(q.topic)}</div><p class="explain-question">${esc(q.prompt)}</p><h3>The intuition</h3><p>${esc(q.detail)}</p><div class="misconception"><h3>A common trap</h3><p>${esc(q.misconception)}</p></div><details class="source-note"><summary>Related reading</summary><p>Lecture ${esc(q.source.lecture)} · ${q.source.chapters.length === 1 ? "Chapter" : "Chapters"} ${q.source.chapters.map(esc).join(", ")}</p></details>${button("close-dialog", "Got it " + icon("check"), "button primary")}`,
    "explanation-dialog",
  );
}

function notes() {
  openDialog(
    "Your field notes",
    `<p>Exam prep uses the homework and Mock Quiz 2A/2B concepts and formulas. Lecture practice goes further; not every lecture question or topic will be on the exam.</p><dl class="field-notes"><dt>Exam formulas</dt><dd>Market risk premium: \\(E[R_M]-r_f\\). CAPM: \\(r_E=r_f+\\beta(E[R_M]-r_f)\\). MM II without taxes: \\(r_E=r_U+(D/E)(r_U-r_D)\\). After-tax WACC: \\((E/V)r_E+(D/V)r_D(1-T_C)\\). For permanent debt with usable deductions and tax-shield risk equal to debt risk: \\(PV(\\text{tax shield})=T_C D\\).</dd></dl><dl class="field-notes"><dt>Lecture 15 · Capital markets</dt><dd>Market orders prioritize execution; limit orders protect price. Geometric averages measure compounded growth. Volatility counts dispersion on both sides of the mean.</dd><dt>Lecture 16 · Market efficiency</dt><dd>Weak, semi-strong, and strong efficiency describe different information sets. Arbitrage matches certain payoffs, but funding and trading constraints can limit correction. YES plus NO is worth the present value of their guaranteed combined payoff.</dd><dt>Lecture 17 · Risk & diversification</dt><dd>Independent surprises can cancel; common exposure remains. More holdings alone do not ensure diversification. Systematic exposure, rather than total volatility, determines the risk premium in this benchmark.</dd><dt>Lecture 18 · CAPM & cost of equity</dt><dd>Required return = risk-free rate + beta × market risk premium. Alpha compares expected return with this benchmark. Choose a project’s hurdle rate using its own risk.</dd><dt>Lecture 19 · Capital structure &amp; leverage</dt><dd>In perfect markets without taxes, financing divides value without creating it. More leverage raises the required equity return; WACC stays equal to the asset return. Delevering beta removes financing risk. Higher EPS alone does not establish value creation.</dd><dt>Lecture 20 · Debt, taxes &amp; firm value</dt><dd>Deductible interest creates an annual tax shield. For permanent debt under the stated assumptions, its present value is the tax rate times debt. Use market-value weights and after-tax debt cost in WACC. A credible buyback announcement prices the tax benefit before shares are repurchased; distress costs and unusable deductions can limit that benefit.</dd></dl>${button("close-dialog", "Back to practice", "button primary")}`,
  );
}

function appOptions() {
  openDialog(
    "A little practice, anywhere.",
    `<div class="pwa-intro"><img src="assets/icons/icon-192.png" width="68" height="68" alt="Finpath app icon"><div><h3>Finpath, in your pocket.</h3><p>Add it to your home screen. Keep a few minutes of learning within reach.</p></div></div><section class="pwa-section"><h3 id="pwa-install-heading">Make yourself at home</h3><button id="pwa-install-button" data-action="install-app" class="button primary" hidden>Install Finpath ${icon("arrow")}</button><div id="pwa-install-help"><p id="pwa-ios-help"><strong>iPhone or iPad:</strong> Open in Safari, tap Share, then Add to Home Screen. If shown, leave Open as Web App on.</p><p id="pwa-android-help"><strong>Android:</strong> In Chrome, open the menu and tap Install app or Add to Home screen.</p></div><p id="pwa-installed" hidden>Finpath is ready on your home screen.</p></section><section class="pwa-section"><h3>Keep learning offline</h3><p>Save all ${lessons.length} lessons and their explanations in one small download. Your answers stay on this device.</p><p id="pwa-status" class="pwa-status" role="status" aria-live="polite">Checking saved lessons…</p><button id="pwa-offline-button" data-action="save-offline" class="button secondary">Save all lessons offline ${icon("arrow")}</button></section><p id="pwa-update" class="pwa-update" hidden>A new version is ready. Close all Finpath windows and reopen when you’re ready. Your saved progress stays.</p>`,
    "pwa-dialog",
  );
  renderPwaStatus(pwa.getState());
  pwa.refresh();
}

function renderPwaStatus(state) {
  const status = document.querySelector("#pwa-status");
  if (!dialog.open || !status) return;
  document.querySelector("#pwa-install-button").hidden =
    !state.canInstall || state.installed;
  document.querySelector("#pwa-install-help").hidden = state.installed;
  document.querySelector("#pwa-ios-help").hidden = state.platform === "android";
  document.querySelector("#pwa-android-help").hidden = state.platform === "ios";
  document.querySelector("#pwa-installed").hidden = !state.installed;
  document.querySelector("#pwa-update").hidden = !state.update;
  status.textContent =
    state.message ||
    (state.offline?.ready
      ? "All lessons are ready offline on this device."
      : state.offline
        ? `Save every lesson, including math and explanations (${(state.offline.bytes / 1024 / 1024).toFixed(1)} MB).`
        : "Checking saved lessons…");
  const download = document.querySelector("#pwa-offline-button");
  download.disabled = state.downloading || !!state.offline?.ready;
  download.textContent = state.downloading
    ? "Saving…"
    : state.offline?.ready
      ? "Ready for offline practice"
      : "Save all lessons offline";
}
pwa.subscribe(renderPwaStatus);

function settings() {
  openDialog(
    "Your practice, your pace",
    `<p>Completed lessons, XP, answer history, and every unfinished lesson are saved automatically in this browser. No account is needed. Clearing browser data removes saved progress.</p>${webRuntime ? `<div class="setting-row"><div><h3>Take Finpath with you</h3><p>Install the app and save lessons for offline practice.</p></div>${button("app-options", "Open", "button secondary small")}</div>` : ""}${storageError ? `<p class="storage-notice">${esc(storageError)}</p>` : ""}<div class="setting-row"><div><h3>Save a copy</h3><p>Export progress as a JSON file for your records.</p></div>${button("export", "Export", "button secondary small")}</div><div class="setting-row"><div><h3>A fresh start</h3><p>Clear scores, XP, answer history, and all unfinished lessons.</p></div>${button("reset-step", "Reset progress", "button danger small")}</div>`,
  );
}

function checkAnswer() {
  const { q } = current();
  if (!submit(progress, q)) return;
  selectedPair = null;
  persist();
  renderLesson();
  const { card } = current();
  announce(
    `${card.feedback.correct ? "Correct." : "Not quite."} ${q.explanation}`,
  );
  document.querySelector("#continue-button").focus({ preventScroll: true });
  document
    .querySelector(".exercise-footer")
    .scrollIntoView({ behavior: "instant", block: "nearest" });
}

document.addEventListener("input", (event) => {
  if (event.target.id === "number-answer") {
    const { card, q } = current();
    card.draft = event.target.value;
    persist();
    document.querySelector("#check-button").disabled = !isReady(q, card.draft);
  }
});

document.addEventListener("click", (event) => {
  const el = event.target.closest("[data-action]");
  if (!el || el.disabled) return;
  const action = el.dataset.action;
  if (
    loadError &&
    ![
      "settings",
      "reset-step",
      "reset-confirm",
      "close-dialog",
      "export",
    ].includes(action)
  ) {
    settings();
    return;
  }
  if (action === "close-dialog") {
    if (loadingLesson) {
      loadRequest++;
      loadingLesson = false;
    }
    dialog.close();
    return;
  }
  if (action === "nav") {
    goHome(el.dataset.view);
    return;
  }
  if (action === "start") {
    start(el.dataset.id, el.dataset.mode || "lesson");
    return;
  }
  if (action === "start-review") {
    start("review", "review");
    return;
  }
  if (action === "resume") {
    if (progress.active) start(progress.active.lessonId, progress.active.mode);
    return;
  }
  if (action === "app-options") {
    appOptions();
    return;
  }
  if (action === "install-app") {
    pwa.install();
    return;
  }
  if (action === "save-offline") {
    pwa.download();
    return;
  }
  if (action === "settings") {
    settings();
    return;
  }
  if (action === "notes") {
    notes();
    return;
  }
  if (action === "reset-step") {
    openDialog(
      "Reset all progress?",
      `<p>This clears all completed lessons, scores, XP, the review queue, and your saved question in this browser. This cannot be undone.</p>${button("close-dialog", "Keep my progress", "button primary")}${button("reset-confirm", "Yes, reset everything", "button danger")}`,
    );
    return;
  }
  if (action === "reset-confirm") {
    try {
      progress = store.reset();
      storageError = "";
      loadError = false;
      dialog.close();
      goHome();
      announce("Progress reset.");
    } catch {
      storageError =
        "Browser storage is unavailable. Progress could not be reset.";
      settings();
    }
    return;
  }
  if (action === "export") {
    let raw;
    try {
      raw = loadError ? store.exportRaw() : JSON.stringify(progress, null, 2);
    } catch {
      raw = JSON.stringify(progress, null, 2);
    }
    const url = URL.createObjectURL(
      new Blob([raw], { type: "application/json" }),
    );
    const link = document.createElement("a");
    link.href = url;
    link.download = "finpath-progress.json";
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    return;
  }
  if (action === "exit") {
    persist();
    goHome();
    return;
  }
  if (action === "why") {
    showWhy();
    return;
  }
  if (action === "check") {
    checkAnswer();
    return;
  }
  if (action === "toggle-sign") {
    const { card } = current();
    if (card.feedback) return;
    const value = String(card.draft ?? "");
    card.draft = value.startsWith("-")
      ? value.slice(1)
      : "-" + value.replace(/^\+/, "");
    persist();
    renderLesson();
    document.querySelector("#number-answer").focus();
    return;
  }
  if (action === "continue") {
    const { session, card } = current();
    if (!card.feedback) return;
    if (session.index + 1 >= session.cards.length) {
      const result = finish(progress);
      persist();
      showResult(result);
    } else {
      session.index++;
      selectedPair = null;
      persist();
      renderLesson();
      document.querySelector("#question-title").focus({ preventScroll: true });
    }
    window.scrollTo(0, 0);
    return;
  }
  if (!["choose", "move", "pair-left", "pair-right"].includes(action)) return;
  const { card, q } = current();
  if (card.feedback) return;
  if (action === "choose") card.draft = card.order[Number(el.dataset.index)];
  if (action === "move") {
    const i = Number(el.dataset.index),
      j = i + Number(el.dataset.step);
    if (j < 0 || j >= card.draft.length) return;
    [card.draft[i], card.draft[j]] = [card.draft[j], card.draft[i]];
    announce(`Moved to position ${j + 1}.`);
  }
  if (action === "pair-left") selectedPair = el.dataset.id;
  if (action === "pair-right") {
    if (!selectedPair) {
      announce("Choose a concept on the left first.");
      return;
    }
    for (const key of Object.keys(card.draft))
      if (card.draft[key] === el.dataset.id) delete card.draft[key];
    card.draft[selectedPair] = el.dataset.id;
    announce(
      `Paired ${q.pairs.find((p) => p.id === selectedPair).left} with ${q.pairs.find((p) => p.id === el.dataset.id).right}.`,
    );
    selectedPair = null;
  }
  const focusAction =
    action === "move"
      ? `[data-action="move"][data-index="${Number(el.dataset.index) + Number(el.dataset.step)}"][data-step="${el.dataset.step}"]`
      : `[data-action="${action}"]${el.dataset.id ? `[data-id="${el.dataset.id}"]` : `[data-index="${el.dataset.index}"]`}`;
  persist();
  renderLesson();
  const target = document.querySelector(focusAction);
  if (target && !target.disabled) target.focus({ preventScroll: true });
  else if (action === "move")
    document
      .querySelector(
        `[data-action="move"][data-index="${Number(el.dataset.index) + Number(el.dataset.step)}"]:not(:disabled)`,
      )
      ?.focus({ preventScroll: true });
});

document.addEventListener("keydown", (event) => {
  if (
    dialog.open ||
    view !== "lesson" ||
    event.ctrlKey ||
    event.metaKey ||
    event.altKey ||
    event.repeat
  )
    return;
  const inInput = event.target.matches("input,textarea,select");
  const { q, card } = current();
  if (
    !inInput &&
    !card.feedback &&
    /^[1-5]$/.test(event.key) &&
    ["multiple-choice", "true-false"].includes(q.type)
  ) {
    event.preventDefault();
    document
      .querySelector(
        `[data-action="choose"][data-index="${Number(event.key) - 1}"]`,
      )
      ?.click();
  }
  if (event.key === "Enter") {
    if (
      event.target.closest(
        '[data-action="why"],[data-action="exit"],[data-action="move"],[data-action^="pair-"],[data-action="toggle-sign"]',
      )
    )
      return;
    event.preventDefault();
    document
      .querySelector(card.feedback ? "#continue-button" : "#check-button")
      ?.click();
  }
});

// The adapter owns storage events; the quiz engine is independent of persistence transport.
dialog.addEventListener("cancel", () => {
  if (loadingLesson) {
    loadRequest++;
    loadingLesson = false;
  }
});

async function init() {
  try {
    const base = new URL("../courses/corporate-finance/", import.meta.url);
    const response = await fetch(new URL("course.json", base));
    if (!response.ok)
      throw new Error(`Could not load the course index (${response.status}).`);
    course = await response.json();
    validateManifest(course);
    lessons = course.units.flatMap((unit) => unit.lessons);
    questions = new Map(
      lessons.flatMap((l) => l.questions).map((q) => [q.id, q]),
    );
    content = createContentLoader(course, base);
    try {
      store = createProgressStore();
      progress = store.load();
      if (reconcileContent(progress, lessons)) persist();
      store.subscribe(() => window.location.reload());
    } catch (error) {
      progress = emptyProgress();
      storageError = error.message;
      loadError = true;
      shell(
        `<section class="panel page-heading"><h1>Let’s check your saved progress.</h1><p>${esc(error.message)}</p>${button("settings", "Open settings", "button primary")}</section>`,
      );
      return;
    }
    view = "learn";
    render();
    if (progress.active)
      await start(progress.active.lessonId, progress.active.mode);
  } catch (error) {
    app.innerHTML = `<main id="main" class="loading"><h1>Practice could not load.</h1><p>${esc(error.message)}</p><p>Reconnect and reload. Contact the instructor if this persists.</p><a href="./">Reload practice</a></main>`;
    console.error(error);
  }
}

init();
