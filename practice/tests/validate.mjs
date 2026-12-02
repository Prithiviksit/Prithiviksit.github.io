import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import Ajv from "ajv";
import assert from "node:assert/strict";
import { validateCourse } from "../js/logic.js";
import { createContentLoader } from "../js/content.js";

export const root = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  "..",
);
const read = (filename) =>
  JSON.parse(fs.readFileSync(path.join(root, filename), "utf8"));
export const course = read("courses/corporate-finance/course.json");
export const lessons = course.units
  .flatMap((unit) => unit.lessons)
  .map(({ file }) => read(`courses/corporate-finance/${file}`));
const ajv = new Ajv({ allErrors: true });
for (const [file, values] of [
  ["courses/course.schema.json", [course]],
  ["courses/lesson.schema.json", lessons],
]) {
  const validate = ajv.compile(read(file));
  for (const value of values) {
    if (!validate(value))
      throw new Error(`${value.id}: ${ajv.errorsText(validate.errors)}`);
  }
}
validateCourse(course, lessons);
export const prepLessons = lessons.filter((l) => l.id.startsWith("exam-prep-"));
export const lectureLessons = lessons.filter((l) => l.id.startsWith("lec"));
export const finalLessons = lessons.filter((l) => l.id.startsWith("final-exam-prep-"));
const lectureNumbers = [15, 16, 17, 18, 19, 20, 23, 24, 25, 26, 27];
assert.equal(course.units.length, 13);
assert.equal(course.units[0].id, "final-exam-prep");
assert.equal(course.units[1].id, "exam-prep");
for (const unit of course.units.slice(0, 2)) {
  assert.equal(unit.kind, "exam-prep", "Prep sections precede lectures");
  assert.match(unit.notice, /Not every lecture question or topic will be on the exam/);
}
assert.equal(finalLessons.length, 7);
assert.equal(prepLessons.length, 3);
assert.equal(lectureLessons.length, lectureNumbers.length);
for (const lesson of lessons) {
  assert.equal(lesson.questions.length, lesson.id.startsWith("final-exam-prep-") ? 6 : 5);
  assert.ok(lesson.minutes >= 3 && lesson.minutes <= 5);
}
for (const [i, lesson] of lectureLessons.entries()) {
  const number = lectureNumbers[i];
  for (const q of lesson.questions) {
    assert.ok(q.id.startsWith(`lec${number}-`), q.id);
    assert.equal(q.source.lecture, number);
    if ([19, 20].includes(number)) {
      assert.deepEqual(q.source.chapters, [16]);
      assert.ok(q.source.exercise);
    }
    if (number >= 19 && q.type === "numerical") assert.ok(Number.isInteger(q.answer));
    assert.ok(q.source.file.startsWith(`Lec${number}_`), q.source.file);
    assert.ok(!/module/i.test(JSON.stringify(q.source)), "Only Lec sources for lectures");
  }
}
const finalAnswers = ["b","d","a","c","b","a","d","c","a","c",8.5,1,6,37.5,165,"b","d","c","a","c","b","d","a","c","b",9,20,70,25,2200,"d","a","b","c","a","d","b","a","c","d","b","c"];
for (const [i, q] of finalLessons.flatMap(l => l.questions).entries()) {
  assert.equal(q.id, `final-c-q${String(i + 1).padStart(2, "0")}`);
  assert.equal(q.source.file, "Mock_Final_C_2026.tex");
  assert.equal(q.source.section, `Question ${i + 1}`);
  assert.ok(["multiple-choice", "numerical"].includes(q.type));
  assert.equal(q.answer, finalAnswers[i], `${q.id}: original Mock C answer key`);
}
assert.equal(finalLessons.at(-1).questions.at(-1).options.length, 5, "Preserve all five Q42 choices");
assert.equal(finalLessons.at(-1).questions[3].table.rows.length, 4, "Preserve all four Q40 projects");
for (const [i, lesson] of prepLessons.entries()) {
  const sources = [
    "homework3_core.tex",
    "mock_quiz_a_core.tex",
    "mock_quiz_b_core.tex",
  ];
  assert.ok(lesson.questions.some((q) => q.type === "numerical"));
  assert.ok(lesson.questions.some((q) => q.type === "multiple-choice"));
  for (const q of lesson.questions) {
    assert.ok(["numerical", "multiple-choice"].includes(q.type));
    assert.equal(q.source.file, sources[i]);
    if (q.type === "numerical") assert.ok(Number.isInteger(q.answer));
  }
}
assert.equal(
  prepLessons.flatMap((l) => l.questions).filter((q) => q.type === "numerical")
    .length,
  5,
);

assert.equal(
  new Set(lessons.flatMap((l) => l.questions.map((q) => q.type))).size,
  5,
);
const loader = createContentLoader(
  course,
  new URL("../courses/corporate-finance/", import.meta.url),
  async (url) => ({
    ok: true,
    json: async () => JSON.parse(fs.readFileSync(url, "utf8")),
  }),
);
await Promise.all(lessons.map((lesson) => loader.lesson(lesson.id)));
console.log(
  `Validated ${lessons.length} lessons, ${lessons.flatMap((l) => l.questions).length} questions, all five exercise types.`,
);
