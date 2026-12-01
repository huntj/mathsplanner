// Helpers for lessons rebuilt on the stepped template (docs/proposals/lesson-stepped.md): a
// real-world problem; the rule and an Explore; a check of what the method needs; the method shown,
// then typed a line at a time; practice with the unknown moving; new looks and a
// spot-the-mistake; the problem again; an exit check; and a summary to copy into a book.
import { PROBLEMS } from "./problems.ts";
import type {
  NumberLinePic,
  Picture,
  RelationPic,
  Screen,
  UnitLesson,
  Variation,
  Words,
} from "./types.ts";

export const find = (list: readonly UnitLesson[], id: string) => list.find((l) => l.id === id);

/** A screen moved into a part of the lesson plan, by its tag. */
export const tagged = (tag: string, screen: Screen): Screen => ({ ...screen, tag });

/** A question that stays in words, with the reason: a number check, say. */
export const words = (screen: Screen, why: string): Screen => ({ ...screen, wordsOnly: why });

/**
 * A lesson's real-world problem: shown first, before the rule, and asked again just before the
 * exit check. Its question is the lesson's own real-life screen, unless `question` replaces it.
 */
export interface Problem {
  /** The problem's name, on both screens; the real-life screen's title if not given. */
  title?: Words;
  /** The story and what to find, in a sentence or two. */
  text: Words[];
  /** A picture for the first screen; the real-life screen's picture if not given. */
  picture?: Picture;
  /** Changes to the real-life screen when it is asked again: its question in its text, say. */
  back?: Partial<Record<"title" | "text", Words>>;
  /** The question asked again, for a lesson with no real-life screen of its own. */
  question?: Screen;
}

/** Dot's bubble on a problem: the pupil isn't expected to solve it yet. */
export const PROBLEM_BUBBLE = "We'll come back to this at the end.";

/**
 * A lesson's screens with its problem first and asked again just before the exit check, in place
 * of the real-life problem after it.
 */
export function withProblem(screens: Screen[], problem: Problem): Screen[] {
  const own = screens.find((s) => s.tag === "Real life");
  const question = problem.question ?? own;
  if (!question) throw new Error(`No question for the problem "${problem.title ?? ""}"`);
  const title = problem.title ?? question.title;
  const picture =
    problem.picture ?? ("picture" in question && question.picture ? question.picture : undefined);
  const first: Screen = {
    kind: "explain",
    tag: "The problem",
    title,
    text: problem.text,
    ...(picture ? { picture } : {}),
    bubble: PROBLEM_BUBBLE,
  };
  const back = { ...question, title, ...problem.back, tag: "Back to the problem" } as Screen;
  const rest = screens.filter((s) => s !== own);
  const exit = rest.findIndex((s) => s.tag === "Exit check");
  if (exit === -1) throw new Error("No exit check to put the problem before");
  return [first, ...rest.slice(0, exit), back, ...rest.slice(exit)];
}

/**
 * A lesson on the stepped template, in place of its original: the same unit, id and skill, so a
 * pupil who finished it keeps their progress, with new screens. A lesson with a real-world
 * problem in PROBLEMS starts with it (see `withProblem`).
 */
export function stepped(
  original: UnitLesson | undefined,
  plan: { method: string[]; variation: Variation; screens: Screen[] },
): UnitLesson {
  if (!original) throw new Error("No lesson to rebuild");
  const problem = original.id ? PROBLEMS.get(original.id) : undefined;
  return {
    unit: original.unit,
    ...(original.id ? { id: original.id } : {}),
    ...(original.before ? { before: original.before } : {}),
    ...(original.teaches ? { teaches: original.teaches } : {}),
    title: original.title,
    summary: original.summary,
    plan: "stepped",
    method: plan.method,
    variation: plan.variation,
    screens: problem ? withProblem(plan.screens, problem) : plan.screens,
  };
}

/** A stepped lesson built another way, such as a circle theorem, started with its problem too. */
export function withOwnProblem(lesson: UnitLesson): UnitLesson {
  const problem = lesson.id ? PROBLEMS.get(lesson.id) : undefined;
  return problem ? { ...lesson, screens: withProblem(lesson.screens, problem) } : lesson;
}

/**
 * One of a lesson's own screens with some of its fields changed: its words without the numbers,
 * say, or a diagram added. `tag` picks it out where two screens share a title.
 */
export function reworded(
  list: readonly UnitLesson[],
  id: string,
  title: string,
  changes: Partial<
    Record<"title" | "text" | "picture" | "hint" | "bubble" | "tag" | "start", unknown>
  >,
  tag?: string,
): Screen {
  const screen = find(list, id)?.screens.find(
    (s) => s.title === title && (tag === undefined || s.tag === tag),
  );
  if (!screen) throw new Error(`No screen "${title}" in ${id}`);
  return { ...screen, ...changes } as Screen;
}

/** One of a lesson's own screens, by its tag: its Spot the mistake or exit check, say. */
export function own(list: readonly UnitLesson[], id: string, tag: string): Screen {
  const screen = find(list, id)?.screens.find((s) => s.tag === tag);
  if (!screen) throw new Error(`No "${tag}" screen in ${id}`);
  return screen;
}

export const relation = (cells: [string, Words][], joins: Words[], asks?: number): RelationPic => ({
  kind: "relation",
  cells: cells.map(([label, value]) => ({ label, value })),
  joins,
  ...(asks === undefined ? {} : { asks }),
});

/** A number line from min to max, a tick every `step`, with marks at the values given. */
export const numberLine = (
  min: number,
  max: number,
  step: number,
  marks: (number | [at: number, label: string])[] = [],
  e: Partial<Pick<NumberLinePic, "every" | "interval" | "jumps" | "denominator">> = {},
): NumberLinePic => ({
  kind: "number-line",
  min,
  max,
  step,
  ...e,
  marks: marks.map((m) => (typeof m === "number" ? { at: m } : { at: m[0], label: m[1] })),
});

/** All of a lesson's own screens with a tag, moved to a new one: its "Your turn" gap fills, say. */
export function owned(list: readonly UnitLesson[], id: string, tag: string, to: string): Screen[] {
  const screens = find(list, id)?.screens.filter((s) => s.tag === tag) ?? [];
  if (!screens.length) throw new Error(`No "${tag}" screens in ${id}`);
  return screens.map((s) => ({ ...s, tag: to }));
}

/**
 * A lesson's own worked example, its "why" lines moved into Dot's notes, as the stepped plan
 * keeps explainers apart from the working.
 */
export function workedFrom(
  list: readonly UnitLesson[],
  id: string,
  title = "Watch the method",
): Screen {
  const screen = find(list, id)?.screens.find((s) => s.kind === "worked");
  if (!screen || screen.kind !== "worked") throw new Error(`No worked example in ${id}`);
  return {
    ...screen,
    tag: "Worked example",
    title,
    steps: screen.steps.map(({ why, ...rest }) => ({ ...rest, ...(why ? { note: why } : {}) })),
  };
}

/** Questions with no picture are words by nature: mark each with the reason. */
export function worded(screens: Screen[], why: string): Screen[] {
  const asking = new Set([
    "answer",
    "choice",
    "calc",
    "set",
    "steps",
    "fill",
    "sort",
    "mistake",
    "quiz",
    "order",
  ]);
  return screens.map((s) =>
    asking.has(s.kind) && !s.wordsOnly && !("picture" in s && s.picture)
      ? { ...s, wordsOnly: why }
      : s,
  );
}
