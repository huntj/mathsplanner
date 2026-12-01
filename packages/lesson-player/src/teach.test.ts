import { describe, expect, it } from "vitest";
import {
  lessonId,
  REDRAFT_LESSONS,
  teachSlide,
  teachSlides,
  UNIT_LESSONS,
  untold,
  type Screen,
  type TeachSlide,
} from "@mathsplanner/learning/unit-lessons";
import { wordsHtml } from "./unit-ui.tsx";

const LESSONS = [...UNIT_LESSONS, ...REDRAFT_LESSONS];

/** Every bit of words a slide shows. */
const wordsOf = (s: TeachSlide): string[] => [
  s.title,
  ...s.text,
  ...(s.choices ?? []).map((c) => c.text),
  ...(s.shown ?? []),
  ...s.lines.flatMap((l) => [l.line, l.reason ?? ""]),
  ...s.items.flatMap((i) => [
    i.prompt,
    i.changed ?? "",
    ...(i.options ?? []),
    ...i.lines.map((l) => l.line),
    i.answer,
  ]),
  s.answer ?? "",
  ...s.notes,
];

describe("teaching a lesson", () => {
  it("turns every screen of every lesson into words that render, with a title and an answer", () => {
    let screens = 0;
    for (const lesson of LESSONS) {
      for (const [i, slide] of teachSlides(lesson).entries()) {
        screens++;
        const where = `${lessonId(lesson)} screen ${i + 1}`;
        expect(slide.title, where).not.toBe("");
        // "undefined" only where the lesson says it, as in "tan 90° is undefined".
        const says = JSON.stringify(lesson.screens[i]).includes("undefined");
        for (const w of wordsOf(slide)) {
          expect(w, where).not.toMatch(says ? /NaN|\[object/ : /undefined|NaN|\[object/);
          expect(w.split("$").length % 2, `${where}: ${w}`).toBe(1);
          expect(wordsHtml(w), `${where}: ${w}`).not.toContain("katex-error");
        }
        // Anything a pupil answers has an answer to reveal, on the slide or on each item.
        const kind = lesson.screens[i]?.kind;
        if (kind !== "explain")
          expect(Boolean(slide.answer) || slide.items.every((t) => t.answer), where).toBe(true);
        if (slide.wrong !== undefined) expect(slide.shown?.[slide.wrong], where).toBeDefined();
      }
    }
    expect(screens).toBeGreaterThan(5000);
  });

  it("keeps a worked example's own lines, and works a balance through", () => {
    const worked: Screen = {
      kind: "worked",
      title: "Watch",
      problem: "Solve $3x - 4 = 11$.",
      steps: [{ line: "Add 4: $3x = 15$", note: "The − 4 comes off first." }, { line: "$x = 5$" }],
      done: "$x = 5$.",
    };
    const slide = teachSlide(worked);
    expect(slide.title).toBe("Solve $3x - 4 = 11$.");
    expect(slide.lines.map((l) => l.line)).toEqual(["Add 4: $3x = 15$", "$x = 5$"]);
    expect(slide.notes).toEqual(["The − 4 comes off first."]);

    const balance = teachSlide({
      kind: "balance",
      title: "Solve $5x + 2 = 2x + 14$",
      a: 5,
      b: 2,
      c: 14,
      d: 2,
      letter: "x",
      done: "$x = 4$",
    });
    expect(balance.lines.map((l) => l.line)).toEqual([
      "Take 2x from both sides: $3x + 2 = 14$",
      "Take 2 from both sides: $3x = 12$",
      "Divide both sides by 3: $x = 4$",
    ]);
  });

  it("leaves out what a pupil is told to tap or drag", () => {
    expect(untold("Numbers below zero are negative. Tap where each one goes.")).toBe(
      "Numbers below zero are negative.",
    );
    expect(untold("Drag the two dots so the line is $y = x - 2$.")).toBe("");
    const order = teachSlide({
      kind: "order",
      title: "Tap from smallest to largest.",
      items: ["$-9$", "$-4$", "$0$"],
      first: "smallest",
      last: "largest",
      hint: "",
      done: "",
    });
    expect(order.title).toBe("Order from smallest to largest.");
    expect(order.shown).not.toEqual(["$-9$", "$-4$", "$0$"]);
    expect(order.answer).toBe("From smallest to largest: $-9$, $-4$, $0$");
  });

  it("fills a typed answer into its line of working", () => {
    const slide = teachSlide({
      kind: "calc",
      title: "Solve $2x + 7 = 19$.",
      lines: [
        { before: "Take 7: $2x =$", answer: "12", hint: "" },
        { before: "Angle $a =$", answer: "34", after: "$°$", hint: "" },
      ],
      done: "$x = 6$.",
    });
    expect(slide.lines.map((l) => l.line)).toEqual(["Take 7: $2x = 12$", "Angle $a = 34°$"]);
  });
});
