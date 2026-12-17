// Teacher plans: a lesson written for teaching a class, beside the pupil lesson it goes with
// (docs/proposals/teacher-view.md, part 2). A plan runs in eleven stages: a pre-flight check of
// what pupils need first, a real-world problem, that problem solved (I do), the method and a
// non-example, a hinge question, three faded examples (We do), a twin to do alone (You do), the
// common mistake (Watch out), variation sets, the problem again with new contexts, and an exit
// ticket. Each stage has a suggested time; Watch out and In context can be left out.
import type { Picture, UnitLesson, Words } from "./types.ts";
import type { TeachItem, TeachLine, TeachSlide } from "./teach.ts";
import type { Vary } from "./vary.ts";

/** A line of working: what is done, in the method's words, and what it gives. */
export interface PlanStep {
  /** The step in words, such as "Take 7 from both sides"; leave out for maths alone. */
  step?: Words;
  /** What it gives, usually maths: "$2x = 12$". This is what a faded example leaves blank. */
  result: Words;
  /** The written reason, if the method asks for one. */
  reason?: Words;
  /** A picture for this step, shown in place of the example's once the step is revealed. */
  picture?: Picture;
}

/** A question worked through: a faded example, the You do question or a context. */
export interface PlanExample {
  problem: Words;
  picture?: Picture;
  steps: PlanStep[];
  answer: Words;
}

/** A question in a variation set: what changed from the one before, and its answer. */
export interface PlanItem {
  prompt: Words;
  picture?: Picture;
  changed?: Words;
  answer: Words;
  /** The same question with new numbers, for a teacher to show more like it. */
  vary?: Vary;
}

export interface TeachPlan {
  /** The pupil lesson it teaches, by id; its method card is the plan's method. */
  lesson: string;
  /** What pupils need first, each with a quick re-teach for when many get it wrong. */
  preflight: { prompt: Words; picture?: Picture; answer: Words; reteach: Words }[];
  /** A real-world problem with simple numbers, solved in I do and met again In context. */
  problem: {
    title: Words;
    context: Words;
    picture?: Picture;
    /** What we need to find, asked before anything is worked out. */
    find: Words;
    steps: PlanStep[];
    answer: Words;
  };
  /** Something that looks like a case for the method but is not, and why. */
  nonExample: { text: Words; why: Words };
  /** One question to decide whether to move on: each wrong option is a known mistake. */
  hinge: {
    prompt: Words;
    picture?: Picture;
    /** The picture once the answer is revealed, such as the shape with its lines of symmetry. */
    revealPicture?: Picture;
    options: { text: Words; correct?: true; means: Words }[];
  };
  /** Three examples: the last step left blank, then the last two, then every step. */
  faded: PlanExample[];
  /** A twin of the worked example, for pupils to do from start to finish. */
  youDo: PlanExample;
  /** The common mistake; the pupil lesson's Spot the mistake if left out. */
  watchOut?: { text: Words; lines: Words[]; wrong: number; why: Words };
  /** One thing changes at a time: pupils say what will happen before they work it out. */
  change: PlanItem[];
  /** The same relationship, with the unknown in a different place. */
  unknown: PlanItem[];
  /** New real-world problems, after the first problem again. */
  contexts: PlanExample[];
  /** Fluency, the unknown moved, and a context. */
  exit: { prompt: Words; picture?: Picture; answer: Words }[];
}

export type StageId =
  | "preflight"
  | "problem"
  | "ido"
  | "method"
  | "hinge"
  | "wedo"
  | "youdo"
  | "watch"
  | "variation"
  | "context"
  | "exit";

export const STAGES: Record<StageId, { name: string; minutes: number; optional?: true }> = {
  preflight: { name: "Pre-flight check", minutes: 5 },
  problem: { name: "The problem", minutes: 3 },
  ido: { name: "I do", minutes: 5 },
  method: { name: "The method", minutes: 3 },
  hinge: { name: "Hinge question", minutes: 2 },
  wedo: { name: "We do", minutes: 8 },
  youdo: { name: "You do", minutes: 3 },
  watch: { name: "Watch out", minutes: 3, optional: true },
  variation: { name: "Variation", minutes: 12 },
  context: { name: "In context", minutes: 8, optional: true },
  exit: { name: "Exit ticket", minutes: 5 },
};

const LETTERS = "ABCDEFGH";

/** A blank, the width of a short answer, for pupils to fill in. */
export const BLANK = "$\\underline{\\qquad\\quad}$";

/** A step and what follows it: a colon after a statement, a space after a question. */
const lead = (step: Words) => (/[?:]$/.test(step) ? `${step} ` : `${step}: `);
export const stepLine = (s: PlanStep): Words => (s.step ? `${lead(s.step)}${s.result}` : s.result);
const stepBlank = (s: PlanStep): Words => (s.step ? `${lead(s.step)}${BLANK}` : BLANK);

const working = (s: PlanStep, shown: "given" | "blank" | "hidden"): TeachLine => ({
  line: stepLine(s),
  ...(s.reason ? { reason: s.reason } : {}),
  ...(s.picture ? { picture: s.picture } : {}),
  ...(shown === "given"
    ? { given: true as const }
    : shown === "blank"
      ? { blank: stepBlank(s) }
      : {}),
});

/**
 * How many steps of a faded example are left blank: the last one in the first example, the last
 * two in the second, and every step in the third.
 */
export const blanksIn = (example: number, steps: number) =>
  example >= 2 ? steps : Math.min(example + 1, steps);

const slide = (stage: StageId, rest: Partial<TeachSlide> & { title: Words }): TeachSlide => ({
  part: STAGES[stage].name,
  stage,
  minutes: STAGES[stage].minutes,
  ...(STAGES[stage].optional ? { optional: true as const } : {}),
  text: [],
  lines: [],
  items: [],
  notes: [],
  ...rest,
});

const exampleSlide = (
  stage: StageId,
  e: PlanExample,
  shown: (i: number) => "given" | "blank" | "hidden",
) =>
  slide(stage, {
    title: e.problem,
    ...(e.picture ? { picture: e.picture } : {}),
    lines: e.steps.map((s, i) => working(s, shown(i))),
    answer: e.answer,
  });

const setItem = (i: PlanItem): TeachItem => ({
  prompt: i.prompt,
  ...(i.picture ? { picture: i.picture } : {}),
  ...(i.changed ? { changed: i.changed } : {}),
  lines: [],
  answer: i.answer,
  ...(i.vary ? { vary: i.vary } : {}),
});

/** A teacher plan, stage by stage, as screens to show a class. */
export function planSlides(plan: TeachPlan, lesson: UnitLesson): TeachSlide[] {
  const { problem, hinge } = plan;
  const right = hinge.options.findIndex((o) => o.correct);
  const watch =
    plan.watchOut ??
    lesson.screens.flatMap((s) =>
      s.kind === "mistake"
        ? [{ text: s.text ?? s.title, lines: s.lines, wrong: s.wrong, why: s.why }]
        : [],
    )[0];
  const slides: TeachSlide[] = [
    slide("preflight", {
      title: "Before we start",
      items: plan.preflight.map((q) => ({
        prompt: q.prompt,
        ...(q.picture ? { picture: q.picture } : {}),
        lines: [],
        answer: q.answer,
      })),
      notes: [
        "Mini whiteboards: everyone answers, then show all the answers together (A).",
        ...plan.preflight.map((q, i) => `If many miss question ${i + 1}: ${q.reteach}`),
      ],
    }),
    slide("problem", {
      title: problem.title,
      text: [problem.context, `**What do we need to find?** ${problem.find}`],
      ...(problem.picture ? { picture: problem.picture } : {}),
      notes: ["Ask for an estimate first. Don't solve it yet: the method comes next."],
    }),
    slide("ido", {
      title: problem.title,
      text: [problem.context],
      ...(problem.picture ? { picture: problem.picture } : {}),
      lines: problem.steps.map((s) => working(s, "hidden")),
      answer: problem.answer,
      notes: ["Say each step in the method's words as you write it. Pupils copy it down."],
    }),
    slide("method", {
      title: "The method",
      text: lesson.method ?? [],
      numbered: true,
      boxes: [{ label: "Not this", text: plan.nonExample.text, reveal: plan.nonExample.why }],
      notes: ["Ask what would change if the numbers changed, and what would stay the same."],
    }),
    slide("hinge", {
      title: hinge.prompt,
      ...(hinge.picture ? { picture: hinge.picture } : {}),
      ...(hinge.revealPicture ? { revealPicture: hinge.revealPicture } : {}),
      choices: hinge.options.map((o) => ({ text: o.text, correct: !!o.correct })),
      answer: `${LETTERS[right] ?? ""}: ${hinge.options[right]?.means ?? ""}`,
      notes: [
        "Everyone shows a letter on their fingers at once. Mostly right: move on. Split: re-teach.",
        ...hinge.options.flatMap((o, i) => (o.correct ? [] : [`${LETTERS[i]}: ${o.means}`])),
      ],
    }),
    ...plan.faded.map((e, k) =>
      exampleSlide("wedo", e, (i) =>
        i < e.steps.length - blanksIn(k, e.steps.length) ? "given" : "blank",
      ),
    ),
    {
      ...exampleSlide("youdo", plan.youDo, () => "hidden"),
      notes: ["Pupils work alone, start to finish. Then reveal the working a line at a time."],
    },
    ...(watch
      ? [
          slide("watch", {
            title: "Where did it go wrong?",
            text: [watch.text],
            shown: watch.lines,
            wrong: watch.wrong,
            answer: watch.why,
            notes: ["Pupils point to the wrong line first. Then ask what the right line is."],
          }),
        ]
      : []),
    slide("variation", {
      title: "One thing changes each time",
      items: plan.change.map(setItem),
      notes: ["Before each one, ask: what has changed, and what will that do to the answer?"],
    }),
    slide("variation", {
      title: "The unknown moves",
      items: plan.unknown.map(setItem),
      notes: ["Same relationship, different unknown. Ask which part we know and which we need."],
    }),
    slide("context", {
      title: problem.title,
      text: [problem.context],
      ...(problem.picture ? { picture: problem.picture } : {}),
      answer: problem.answer,
      notes: ["Back to the problem from the start: who can do it now?"],
    }),
    ...plan.contexts.map((e) => exampleSlide("context", e, () => "hidden")),
    slide("exit", {
      title: "Exit ticket",
      items: plan.exit.map((q) => ({
        prompt: q.prompt,
        ...(q.picture ? { picture: q.picture } : {}),
        lines: [],
        answer: q.answer,
      })),
      notes: ["Print the exit slips (Print), or pupils answer on paper. Collect them in."],
    }),
  ];
  return slides;
}
