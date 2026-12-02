import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import {
  course,
  lessons as allLessons,
  lectureLessons as lessons,
  prepLessons,
  finalLessons,
} from "./validate.mjs";
import {
  createProgressStore,
  localStorageAdapter,
  emptyProgress,
  STORAGE_KEY,
  LEGACY_STORAGE_KEY,
  reconcileContent,
} from "../js/progress.js";
import { activateSession, createSession, submit, finish } from "../js/logic.js";
import { createContentLoader } from "../js/content.js";

function memoryStorage() {
  const data = new Map();
  return {
    data,
    getItem: (k) => data.get(k) ?? null,
    setItem: (k, v) => data.set(k, v),
    removeItem: (k) => data.delete(k),
  };
}
test("curriculum replacement archives retired attempts without losing historical progress", () => {
  const original = JSON.parse(
    fs.readFileSync(
      new URL("fixtures/previous-curriculum-progress.json", import.meta.url),
    ),
  );
  const storage = memoryStorage();
  storage.setItem(STORAGE_KEY, JSON.stringify(original));
  const store = createProgressStore(localStorageAdapter(storage));
  const p = store.load();
  // A current lesson can coexist with the retired attempts and stays resumable.
  activateSession(p, lessons[3], lessons[3].questions);
  p.active.cards[0].draft = "15";
  const current = structuredClone(p.active);
  assert.equal(reconcileContent(p, allLessons), true);
  assert.deepEqual(p.active, current);
  assert.deepEqual(p.paused, {});
  assert.deepEqual(p.review, []);
  assert.deepEqual(p.archivedContent.review, original.review);
  for (const session of [original.active, ...Object.values(original.paused)]) {
    assert.deepEqual(
      p.archivedContent.sessions.find((s) => s.id === session.id),
      session,
    );
  }
  for (const key of [
    "xp",
    "lessons",
    "questions",
    "history",
    "completedSessions",
    "generation",
  ]) {
    assert.deepEqual(p[key], original[key], key);
  }
  store.save(p);
  const reloaded = store.load();
  assert.equal(
    reconcileContent(reloaded, allLessons),
    false,
    "Migration is idempotent",
  );
  assert.deepEqual(reloaded, p);
  assert.ok(
    lessons.every((l) => !reloaded.lessons[l.id]),
    "Old completion cannot mark a new topic complete",
  );
});
test("legacy progress migrates scores, XP, drafts and answered feedback without invented history", () => {
  const storage = memoryStorage(),
    session = createSession(lessons[0], lessons[0].questions);
  session.cards[0].draft = "8";
  session.cards[0].feedback = { correct: true, xp: 10 };
  session.xp = 10;
  session.firstCorrect = 1;
  delete session.id;
  delete session.startedAt;
  const legacy = {
    version: 1,
    xp: 78,
    lessons: {
      "lec16-market-efficiency": { best: 100, attempts: 1, completed: true },
    },
    questions: { "lec15-compound-round-trip": { correct: 1, wrong: 0 } },
    review: [],
    active: session,
  };
  storage.setItem(LEGACY_STORAGE_KEY, JSON.stringify(legacy));
  const store = createProgressStore(localStorageAdapter(storage));
  const result = store.load();
  assert.equal(result.version, 2);
  assert.equal(result.xp, 78);
  assert.equal(result.lessons["lec16-market-efficiency"].best, 100);
  assert.equal(result.active.cards[0].draft, "8");
  assert.ok(result.active.cards[0].feedback.correct);
  assert.equal(result.history.length, 0);
  assert.deepEqual(result.legacyTotals.questions, legacy.questions);
  assert.ok(storage.getItem(STORAGE_KEY));
  assert.ok(storage.getItem(LEGACY_STORAGE_KEY));
  assert.equal(submit(result, lessons[0].questions[0]), false);
  assert.equal(result.xp, 78);
  const generation = result.generation;
  store.reset();
  assert.notEqual(store.load().generation, generation);
  assert.equal(storage.getItem(LEGACY_STORAGE_KEY), null);
});
test("independent unfinished sessions retain positions and drafts across adapter round trips", () => {
  const store = createProgressStore(localStorageAdapter(memoryStorage())),
    p = emptyProgress();
  activateSession(p, lessons[3], lessons[3].questions);
  p.active.cards[0].draft = "15";
  submit(p, lessons[3].questions[0]);
  p.active.index = 1;
  const firstId = p.active.id;
  activateSession(p, lessons[0], lessons[0].questions);
  p.active.cards[0].draft = "7.9";
  store.save(p);
  const restored = store.load();
  assert.equal(restored.active.cards[0].draft, "7.9");
  activateSession(restored, lessons[3], lessons[3].questions);
  assert.equal(restored.active.id, firstId);
  assert.equal(restored.active.index, 1);
  assert.equal(restored.active.cards[0].draft, "15");
  assert.equal(restored.xp, 10);
  assert.equal(
    restored.paused["lesson:lec15-capital-markets"].cards[0].draft,
    "7.9",
  );
});
test("answer events are immutable snapshots with unique IDs and completion records", () => {
  const p = emptyProgress();
  activateSession(p, lessons[1], lessons[1].questions);
  const q = lessons[1].questions[0];
  p.active.cards[0].draft = Object.fromEntries(
    q.pairs.map((pair) => [pair.id, pair.id]),
  );
  submit(p, q);
  const event = structuredClone(p.history[0]);
  p.active.cards[0].draft.weak = "changed";
  assert.deepEqual(p.history[0], event);
  assert.equal(submit(p, q), false);
  assert.equal(p.history.length, 1);
  assert.equal(event.id, `${p.active.id}:0`);
  assert.equal(event.correct, true);
  assert.ok(Date.parse(event.answeredAt));
  const result = finish(p);
  assert.equal(p.completedSessions[0].id, result.id);
  assert.equal(p.history.length, 1);
});
test("store works with a transport-independent adapter and reports failed local writes", () => {
  let raw = null,
    change;
  const adapter = {
    read: () => raw,
    write: (value) => {
      raw = value;
    },
    removeLegacy: () => {},
    subscribe: (fn) => {
      change = fn;
      return () => {
        change = null;
      };
    },
  };
  const store = createProgressStore(adapter),
    p = store.load();
  p.xp = 12;
  store.save(p);
  assert.equal(store.load().xp, 12);
  assert.equal(p.revision, 1);
  assert.ok(Date.parse(p.updatedAt));
  let notified = false;
  const unsubscribe = store.subscribe(() => {
    notified = true;
  });
  change();
  assert.ok(notified);
  unsubscribe();
  assert.equal(change, null);
  adapter.write = () => {
    throw new Error("Quota exceeded");
  };
  assert.throws(() => store.save(p), /Quota/);
  assert.equal(p.revision, 1);
});
test("lesson files load only when requested and concurrent reads share one request", async () => {
  const calls = [];
  const loader = createContentLoader(
    course,
    new URL("https://example.test/practice/courses/corporate-finance/"),
    async (url) => {
      calls.push(url.pathname);
      const file = url.pathname.split("/").at(-1);
      const metadata = course.units
        .flatMap((u) => u.lessons)
        .find((l) => l.file === file);
      return {
        ok: true,
        json: async () =>
          structuredClone(lessons.find((l) => l.id === metadata.id)),
      };
    },
  );
  assert.equal(calls.length, 0);
  await Promise.all([loader.lesson("lec18-capm"), loader.lesson("lec18-capm")]);
  assert.equal(calls.length, 1);
  await loader.questions(["lec18-beta", "lec18-cost-equity"]);
  assert.equal(calls.length, 1);
  const review = await loader.questions([
    "lec18-cost-equity",
    "lec15-compound-round-trip",
  ]);
  assert.equal(calls.length, 2);
  assert.equal(review.length, 2);
});

test("adding exam prep preserves completed lectures and unfinished attempts exactly", () => {
  const p = emptyProgress();
  activateSession(p, lessons[0], lessons[0].questions);
  p.active.cards[0].draft = "0";
  submit(p, lessons[0].questions[0]);
  finish(p);
  activateSession(p, lessons[3], lessons[3].questions);
  p.active.cards[0].draft = "15";
  submit(p, lessons[3].questions[0]);
  p.active.index = 1;
  const before = structuredClone(p);
  assert.equal(reconcileContent(p, allLessons), false);
  assert.deepEqual(p, before);
  activateSession(p, prepLessons[0], prepLessons[0].questions);
  assert.deepEqual(p.paused["lesson:lec18-capm"], before.active);
  for (const key of [
    "xp",
    "lessons",
    "history",
    "completedSessions",
    "questions",
  ])
    assert.deepEqual(p[key], before[key]);
  assert.ok(prepLessons.every((l) => !p.lessons[l.id]));
});


test("adding lectures 19 and 20 preserves exam prep and an unfinished lecture", () => {
  const p = emptyProgress();
  activateSession(p, prepLessons[0], prepLessons[0].questions);
  p.active.cards[0].draft = prepLessons[0].questions[0].answer;
  submit(p, prepLessons[0].questions[0]);
  finish(p);
  activateSession(p, lessons[3], lessons[3].questions);
  p.active.cards[0].draft = "15";
  submit(p, lessons[3].questions[0]);
  p.active.index = 1;
  p.active.cards[1].draft = "2";
  const before = structuredClone(p);
  assert.equal(reconcileContent(p, allLessons), false);
  assert.deepEqual(p, before);
  activateSession(p, lessons[4], lessons[4].questions);
  assert.deepEqual(p.paused["lesson:lec18-capm"], before.active);
  for (const key of ["xp", "lessons", "history", "completedSessions", "questions"])
    assert.deepEqual(p[key], before[key]);
  assert.ok(lessons.slice(4).every((l) => !p.lessons[l.id]));
});


test("final-prep expansion preserves old records and resumes an independent six-question attempt", () => {
  const p = emptyProgress();
  const old = prepLessons[0];
  activateSession(p, old, old.questions);
  for (const [i, q] of old.questions.entries()) {
    p.active.index = i;
    p.active.cards[i].draft = q.answer;
    submit(p, q);
  }
  finish(p);
  const lecture = lessons.find(l => l.id === "lec20-debt-taxes");
  activateSession(p, lecture, lecture.questions);
  p.active.cards[0].draft = "2";
  submit(p, lecture.questions[0]);
  p.active.index = 1;
  p.active.cards[1].draft = "400";
  const before = structuredClone(p);
  assert.equal(reconcileContent(p, allLessons), false);
  assert.deepEqual(p, before);
  const final = finalLessons[6];
  activateSession(p, final, final.questions);
  assert.equal(p.active.cards.length, 6);
  for (let i = 0; i < 5; i++) {
    p.active.index = i;
    p.active.cards[i].draft = final.questions[i].answer;
    submit(p, final.questions[i]);
  }
  p.active.index = 5;
  p.active.cards[5].draft = final.questions[5].answer;
  const savedFinal = structuredClone(p.active);
  assert.deepEqual(p.paused[`lesson:${lecture.id}`], before.active);
  const storage = memoryStorage();
  const store = createProgressStore(localStorageAdapter(storage));
  store.save(p);
  const loaded = store.load();
  activateSession(loaded, lecture, lecture.questions);
  assert.deepEqual(loaded.active, before.active);
  activateSession(loaded, final, final.questions);
  assert.deepEqual(loaded.active, savedFinal);
  submit(loaded, final.questions[5]);
  const result = finish(loaded);
  assert.equal(result.score, 100);
  assert.equal(result.xp, 84);
  assert.deepEqual(loaded.lessons[old.id], before.lessons[old.id]);
  assert.deepEqual(loaded.history.slice(0, before.history.length), before.history);
  assert.equal(loaded.xp, before.xp + result.xp);
});
