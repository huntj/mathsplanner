/**
 * @statement Y7-GEO-04.b
 * @author @huntj
 * @ai-assisted yes: Claude wrote this generator for the Key Stage 3 sub-statements
 */
// Y7-GEO-04.b: Recognise reflective and rotational symmetry in polygons
import * as A from "@mathsplanner/archetypes";
import { defineGenerator, type QuestionDraft } from "@mathsplanner/core";
import { shape, type Coord, type GeometrySpec, type ShapeKind } from "@mathsplanner/diagrams";
import { wrongs } from "../shared/angles.ts";
import { numberAnswer } from "../shared/counting.ts";
import { orClaims } from "../shared/variety.ts";

type Kind = Extract<
  ShapeKind,
  "rectangle" | "parallelogram" | "kite" | "isosceles" | "equilateral"
>;

/** [shape, name, lines of symmetry, a wrong count from the diagonals]. */
const LINES: [Kind, string, number, number][] = [
  ["rectangle", "rectangle", 2, 4],
  ["parallelogram", "parallelogram", 0, 2],
  ["kite", "kite", 1, 2],
];
/** [shape, name, order of rotational symmetry, a wrong order]. */
const ORDERS: [Kind, string, number, number][] = [
  ["parallelogram", "parallelogram", 2, 0],
  ["kite", "kite", 1, 0],
  ["isosceles", "isosceles triangle", 1, 0],
  ["rectangle", "rectangle", 2, 4],
  ["equilateral", "equilateral triangle", 3, 1],
];

const mid = (a: Coord, b: Coord): Coord => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];

/** Each shape's lines of symmetry, as two points on each, from its corners A, B, C, D. */
function mirrorsOf(kind: Kind, p: Record<string, Coord>): [Coord, Coord][] {
  const o: Coord = [0, 0];
  const { A = o, B = o, C = o, D = o } = p;
  switch (kind) {
    case "rectangle":
      return [
        [mid(A, D), mid(B, C)],
        [mid(A, B), mid(D, C)],
      ];
    case "kite":
      return [[A, C]];
    case "isosceles":
      return [[C, mid(A, B)]];
    case "equilateral":
      return [
        [C, mid(A, B)],
        [A, mid(B, C)],
        [B, mid(C, A)],
      ];
    default:
      return [];
  }
}

const NUMBER_WORDS = ["no", "one", "two", "three"];
const lineWords = (n: number) => `${NUMBER_WORDS[n] ?? n} line${n === 1 ? "" : "s"} of symmetry`;

/** The shape with its lines of symmetry dashed across it. */
function withMirrors(kind: Kind, name: string): GeometrySpec {
  const base = shape(kind);
  const lines = mirrorsOf(kind, base.points);
  const points = { ...base.points };
  // Each line reaches a little past the shape at both ends, so it reads as a fold line.
  const past = 0.35;
  lines.forEach(([a, b], i) => {
    const len = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
    const dx = ((b[0] - a[0]) / len) * past;
    const dy = ((b[1] - a[1]) / len) * past;
    points[`M${i}`] = [a[0] - dx, a[1] - dy];
    points[`N${i}`] = [b[0] + dx, b[1] + dy];
  });
  return {
    ...base,
    points,
    segments: lines.map((_, i) => ({ from: `M${i}`, to: `N${i}`, dashed: true })),
    description: `A ${name} with its ${lineWords(lines.length)} dashed across it.`,
  };
}

/** How far the tracing is turned in the picture: part of the way round. */
const TURNED = 30;

/** The shape, and a dashed copy of it turned part way round its centre, like a tracing. */
function turning(kind: Kind, name: string): GeometrySpec {
  const base = shape(kind);
  const a = (TURNED * Math.PI) / 180;
  const round = (v: number) => Math.round(v * 1000) / 1000;
  const corners = Object.keys(base.points);
  const points: Record<string, Coord> = { ...base.points, O: [0, 0] };
  corners.forEach((k) => {
    const [x, y] = base.points[k] ?? [0, 0];
    points[`${k}t`] = [
      round(x * Math.cos(a) - y * Math.sin(a)),
      round(x * Math.sin(a) + y * Math.cos(a)),
    ];
  });
  return {
    ...base,
    points,
    segments: corners.map((k, i) => ({
      from: `${k}t`,
      to: `${corners[(i + 1) % corners.length] ?? k}t`,
      dashed: true,
    })),
    dots: ["O"],
    description: `A ${name}, and a dashed copy of it turned part way round its centre.`,
  };
}

interface Params {
  l: number;
  o: number;
}

export default defineGenerator<Params>({
  id: "Y7-GEO-04.b",
  version: "1.2.0",
  depths: [1, 2, 4],
  misconceptions: ["GEO.SYMMETRY.DIAGONAL", "GEO.SYMMETRY.ROTATION-LINES"],

  params(rng) {
    return { l: rng.int(0, LINES.length - 1), o: rng.int(0, ORDERS.length - 1) };
  },

  build(p, depth, rng): QuestionDraft {
    switch (depth) {
      case 1: {
        const [kind, name, v, w] = LINES[p.l] ?? ["kite", "kite", 1, 2];
        return A.standard({
          question: [A.figure(shape(kind))],
          ask: `How many lines of symmetry does this ${name} have?`,
          plain: { question: [A.keepDiagram(0)], ask: ["Lines of symmetry?"] },
          answer: A.number(v),
          wrong: wrongs(v, [
            {
              code: "GEO.SYMMETRY.DIAGONAL",
              value: A.number(w),
              feedback:
                "A diagonal is only a line of symmetry if folding along it makes the halves match exactly.",
            },
          ]),
          solution: [
            v === 0
              ? {
                  say: "Fold it in your mind: no fold makes the halves match, not even a diagonal.",
                }
              : {
                  say: `Fold it in your mind: ${v === 1 ? "one fold makes" : `${v} folds make`} the halves match. ${v === 1 ? "It is" : "They are"} dashed here.`,
                  figure: withMirrors(kind, name),
                },
          ],
        });
      }
      case 2: {
        const [kind, name, v, w] = ORDERS[p.o] ?? ["kite", "kite", 1, 0];
        return A.variedForm({
          rng,
          forms: [
            {
              question: [A.figure(shape(kind))],
              ask: `What is the order of rotational symmetry of this ${name}?`,
            },
            {
              question: [`This ${name} turns a full turn about its centre.`, A.figure(shape(kind))],
              ask: "How many times does it fit on its outline?",
            },
          ],
          plain: { question: [A.keepDiagram(0)], ask: ["Order of rotational symmetry?"] },
          answer: A.number(v),
          wrong: wrongs(v, [
            {
              code: "GEO.SYMMETRY.ROTATION-LINES",
              value: A.number(w),
              feedback:
                "Count how many times it looks the same in one full turn. Every shape fits at least once, so the order is at least 1.",
            },
          ]),
          solution: [
            {
              say: `Turn it about its centre over a tracing of itself. In one full turn it fits ${v === 1 ? "only once, at the end" : `${v} times`}.`,
              figure: turning(kind, name),
            },
          ],
        });
      }
      default:
        return orClaims(
          rng,
          () =>
            A.alwaysSometimesNever({
              rng,
              claim: [
                "A polygon with exactly two lines of symmetry has rotational symmetry of order 2.",
              ],
              truth: "always",
              reasons: [
                {
                  text: "Always. The two mirror lines are at right angles, and reflecting in one then the other is a half turn.",
                  correct: true,
                },
                {
                  text: "Sometimes. Rotational symmetry has nothing to do with lines of symmetry.",
                  code: "GEO.SYMMETRY.ROTATION-LINES",
                },
                {
                  text: "Never. The order is always the number of sides.",
                  code: "GEO.SYMMETRY.ROTATION-LINES",
                },
              ],
              solution: [{ say: "Think of a rectangle or a rhombus." }],
            }),
          [
            {
              statement: "Ivy says a rectangle that is not a square has 4 lines of symmetry.",
              truth: false,
              right:
                "False. It has 2, through the middles of opposite sides. Folding along a diagonal does not match the corners.",
              wrong: [
                ["True. The diagonals are lines of symmetry too.", "GEO.SYMMETRY.DIAGONAL"],
                ["True. It has four sides, so it has four lines.", "GEO.SYMMETRY.ROTATION-LINES"],
              ],
            },
            {
              statement: "Jay says a square has rotational symmetry of order 4.",
              truth: true,
              right:
                "True. It looks the same after a quarter turn, a half turn, a three-quarter turn and a full turn.",
              wrong: [
                [
                  "False. Its order is 1, because only a full turn works.",
                  "GEO.SYMMETRY.ROTATION-LINES",
                ],
                ["False. Its order is 2, like a rectangle.", "GEO.SYMMETRY.ROTATION-LINES"],
              ],
            },
            {
              claim: "A shape with rotational symmetry has a line of symmetry.",
              truth: "sometimes",
              right:
                "Sometimes. A square has both, but a parallelogram that is not a rectangle or a rhombus has rotational symmetry of order 2 and no lines of symmetry.",
              wrong: [
                [
                  "Always. Turning and folding symmetry go together.",
                  "GEO.SYMMETRY.ROTATION-LINES",
                ],
                [
                  "Never. A shape has one kind of symmetry or the other.",
                  "GEO.SYMMETRY.ROTATION-LINES",
                ],
              ],
            },
          ],
        );
    }
  },

  verify(p, question) {
    if (question.key.depth === 1) return numberAnswer(question) === (LINES[p.l]?.[2] ?? 1);
    if (question.key.depth === 2) return numberAnswer(question) === (ORDERS[p.o]?.[2] ?? 1);
    return true;
  },
});
