import { describe, expect, it } from "vitest";
import { generators } from "@mathsplanner/generators";
import {
  boxBare,
  countOf,
  depthsOf,
  displayQuestion,
  groupsOf,
  hasWords,
  MAX_QUESTIONS,
  nearestDepth,
  newGroup,
  plainAvailable,
  readSets,
  renamed,
  withoutSet,
  withSet,
  wordsKept,
  type DisplaySet,
} from "./display.ts";

const skill = generators.find((g) => g.depths.length > 1 && !g.depths.includes(3))?.id ?? "";
const set = (name: string): DisplaySet => ({
  name,
  stage: "Y8",
  strand: "algebra",
  groups: [{ skill, depth: depthsOf(skill)[0] ?? 1, seeds: [7] }],
});

describe("display questions", () => {
  it("makes the same question from the same row, and another from a new seed", () => {
    const row = { skill, depth: depthsOf(skill)[0] ?? 1, seed: 42 };
    const a = displayQuestion(row);
    expect(a).toBeDefined();
    expect(displayQuestion(row)).toEqual(a);
    expect(displayQuestion({ ...row, seed: 43 })).not.toEqual(a);
    expect(displayQuestion({ ...row, skill: "no-such-skill" })).toBeUndefined();
  });

  it("moves to the nearest difficulty a skill has", () => {
    const depths = depthsOf(skill);
    expect(depths).not.toContain(3);
    expect(depths).toContain(nearestDepth(skill, 3));
    for (const d of depths) expect(nearestDepth(skill, d)).toBe(d);
  });

  it("saves sets by name, replacing one of the same name, and renames and deletes them", () => {
    let sets = withSet([], set("Year 8 starter"));
    sets = withSet(sets, set("Algebra recap"));
    sets = withSet(sets, { ...set("year 8 starter "), strand: "number" });
    expect(sets.map((s) => s.name)).toEqual(["Algebra recap", "year 8 starter"]);
    expect(sets[1]?.strand).toBe("number");
    sets = renamed(sets, "Algebra recap", "Monday starter");
    expect(sets.map((s) => s.name)).toEqual(["Monday starter", "year 8 starter"]);
    expect(withoutSet(sets, "MONDAY STARTER").map((s) => s.name)).toEqual(["year 8 starter"]);
  });

  it("adds boxes of one topic at one difficulty, up to the limit", () => {
    const depth = depthsOf(skill)[0] ?? 1;
    let groups = newGroup([], skill, depth, 3);
    expect(groups).toHaveLength(1);
    expect(groups[0]?.seeds).toHaveLength(3);
    expect(new Set(groups[0]?.seeds).size).toBe(3);
    groups = newGroup(groups, skill, depth, 20);
    expect(countOf(groups)).toBe(MAX_QUESTIONS);
    expect(newGroup(groups, skill, depth, 1)).toEqual(groups);
  });

  it("makes a row of questions into boxes, one for each run of the same", () => {
    const d = depthsOf(skill)[0] ?? 1;
    const rows = [1, 2, 3].map((seed) => ({ skill, depth: d, seed }));
    const other = { skill: "no-such-skill", depth: d, seed: 4 };
    expect(groupsOf([...rows, other, { ...other, seed: 5 }, { skill, depth: d, seed: 1 }])).toEqual(
      [
        { skill, depth: d, seeds: [1, 2, 3] },
        { skill: "no-such-skill", depth: d, seeds: [4, 5] },
        { skill, depth: d, seeds: [1] },
      ],
    );
  });

  it("reads back saved sets, older ones in rows too, and drops anything that is not one", () => {
    const d = depthsOf(skill)[0] ?? 1;
    const saved = JSON.stringify([
      set("Good"),
      { name: "", stage: "Y8", strand: "algebra", groups: [] },
      { name: "Odd rows", stage: "Y8", strand: "algebra", rows: [{ skill, depth: 9, seed: 1 }, 5] },
      {
        name: "Older",
        stage: "Y8",
        strand: "algebra",
        rows: [1, 2].map((seed) => ({ skill, depth: d, seed })),
      },
      {
        name: "Too many",
        stage: "Y8",
        strand: "algebra",
        groups: [{ skill, depth: d, seeds: Array.from({ length: 20 }, (_, i) => i) }],
      },
      "nonsense",
    ]);
    const sets = readSets(saved);
    expect(sets.map((s) => [s.name, countOf(s.groups)])).toEqual([
      ["Good", 1],
      ["Odd rows", 0],
      ["Older", 2],
      ["Too many", MAX_QUESTIONS],
    ]);
    expect(sets[2]?.groups).toEqual([{ skill, depth: d, seeds: [1, 2] }]);
    expect(readSets("{not json")).toEqual([]);
    expect(readSets(null)).toEqual([]);
  });

  describe("Just the maths", () => {
    const plain = "Y7-RAT-03.a";

    it("shows the plain form at difficulties 1 and 2 where a skill has one", () => {
      expect(plainAvailable(plain, 1)).toBe(true);
      expect(plainAvailable(plain, 4)).toBe(false);
      const row = { skill: plain, depth: 1 as const, seed: 5 };
      const full = displayQuestion(row);
      const bare = displayQuestion(row, true);
      expect(full?.key.bare).toBeUndefined();
      expect(bare?.key.bare).toBe(true);
      expect(bare?.parts.map((p) => p.answer)).toEqual(full?.parts.map((p) => p.answer));
      expect(displayQuestion({ ...row, depth: 4 }, true)?.key.bare).toBeUndefined();
    });

    it("lets a box override the set, and says why a box keeps its words", () => {
      const box = { skill: plain, depth: 1 as const, seeds: [1] };
      expect(boxBare(box, true)).toBe(true);
      expect(boxBare({ ...box, bare: false }, true)).toBe(false);
      expect(boxBare({ ...box, bare: true }, false)).toBe(true);
      expect(wordsKept(box, true)).toBeUndefined();
      expect(wordsKept(box, false)).toBeUndefined();
      expect(wordsKept({ ...box, depth: 4 }, true)).toMatch(/keeps its words/i);
    });

    it("says a box keeps its words only when its questions are wordy", () => {
      const wordy = (id: string, short: boolean) =>
        generators.find(
          (g) =>
            g.id.startsWith(id) &&
            g.depths.includes(1) &&
            !plainAvailable(g.id, 1) &&
            [1, 2, 3].every((seed) => {
              const q = displayQuestion({ skill: g.id, depth: 1, seed }, true);
              return q !== undefined && (short ? !hasWords(q) : hasWords(q));
            }),
        )?.id ?? "";
      const short = wordy("Y7", true);
      const long = wordy("GF", false);
      expect(short && long).toBeTruthy();
      expect(wordsKept({ skill: short, depth: 1, seeds: [1] }, true)).toBeUndefined();
      expect(wordsKept({ skill: long, depth: 1, seeds: [1] }, true)).toMatch(/no version/i);
    });

    it("saves the switch with the set and each box's own choice", () => {
      const saved = JSON.stringify([
        { ...set("On"), bare: true, groups: [{ skill: plain, depth: 1, seeds: [3], bare: false }] },
        { ...set("Off"), bare: "yes" },
      ]);
      const [on, off] = readSets(saved);
      expect(on?.bare).toBe(true);
      expect(on?.groups[0]?.bare).toBe(false);
      expect(off?.bare).toBeUndefined();
      expect(off?.groups[0]?.bare).toBeUndefined();
    });
  });
});
