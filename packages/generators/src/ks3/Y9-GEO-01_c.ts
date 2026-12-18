/**
 * @statement Y9-GEO-01.c
 * @author @huntj
 * @ai-assisted yes: Claude wrote this generator for the Key Stage 3 sub-statements
 */
// Y9-GEO-01.c: Use trigonometry to find a missing angle
import * as A from "@mathsplanner/archetypes";
import { defineGenerator, reject, type QuestionDraft } from "@mathsplanner/core";
import { wrongs } from "../shared/angles.ts";
import { numberAnswer } from "../shared/counting.ts";
import { legsTriangle } from "../shared/geo.ts";
import { orClaims } from "../shared/variety.ts";

interface Params {
  opp: number;
  adj: number;
  hyp: number;
}

const r1 = (v: number) => Math.round(v * 10) / 10;
const deg = (r: number) => (r * 180) / Math.PI;

export default defineGenerator<Params>({
  id: "Y9-GEO-01.c",
  version: "1.2.0",
  depths: [1, 2, 4],
  misconceptions: ["GEO.TRIG.RATIO"],

  params(rng) {
    const p = { opp: rng.int(3, 10), adj: rng.int(4, 12), hyp: rng.int(8, 18) };
    if (p.opp >= p.hyp - 1 || p.adj >= p.hyp - 1 || p.opp === p.adj)
      reject("sides shorter than the hypotenuse");
    if (p.hyp > 2.5 * p.opp || p.hyp > 2.5 * p.adj) reject("a triangle that is not too thin");
    return p;
  },

  build(p, depth, rng): QuestionDraft {
    switch (depth) {
      case 1: {
        const v = r1(deg(Math.asin(p.opp / p.hyp)));
        const adj = Math.sqrt(p.hyp ** 2 - p.opp ** 2);
        return A.standard({
          question: [
            A.figure(
              legsTriangle(adj, p.opp, {
                bc: `${p.opp}\\text{ cm}`,
                ca: `${p.hyp}\\text{ cm}`,
                theta: "\\theta",
              }),
            ),
          ],
          ask: "Find the angle θ, to 1 decimal place.",
          answer: A.number(v, { units: "°", accuracy: { dp: 1 } }),
          wrong: wrongs(v, [
            {
              code: "GEO.TRIG.RATIO",
              value: A.number(r1(deg(Math.acos(p.opp / p.hyp))), {
                units: "°",
                accuracy: { dp: 1 },
              }),
              feedback: "Opposite and hypotenuse: use sin (SOH).",
            },
          ]),
          solution: [
            {
              say: "",
              math: `\\theta = \\sin^{-1}\\left(\\frac{${p.opp}}{${p.hyp}}\\right) = ${v}^\\circ`,
            },
          ],
        });
      }
      case 2: {
        const v = r1(deg(Math.acos(p.adj / p.hyp)));
        const opp = Math.sqrt(p.hyp ** 2 - p.adj ** 2);
        return A.variedForm({
          rng,
          forms: [
            {
              question: [
                A.figure(
                  legsTriangle(p.adj, opp, {
                    ab: `${p.adj}\\text{ cm}`,
                    ca: `${p.hyp}\\text{ cm}`,
                    theta: "\\theta",
                  }),
                ),
              ],
              ask: "Find the angle θ, to 1 decimal place.",
            },
            {
              question: [
                `A ${p.hyp} m ladder leans against a wall. Its foot is ${p.adj} m from the wall.`,
                A.figure(
                  legsTriangle(p.adj, opp, {
                    ab: `${p.adj}\\text{ m}`,
                    ca: `${p.hyp}\\text{ m}`,
                    theta: "\\theta",
                  }),
                ),
              ],
              ask: "Find the angle θ between the ladder and the ground, to 1 decimal place.",
              plain: { question: [A.keepDiagram(0)], ask: "Find θ, to 1 d.p." },
            },
          ],
          answer: A.number(v, { units: "°", accuracy: { dp: 1 } }),
          wrong: wrongs(v, [
            {
              code: "GEO.TRIG.RATIO",
              value: A.number(r1(deg(Math.asin(p.adj / p.hyp))), {
                units: "°",
                accuracy: { dp: 1 },
              }),
              feedback: "Adjacent and hypotenuse: use cos (CAH).",
            },
          ]),
          solution: [
            {
              say: "",
              math: `\\theta = \\cos^{-1}\\left(\\frac{${p.adj}}{${p.hyp}}\\right) = ${v}^\\circ`,
            },
          ],
        });
      }
      default:
        return orClaims(
          rng,
          () =>
            A.trueOrFalseWhy({
              rng,
              statement: [
                "Ben says that if the opposite side of a right-angled triangle doubles (with the adjacent side the same), the angle doubles too.",
              ],
              truth: false,
              reasons: [
                {
                  text: `False. tan θ doubles, but θ does not: tan⁻¹(${p.opp}/${p.adj}) ≈ ${r1(deg(Math.atan(p.opp / p.adj)))}°, while tan⁻¹(${2 * p.opp}/${p.adj}) ≈ ${r1(deg(Math.atan((2 * p.opp) / p.adj)))}°.`,
                  correct: true,
                },
                { text: "True. Angles and sides are in proportion.", code: "GEO.TRIG.RATIO" },
                { text: "True. The angle is opposite ÷ adjacent.", code: "GEO.TRIG.RATIO" },
              ],
              solution: [{ say: "The angle grows more slowly than the side." }],
            }),
          [
            {
              statement:
                "A right-angled triangle has opposite 5 cm and adjacent 5 cm for angle θ. Jay says θ = 45°.",
              truth: true,
              right: "True. tan θ = 5 ÷ 5 = 1, and tan 45° = 1.",
              wrong: [
                ["False. θ = sin⁻¹(1) = 90°.", "GEO.TRIG.RATIO"],
                ["False. θ is half of 180°, so 90°."],
              ],
            },
            {
              statement:
                "To find θ when the adjacent is 4 cm and the hypotenuse is 8 cm, Pam works out $\\cos 0.5$.",
              truth: false,
              right:
                "False. cos θ = 4 ÷ 8 = 0.5, so θ = cos⁻¹(0.5) = 60°. Use the inverse function.",
              wrong: [
                ["True. cos θ = 0.5, so work out cos 0.5.", "GEO.TRIG.RATIO"],
                ["True. Divide, then press cos."],
              ],
            },
            {
              claim:
                "The two angles that are not the right angle in a right-angled triangle add up to 90°.",
              truth: "always",
              right: "Always. The angles add to 180°, and the right angle uses 90°.",
              wrong: [
                ["Sometimes. Only when the triangle is isosceles."],
                ["Never. They add to 180°.", "GEO.TRIG.RATIO"],
              ],
            },
          ],
        );
    }
  },

  verify(p, question) {
    if (question.key.depth === 1)
      return numberAnswer(question) === r1(deg(Math.asin(p.opp / p.hyp)));
    if (question.key.depth === 2)
      return numberAnswer(question) === r1(deg(Math.acos(p.adj / p.hyp)));
    return true;
  },
});
