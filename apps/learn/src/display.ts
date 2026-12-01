// Display questions for Teach: a set of up to twelve questions, each a skill at a difficulty (the
// generator's depth) with a seed, so the same questions come back. Sets can be saved by name in
// this browser, for a teacher to open again on the same computer. Nothing about pupils is kept.
import type { Depth, Question, Stage } from "@mathsplanner/core";
import { generators } from "@mathsplanner/generators";

export const MAX_QUESTIONS = 12;
const SETS_KEY = "learn-maths:teach-sets";
/** Seeds to try past one that cannot make a question, before giving up. */
const TRIES = 10;

export interface DisplayRow {
  skill: string;
  depth: Depth;
  seed: number;
}

export interface DisplaySet {
  name: string;
  stage: Stage;
  strand: string;
  rows: DisplayRow[];
}

const byId = new Map(generators.map((g) => [g.id, g]));

/** The difficulties a skill's questions come at. */
export const depthsOf = (skill: string): readonly Depth[] => byId.get(skill)?.depths ?? [];

/** The difficulty asked for, or the nearest one the skill has. */
export function nearestDepth(skill: string, depth: Depth): Depth {
  const depths = depthsOf(skill);
  if (depths.includes(depth)) return depth;
  return depths.reduce<Depth>(
    (best, d) => (Math.abs(d - depth) < Math.abs(best - depth) ? d : best),
    depths[0] ?? 1,
  );
}

export const newSeed = () => 1 + Math.floor(Math.random() * 2_000_000_000);

/** A row's question, trying the next few seeds if one cannot be made. */
export function displayQuestion(row: DisplayRow): Question | undefined {
  const generator = byId.get(row.skill);
  if (!generator) return undefined;
  for (let i = 0; i < TRIES; i++) {
    try {
      return generator.generate({ depth: row.depth, numbers: "standard", seed: row.seed + i });
    } catch {
      // Some seeds cannot make a question at some depths; the next one usually can.
    }
  }
  return undefined;
}

const isDepth = (d: unknown): d is Depth => d === 1 || d === 2 || d === 3 || d === 4 || d === 5;

/** Reads back saved sets, dropping anything that is not a set of known skills. */
export function readSets(json: string | null): DisplaySet[] {
  try {
    const parsed: unknown = JSON.parse(json ?? "[]");
    if (!Array.isArray(parsed)) return [];
    return parsed.flatMap((s: unknown): DisplaySet[] => {
      if (typeof s !== "object" || s === null) return [];
      const { name, stage, strand, rows } = s as Record<string, unknown>;
      if (typeof name !== "string" || !name.trim() || typeof stage !== "string") return [];
      if (typeof strand !== "string" || !Array.isArray(rows)) return [];
      const kept = rows.flatMap((r: unknown): DisplayRow[] => {
        if (typeof r !== "object" || r === null) return [];
        const { skill, depth, seed } = r as Record<string, unknown>;
        return typeof skill === "string" &&
          byId.has(skill) &&
          isDepth(depth) &&
          typeof seed === "number"
          ? [{ skill, depth, seed }]
          : [];
      });
      return [
        { name: name.trim(), stage: stage as Stage, strand, rows: kept.slice(0, MAX_QUESTIONS) },
      ];
    });
  } catch {
    return [];
  }
}

export function loadSets(): DisplaySet[] {
  try {
    return readSets(localStorage.getItem(SETS_KEY));
  } catch {
    return [];
  }
}

export function saveSets(sets: readonly DisplaySet[]) {
  try {
    localStorage.setItem(SETS_KEY, JSON.stringify(sets));
  } catch {
    // Storage may be blocked or full; the set stays on screen, just not saved.
  }
}

const same = (a: string, b: string) => a.trim().toLowerCase() === b.trim().toLowerCase();
const byName = (a: DisplaySet, b: DisplaySet) => a.name.localeCompare(b.name);

/** The sets with this one saved: over any of the same name, else added, in name order. */
export const withSet = (sets: readonly DisplaySet[], set: DisplaySet): DisplaySet[] =>
  [...sets.filter((s) => !same(s.name, set.name)), { ...set, name: set.name.trim() }].sort(byName);

export const withoutSet = (sets: readonly DisplaySet[], name: string): DisplaySet[] =>
  sets.filter((s) => !same(s.name, name));

/** The sets with one renamed; a set already called the new name is replaced. */
export function renamed(sets: readonly DisplaySet[], from: string, to: string): DisplaySet[] {
  const set = sets.find((s) => same(s.name, from));
  if (!set || !to.trim()) return [...sets];
  return withSet(withoutSet(sets, from), { ...set, name: to });
}
