// Teaching a unit lesson to a class: each screen becomes the maths to model on a projector. The
// pupil's instructions, answer boxes, hints to type against and Dot's chat are left out; what is
// left is the problem and its picture, lines of working shown one at a time, and the answer,
// which waits until the teacher reveals it. Dot's explainers become notes for the teacher.
import type {
  Ask,
  Option,
  Picture,
  QuizQuestion,
  Rule,
  Scene,
  Screen,
  UnitLesson,
  Words,
  WorkingLine,
} from "./types.ts";
import type { Vary } from "./vary.ts";

/** A line of working, with the reason a pupil would write, and a picture that goes with it. */
export interface TeachLine {
  line: Words;
  reason?: Words;
  picture?: Picture;
  /** Shown from the start, as the given steps of a faded example are. */
  given?: true;
  /** Shown from the start with a gap, such as "Take 7 from both sides: ___", until revealed. */
  blank?: Words;
}

/** One question in a grid of several, each with its own working and answer. */
export interface TeachItem {
  prompt: Words;
  picture?: Picture;
  /** What changed from the question before. */
  changed?: Words;
  /** Answers to choose from, lettered A, B, C… */
  options?: Words[];
  lines: TeachLine[];
  answer: Words;
  /** The same question with new numbers, for a teacher to show more like it. */
  vary?: Vary;
}

export interface TeachSlide {
  /** The part of the lesson it belongs to, such as "Worked example"; empty if untagged. */
  part: string;
  title: Words;
  /** Words shown with the title from the start. */
  text: Words[];
  /** Show the text as numbered steps: a method. */
  numbered?: true;
  picture?: Picture;
  /** The picture once the answer is revealed, in place of the first. */
  revealPicture?: Picture;
  /** Options to vote on, lettered; the right ones are marked when the answer is revealed. */
  choices?: { text: Words; correct: boolean }[];
  /** Lines shown from the start, such as someone's working to check, or cards to sort. */
  shown?: Words[];
  /** The line of `shown` that is wrong, marked when the answer is revealed. */
  wrong?: number;
  /** The working, a line per click. */
  lines: TeachLine[];
  /** Questions in a grid, each with its own working and answer. */
  items: TeachItem[];
  answer?: Words;
  /** For the teacher only: Dot's explainers, and what the screen is for. */
  notes: Words[];
  /** Labelled boxes, such as a non-example, each with words revealed with the answer. */
  boxes?: { label: Words; text: Words; reveal?: Words }[];
  /** In a teacher plan: the stage, its suggested minutes, and whether it can be left out. */
  stage?: string;
  minutes?: number;
  optional?: true;
}

const graph = (scene: Scene): Picture => ({ kind: "graph", ...scene });

const n = (x: number) => (x < 0 ? `-${Math.abs(x)}` : String(x));

/** y = mx + c, in TeX. */
function ruleTex({ m, c }: Rule): string {
  const mx = m === 0 ? "" : m === 1 ? "x" : m === -1 ? "-x" : `${n(m)}x`;
  if (!mx) return `y = ${n(c)}`;
  if (c === 0) return `y = ${mx}`;
  return `y = ${mx} ${c < 0 ? "-" : "+"} ${Math.abs(c)}`;
}

/** A typed answer as words: maths between dollar signs when it is a number or expression. */
export function answerWords(answer: string, unit?: string): Words {
  const maths = /^[-−\d.,/^()+*×÷=a-z ]+$/i.test(answer) && /[\d]/.test(answer);
  const shown = maths ? `$${answer.replace(/−/g, "-")}$` : answer;
  return unit ? `${shown} ${unit}` : shown;
}

/** The answer, followed by what was said once it was right, unless that says it already. */
function answerThen(answer: Words, done: Words | undefined): Words {
  if (!done) return answer;
  if (done.includes(answer.replace(/\$/g, "")) || done.includes(answer)) return done;
  return joined(answer, done);
}

/** Two sentences in a row, with a full stop between unless the first has one. */
const joined = (first: Words, second: Words) =>
  /[.!?]\$?$/.test(first.trim()) ? `${first} ${second}` : `${first}. ${second}`;

/** What a pupil is told to do with a finger (tap, drag, slide, spin), which a class is not. */
const DOING = /^(Tap|Drag|Slide|Spin|Type|Press|Click)\b/;

/** Words without the sentences that tell a pupil what to tap or drag. */
export function untold(words: Words): Words {
  return words
    .split(/(?<=[.!?])\s+(?=[A-Z])/)
    .filter((sentence) => !DOING.test(sentence))
    .join(" ");
}

/** A title that tells a pupil to tap or drag, worded as a class would be asked it. */
const asked = (title: Words) =>
  title
    .replace(/^Tap (from|in) /, "Order $1 ")
    .replace(/^Tap /, "Find ")
    .replace(/^Drag /, "Move ");

const workingLine = (w: WorkingLine): TeachLine => ({
  line: w.line,
  ...(w.reason ? { reason: w.reason } : w.why ? { reason: w.why } : {}),
  ...(w.picture ? { picture: w.picture } : {}),
});

const correctOf = (options: Option[]) => options.find((o) => o.correct);

/** An option's reason, or its text when it has none. */
const optionAnswer = (options: Option[]) => {
  const right = correctOf(options);
  if (!right) return "";
  return right.feedback ? joined(right.text, right.feedback) : right.text;
};

function askItem(a: Ask | QuizQuestion, hint?: Words): TeachItem {
  const typed = a.answers[0] ?? "";
  return {
    prompt: a.prompt,
    ...(a.picture ? { picture: a.picture } : {}),
    ...("changed" in a && a.changed ? { changed: a.changed } : {}),
    ...(a.options ? { options: a.options } : {}),
    lines: hint ? [{ line: hint }] : [],
    answer: a.options ? typed : answerThen(answerWords(typed, a.unit), a.why),
  };
}

/** The steps to solve ax + b = dx + c by doing the same to both sides. */
function balanceLines(a: number, b: number, c: number, d: number, x: number | string): TeachLine[] {
  const letter = String(x);
  const term = (k: number) => (k === 1 ? letter : k === -1 ? `-${letter}` : `${n(k)}${letter}`);
  const lines: TeachLine[] = [];
  let k = a;
  if (d) {
    k = a - d;
    const verb = d > 0 ? "Take" : "Add";
    const tail = b ? ` ${b < 0 ? "-" : "+"} ${Math.abs(b)}` : "";
    lines.push({
      line: `${verb} ${term(Math.abs(d))} ${d > 0 ? "from" : "to"} both sides: $${term(k)}${tail} = ${n(c)}$`,
    });
  }
  const rest = c - b;
  if (b)
    lines.push({
      line: `${b > 0 ? "Take" : "Add"} ${Math.abs(b)} ${b > 0 ? "from" : "to"} both sides: $${term(k)} = ${n(rest)}$`,
    });
  if (k !== 1) {
    const value = rest / k;
    const shown = Number.isInteger(value) ? n(value) : `\\frac{${n(rest)}}{${n(k)}}`;
    lines.push({ line: `Divide both sides by ${n(k)}: $${letter} = ${shown}$` });
  }
  return lines;
}

/** Splits a number into primes, smallest first, a line at a time, as a factor tree does. */
function treeLines(root: number): { lines: TeachLine[]; primes: number[] } {
  const lines: TeachLine[] = [];
  const primes: number[] = [];
  let rest = root;
  while (rest > 1) {
    let p = 2;
    while (rest % p !== 0) p++;
    primes.push(p);
    if (rest !== p) lines.push({ line: `$${rest} = ${p} \\times ${rest / p}$` });
    rest /= p;
  }
  return { lines, primes };
}

/** A typed answer put into the working line before its box: "$2x =$" and "12" give "$2x = 12$". */
function filled(before: Words, answer: string, after: Words | undefined): Words {
  const tail = after ?? "";
  if (before.endsWith("$")) {
    const open = before.slice(0, -1);
    return tail.startsWith("$") ? `${open} ${answer}${tail.slice(1)}` : `${open} ${answer}$${tail}`;
  }
  return `${before} ${answerWords(answer)}${tail}`;
}

/** Deals cards out of their right order, the same way every time. */
function dealt<T>(items: readonly T[]): T[] {
  if (items.length < 3) return [...items].reverse();
  const odd = items.filter((_, i) => i % 2 === 1);
  const even = items.filter((_, i) => i % 2 === 0);
  return [...odd.reverse(), ...even];
}

const notesOf = (...words: (Words | undefined)[]) => words.filter((w): w is Words => !!w);

/** One lesson screen, as the maths to model in front of a class. */
export function teachSlide(screen: Screen): TeachSlide {
  const slide = slideOf(screen);
  return { ...slide, title: asked(slide.title) };
}

/** Whether a label just says its number, as "$-2$" does for −2. */
const sameNumber = (label: Words, value: number) =>
  label.replace(/\$/g, "").replace(/−/g, "-").trim() === n(value);

function slideOf(screen: Screen): TeachSlide {
  const base = {
    part: screen.tag ?? "",
    text: [] as Words[],
    lines: [] as TeachLine[],
    items: [] as TeachItem[],
    notes: [] as Words[],
  };
  const text = (t: Words | undefined) => {
    const kept = t ? untold(t) : "";
    return kept ? [kept] : [];
  };
  switch (screen.kind) {
    case "explain": {
      const picture = screen.picture ?? (screen.scene ? graph(screen.scene) : undefined);
      return {
        ...base,
        title: screen.title,
        text: [...screen.text.map(untold).filter(Boolean), ...(screen.book ?? [])],
        ...(screen.numbered ? { numbered: true as const } : {}),
        ...(picture ? { picture } : {}),
        notes: notesOf(screen.bubble),
      };
    }
    case "machine": {
      const [inName, outName] = screen.ports ?? ["x", "y"];
      const out = (x: number) => screen.rule.m * x + screen.rule.c;
      const table = (upTo: number): Picture => ({
        kind: "table",
        head: [`$${inName}$`, `$${outName}$`],
        rows: screen.inputs.map((x, i) => [`$${n(x)}$`, i < upTo ? `$${n(out(x))}$` : "?"]),
      });
      return {
        ...base,
        title: screen.title,
        picture: table(screen.shown),
        revealPicture: table(screen.inputs.length),
        lines: screen.inputs
          .slice(screen.shown)
          .map((x) => ({ line: `$${inName} = ${n(x)}$ gives $${outName} = ${n(out(x))}$` })),
        answer: screen.done ?? `$${ruleTex(screen.rule)}$`,
      };
    }
    case "plot": {
      const lines = screen.targets.map((p) => ({ line: `$(${n(p.x)}, ${n(p.y)})$` }));
      return {
        ...base,
        title: screen.title,
        text: text(screen.text),
        picture: graph(screen.scene),
        revealPicture: graph({
          ...screen.scene,
          points: [...(screen.scene.points ?? []), ...screen.targets],
          ...(screen.rule ? { lines: [...(screen.scene.lines ?? []), screen.rule] } : {}),
        }),
        lines,
        answer: screen.done,
      };
    }
    case "choice": {
      const picture = screen.picture ?? (screen.scene ? graph(screen.scene) : undefined);
      const reveal = screen.revealPicture ?? (screen.reveal ? graph(screen.reveal) : undefined);
      return {
        ...base,
        title: screen.title,
        text: text(screen.text),
        ...(picture ? { picture } : {}),
        ...(reveal ? { revealPicture: reveal } : {}),
        choices: screen.options.map((o) => ({ text: o.text, correct: !!o.correct })),
        answer: optionAnswer(screen.options),
      };
    }
    case "slider": {
      const { star, start } = screen;
      const end: Rule =
        screen.vary === "m"
          ? { m: star.x === 0 ? start.m : (star.y - start.c) / star.x, c: start.c }
          : { m: start.m, c: star.y - start.m * star.x };
      return {
        ...base,
        title: screen.title,
        text: text(screen.text),
        picture: graph({ range: screen.range, lines: [start], star }),
        revealPicture: graph({ range: screen.range, lines: [end], star }),
        answer: answerThen(`$${ruleTex(end)}$`, screen.done),
      };
    }
    case "build":
      return {
        ...base,
        title: screen.title,
        text: text(screen.text),
        picture: graph({ range: screen.range, lines: [screen.rule], steps: true }),
        lines: [{ line: screen.hint }],
        answer: `$${ruleTex(screen.rule)}$`,
      };
    case "drag-line":
      return {
        ...base,
        title: screen.title,
        text: text(screen.text),
        picture: graph({ range: screen.range }),
        revealPicture: graph({ range: screen.range, lines: [screen.rule] }),
        lines: [{ line: screen.hint }],
        answer: `$${ruleTex(screen.rule)}$`,
      };
    case "answer":
      return {
        ...base,
        title: screen.title,
        text: text(screen.text),
        ...(screen.picture ? { picture: screen.picture } : {}),
        lines: screen.hint ? [{ line: screen.hint }] : [],
        answer: answerThen(answerWords(screen.answers[0] ?? "", screen.unit), screen.done),
      };
    case "place":
      return {
        ...base,
        title: screen.title,
        text: text(screen.text),
        picture: screen.line,
        revealPicture: {
          ...screen.line,
          marks: [
            ...(screen.line.marks ?? []),
            ...screen.targets.map((t) => ({
              at: t.value,
              label: t.mark ?? n(t.value),
              tone: "given" as const,
            })),
          ],
        },
        lines: screen.targets.map((t) => ({
          line: sameNumber(t.label, t.value) ? `$${n(t.value)}$` : `${t.label}: $${n(t.value)}$`,
        })),
        answer: screen.done,
      };
    case "order":
      return {
        ...base,
        title: screen.title,
        text: text(screen.text),
        ...(screen.picture ? { picture: screen.picture } : {}),
        shown: dealt(screen.items),
        answer: `From ${screen.first} to ${screen.last}: ${screen.items.join(", ")}`,
        notes: notesOf(screen.done),
      };
    case "sort":
      return {
        ...base,
        title: screen.title,
        text: [...text(screen.text), `Groups: ${screen.groups.join(", ")}`],
        shown: screen.items.map((i) => i.text),
        lines: screen.items.map((i) => ({
          line: `${i.text}: ${screen.groups[i.group] ?? ""}`,
          ...(i.why ? { reason: i.why } : {}),
        })),
        answer: screen.done,
      };
    case "fill": {
      let gap = 0;
      const full = screen.template.replace(/\[\]/g, () => screen.answers[gap++] ?? "…");
      return {
        ...base,
        title: screen.title,
        text: [...text(screen.text), `Choose from: ${screen.bank.join(", ")}`],
        ...(screen.picture ? { picture: screen.picture } : {}),
        shown: [screen.template.replace(/\[\]/g, "…")],
        answer: full,
        notes: notesOf(screen.hint, screen.done),
      };
    }
    case "shade": {
      const grid = {
        kind: "grid" as const,
        cols: screen.cols,
        rows: screen.rows,
        ...(screen.colLabels ? { colLabels: screen.colLabels } : {}),
        ...(screen.rowLabels ? { rowLabels: screen.rowLabels } : {}),
        ...(screen.values ? { values: screen.values } : {}),
      };
      return {
        ...base,
        title: screen.title,
        text: text(screen.text),
        picture: { ...grid, shaded: 0 },
        revealPicture: {
          ...grid,
          shaded: screen.target,
          ...(screen.cells ? { cells: screen.cells } : {}),
        },
        answer: screen.done,
        notes: notesOf(screen.hint),
      };
    }
    case "balance":
      return {
        ...base,
        title: screen.title,
        text: text(screen.text),
        lines: balanceLines(screen.a, screen.b, screen.c, screen.d ?? 0, screen.letter),
        answer: screen.done,
      };
    case "steps":
      return {
        ...base,
        title: screen.title,
        text: [
          ...text(screen.text),
          ...(screen.start.trim() === screen.title.trim() ? [] : [screen.start]),
        ],
        ...(screen.picture ? { picture: screen.picture } : {}),
        lines: screen.stages.map((s) => ({
          line: s.prompt.trim().endsWith(":") ? `${s.prompt} ${s.then}` : s.then,
          ...(s.reason ? { reason: s.reason } : {}),
          ...(s.picture ? { picture: s.picture } : {}),
        })),
        answer: screen.done,
        notes: notesOf(...screen.stages.map((s) => s.note)),
      };
    case "dial":
      return {
        ...base,
        title: screen.title,
        text: text(screen.text),
        revealPicture: {
          kind: "angles",
          rays: [0, screen.target],
          arcs: [{ from: 0, to: 1, label: `${screen.target}°` }],
        },
        answer: answerThen(`$${screen.target}^\\circ$`, screen.done),
        notes: notesOf(screen.hint),
      };
    case "spin":
      return {
        ...base,
        title: screen.title,
        text: text(screen.text),
        picture: { kind: "spinner", sectors: screen.sectors },
        answer: screen.done,
      };
    case "tree": {
      const { lines, primes } = treeLines(screen.root);
      return {
        ...base,
        title: screen.title,
        text: text(screen.text),
        lines,
        answer: answerThen(`$${screen.root} = ${primes.join(" \\times ")}$`, screen.done),
      };
    }
    case "morph": {
      const [w, d, h] = screen.dims;
      const picture: Picture | undefined =
        screen.shape === "cuboid" && w && d && h
          ? { kind: "cuboid", w, d, h, cubes: true }
          : undefined;
      return {
        ...base,
        title: screen.title,
        text: text(screen.text),
        ...(picture ? { picture } : {}),
        answer: screen.done,
      };
    }
    case "worked":
      return {
        ...base,
        title: screen.problem,
        text: text(screen.text),
        ...(screen.picture ? { picture: screen.picture } : {}),
        lines: screen.steps.map(workingLine),
        answer: screen.done,
        notes: notesOf(...screen.steps.map((s) => s.note)),
      };
    case "mistake":
      return {
        ...base,
        title: screen.title,
        text: text(screen.text),
        ...(screen.picture ? { picture: screen.picture } : {}),
        shown: screen.lines,
        wrong: screen.wrong,
        answer: screen.why,
      };
    case "quiz":
      return {
        ...base,
        title: screen.title,
        text: text(screen.text),
        items: screen.questions.map((q) => askItem({ ...q, why: "" }, q.why)),
      };
    case "label":
      return {
        ...base,
        title: screen.title,
        text: text(screen.text),
        picture: screen.shape,
        revealPicture: { ...screen.shape, sides: screen.answers },
        lines: screen.chips.map((c) => ({ line: `${c.mark}: the ${c.name}`, reason: c.why })),
        answer: screen.done,
      };
    case "pair":
      return {
        ...base,
        title: screen.example.problem,
        text: text(screen.text),
        ...(screen.example.picture ? { picture: screen.example.picture } : {}),
        lines: screen.example.steps.map(workingLine),
        items: [askItem(screen.question, screen.question.hint)],
        notes: notesOf(...screen.example.steps.map((s) => s.note), screen.done),
      };
    case "set":
      return {
        ...base,
        title: screen.title,
        text: text(screen.text),
        ...(screen.picture ? { picture: screen.picture } : {}),
        items: screen.items.map((a) => askItem(a, a.hint)),
        notes: notesOf(screen.done),
      };
    case "tap":
      return {
        ...base,
        title: screen.title,
        text: text(screen.text),
        picture: screen.picture,
        answer: screen.done,
        notes: notesOf(screen.hint),
      };
    case "tapset":
      return {
        ...base,
        title: screen.title,
        text: text(screen.text),
        items: screen.items.map((i) => ({
          prompt: "",
          picture: i.picture,
          lines: [],
          answer: i.done,
        })),
        notes: notesOf(screen.done),
      };
    case "explore":
      return {
        ...base,
        title: screen.title,
        text: [...text(screen.text), screen.notice.question],
        choices: screen.notice.options.map((o) => ({ text: o.text, correct: !!o.correct })),
        answer: answerThen(optionAnswer(screen.notice.options), screen.done),
        notes: notesOf(screen.expect?.question),
      };
    case "calc":
      return {
        ...base,
        title: screen.title,
        text: text(screen.text),
        ...(screen.picture ? { picture: screen.picture } : {}),
        lines: screen.lines.map((l) => ({
          line: filled(l.before, l.answer, l.after),
          ...(l.reason ? { reason: l.reason } : {}),
        })),
        answer: screen.done,
      };
  }
}

/** Every screen of a lesson, ready to teach from. */
export const teachSlides = (lesson: UnitLesson): TeachSlide[] => lesson.screens.map(teachSlide);
