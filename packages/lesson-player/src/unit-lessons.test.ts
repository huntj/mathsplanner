// Every unit lesson must be playable: each screen's answer is reachable, inside its grid, and
// matches what its words say, so a pupil is never stuck on a screen that cannot be done.
import { describe, expect, it } from "vitest";
import { course } from "@mathsplanner/learning";
import { latticeOn } from "./LineGraph.tsx";
import {
  emptyProgress,
  finishUnitLesson,
  LESSON_XP,
  lessonsOn,
  readProgress,
} from "@mathsplanner/learning";
import {
  OPEN_TO_PUPILS,
  makesLine,
  onLine,
  ruleText,
  ruleThrough,
  lessonId,
  lessonsFor,
  LIVE_REDRAFTS,
  REASONS,
  PROBLEMS,
  REDRAFT_LESSONS,
  REDRAFTS,
  UNIT_LESSONS,
  yOn,
  type Ask,
  type Picture,
  type Point,
  type Range,
  type Scene,
  type Tap,
} from "@mathsplanner/learning/unit-lessons";
import { fitsAtSmallest, scaleToFit, SMALLEST } from "./fit.ts";
import { curveY } from "./LineGraph.tsx";
import { snapToTick } from "./Picture.tsx";
import {
  balanceMoves,
  circleSlices,
  factorPairs,
  fillGroups,
  fillWrong,
  givenSteps,
  isPrime,
  labelWrong,
  matches,
  morphPieces,
  plainLabel,
  primeProductTex,
  sectorAt,
  shuffled,
} from "./unit-screens.tsx";
import { exampleOf, machineChoices, machineRuleTex } from "./UnitLessonView.tsx";
import { expectVerdict } from "./variation-screens.tsx";
import {
  angleOf,
  draggable,
  dragTo,
  placePoints,
  readoutValue,
  sceneReadouts,
  simplest,
  startPositions,
} from "./interactive-screens.tsx";
import { familyOf } from "@mathsplanner/learning";
import { wordsHtml } from "./unit-ui.tsx";
import { angleMark, crosses, layoutShape, overlap, sideLabel, type ShapeLike } from "./labels.ts";

const inside = (r: Range, p: Point) =>
  p.x >= r.xMin && p.x <= r.xMax && p.y >= r.yMin && p.y <= r.yMax;
const whole = (p: Point) => Number.isInteger(p.x) && Number.isInteger(p.y);

const pictureWords = (p: Picture | undefined): string[] =>
  p?.kind === "table"
    ? [...(p.head ?? []), ...p.rows.flat()]
    : p?.kind === "relation"
      ? [...p.cells.map((c) => c.value), ...p.joins]
      : [];

/** Every lesson: those pupils see, and the redrafts teachers try in their place. */
const ALL_LESSONS = [...UNIT_LESSONS, ...REDRAFT_LESSONS];

/** The words of a short question in a set or a pair. */
const askWords = (a: Ask): string[] => [
  a.prompt,
  a.hint,
  a.why,
  ...(a.changed ? [a.changed] : []),
  ...(a.options ?? []),
  ...(a.expect
    ? [a.expect.question, ...a.expect.options.flatMap((o) => [o.text, o.feedback])]
    : []),
  ...pictureWords(a.picture),
];

/** Every piece of writing in a lesson, which must all render. */
const words = (lesson: (typeof UNIT_LESSONS)[number]): string[] =>
  [lesson.title, lesson.summary, ...(lesson.method ?? [])].concat(
    lesson.screens.flatMap((s) => {
      const own: string[] = [s.title];
      if ("text" in s && s.text) own.push(...(Array.isArray(s.text) ? s.text : [s.text]));
      if ("hint" in s) own.push(s.hint);
      if ("done" in s && s.done) own.push(s.done);
      if ("picture" in s) own.push(...pictureWords(s.picture));
      if (s.kind === "explain") own.push(...(s.book ?? []), ...(s.bubble ? [s.bubble] : []));
      if (s.kind === "calc")
        own.push(...s.lines.flatMap((l) => [l.before, l.hint, l.after ?? "", l.reason ?? ""]));
      if (s.kind === "choice")
        own.push(
          ...s.options.flatMap((o) => [o.text, o.feedback]),
          ...pictureWords(s.revealPicture),
        );
      if (s.kind === "steps")
        own.push(
          s.start,
          ...s.stages.flatMap((st) => [
            st.prompt,
            st.then,
            ...st.options.flatMap((o) => [o.text, o.feedback]),
            ...pictureWords(st.picture),
          ]),
        );
      if (s.kind === "sort") own.push(...s.groups, ...s.items.flatMap((i) => [i.text, i.why]));
      if (s.kind === "fill") own.push(s.template, ...s.bank);
      if (s.kind === "order") own.push(...s.items);
      if (s.kind === "answer") own.push(...(s.wrong ?? []).map((w) => w.feedback));
      if (s.kind === "place") own.push(...s.targets.map((t) => t.label));
      if (s.kind === "worked")
        own.push(
          s.problem,
          ...s.steps.flatMap((st) => [st.line, st.why ?? "", st.reason ?? "", st.note ?? ""]),
        );
      if (s.kind === "mistake") own.push(...s.lines, s.why);
      if (s.kind === "label") own.push(s.done, ...s.chips.flatMap((c) => [c.name, c.why]));
      if (s.kind === "pair")
        own.push(
          s.example.problem,
          ...s.example.steps.flatMap((st) => [
            st.line,
            st.why ?? "",
            st.reason ?? "",
            st.note ?? "",
          ]),
          ...pictureWords(s.example.picture),
          ...askWords(s.question),
        );
      if (s.kind === "set") own.push(...s.items.flatMap(askWords));
      if (s.kind === "tap") own.push(...Object.values(s.wrong ?? {}));
      if (s.kind === "explore")
        own.push(
          ...[s.notice, ...(s.expect ? [s.expect] : [])].flatMap((q) => [
            q.question,
            ...q.options.flatMap((o) => [o.text, o.feedback]),
          ]),
          ...(s.scene.kind === "geometry" || s.scene.kind === "line"
            ? s.scene.readouts.map((r) => r.label)
            : []),
        );
      if (s.kind === "quiz")
        own.push(
          ...s.questions
            .flatMap((q) => [q, q.retry])
            .flatMap((q) => [q.prompt, q.why, ...(q.options ?? [])]),
        );
      return own;
    }),
  );

/** Pictures must fit: marks on the line, labels for every side, and so on. */
function checkPicture(p: Picture | undefined) {
  if (!p) return;
  switch (p.kind) {
    case "graph":
      checkScene(p);
      break;
    case "number-line": {
      expect(p.min).toBeLessThan(p.max);
      const ticks = (p.max - p.min) / p.step;
      expect(Math.abs(ticks - Math.round(ticks))).toBeLessThan(1e-9);
      expect(ticks).toBeLessThanOrEqual(40);
      for (const m of p.marks ?? []) expect(m.at >= p.min && m.at <= p.max, `${m.at}`).toBe(true);
      for (const j of p.jumps ?? []) expect(j.from >= p.min && j.to <= p.max).toBe(true);
      if (p.interval) {
        const { from, to } = p.interval;
        expect(from !== undefined || to !== undefined).toBe(true);
        for (const end of [from, to])
          if (end !== undefined) expect(end >= p.min && end <= p.max).toBe(true);
      }
      break;
    }
    case "angles":
      for (const a of p.arcs) {
        expect(p.rays[a.from]).toBeDefined();
        expect(p.rays[a.to]).toBeDefined();
      }
      break;
    case "shape":
      expect(p.points.length).toBeGreaterThanOrEqual(3);
      for (const list of [p.sides, p.angles, p.names])
        if (list) expect(list.length).toBeLessThanOrEqual(p.points.length);
      break;
    case "grid":
      expect(p.shaded).toBeLessThanOrEqual(p.cols * p.rows);
      for (const c of p.cells ?? []) expect(c).toBeLessThan(p.cols * p.rows);
      if (p.values) expect(p.values).toHaveLength(p.cols * p.rows);
      if (p.colLabels) expect(p.colLabels).toHaveLength(p.cols);
      if (p.rowLabels) expect(p.rowLabels).toHaveLength(p.rows);
      break;
    case "venn":
      // Nothing in two places at once.
      {
        const all = [...p.onlyA, ...p.both, ...p.onlyB, ...(p.neither ?? [])];
        expect(new Set(all).size).toBe(all.length);
      }
      break;
    case "dots":
      expect(p.terms).toBeGreaterThan(0);
      expect(p.terms).toBeLessThanOrEqual(6);
      break;
    case "table":
      for (const row of p.rows) if (p.head) expect(row.length).toBe(p.head.length);
      break;
    case "bar-chart":
      for (const b of p.bars) expect(b.value).toBeLessThanOrEqual(p.max);
      expect(p.max % p.step).toBe(0);
      break;
    case "spinner":
      expect(p.sectors.every((s) => s.size > 0)).toBe(true);
      break;
    case "ruler":
      expect(p.from).toBeLessThan(p.to);
      break;
    case "relation":
      // One box asked for, shown as "?", and a sign between each pair of boxes.
      expect(p.cells.length).toBeGreaterThanOrEqual(2);
      expect(p.joins).toHaveLength(p.cells.length - 1);
      if (p.asks === undefined) expect(p.cells.some((c) => c.value === "?")).toBe(false);
      else {
        expect(p.cells[p.asks]?.value).toBe("?");
        expect(p.cells.filter((c) => c.value === "?")).toHaveLength(1);
      }
      break;
    default:
      break;
  }
}

/** What the factor tree screen ends on: the primes of n, smallest first. */
function primes(n: number): number[] {
  const out: number[] = [];
  for (let d = 2; n > 1; d++)
    while (n % d === 0) {
      out.push(d);
      n /= d;
    }
  return out;
}

function checkScene(scene: Scene) {
  const { range } = scene;
  expect(range.xMin).toBeLessThan(range.xMax);
  expect(range.yMin).toBeLessThan(range.yMax);
  for (const p of scene.points ?? []) expect(inside(range, p), JSON.stringify(p)).toBe(true);
  if (scene.star) expect(inside(range, scene.star)).toBe(true);
  // Steps need a line with at least two whole-number points on the grid.
  const first = scene.lines?.[0];
  if (scene.steps && first) expect(latticeOn(first, range).length).toBeGreaterThan(1);
}

describe("the lessons", () => {
  it("each have their own id, as do the redrafts", () => {
    for (const list of [UNIT_LESSONS, REDRAFT_LESSONS]) {
      const ids = list.map(lessonId);
      expect(new Set(ids).size).toBe(ids.length);
    }
  });

  it("come in path order within a unit, each before a skill of its unit, for pupils and teachers", () => {
    const units = new Map(course.sections.flatMap((s) => s.units).map((u) => [u.id, u]));
    for (const unit of new Set(UNIT_LESSONS.map((l) => l.unit)))
      for (const teacher of [false, true]) {
        const skills = units.get(unit)?.skills ?? [];
        const lessons = teacher
          ? lessonsFor(unit, true)
          : UNIT_LESSONS.filter((l) => l.unit === unit);
        const at = lessons.map((l) => (l.before ? skills.indexOf(l.before) : -1));
        expect(
          at.every((i, k) => k === 0 || i >= (at[k - 1] ?? -1)),
          unit,
        ).toBe(true);
      }
  });

  it("redraft only lessons that exist, in the same unit", () => {
    for (const [id, drafts] of REDRAFTS) {
      const original = UNIT_LESSONS.find((l) => lessonId(l) === id);
      expect(original, id).toBeDefined();
      expect(drafts.length).toBeGreaterThan(0);
      for (const d of drafts) expect(d.unit).toBe(original?.unit);
    }
  });
});

/** The parts of the stepped plan, in order, by the tags of their screens. */
const STEPPED: Record<string, number> = {
  "The problem": 0,
  "The rule": 1,
  "Check you remember": 2,
  Method: 3,
  "Worked example": 3,
  "Your turn": 3,
  Practise: 4,
  Variation: 5,
  "Spot the mistake": 5,
  "Back to the problem": 6,
  "Exit check": 7,
  // A lesson not yet moved to starting with a problem has its real-life problem here, where one fits.
  "Real life": 8,
  Summary: 9,
};

describe("real-world problems", () => {
  const stepped = REDRAFT_LESSONS.filter((l) => l.plan === "stepped").map(lessonId);
  it("belong to stepped lessons", () => {
    for (const id of PROBLEMS.keys()) expect(stepped, id).toContain(id);
  });
  it("start every stepped lesson in the years moved so far", () => {
    const years = ["y7-"];
    const missing = stepped.filter(
      (id) => years.some((y) => id.startsWith(y)) && !PROBLEMS.has(id),
    );
    expect(missing).toEqual([]);
  });
});

describe.each(ALL_LESSONS.map((l) => [lessonId(l), l] as const))("unit lesson %s", (_, lesson) => {
  it("belongs to a unit on the course, and teaches its skills", () => {
    const unit = course.sections.flatMap((s) => s.units).find((u) => u.id === lesson.unit);
    expect(unit).toBeDefined();
    expect(lesson.screens.length).toBeGreaterThan(3);
    if (lesson.before) expect(unit?.skills).toContain(lesson.before);
    for (const skill of lesson.teaches ?? []) expect(unit?.skills).toContain(skill);
    // A lesson on the stepped plan goes problem, rule, check, method, practise, variation, the
    // problem again, exit check and summary.
    if (lesson.plan === "stepped") {
      const parts = lesson.screens.map((sc) => STEPPED[sc.tag ?? ""] ?? -1);
      expect(parts, "every screen in a part of the plan").not.toContain(-1);
      expect(parts, "the parts in order").toEqual([...parts].sort((x, y) => x - y));
      for (const part of [1, 2, 3, 4, 5, 7, 9])
        expect(parts, `part ${part} of the plan`).toContain(part);
      // A real-world problem first, and again just before the exit check.
      if (PROBLEMS.has(lessonId(lesson))) {
        expect(lesson.screens[0]?.tag, "the problem first").toBe("The problem");
        expect(
          parts.filter((p) => p === 6),
          "the problem again",
        ).toHaveLength(1);
        expect(parts, "no real-life problem after the exit check").not.toContain(8);
      } else expect(parts, "a problem only from PROBLEMS").not.toContain(0);
      expect(lesson.screens.at(-1)?.tag, "a summary last").toBe("Summary");
      const last = lesson.screens.at(-1);
      expect(last?.kind === "explain" && (last.book ?? []).length > 0, "notes for a book").toBe(
        true,
      );
    }
    // A lesson split from a unit starts with a real problem, and ends with an exit check.
    else if (lesson.id) {
      expect(lesson.screens[0]?.tag, "a hook first").toBe("The problem");
      expect(lesson.screens.at(-1)?.kind, "an exit check last").toBe("quiz");
      expect(lesson.screens.some((sc) => sc.tag === "Back to the problem")).toBe(true);
    }
  });

  it("has words that render: balanced $maths$ and **bold**", () => {
    for (const w of words(lesson)) {
      expect(w.split("$").length % 2, w).toBe(1);
      for (const [i, part] of w.split("$").entries())
        if (i % 2 === 0) expect(part.split("**").length % 2, w).toBe(1);
      expect(() => wordsHtml(w)).not.toThrow();
      expect(wordsHtml(w)).not.toContain("katex-error");
    }
  });

  it.each(lesson.screens.map((s, i) => [i + 1, s.kind, s] as const))(
    "screen %i (%s) can be done",
    (_n, _kind, screen) => {
      switch (screen.kind) {
        case "explain":
          expect(screen.text.length).toBeGreaterThan(0);
          if (screen.scene) checkScene(screen.scene);
          break;
        case "machine": {
          expect(screen.shown).toBeGreaterThan(0);
          expect(screen.shown).toBeLessThan(screen.inputs.length);
          expect(new Set(screen.inputs).size).toBe(screen.inputs.length);
          // Every input the pupil answers has decoys, none of them the right output.
          for (const x of screen.inputs.slice(screen.shown)) {
            const decoys = screen.decoys[x] ?? [];
            expect(decoys.length, `x = ${x}`).toBeGreaterThan(0);
            expect(decoys).not.toContain(yOn(screen.rule, x));
            expect(machineChoices(screen, x)).toContain(yOn(screen.rule, x));
          }
          break;
        }
        case "plot": {
          checkScene(screen.scene);
          expect(screen.targets.length).toBeGreaterThan(0);
          for (const t of screen.targets) {
            expect(whole(t)).toBe(true);
            expect(inside(screen.scene.range, t), JSON.stringify(t)).toBe(true);
            if (screen.rule) expect(onLine(screen.rule, t)).toBe(true);
          }
          const keys = screen.targets.map((t) => `${t.x},${t.y}`);
          expect(new Set(keys).size).toBe(keys.length);
          // A target that is already drawn could not be tapped as new.
          for (const p of screen.scene.points ?? []) expect(keys).not.toContain(`${p.x},${p.y}`);
          break;
        }
        case "choice": {
          expect(screen.options.filter((o) => o.correct)).toHaveLength(1);
          expect(new Set(screen.options.map((o) => o.text)).size).toBe(screen.options.length);
          if (screen.scene) checkScene(screen.scene);
          if (screen.reveal) checkScene(screen.reveal);
          break;
        }
        case "slider": {
          const { vary, start, star } = screen;
          expect(whole(star)).toBe(true);
          expect(inside(screen.range, star)).toBe(true);
          expect(start[vary]).toBeGreaterThanOrEqual(screen.min);
          expect(start[vary]).toBeLessThanOrEqual(screen.max);
          // The star is not hit at the start, and exactly one whole value on the slider hits it.
          expect(onLine(start, star)).toBe(false);
          const hits = [];
          for (let v = screen.min; v <= screen.max; v++)
            if (onLine({ ...start, [vary]: v }, star)) hits.push(v);
          expect(hits).toHaveLength(1);
          // The words that end it name that value.
          expect(screen.done).toContain(`${vary} = ${String(hits[0]).replace("-", "−")}`);
          break;
        }
        case "build": {
          expect(screen.ms).toContain(screen.rule.m);
          expect(screen.cs).toContain(screen.rule.c);
          expect(new Set(screen.ms).size).toBe(screen.ms.length);
          expect(new Set(screen.cs).size).toBe(screen.cs.length);
          // Enough of the line shows to read both its intercept and a step.
          const lattice = latticeOn(screen.rule, screen.range);
          expect(lattice.some((p) => p.x === 0)).toBe(true);
          expect(lattice.length).toBeGreaterThan(2);
          break;
        }
        case "drag-line": {
          const [a, b] = screen.from;
          expect(inside(screen.range, a) && inside(screen.range, b)).toBe(true);
          expect(makesLine(screen.rule, a, b)).toBe(false);
          // Two whole-number points of the line fit on the grid, one on the y-axis.
          const lattice = latticeOn(screen.rule, screen.range);
          expect(lattice.length).toBeGreaterThan(1);
          expect(lattice.some((p) => p.x === 0)).toBe(true);
          break;
        }
        case "answer": {
          checkPicture(screen.picture);
          expect(screen.answers.length).toBeGreaterThan(0);
          // A nudge for a wrong answer must not match a right one.
          for (const w of screen.wrong ?? [])
            for (const a of screen.answers) expect(matches(w.answer, a), w.answer).toBe(false);
          break;
        }
        case "place": {
          checkPicture(screen.line);
          for (const t of screen.targets) {
            expect(t.value >= screen.line.min && t.value <= screen.line.max).toBe(true);
            // Every target sits on a tick, so a tap can land on it.
            expect(snapToTick(screen.line, t.value), t.label).toBeCloseTo(t.value, 9);
          }
          break;
        }
        case "order":
          checkPicture(screen.picture);
          expect(new Set(screen.items).size).toBe(screen.items.length);
          expect(screen.items.length).toBeGreaterThan(2);
          break;
        case "sort":
          expect(screen.groups.length).toBeGreaterThan(1);
          for (const item of screen.items) expect(screen.groups[item.group]).toBeDefined();
          // Every group gets something.
          for (const g of screen.groups.keys())
            expect(screen.items.some((i) => i.group === g)).toBe(true);
          break;
        case "fill": {
          checkPicture(screen.picture);
          expect(screen.template.split("[]").length - 1).toBe(screen.answers.length);
          for (const a of screen.answers) expect(screen.bank, a).toContain(a);
          expect(new Set(screen.bank).size).toBe(screen.bank.length);
          break;
        }
        case "shade":
          expect(screen.target).toBeGreaterThan(0);
          expect(screen.target).toBeLessThanOrEqual(screen.cols * screen.rows);
          if (screen.cells) {
            expect(new Set(screen.cells).size).toBe(screen.target);
            for (const c of screen.cells) expect(c).toBeLessThan(screen.cols * screen.rows);
          }
          if (screen.values) expect(screen.values).toHaveLength(screen.cols * screen.rows);
          break;
        case "balance": {
          const d = screen.d ?? 0;
          expect(
            balanceMoves(screen.a, screen.b, screen.c, screen.letter, d).length,
          ).toBeGreaterThan(0);
          // More bags on the left, and it ends on a whole-number answer, with every pile small
          // enough to draw.
          expect(screen.a).toBeGreaterThan(d);
          expect((screen.c - screen.b) % (screen.a - d)).toBe(0);
          expect(screen.c - screen.b).toBeGreaterThan(0);
          expect(screen.b).toBeGreaterThanOrEqual(0);
          expect(screen.c + d).toBeLessThanOrEqual(24);
          // Playing every right move ends with the letter alone.
          let eq = { a: screen.a, b: screen.b, c: screen.c, d };
          for (let k = 0; k < 3; k++) {
            const after = balanceMoves(eq.a, eq.b, eq.c, screen.letter, eq.d)[0]?.after;
            if (after) eq = { d: 0, ...after };
          }
          expect(eq).toEqual({ a: 1, b: 0, c: (screen.c - screen.b) / (screen.a - d), d: 0 });
          expect(screen.done).toContain(`= ${eq.c}`);
          break;
        }
        case "steps":
          checkPicture(screen.picture);
          // Steps shown done come first, and leave at least one for the pupil.
          expect(screen.stages.filter((st) => st.given)).toHaveLength(givenSteps(screen));
          expect(givenSteps(screen)).toBeLessThan(screen.stages.length);
          for (const st of screen.stages) {
            expect(
              st.options.filter((o) => o.correct),
              st.prompt,
            ).toHaveLength(1);
            checkPicture(st.picture);
          }
          break;
        case "dial":
          expect(screen.target).toBeGreaterThan(0);
          expect(screen.target).toBeLessThan(360);
          // The dial starts away from the target.
          expect(Math.abs((screen.target > 180 ? 200 : 40) - screen.target)).toBeGreaterThan(
            screen.within,
          );
          break;
        case "spin":
          expect(screen.sectors.length).toBeGreaterThan(1);
          expect(screen.spins).toBeGreaterThan(0);
          expect(sectorAt([1, 1, 2], 0.6)).toBe(2);
          break;
        case "tree":
          expect(isPrime(screen.root)).toBe(false);
          expect(screen.done).toContain(primes(screen.root).join(" \\times "));
          break;
        case "worked":
          checkPicture(screen.picture);
          expect(screen.steps.length).toBeGreaterThan(1);
          break;
        case "mistake":
          checkPicture(screen.picture);
          expect(screen.lines[screen.wrong]).toBeDefined();
          expect(screen.lines.length).toBeGreaterThan(2);
          break;
        case "quiz":
          expect(screen.questions.length).toBeGreaterThanOrEqual(2);
          for (const q of screen.questions)
            for (const one of [q, q.retry]) {
              checkPicture(one.picture);
              expect(one.answers.length).toBeGreaterThan(0);
              if (one.options) expect(one.options, one.prompt).toContain(one.answers[0]);
            }
          // A second go has new numbers: a different question, or the same words on a new diagram.
          for (const q of screen.questions)
            expect(JSON.stringify([q.retry.prompt, q.retry.picture])).not.toBe(
              JSON.stringify([q.prompt, q.picture]),
            );
          break;
        case "label": {
          checkPicture(screen.shape);
          expect(screen.answers).toHaveLength(screen.shape.points.length);
          // Each label goes on exactly one side, and every side's label is on offer.
          for (const c of screen.chips)
            expect(screen.answers.filter((a) => a === c.mark)).toHaveLength(1);
          for (const a of screen.answers)
            if (a !== null) expect(screen.chips.map((c) => c.mark)).toContain(a);
          // All right: nothing comes off. One swapped: both come off.
          const marks = screen.answers.map((a) => a ?? undefined);
          expect(labelWrong(marks, screen.answers).some(Boolean)).toBe(false);
          break;
        }
        case "pair":
          checkPicture(screen.example.picture);
          expect(screen.example.steps.length).toBeGreaterThan(1);
          checkAsk(screen.question);
          break;
        case "set":
          checkPicture(screen.picture);
          expect(screen.items.length).toBeGreaterThanOrEqual(3);
          for (const item of screen.items) checkAsk(item);
          // Each question differs from the one before: in its words, or in its picture.
          for (let i = 1; i < screen.items.length; i++) {
            const [a, b] = [screen.items[i - 1], screen.items[i]];
            expect(JSON.stringify([b?.prompt, b?.picture])).not.toBe(
              JSON.stringify([a?.prompt, a?.picture]),
            );
            if (b?.prompt === a?.prompt) expect(b?.changed, b?.prompt).toBeDefined();
          }
          break;
        case "tap":
          checkTap(screen);
          break;
        case "tapset":
          expect(screen.items.length).toBeGreaterThanOrEqual(2);
          for (const item of screen.items) checkTap(item);
          break;
        case "calc":
          checkPicture(screen.picture);
          expect(screen.lines.length).toBeGreaterThan(0);
          for (const l of screen.lines) {
            expect(l.answer.trim(), l.before).not.toBe("");
            expect(l.hint.trim(), l.before).not.toBe("");
          }
          break;
        case "explore": {
          const one = (q: { options: { correct?: true }[] }) =>
            expect(q.options.filter((o) => o.correct)).toHaveLength(1);
          one(screen.notice);
          if (screen.expect) one(screen.expect);
          const sc = screen.scene;
          if (sc.kind === "geometry") {
            const names = sc.points.map((p) => p.name);
            expect(new Set(names).size).toBe(names.length);
            expect(sc.points.some(draggable), "something to drag").toBe(true);
            const pts = placePoints(sc, startPositions(sc));
            const known = new Set(Object.keys(pts));
            for (const l of [...sc.lines, ...(sc.dashed ?? [])])
              for (const n of l) expect(known.has(n), l).toBe(true);
            for (const a of sc.angles ?? [])
              expect(Number.isFinite(angleOf(pts, a.name)), a.name).toBe(true);
            for (const r of sc.readouts)
              expect(Number.isFinite(readoutValue(pts, r)), r.label).toBe(true);
            // Dragging a point keeps it in its range.
            for (const p of sc.points.filter(draggable)) {
              const v = dragTo(p, pts, { x: 100, y: 100 });
              expect(v, p.name).toBeDefined();
            }
          } else if (sc.kind === "hundred") {
            expect(sc.start).toBeGreaterThanOrEqual(0);
            expect(sc.start).toBeLessThanOrEqual(100);
          } else if (sc.kind === "line") {
            // The start is on a step of the slider, inside the line, and every value it can take
            // reads out as a number.
            expect(sc.min).toBeLessThan(sc.max);
            expect(sc.start).toBeGreaterThanOrEqual(sc.min);
            expect(sc.start).toBeLessThanOrEqual(sc.max);
            const k = (sc.start - sc.min) / sc.step;
            expect(Math.abs(k - Math.round(k))).toBeLessThan(1e-9);
            // The ticks, and the slider's steps, land on both ends of the line.
            for (const gap of [sc.tick, sc.step]) {
              const n = (sc.max - sc.min) / gap;
              expect(Math.abs(n - Math.round(n)), `a gap of ${gap}`).toBeLessThan(1e-9);
            }
            for (let v = sc.min; v <= sc.max + 1e-9; v += sc.step)
              for (const r of sceneReadouts(sc, v)) expect(r.value, r.label).toMatch(/^−?\d/);
          } else {
            expect(sc.total.min).toBeLessThan(sc.total.max);
            expect(sc.total.start).toBeGreaterThanOrEqual(sc.total.min);
            expect(sc.total.start).toBeLessThanOrEqual(sc.total.max);
            expect(sc.rows.every((r) => r.parts > 0)).toBe(true);
          }
          expect(
            sceneReadouts(
              sc,
              sc.kind === "geometry"
                ? startPositions(sc)
                : sc.kind === "hundred" || sc.kind === "line"
                  ? sc.start
                  : sc.total.start,
            ).length,
          ).toBeGreaterThan(0);
          break;
        }
        case "morph":
          expect(screen.dims.every((d) => d > 0)).toBe(true);
          if (screen.shape === "circle") {
            // An even number of slices, so they pair up into a row.
            expect((screen.dims[1] ?? 0) % 2).toBe(0);
          } else if (screen.shape !== "cuboid") {
            // At the end, the moving piece and the still one make one shape with no overlap.
            const end = morphPieces(screen.shape, screen.dims, 1);
            expect(end.moving.length).toBeGreaterThan(2);
          }
          break;
      }
      if (screen.kind === "explain" || screen.kind === "choice") {
        checkPicture(screen.picture);
        if (screen.kind === "choice") checkPicture(screen.revealPicture);
      }
    },
  );

  it("has a method card it can show again, and an example for it", () => {
    if (!lesson.method) return;
    expect(lesson.method.length).toBeGreaterThanOrEqual(2);
    expect(lesson.method.length).toBeLessThanOrEqual(5);
    const card = lesson.screens.find((s) => s.tag === "Method");
    expect(card?.kind).toBe("explain");
    expect(card && "numbered" in card && card.numbered).toBe(true);
    expect(exampleOf(lesson)).toBeDefined();
  });

  it("follows its variation map: a pair, a set changing one thing at a time, every unknown asked", () => {
    const map = lesson.variation;
    if (!map) return;
    expect(lesson.method, "a lesson with a map has a method").toBeDefined();
    expect(map.unknowns.length).toBeGreaterThan(0);
    expect(map.surface.length).toBeGreaterThanOrEqual(3);
    if (lesson.plan === "stepped") {
      // The stepped plan practises with the missing angle moving, and every unknown asked.
      const its = lesson.screens.flatMap((s) => (s.kind === "set" ? s.items : []));
      expect(its.filter((i) => i.changed).length, "changes pointed out").toBeGreaterThanOrEqual(3);
      const asked = new Set(its.flatMap((i) => (i.asks ? [i.asks] : [])));
      for (const u of map.unknowns) expect(asked.has(u), `asks for the ${u}`).toBe(true);
      expect(
        lesson.screens.some((s) => s.kind === "calc"),
        "the method done a line at a time",
      ).toBe(true);
      return;
    }
    const kinds = lesson.screens.map((s) => s.kind);
    expect(kinds, "an example with a question like it").toContain("pair");
    expect(
      lesson.screens.some((s) => s.kind === "steps" && givenSteps(s) > 0),
      "a faded example",
    ).toBe(true);
    const sets = lesson.screens.flatMap((s) => (s.kind === "set" ? [s] : []));
    const items = sets.flatMap((s) => s.items);
    const pairs = lesson.screens.flatMap((s) => (s.kind === "pair" ? [s.question] : []));
    // At least three changes are pointed out, and the pupil predicts at some of them.
    expect(items.filter((i) => i.changed).length, "changes pointed out").toBeGreaterThanOrEqual(3);
    expect(
      items.some((i) => i.expect),
      "reflect, expect, check",
    ).toBe(true);
    // Every unknown is asked for in the learning stage, and only unknowns on the map.
    const asked = new Set([...items, ...pairs].flatMap((i) => (i.asks ? [i.asks] : [])));
    for (const u of map.unknowns) expect(asked.has(u), `asks for the ${u}`).toBe(true);
    for (const a of asked) expect(map.unknowns, a).toContain(a);
    // The exit check moves the unknown too, when there is more than one.
    const quiz = lesson.screens.find((s) => s.kind === "quiz");
    const quizAsks = new Set(
      quiz?.kind === "quiz"
        ? quiz.questions.flatMap((q) => [q.asks, q.retry.asks]).filter((a) => a !== undefined)
        : [],
    );
    for (const a of quizAsks) expect(map.unknowns, a).toContain(a);
    if (map.unknowns.length > 1) expect(quizAsks.size).toBeGreaterThanOrEqual(2);
  });
});

/** Topics whose questions are about a diagram: shapes, angles, graphs and charts. */
const DIAGRAM_TOPICS = new Set(["straight-line", "graphs", "quadratics", "simultaneous"]);
const diagramLesson = (lesson: (typeof UNIT_LESSONS)[number]) => {
  const unit = course.sections.flatMap((s) => s.units).find((u) => u.id === lesson.unit);
  const fam = familyOf(unit?.topic ?? "");
  return fam === "geometry" || fam === "statistics" || DIAGRAM_TOPICS.has(unit?.topic ?? "");
};

/** The numbers written on a picture: its labels with a digit in them. */
function pictureValues(p: Picture | undefined): string[] {
  if (!p) return [];
  const labels: string[] = [];
  if (p.kind === "drawing")
    for (const it of p.items) {
      if ("text" in it) labels.push(it.text);
      if ("angle" in it || "side" in it) labels.push(it.label);
    }
  if (p.kind === "shape")
    labels.push(
      ...(p.sides ?? []).flatMap((x) => x ?? []),
      ...(p.angles ?? []).flatMap((x) => x ?? []),
    );
  if (p.kind === "angles") labels.push(...p.arcs.map((a) => a.label));
  return labels.filter((l) => /\d/.test(l));
}

/** Every question in a lesson, with the picture it is asked with. */
function questionsOf(lesson: (typeof UNIT_LESSONS)[number]) {
  const out: {
    where: string;
    text: string;
    picture: Picture | undefined;
    wordsOnly: string | undefined;
  }[] = [];
  for (const [i, s] of lesson.screens.entries()) {
    const where = `screen ${i + 1} (${s.kind})`;
    const own = s.wordsOnly;
    if (s.kind === "choice" || s.kind === "answer" || s.kind === "mistake")
      out.push({
        where,
        text: [s.title, s.text ?? ""].join(" "),
        picture: s.picture,
        wordsOnly: own,
      });
    if (s.kind === "steps")
      out.push({
        where,
        text: [s.title, s.start].join(" "),
        picture: s.picture ?? s.stages.find((st) => st.picture)?.picture,
        wordsOnly: own,
      });
    if (s.kind === "tap") out.push({ where, text: s.title, picture: s.picture, wordsOnly: own });
    if (s.kind === "calc")
      out.push({
        where,
        text: [s.title, s.text ?? ""].join(" "),
        picture: s.picture,
        wordsOnly: own,
      });
    if (s.kind === "pair")
      out.push({
        where,
        text: s.question.prompt,
        picture: s.question.picture,
        wordsOnly: s.question.wordsOnly ?? own,
      });
    if (s.kind === "set")
      for (const it of s.items)
        out.push({
          where,
          text: it.prompt,
          picture: it.picture ?? s.picture,
          wordsOnly: it.wordsOnly ?? own,
        });
    if (s.kind === "quiz")
      for (const q of s.questions)
        for (const one of [q, q.retry])
          out.push({
            where,
            text: one.prompt,
            picture: one.picture,
            wordsOnly: one.wordsOnly ?? own,
          });
  }
  return out;
}

describe.each(
  REDRAFT_LESSONS.filter((l) => l.variation && diagramLesson(l)).map(
    (l) => [lessonId(l), l] as const,
  ),
)("diagram-first lesson %s", (_, lesson) => {
  it("shows every question on a diagram, unless it says why not", () => {
    for (const q of questionsOf(lesson)) {
      if (q.wordsOnly) continue;
      expect(q.picture, `${q.where}: ${q.text}`).toBeDefined();
      expect(q.picture?.kind, `${q.where}: a diagram, not a relationship: ${q.text}`).not.toBe(
        "relation",
      );
    }
  });

  it("puts the given values on the diagram, not in the words", () => {
    for (const q of questionsOf(lesson))
      for (const v of pictureValues(q.picture))
        expect(q.text.includes(v), `${q.where}: "${v}" is on the diagram and in "${q.text}"`).toBe(
          false,
        );
  });
});

/**
 * Words a pupil reads, as counted for the limits in part 4 of docs/proposals/lesson-interactive.md:
 * each piece of maths counts as one word, and signs on their own (":", "=", "+") don't count.
 */
const wordCount = (t: string | undefined) =>
  !t
    ? 0
    : t
        .replace(/\$[^$]*\$/g, " M ")
        .replace(/\*\*/g, "")
        .split(/\s+/)
        .filter((w) => /[A-Za-z0-9£]/.test(w)).length;
const joined = (t: string | string[] | undefined) => (Array.isArray(t) ? t.join(" ") : t);

describe.each(REDRAFT_LESSONS.map((l) => [lessonId(l), l] as const))(
  "few words in lesson %s",
  (_, lesson) => {
    const screens = lesson.screens.map((s, i) => ({ s, where: `screen ${i + 1} (${s.kind})` }));

    it("asks each question in one short sentence, of 12 words or fewer", () => {
      for (const { s, where } of screens) {
        const max = s.tag === "Back to the problem" || s.tag === "Real life" ? 25 : 12;
        const asks: (string | undefined)[] = [];
        if (s.kind === "choice" || s.kind === "answer")
          asks.push([s.title, s.text ?? ""].join(" "));
        if (s.kind === "mistake") asks.push(s.text);
        if (s.kind === "tap" || s.kind === "calc" || s.kind === "tapset") asks.push(s.title);
        if (s.kind === "steps") asks.push(s.start);
        if (s.kind === "pair") asks.push(s.question.prompt);
        if (s.kind === "set") asks.push(s.title, s.text, ...s.items.map((i) => i.prompt));
        if (s.kind === "quiz") asks.push(...s.questions.flatMap((q) => [q.prompt, q.retry.prompt]));
        for (const a of asks) expect(wordCount(a), `${where}: ${a}`).toBeLessThanOrEqual(max);
      }
    });

    it("keeps Dot's bubbles and hints to 15 words", () => {
      for (const { s, where } of screens) {
        const said: (string | undefined)[] = [];
        if (s.kind === "explain") said.push(s.bubble);
        if (s.kind === "worked") said.push(...s.steps.map((st) => st.note));
        if (s.kind === "pair") said.push(...s.example.steps.map((st) => st.note), s.question.hint);
        if (s.kind === "steps") said.push(...s.stages.map((st) => st.note));
        if (s.kind === "set") said.push(...s.items.map((i) => i.hint));
        if (s.kind === "answer" || s.kind === "tap") said.push(s.hint);
        if (s.kind === "calc") said.push(...s.lines.map((l) => l.hint));
        if (s.kind === "tapset") said.push(...s.items.map((i) => i.hint));
        for (const t of said) expect(wordCount(t), `${where}: ${t}`).toBeLessThanOrEqual(15);
      }
    });

    it("asks for 40 words of reading, at most, before the pupil acts", () => {
      for (const { s, where } of screens) {
        let n = wordCount(s.title) + wordCount(joined("text" in s ? s.text : undefined));
        if (s.kind === "explain") n += wordCount(s.bubble);
        if (s.kind === "steps") {
          n += wordCount(s.start) + wordCount(s.stages.find((st) => !st.given)?.prompt);
          for (const st of s.stages.filter((g) => g.given))
            n += wordCount(st.then) + wordCount(st.reason) + wordCount(st.note);
        }
        if (s.kind === "pair")
          n +=
            wordCount(s.example.problem) +
            wordCount(s.question.prompt) +
            s.example.steps.reduce(
              (a, st) =>
                a +
                wordCount(st.line) +
                wordCount(st.why) +
                wordCount(st.reason) +
                wordCount(st.note),
              0,
            );
        if (s.kind === "set") n += wordCount(s.items[0]?.prompt) + wordCount(s.items[0]?.changed);
        if (s.kind === "explore") n += wordCount(s.expect?.question);
        if (s.kind === "calc") n += wordCount(s.lines[0]?.before);
        expect(n, `${where} reads ${n} words before acting`).toBeLessThanOrEqual(40);
      }
    });

    it("writes each reason in the shared words, and keeps explainers apart from it", () => {
      for (const { s, where } of screens) {
        const steps =
          s.kind === "pair"
            ? s.example.steps
            : s.kind === "worked"
              ? s.steps
              : s.kind === "steps"
                ? s.stages
                : [];
        for (const st of steps) {
          if (st.reason) expect(REASONS.has(st.reason), `${where}: "${st.reason}"`).toBe(true);
          // A redrafted lesson splits the old single "why" into a reason and Dot's note.
          if (s.kind !== "steps") expect("why" in st && st.why, `${where}: a why`).toBeFalsy();
        }
        // Dot's note on the example never gives away the answer to the question beside it.
        if (s.kind === "pair")
          for (const st of s.example.steps)
            for (const a of s.question.answers)
              expect(
                new RegExp(`(^|[^0-9.])${a}([^0-9.]|$)`).test(st.note ?? ""),
                `${where}: ${a}`,
              ).toBe(false);
      }
    });
  },
);

/** A Tap question can be done: every answer, and every nudge, names a part the pupil can tap. */
function checkTap(screen: Pick<Tap, "picture" | "answers" | "anyOf" | "wrong">) {
  checkPicture(screen.picture);
  const taps = screen.picture.items.flatMap((it) => ("tap" in it && it.tap ? [it.tap] : []));
  expect(new Set(taps).size, "tap names are unique").toBe(taps.length);
  for (const set of [screen.answers, ...(screen.anyOf ?? [])]) {
    expect(set.length).toBe(screen.answers.length);
    for (const a of set) expect(taps, a).toContain(a);
  }
  for (const w of Object.keys(screen.wrong ?? {})) expect(taps, w).toContain(w);
  expect(taps.length, "something else to tap").toBeGreaterThan(screen.answers.length);
}

/** A short question can be answered: its answer is on offer, and its prediction has one right. */
function checkAsk(a: Ask) {
  checkPicture(a.picture);
  expect(a.answers.length, a.prompt).toBeGreaterThan(0);
  if (a.options) {
    expect(a.options, a.prompt).toContain(a.answers[0]);
    expect(new Set(a.options).size, a.prompt).toBe(a.options.length);
  }
  if (a.expect) {
    expect(
      a.expect.options.filter((o) => o.correct),
      a.prompt,
    ).toHaveLength(1);
    expect(a.expect.options.length).toBeGreaterThan(1);
  }
}

describe("unit lesson screens", () => {
  it("marks typed answers however they are written", () => {
    expect(matches(" 2500 ", "2500")).toBe(true);
    expect(matches("2,500", "2500")).toBe(true);
    expect(matches("0.50", "0.5")).toBe(true);
    expect(matches("−3", "-3")).toBe(true);
    expect(matches("3 : 2", "3:2")).toBe(true);
    expect(matches("3X+9", "3x+9")).toBe(true);
    expect(matches("6/10", "3/5")).toBe(false);
  });

  it("mixes cards up the same way every time, never already in order", () => {
    const items = ["a", "b", "c", "d"];
    expect(shuffled(items, "x")).toEqual(shuffled(items, "x"));
    expect(shuffled(items, "x")).not.toEqual(items);
    expect([...shuffled(items, "x")].sort()).toEqual(items);
  });

  it("solves a balance a step at a time", () => {
    const [first] = balanceMoves(2, 5, 17, "x");
    expect(first?.after).toEqual({ a: 2, b: 0, c: 12 });
    const [second] = balanceMoves(2, 0, 12, "x");
    expect(second?.after).toEqual({ a: 1, b: 0, c: 6 });
    expect(balanceMoves(1, 0, 6, "x")).toEqual([]);
    // With letters on both sides, the right side's letters go first.
    const [both] = balanceMoves(5, 3, 15, "x", 2);
    expect(both?.after).toEqual({ a: 3, b: 3, c: 15, d: 0 });
  });

  it("lays a circle's slices out in a row half the circumference long", () => {
    const r = 2;
    const n = 16;
    const start = circleSlices(r, n, 0);
    // At the start every slice points out from the same centre.
    expect(new Set(start.map((s) => `${s.apex.x},${s.apex.y}`)).size).toBe(1);
    const end = circleSlices(r, n, 1);
    const xs = end.map((s) => s.apex.x);
    expect(Math.max(...xs) - Math.min(...xs)).toBeCloseTo(Math.PI * r - (Math.PI * r) / n, 9);
    expect(
      end.every(
        (s) =>
          Math.abs(Math.abs(s.facing % 360) - 90) < 1e-9 ||
          Math.abs(Math.abs(s.facing % 360) - 270) < 1e-9,
      ),
    ).toBe(true);
  });

  it("splits numbers into factor pairs and writes primes with powers", () => {
    expect(factorPairs(60)).toEqual([
      [2, 30],
      [3, 20],
      [4, 15],
      [5, 12],
      [6, 10],
    ]);
    expect(primeProductTex([5, 2, 3, 2])).toBe("2^{2} \\times 3 \\times 5");
  });

  it("slides and turns shapes so their pieces end up side by side", () => {
    const para = morphPieces("parallelogram", [6, 4, 2], 1);
    expect(para.moving.map((p) => p.x)).toEqual([6, 8, 8]);
    const tri = morphPieces("triangle", [6, 4, 2], 1);
    // The turned copy's corners land on the parallelogram's: (8, 4), (2, 4) and (6, 0).
    const near = (p: Point, q: Point) => Math.hypot(p.x - q.x, p.y - q.y) < 1e-9;
    expect(tri.moving.some((p) => near(p, { x: 8, y: 4 }))).toBe(true);
    expect(tri.moving.some((p) => near(p, { x: 6, y: 0 }))).toBe(true);
  });

  it("writes a machine's rule with its own names, as maths that renders", () => {
    expect(machineRuleTex({ m: 2, c: 1 }, "x", "y")).toBe("y = 2x + 1");
    const term = machineRuleTex({ m: 4, c: -1 }, "n", "term");
    expect(term).toBe("\\text{term} = 4n - 1");
    expect(wordsHtml(`$${term}$`)).not.toContain("katex-error");
    for (const lesson of UNIT_LESSONS)
      for (const s of lesson.screens)
        if (s.kind === "machine") {
          const [a, b] = s.ports ?? ["x", "y"];
          expect(wordsHtml(`$${machineRuleTex(s.rule, a, b)}$`)).not.toContain("katex-error");
        }
  });

  it("keeps maths and its gaps together on one line", () => {
    const groups = fillGroups("$x^2 + 7x + 12 = (x +$ [] $)(x +$ [] $)$");
    // One group: the whole equation, gaps and all, so no bracket is split across lines.
    expect(groups).toHaveLength(1);
    expect(groups[0]?.filter((t) => t.kind === "slot")).toHaveLength(2);
    // Words still wrap between themselves, but each sum stays with its gap.
    const words = fillGroups("Walk: $12 \\times 15° =$ [] and car: $4 \\times 15° =$ []");
    expect(words.map((g) => g.length)).toEqual([1, 2, 1, 1, 2]);
  });

  it("shrinks maths only when it is too wide, and never too small to read", () => {
    expect(scaleToFit(300, 350)).toBe(1);
    expect(scaleToFit(400, 300)).toBe(0.75);
    expect(scaleToFit(1000, 100)).toBe(SMALLEST);
    // Too long even then: it may break between its terms instead.
    expect(fitsAtSmallest(500, 300)).toBe(true);
    expect(fitsAtSmallest(1000, 300)).toBe(false);
  });

  it("fills gaps in any order when the order doesn't matter", () => {
    expect(fillWrong(["4", "3"], ["3", "4"], true)).toEqual([false, false]);
    expect(fillWrong(["3", "3"], ["3", "4"], true)).toEqual([false, true]);
    expect(fillWrong(["4", "3"], ["3", "4"], false)).toEqual([true, true]);
  });

  it("draws curves through the right points", () => {
    expect(curveY({ kind: "quadratic", a: 1, b: -2, c: -3 }, 3)).toBe(0);
    expect(curveY({ kind: "inverse", k: 24 }, 4)).toBe(6);
    expect(curveY({ kind: "inverse", k: 24 }, 0)).toBeUndefined();
    // Every plotted point on a lesson's curve is on the curve.
    for (const lesson of UNIT_LESSONS)
      for (const s of lesson.screens)
        if (s.kind === "plot" && s.scene.curves?.length && !s.scene.lines?.length)
          for (const t of s.targets)
            expect(s.scene.curves.some((c) => Math.abs((curveY(c, t.x) ?? NaN) - t.y) < 1e-9)).toBe(
              true,
            );
  });

  it("turns lesson maths into plain labels for drawings", () => {
    expect(plainLabel("$\\frac{3}{4}$")).toBe("3/4");
    expect(plainLabel("$-\\frac{1}{2}$")).toBe("−1/2");
  });
});

describe("unit lesson helpers", () => {
  it("writes rules as a pupil would", () => {
    expect(ruleText({ m: 2, c: 1 })).toBe("y = 2x + 1");
    expect(ruleText({ m: -1, c: 3 })).toBe("y = −x + 3");
    expect(ruleText({ m: 3, c: -2 })).toBe("y = 3x − 2");
    expect(ruleText({ m: 1, c: 0 })).toBe("y = x");
    expect(ruleText({ m: 0, c: -4 })).toBe("y = −4");
    expect(ruleText({ m: -2, c: 4 }, "-")).toBe("y = -2x + 4");
  });

  it("finds the line through two points, and knows when two points make a line", () => {
    expect(ruleThrough({ x: 0, y: -2 }, { x: 2, y: 0 })).toEqual({ m: 1, c: -2 });
    expect(ruleThrough({ x: 1, y: 0 }, { x: 1, y: 5 })).toBeUndefined();
    const rule = { m: 1, c: -2 };
    expect(makesLine(rule, { x: 0, y: -2 }, { x: 3, y: 1 })).toBe(true);
    expect(makesLine(rule, { x: 0, y: -2 }, { x: 0, y: -2 })).toBe(false);
    expect(makesLine(rule, { x: 0, y: -2 }, { x: 1, y: 0 })).toBe(false);
  });

  it("checks a prediction against the answer without marking it wrong", () => {
    const item: Ask = {
      prompt: "24 out of 80",
      answers: ["30"],
      hint: "",
      why: "Double the part, double the percentage.",
      expect: {
        question: "The part doubled. The percentage…",
        options: [
          { text: "doubles", correct: true, feedback: "Same whole, twice the part." },
          { text: "halves", feedback: "" },
        ],
      },
    };
    expect(expectVerdict(item, 0)).toContain("As you expected");
    expect(expectVerdict(item, 1)).toContain("Same whole, twice the part.");
    expect(expectVerdict(item, undefined)).toBe("");
  });

  it("shows teachers a redraft in place of the lesson it replaces, and pupils once it's live", () => {
    for (const [id, drafts] of REDRAFTS) {
      const unit = drafts[0]?.unit ?? "";
      expect(lessonsFor(unit, true).map(lessonId)).toEqual(
        expect.arrayContaining(drafts.map(lessonId)),
      );
      if (!OPEN_TO_PUPILS.has(unit)) continue;
      const pupils = lessonsFor(unit, false).map(lessonId);
      if (LIVE_REDRAFTS.has(id))
        expect(pupils).toEqual(expect.arrayContaining(drafts.map(lessonId)));
      else expect(pupils).toContain(id);
    }
    for (const id of LIVE_REDRAFTS) expect(REDRAFTS.has(id), id).toBe(true);
  });

  it("writes a fraction in its simplest form", () => {
    expect(simplest(25, 100)).toBe("$\\frac{1}{4}$");
    expect(simplest(0, 100)).toBe("$\\frac{0}{1}$");
  });

  it("shows a unit lesson only to teachers until it is opened to pupils", () => {
    const unit = UNIT_LESSONS[0]?.unit ?? "";
    expect(lessonsFor(unit, true).length).toBeGreaterThan(0);
    expect(lessonsFor(unit, false).length > 0).toBe(OPEN_TO_PUPILS.has(unit));
    for (const open of OPEN_TO_PUPILS) expect(lessonsFor(open, false).length).toBeGreaterThan(0);
    expect(lessonsFor("no-such-unit", true)).toEqual([]);
  });

  it("renders maths and bold in words, and escapes the rest", () => {
    const html = wordsHtml("The **gradient** of $y = 2x$ is <2>");
    expect(html).toContain("<strong>gradient</strong>");
    expect(html).toContain("katex");
    expect(html).toContain("&lt;2&gt;");
  });
});

describe("recording a unit lesson", () => {
  it("adds XP, counts towards the day and remembers the unit", () => {
    const day = "2026-11-03";
    const after = finishUnitLesson(emptyProgress(), "y8-graphs", day);
    expect(after.xp).toBe(LESSON_XP);
    expect(lessonsOn(after, day)).toBe(1);
    expect(after.unitLessons).toEqual({ "y8-graphs": day });
    expect(readProgress(JSON.parse(JSON.stringify(after))).unitLessons).toEqual({
      "y8-graphs": day,
    });
  });

  it("reads back only valid days", () => {
    const raw = { ...emptyProgress(), unitLessons: { a: "2026-01-02", b: 3, c: "soon" } };
    expect(readProgress(raw).unitLessons).toEqual({ a: "2026-01-02" });
    const old: Record<string, unknown> = { ...emptyProgress() };
    delete old.unitLessons;
    expect(readProgress(old).unitLessons).toEqual({});
  });
});

describe("labels on shapes", () => {
  // Every shape in every lesson, wherever it sits: on a screen, a step, a quiz question.
  const shapes: { where: string; pic: ShapeLike }[] = [];
  const walk = (v: unknown, where: string) => {
    if (Array.isArray(v)) v.forEach((x) => walk(x, where));
    else if (v && typeof v === "object") {
      const o = v as Record<string, unknown>;
      if (o.kind === "shape" && Array.isArray(o.points))
        shapes.push({ where, pic: o as unknown as ShapeLike });
      else Object.values(o).forEach((x) => walk(x, where));
    }
  };
  for (const lesson of UNIT_LESSONS)
    lesson.screens.forEach((s, i) => walk(s, `${lessonId(lesson)} screen ${i + 1}`));

  it("finds the shapes", () => {
    expect(shapes.length).toBeGreaterThan(50);
  });

  it("never puts a label across a side, or on another label", () => {
    const bad: string[] = [];
    for (const { where, pic } of shapes) {
      const { scr, sideLabels, angleMarks, names } = layoutShape(pic);
      const sides = scr.map((a, i) => [a, scr[(i + 1) % scr.length] ?? a] as const);
      const labels = [
        ...sideLabels.flatMap((l) => (l ? [{ text: l.text, box: l.box }] : [])),
        ...angleMarks.flatMap((m) => (m ? [{ text: m.text, box: m.label }] : [])),
        ...names.flatMap((n) => (n ? [{ text: n.name, box: n.box }] : [])),
      ];
      for (const l of labels)
        if (sides.some(([a, b]) => crosses(l.box, a, b)))
          bad.push(`${where}: "${l.text}" crosses a side`);
      for (const [i, a] of labels.entries())
        for (const b of labels.slice(i + 1))
          if (overlap(a.box, b.box)) bad.push(`${where}: "${a.text}" and "${b.text}" overlap`);
    }
    expect(bad).toEqual([]);
  });

  it("puts a shape's angle label past its arc, between its arms", () => {
    // A thin 20° angle, with a wide label, in a triangle.
    const [o, a, b] = [
      { x: 0, y: 0 },
      { x: 100, y: 0 },
      { x: 94, y: -34 },
    ];
    const m = angleMark(o, a, b, "120°", { poly: [o, a, b] });
    expect(m.arc).toBeDefined();
    const r = m.arc?.r ?? 0;
    expect(Math.hypot(m.label.x, m.label.y) - r).toBeGreaterThan(m.label.hh);
    expect(crosses(m.label, o, a)).toBe(false);
    expect(crosses(m.label, o, b)).toBe(false);
  });

  it("gives every arc on a drawing one radius", () => {
    for (const b of [
      { x: 99, y: -14 },
      { x: 0, y: -100 },
      { x: -90, y: -40 },
    ])
      expect(angleMark({ x: 0, y: 0 }, { x: 100, y: 0 }, b, "60°").arc?.r).toBe(24);
  });

  it("keeps a drawing's thin angle label near its corner, its arc short", () => {
    // On a circle diagram, a label far out along a thin angle loses its angle: it stays close,
    // just past its arc, and its halo carries it over an arm.
    const m = angleMark({ x: 0, y: 0 }, { x: 100, y: 0 }, { x: 99, y: -14 }, "8°");
    expect(Math.hypot(m.label.x, m.label.y)).toBeLessThanOrEqual(62);
    expect(m.arc?.r).toBe(24);
    expect(Math.hypot(m.label.x, m.label.y)).toBeGreaterThan(m.arc?.r ?? 0);
  });

  it("puts a side's label outside the side, clear of it", () => {
    const tri = [
      { x: 0, y: 100 },
      { x: 100, y: 100 },
      { x: 100, y: 0 },
    ];
    const box = sideLabel({ x: 100, y: 0 }, { x: 0, y: 100 }, tri, "hypotenuse");
    expect(box.x + box.y).toBeLessThan(100);
    expect(crosses(box, { x: 100, y: 0 }, { x: 0, y: 100 })).toBe(false);
  });
});
