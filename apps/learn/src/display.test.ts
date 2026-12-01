import { describe, expect, it } from "vitest";
import { generators } from "@mathsplanner/generators";
import {
  depthsOf,
  displayQuestion,
  nearestDepth,
  readSets,
  renamed,
  withoutSet,
  withSet,
  type DisplaySet,
} from "./display.ts";

const skill = generators.find((g) => g.depths.length > 1 && !g.depths.includes(3))?.id ?? "";
const set = (name: string): DisplaySet => ({
  name,
  stage: "Y8",
  strand: "algebra",
  rows: [{ skill, depth: depthsOf(skill)[0] ?? 1, seed: 7 }],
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

  it("reads back saved sets and drops anything that is not one", () => {
    const saved = JSON.stringify([
      set("Good"),
      { name: "", stage: "Y8", strand: "algebra", rows: [] },
      { name: "Odd rows", stage: "Y8", strand: "algebra", rows: [{ skill, depth: 9, seed: 1 }, 5] },
      "nonsense",
    ]);
    const sets = readSets(saved);
    expect(sets.map((s) => [s.name, s.rows.length])).toEqual([
      ["Good", 1],
      ["Odd rows", 0],
    ]);
    expect(readSets("{not json")).toEqual([]);
    expect(readSets(null)).toEqual([]);
  });
});
