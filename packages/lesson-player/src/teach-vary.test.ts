// "More like this": the variation questions in teacher plans that a teacher can expand into up to
// ten more with new numbers. Each pattern must give questions that differ, render, and read well.
import { describe, expect, it } from "vitest";
import {
  copiesOf,
  MAX_COPIES,
  TEACH_PLANS,
  type PlanItem,
} from "@mathsplanner/learning/unit-lessons";
import { wordsHtml } from "./unit-ui.tsx";

const ITEMS = [...TEACH_PLANS.values()].flatMap((plan) =>
  [...plan.change, ...plan.unknown].map((item) => ({ lesson: plan.lesson, item })),
);
const VARIED = ITEMS.filter(({ item }) => item.vary);

describe("more like this", () => {
  it("gives the same copies for the same seed, each new and different", () => {
    const item: PlanItem = {
      prompt: "Work out $2 + 3$.",
      answer: "$5$",
      vary: (r) => {
        const [a, b] = [r.int(1, 9), r.int(1, 9)];
        return { prompt: `Work out $${a} + ${b}$.`, answer: `$${a + b}$` };
      },
    };
    const copies = copiesOf(item, MAX_COPIES, "seed");
    expect(copies).toHaveLength(MAX_COPIES);
    expect(copiesOf(item, MAX_COPIES, "seed")).toEqual(copies);
    expect(copiesOf(item, MAX_COPIES, "other")).not.toEqual(copies);
    const prompts = copies.map((c) => c.prompt);
    expect(new Set(prompts).size).toBe(MAX_COPIES);
    expect(prompts).not.toContain(item.prompt);
    expect(copiesOf(item, 3, "seed")).toHaveLength(3);
    expect(copiesOf({ prompt: "No numbers" }, 5, "seed")).toEqual([]);
  });

  // Choosing copies that share few numbers once favoured "5 left, 5 up" for using one number.
  it("doesn't favour copies that repeat a number", () => {
    const item: PlanItem = {
      prompt: "3 left, 4 up?",
      answer: "$(-3, 4)$",
      vary: (r) => {
        const [a, b] = [r.int(1, 9), r.int(1, 9)];
        return { prompt: `${a} left, ${b} up?`, answer: `$(${-a}, ${b})$` };
      },
    };
    for (const seed of ["a", "b", "c", "d", "e"]) {
      const pairs = copiesOf(item, MAX_COPIES, seed).filter((c) => {
        const [a, b] = c.prompt.match(/\d+/g) ?? [];
        return a === b;
      });
      expect(pairs.length, seed).toBeLessThanOrEqual(2);
    }
  });

  // The rest are facts with no numbers to change, such as "Is 1 a prime number?" or "Name the
  // four tests for congruence".
  it.each([
    ["y7-", 0.95],
    ["y8-", 0.8],
    ["y9-", 0.85],
    ["gf-calculation/", 0.8],
    ["gf-rounding/", 0.8],
    ["gf-powers/", 0.8],
    ["gf-factors/", 0.8],
    ["gf-fdp/", 0.8],
    ["gf-percentages/", 0.8],
    ["gf-growth-decay/", 0.8],
    ["gf-ratio-", 0.8],
    ["gf-proportion/", 0.8],
    ["gf-rates/", 0.8],
    ["gf-measures/", 0.8],
    ["gf-equations/", 0.8],
    ["gf-expressions-", 0.8],
    ["gf-formulae/", 0.8],
    ["gf-graphs/", 0.7],
    ["gf-proof/", 0.7],
    ["gf-quadratics/", 0.8],
    ["gf-sequences/", 0.8],
    ["gf-simultaneous/", 0.7],
    ["gf-straight-line/", 0.8],
    ["gf-angles/", 0.65],
    ["gf-area/", 0.8],
    ["gf-averages/", 0.55],
    ["gf-circles/", 0.7],
    ["gf-constructions/", 0.65],
    ["gf-data/", 0.25],
    ["gf-probability-", 0.65],
    ["gf-shapes/", 0.2],
    ["gf-similarity/", 0.5],
    ["gf-transformations/", 0.7],
    ["gf-trigonometry/", 0.8],
    ["gf-vectors/", 0.55],
    ["gh-surds/", 0.85],
    ["gh-fdp/", 0.85],
    ["gh-proportion/", 0.6],
    ["gh-expressions/", 0.8],
    ["gh-equations/", 0.65],
    ["gh-quadratics/", 0.8],
    ["gh-sequences/", 0.7],
    ["gh-graphs/", 0.6],
    ["gh-transformations/", 0.65],
    ["gh-circles/", 0.6],
    ["gh-trigonometry/", 0.4],
    ["gh-data/", 0.3],
    ["gh-probability/", 0.05],
  ] as const)("covers the variation questions in %s lessons", (year, share) => {
    const inYear = ITEMS.filter(({ lesson }) => lesson.startsWith(year));
    const varied = inYear.filter(({ item }) => item.vary);
    expect(varied.length / inYear.length).toBeGreaterThan(share);
  });

  it("gives questions that differ, render and keep their answers", () => {
    expect(VARIED.length).toBeGreaterThan(0);
    for (const { lesson, item } of VARIED) {
      const copies = copiesOf(item, MAX_COPIES, "test");
      expect(copies.length, `${lesson}: ${item.prompt}`).toBeGreaterThanOrEqual(2);
      for (const c of copies) {
        // A question that keeps its words, such as "Find x.", has a new picture instead.
        if (c.prompt === item.prompt) expect(c.picture).not.toEqual(item.picture);
        else expect(c.prompt).not.toBe(item.prompt);
        for (const words of [c.prompt, c.answer]) {
          const where = `${lesson}: ${item.prompt} → ${words}`;
          expect(words.trim(), where).not.toBe("");
          expect(words.split("$").length % 2, where).toBe(1);
          expect(words, where).not.toMatch(/NaN|undefined|Infinity|\[object|e[-+]\d/);
          expect(
            [...words].some((ch) => ch.charCodeAt(0) < 32),
            where,
          ).toBe(false);
          expect(wordsHtml(words), where).not.toContain("katex-error");
        }
      }
    }
  });
});
