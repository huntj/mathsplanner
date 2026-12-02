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

  it("covers Year 7's variation questions", () => {
    const year7 = ITEMS.filter(({ lesson }) => lesson.startsWith("y7-"));
    const varied = year7.filter(({ item }) => item.vary);
    // The rest are facts with no numbers to change, such as "Is 1 a prime number?".
    expect(varied.length / year7.length).toBeGreaterThan(0.95);
  });

  it("gives questions that differ, render and keep their answers", () => {
    expect(VARIED.length).toBeGreaterThan(0);
    for (const { lesson, item } of VARIED) {
      const copies = copiesOf(item, MAX_COPIES, "test");
      expect(copies.length, `${lesson}: ${item.prompt}`).toBeGreaterThanOrEqual(2);
      for (const c of copies) {
        expect(c.prompt).not.toBe(item.prompt);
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
