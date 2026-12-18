/**
 * @statement GH-G20.a
 * @author @huntj
 * @ai-assisted yes: Claude wrote this generator for the GCSE sub-statements
 */
// GH-G20.a: Use Pythagoras in 3D
import * as A from "@mathsplanner/archetypes";
import { defineGenerator, reject, type QuestionDraft } from "@mathsplanner/core";
import { wrongs } from "../shared/angles.ts";
import { numberAnswer } from "../shared/counting.ts";
import { cuboid, rectangle } from "../shared/mea.ts";
import { orClaims } from "../shared/variety.ts";

interface Params {
  l: number;
  w: number;
  h: number;
}

const r1 = (v: number) => Math.round(v * 10) / 10;

export default defineGenerator<Params>({
  id: "GH-G20.a",
  version: "1.2.0",
  depths: [1, 2, 4],
  misconceptions: ["GEO.3D.WRONG-TRIANGLE", "GEO.PYTHAG.NO-SQUARE"],

  params(rng) {
    const p = { l: rng.int(5, 12), w: rng.int(3, 8), h: rng.int(3, 8) };
    if (p.l === p.w || p.w === p.h || p.l === p.h) reject("three different edges");
    return p;
  },

  build(p, depth, rng): QuestionDraft {
    switch (depth) {
      case 1: {
        const v = r1(Math.sqrt(p.l ** 2 + p.w ** 2 + p.h ** 2));
        return A.standard({
          question: ["The diagram shows a cuboid.", A.figure(cuboid(p.l, p.w, p.h))],
          ask: "Find the length of a diagonal from one corner to the opposite corner, through the inside of the cuboid, in cm to 1 decimal place.",
          plain: { question: [A.keepDiagram(0)], ask: "Space diagonal, to 1 d.p.?" },
          answer: A.number(v, { accuracy: { dp: 1 } }),
          wrong: wrongs(v, [
            {
              code: "GEO.3D.WRONG-TRIANGLE",
              value: A.number(r1(Math.hypot(p.l, p.w)), { accuracy: { dp: 1 } }),
              feedback:
                "That is the diagonal of the base. Use it with the height in a second right-angled triangle.",
            },
          ]),
          solution: [
            {
              say: "",
              math: `\\sqrt{${p.l}^2 + ${p.w}^2 + ${p.h}^2} = \\sqrt{${p.l ** 2 + p.w ** 2 + p.h ** 2}} = ${v} \\text{ cm}`,
            },
          ],
        });
      }
      case 2: {
        const v = r1(Math.hypot(p.l, p.w));
        return A.variedForm({
          rng,
          forms: [
            {
              question: [
                "The diagram shows a box.",
                A.figure({
                  ...cuboid(p.l, p.w, p.h),
                  segments: [
                    ...(cuboid(p.l, p.w, p.h).segments ?? []),
                    { from: "A", to: "F", dashed: true },
                  ],
                  pointLabels: ["A", "F"],
                }),
              ],
              ask: "Find the length AF across its base, in cm, to 1 decimal place.",
              plain: { question: [A.keepDiagram(0)], ask: "AF, to 1 d.p.?" },
            },
            {
              question: [
                "The diagram shows a rectangular floor.",
                A.figure({
                  ...rectangle(p.l, p.w, "m"),
                  segments: [
                    ...(rectangle(p.l, p.w, "m").segments ?? []),
                    { from: "A", to: "C", dashed: true },
                  ],
                  pointLabels: ["A", "C"],
                }),
              ],
              ask: "How far is it from corner A to corner C, in m, to 1 decimal place?",
              plain: { question: [A.keepDiagram(0)], ask: "AC, to 1 d.p.?" },
            },
          ],
          answer: A.number(v, { accuracy: { dp: 1 } }),
          wrong: wrongs(v, [
            {
              code: "GEO.PYTHAG.NO-SQUARE",
              value: A.number(p.l + p.w, { accuracy: { dp: 1 } }),
              feedback: "Square both sides, add, then square root.",
            },
          ]),
          solution: [{ say: "", math: `\\sqrt{${p.l}^2 + ${p.w}^2} = ${v}` }],
        });
      }
      default:
        return orClaims(
          rng,
          () =>
            A.trueOrFalseWhy({
              rng,
              statement: [
                `Jay says the longest straight rod that fits inside a ${p.l} cm by ${p.w} cm by ${p.h} cm box is ${p.l} cm long.`,
              ],
              truth: false,
              reasons: [
                {
                  text: `False. It fits along the space diagonal, √(${p.l}² + ${p.w}² + ${p.h}²) ≈ ${r1(Math.sqrt(p.l ** 2 + p.w ** 2 + p.h ** 2))} cm.`,
                  correct: true,
                },
                {
                  text: "True. The longest edge is the longest length.",
                  code: "GEO.3D.WRONG-TRIANGLE",
                },
                {
                  text: `True. It fits across the base diagonal, ${p.l} cm.`,
                  code: "GEO.3D.WRONG-TRIANGLE",
                },
              ],
              solution: [
                { say: "Corner to opposite corner through the inside is the longest distance." },
              ],
            }),
          [
            {
              statement: "Kai says the space diagonal of a 3 by 4 by 12 box is 13.",
              truth: true,
              right: "True. √(3² + 4² + 12²) = √169 = 13.",
              wrong: [
                ["False. It is 19.", "GEO.PYTHAG.NO-SQUARE"],
                ["False. It is 5, the base diagonal.", "GEO.3D.WRONG-TRIANGLE"],
              ],
            },
            {
              claim: "The longest straight line inside a cuboid is a space diagonal.",
              truth: "always",
              right: "Always. It joins opposite corners through the inside.",
              wrong: [
                ["Never. It is the longest edge.", "GEO.3D.WRONG-TRIANGLE"],
                ["Sometimes. Only for cubes."],
              ],
            },
            {
              statement:
                "Pia finds the space diagonal of a 2 by 2 by 1 box as $\\sqrt{2^2 + 2^2}$.",
              truth: false,
              right: "False. Include all three dimensions: √(4 + 4 + 1) = 3.",
              wrong: [
                ["True. Use the base diagonal.", "GEO.3D.WRONG-TRIANGLE"],
                ["True. The height does not matter.", "GEO.3D.WRONG-TRIANGLE"],
              ],
            },
          ],
        );
    }
  },

  verify(p, question) {
    if (question.key.depth === 1)
      return numberAnswer(question) === r1(Math.sqrt(p.l ** 2 + p.w ** 2 + p.h ** 2));
    if (question.key.depth === 2) return numberAnswer(question) === r1(Math.hypot(p.l, p.w));
    return true;
  },
});
