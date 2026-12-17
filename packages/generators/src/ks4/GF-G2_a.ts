/**
 * @statement GF-G2.a
 * @author @huntj
 * @ai-assisted yes: Claude wrote this generator for the GCSE sub-statements
 */
// GF-G2.a: Use standard ruler and compass constructions
import * as A from "@mathsplanner/archetypes";
import { defineGenerator, type QuestionDraft } from "@mathsplanner/core";
import { chosenText } from "../shared/counting.ts";
import { orClaims } from "../shared/variety.ts";

/** What is needed, the construction, and the need in short for the plain form. */
const NEEDS: [string, string, string][] = [
  [
    "the points that are the same distance from two points A and B",
    "The perpendicular bisector of AB",
    "points equally far from A and B",
  ],
  [
    "the points that are the same distance from two lines AB and AC",
    "The bisector of angle BAC",
    "points equally far from lines AB and AC",
  ],
  [
    "the shortest distance from a point P to a line",
    "The perpendicular from P to the line",
    "the shortest distance from P to a line",
  ],
];

const ANGLES: [number, string][] = [
  [60, "Construct an equilateral triangle"],
  [30, "Construct an equilateral triangle, then bisect one of its angles"],
  [90, "Construct a perpendicular bisector of a line"],
  [45, "Construct a perpendicular, then bisect the right angle"],
];

interface Params {
  need: number;
  angle: number;
  length: number;
}

export default defineGenerator<Params>({
  id: "GF-G2.a",
  version: "1.1.0",
  depths: [1, 2, 4],
  misconceptions: ["GEO.CONSTRUCT.BISECTORS", "GEO.LOCUS.TYPE"],

  params(rng) {
    return {
      need: rng.int(0, NEEDS.length - 1),
      angle: rng.int(0, ANGLES.length - 1),
      length: rng.int(5, 12),
    };
  },

  build(p, depth, rng): QuestionDraft {
    switch (depth) {
      case 1: {
        const [what, right, short] = NEEDS[p.need] ?? NEEDS[0] ?? ["", "", ""];
        return A.choice({
          rng,
          question: [`Which construction finds ${what}?`],
          plain: { question: [`Which construction finds ${short}?`] },
          correct: right,
          distractors: NEEDS.filter((_, i) => i !== p.need).map(([, other]) => ({
            content: other,
            code: "GEO.CONSTRUCT.BISECTORS",
            feedback:
              "Perpendicular bisectors are about two points; angle bisectors are about two lines.",
          })),
          solution: [{ say: `${right}.` }],
        });
      }
      case 2: {
        const [angle, right] = ANGLES[p.angle] ?? ANGLES[0] ?? [60, ""];
        return A.choice({
          rng,
          archetype: "varied-form",
          question: [`Using only a ruler and compasses, how can you make an angle of ${angle}°?`],
          plain: { question: [`Ruler and compasses only: make ${angle}°.`], ask: "How?" },
          correct: right,
          distractors: ANGLES.filter((_, i) => i !== p.angle)
            .slice(0, 2)
            .map(([other, how]) => ({
              content: how,
              feedback: `That makes an angle of ${other}°.`,
            })),
          solution: [{ say: `${right}.` }],
        });
      }
      default:
        return orClaims(
          rng,
          () =>
            A.trueOrFalseWhy({
              rng,
              statement: [
                `Every point on the perpendicular bisector of a line AB, ${p.length} cm long, is the same distance from A as from B.`,
              ],
              truth: true,
              reasons: [
                {
                  text: "True. The perpendicular bisector is exactly the set of points equidistant from A and B.",
                  correct: true,
                },
                {
                  text: "False. Only the midpoint of AB is the same distance from both.",
                  code: "GEO.LOCUS.TYPE",
                },
                {
                  text: "False. That is true of the angle bisector, not the perpendicular bisector.",
                  code: "GEO.CONSTRUCT.BISECTORS",
                },
              ],
              solution: [{ say: "Each point on it makes an isosceles triangle with A and B." }],
            }),
          [
            {
              statement:
                "Leo says the bisector of an angle is the set of points the same distance from both arms.",
              truth: true,
              right: "True. Every point on it is equidistant from the two arms.",
              wrong: [
                ["False. It is the points equidistant from two points.", "GEO.LOCUS.TYPE"],
                ["False. It is a circle."],
              ],
            },
            {
              claim: "The locus of points 3 cm from a fixed point is a circle of radius 3 cm.",
              truth: "always",
              right: "Always. Every point on the circle is 3 cm from the centre.",
              wrong: [
                ["Never. It is a square.", "GEO.LOCUS.TYPE"],
                ["Sometimes. Only on squared paper."],
              ],
            },
            {
              statement:
                "To bisect a line AB, Pia draws arcs from A and B with radius less than half of AB.",
              truth: false,
              right: "False. The radius must be more than half of AB, or the arcs will not meet.",
              wrong: [
                ["True. Small arcs are neater.", "GEO.CONSTRUCT.BISECTORS"],
                ["True. Any radius works.", "GEO.CONSTRUCT.BISECTORS"],
              ],
            },
          ],
        );
    }
  },

  verify(p, question) {
    if (question.key.depth === 1) return chosenText(question) === NEEDS[p.need]?.[1];
    if (question.key.depth === 2) return chosenText(question) === ANGLES[p.angle]?.[1];
    return true;
  },
});
