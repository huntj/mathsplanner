import { describe, expect, it } from "vitest";
import { course } from "@mathsplanner/learning";
import {
  blanksIn,
  lessonById,
  lessonId,
  lessonsFor,
  planSlides,
  STAGES,
  TEACH_PLANS,
  type TeachPlan,
  type TeachSlide,
} from "@mathsplanner/learning/unit-lessons";
import { wordsHtml } from "./unit-ui.tsx";

const PLANS = [...TEACH_PLANS.values()];
/** The years whose every lesson has a teacher plan so far. */
const PLANNED = ["Y7", "Y8", "Y9", "GF", "GH"];
const unitsOf = (stages: string[]) =>
  course.sections.filter((s) => stages.includes(s.stage)).flatMap((s) => s.units.map((u) => u.id));
const SECONDARY = new Set(unitsOf(["Y7", "Y8", "Y9", "GF", "GH"]));

/** Every bit of words a plan's screens show, with the lines' blanks too. */
const wordsOf = (s: TeachSlide): string[] => [
  s.title,
  ...s.text,
  ...(s.choices ?? []).map((c) => c.text),
  ...(s.shown ?? []),
  ...s.lines.flatMap((l) => [l.line, l.reason ?? "", l.blank ?? ""]),
  ...s.items.flatMap((i) => [i.prompt, i.changed ?? "", i.answer]),
  ...(s.boxes ?? []).flatMap((b) => [b.label, b.text, b.reveal ?? ""]),
  s.answer ?? "",
  ...s.notes,
];

const where = (p: TeachPlan) => p.lesson;

describe("teacher plans", () => {
  it("teach secondary lessons that have a method card", () => {
    expect(PLANS.length).toBeGreaterThan(0);
    for (const plan of PLANS) {
      const lesson = lessonById(plan.lesson, true);
      expect(lesson, where(plan)).toBeDefined();
      expect(SECONDARY.has(lesson?.unit ?? ""), where(plan)).toBe(true);
      expect(lesson?.method?.length, where(plan)).toBeGreaterThan(1);
    }
  });

  it("cover every lesson a teacher sees in the years planned so far", () => {
    const lessons = unitsOf(PLANNED).flatMap((unit) => lessonsFor(unit, true));
    expect(lessons.length).toBeGreaterThan(0);
    const missing = lessons.map(lessonId).filter((id) => !TEACH_PLANS.has(id));
    expect(missing).toEqual([]);
  });

  it("have every stage, filled in as agreed", () => {
    for (const plan of PLANS) {
      const at = where(plan);
      expect(plan.preflight.length, at).toBeGreaterThanOrEqual(3);
      expect(plan.preflight.length, at).toBeLessThanOrEqual(4);
      for (const q of plan.preflight) expect(q.reteach.length, at).toBeGreaterThan(20);
      expect(plan.problem.steps.length, at).toBeGreaterThanOrEqual(2);
      expect(plan.hinge.options.length, at).toBeGreaterThanOrEqual(3);
      expect(
        plan.hinge.options.filter((o) => o.correct),
        at,
      ).toHaveLength(1);
      for (const o of plan.hinge.options) expect(o.means, at).not.toBe("");
      expect(plan.faded, at).toHaveLength(3);
      for (const e of plan.faded) expect(e.steps.length, at).toBeGreaterThanOrEqual(2);
      expect(plan.youDo.steps.length, at).toBeGreaterThanOrEqual(2);
      expect(plan.change.length, at).toBeGreaterThanOrEqual(4);
      expect(
        plan.change.slice(1).every((i) => i.changed),
        `${at}: say what changed`,
      ).toBe(true);
      expect(plan.unknown.length, at).toBeGreaterThanOrEqual(3);
      expect(plan.contexts.length, at).toBeGreaterThanOrEqual(2);
      expect(plan.exit, at).toHaveLength(3);
    }
  });

  it("run in the agreed order, with words that render and blanks fading from the end", () => {
    const order = Object.values(STAGES).map((s) => s.name);
    for (const plan of PLANS) {
      const lesson = lessonById(plan.lesson, true);
      if (!lesson) continue;
      const slides = planSlides(plan, lesson);
      const parts = [...new Set(slides.map((s) => s.part))];
      expect(parts, where(plan)).toEqual(order);
      for (const s of slides)
        for (const w of wordsOf(s)) {
          expect(w, where(plan)).not.toMatch(/undefined|NaN|\[object/);
          expect(w.split("$").length % 2, `${where(plan)}: ${w}`).toBe(1);
          expect(wordsHtml(w), `${where(plan)}: ${w}`).not.toContain("katex-error");
        }
      const faded = slides.filter((s) => s.stage === "wedo");
      faded.forEach((s, k) => {
        const blank = s.lines.map((l) => (l.blank ? 1 : 0)).join("");
        const n = s.lines.length;
        const b = blanksIn(k, n);
        expect(blank, where(plan)).toBe("0".repeat(n - b) + "1".repeat(b));
      });
    }
  });
});

describe("symmetry pictures", () => {
  const plan = TEACH_PLANS.get("y7-lines/symmetry");
  const lesson = lessonById("y7-lines/symmetry", true);
  it("show the folds dashed, then the shape turning, step by step", () => {
    expect(plan && lesson).toBeTruthy();
    if (!plan || !lesson) return;
    const slides = planSlides(plan, lesson);
    const worked = slides.filter((s) => s.stage === "ido" || s.stage === "wedo");
    expect(worked.length).toBeGreaterThan(1);
    for (const s of worked) {
      const [folds, turns] = s.lines.map((l) => l.picture);
      expect(folds?.kind === "shape" && folds.mirrors?.length, String(s.title)).toBeTruthy();
      expect(turns?.kind === "shape" && turns.turn?.order, String(s.title)).toBeTruthy();
    }
    const hinge = slides.find((s) => s.stage === "hinge");
    expect(hinge?.revealPicture?.kind === "shape" && hinge.revealPicture.mirrors).toHaveLength(2);
  });
});
