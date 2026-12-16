// Display questions for Teach: boxes of questions, each box one skill at one difficulty (the
// generator's depth), up to twelve questions in all. Each question keeps its seed, so the same
// questions come back. Sets can be saved by name in this browser, for a teacher to open again on
// the same computer. Nothing about pupils is kept. "Just the maths" shows the questions at
// difficulties 1 and 2 without their stories, where a skill has a plain form.
import {
  PLAIN_WORDS,
  questionWords,
  type Depth,
  type Question,
  type Stage,
} from "@mathsplanner/core";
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

/** A box of questions: one skill at one difficulty, a seed for each question. */
export interface DisplayGroup {
  skill: string;
  depth: Depth;
  seeds: number[];
  /** Just the maths for this box, over the set's choice. */
  bare?: boolean;
}

export interface DisplaySet {
  name: string;
  stage: Stage;
  strand: string;
  groups: DisplayGroup[];
  /** Just the maths: questions without their stories, where they have a plain form. */
  bare?: true;
}

/** How many questions the boxes hold between them. */
export const countOf = (groups: readonly DisplayGroup[]) =>
  groups.reduce((n, g) => n + g.seeds.length, 0);

/** The boxes' questions in order, as rows: one skill, difficulty and seed each. */
export const rowsOf = (groups: readonly DisplayGroup[]): DisplayRow[] =>
  groups.flatMap((g) => g.seeds.map((seed) => ({ skill: g.skill, depth: g.depth, seed })));

/** Questions in a row, as boxes: each run of one skill at one difficulty is a box. */
export function groupsOf(rows: readonly DisplayRow[]): DisplayGroup[] {
  const groups: DisplayGroup[] = [];
  for (const r of rows) {
    const last = groups.at(-1);
    if (last && last.skill === r.skill && last.depth === r.depth) last.seeds.push(r.seed);
    else groups.push({ skill: r.skill, depth: r.depth, seeds: [r.seed] });
  }
  return groups;
}

/** A new box of `count` questions, as many as fit under the limit. */
export function newGroup(
  groups: readonly DisplayGroup[],
  skill: string,
  depth: Depth,
  count: number,
): DisplayGroup[] {
  const room = Math.min(count, MAX_QUESTIONS - countOf(groups));
  if (room <= 0) return [...groups];
  return [...groups, { skill, depth, seeds: Array.from({ length: room }, newSeed) }];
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

/** Seeds sampled to see whether a skill's questions have plain forms, and need them. */
const SAMPLE = 8;
const plainCache = new Map<string, { plain: boolean; wordy: boolean }>();

/**
 * What Just the maths does for a skill at a difficulty, from a sample of its questions: whether
 * any has a plain form, and whether any keeps more than a few words without one.
 */
function plainInfo(skill: string, depth: Depth): { plain: boolean; wordy: boolean } {
  const key = `${skill}|${depth}`;
  const cached = plainCache.get(key);
  if (cached) return cached;
  const info = { plain: false, wordy: false };
  const generator = byId.get(skill);
  if (generator?.depths.includes(depth) && depth <= 2) {
    for (let seed = 1; seed <= SAMPLE; seed++) {
      try {
        const q = generator.generate({ depth, numbers: "standard", seed, bare: true });
        if (q.key.bare) info.plain = true;
        else if (questionWords(q) > PLAIN_WORDS) info.wordy = true;
      } catch {
        // A seed that cannot make a question says nothing either way.
      }
    }
  }
  plainCache.set(key, info);
  return info;
}

/** Whether a skill has a plain form at a difficulty, for Just the maths. */
export const plainAvailable = (skill: string, depth: Depth): boolean =>
  plainInfo(skill, depth).plain;

/** Whether a question is still wordy although Just the maths is on, so its card says so. */
export const hasWords = (q: Question): boolean => !q.key.bare && questionWords(q) > PLAIN_WORDS;

/** Whether a box shows Just the maths: its own choice, else the set's. */
export const boxBare = (group: DisplayGroup, setBare: boolean) => group.bare ?? setBare;

/** Why a box keeps its words although Just the maths is on, or nothing if it does not. */
export function wordsKept(group: DisplayGroup, setBare: boolean): string | undefined {
  if (!boxBare(group, setBare)) return undefined;
  if (group.depth > 2) return "Keeps its words at this difficulty.";
  const info = plainInfo(group.skill, group.depth);
  if (info.wordy && !info.plain) return "No version without words yet.";
  return undefined;
}

/** A row's question, trying the next few seeds if one cannot be made. */
export function displayQuestion(row: DisplayRow, bare = false): Question | undefined {
  const generator = byId.get(row.skill);
  if (!generator) return undefined;
  for (let i = 0; i < TRIES; i++) {
    try {
      return generator.generate({
        depth: row.depth,
        numbers: "standard",
        seed: row.seed + i,
        ...(bare ? { bare: true } : {}),
      });
    } catch {
      // Some seeds cannot make a question at some depths; the next one usually can.
    }
  }
  return undefined;
}

const isDepth = (d: unknown): d is Depth => d === 1 || d === 2 || d === 3 || d === 4 || d === 5;

const isRow = (r: unknown): r is DisplayRow => {
  if (typeof r !== "object" || r === null) return false;
  const { skill, depth, seed } = r as Record<string, unknown>;
  return typeof skill === "string" && byId.has(skill) && isDepth(depth) && typeof seed === "number";
};

/** A saved set's boxes: its own, or older sets' rows of questions made into boxes. */
function savedGroups(groups: unknown, rows: unknown): DisplayGroup[] | undefined {
  if (Array.isArray(groups))
    return groups.flatMap((g: unknown): DisplayGroup[] => {
      if (typeof g !== "object" || g === null) return [];
      const { skill, depth, seeds, bare } = g as Record<string, unknown>;
      if (!Array.isArray(seeds)) return [];
      const kept = seeds.filter((seed) => isRow({ skill, depth, seed })) as number[];
      if (!kept.length) return [];
      const group = { skill: skill as string, depth: depth as Depth, seeds: kept };
      return [typeof bare === "boolean" ? { ...group, bare } : group];
    });
  if (Array.isArray(rows)) return groupsOf(rows.filter(isRow));
  return undefined;
}

/** The first `max` questions of the boxes, dropping any box left empty. */
function upTo(groups: DisplayGroup[], max: number): DisplayGroup[] {
  let left = max;
  return groups.flatMap((g) => {
    const seeds = g.seeds.slice(0, left);
    left -= seeds.length;
    return seeds.length ? [{ ...g, seeds }] : [];
  });
}

/** Reads back saved sets, dropping anything that is not a set of known skills. */
export function readSets(json: string | null): DisplaySet[] {
  try {
    const parsed: unknown = JSON.parse(json ?? "[]");
    if (!Array.isArray(parsed)) return [];
    return parsed.flatMap((s: unknown): DisplaySet[] => {
      if (typeof s !== "object" || s === null) return [];
      const { name, stage, strand, groups, rows, bare } = s as Record<string, unknown>;
      if (typeof name !== "string" || !name.trim() || typeof stage !== "string") return [];
      const kept = savedGroups(groups, rows);
      if (typeof strand !== "string" || !kept) return [];
      const set = {
        name: name.trim(),
        stage: stage as Stage,
        strand,
        groups: upTo(kept, MAX_QUESTIONS),
      };
      return [bare === true ? { ...set, bare: true as const } : set];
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
