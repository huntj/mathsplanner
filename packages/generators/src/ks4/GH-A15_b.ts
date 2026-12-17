/**
 * @statement GH-A15.b
 * @author @huntj
 * @ai-assisted yes: Claude wrote this generator for the GCSE sub-statements
 */
// GH-A15.b: Estimate areas under graphs
import * as A from "@mathsplanner/archetypes";
import { defineGenerator, reject, type QuestionDraft } from "@mathsplanner/core";
import { wrongs } from "../shared/angles.ts";
import { numberAnswer } from "../shared/counting.ts";
import { vt } from "../shared/motion.ts";
import { orClaims } from "../shared/variety.ts";

interface Params {
  v: number;
  t1: number;
  t2: number;
  t3: number;
}

const distance = (p: Params) => (p.v * p.t1) / 2 + p.v * p.t2 + (p.v * p.t3) / 2;

export default defineGenerator<Params>({
  id: "GH-A15.b",
  version: "1.1.0",
  depths: [1, 2, 4],
  misconceptions: ["ALG.GRAPH.AREA-GRADIENT"],

  params(rng) {
    const p = {
      v: 2 * rng.int(2, 6),
      t1: 2 * rng.int(1, 4),
      t2: 2 * rng.int(1, 5),
      t3: 2 * rng.int(1, 4),
    };
    if (p.t1 + p.t2 + p.t3 > 22) reject("a graph that fits");
    return p;
  },

  build(p, depth, rng): QuestionDraft {
    const fig = A.figure(vt(p));
    switch (depth) {
      case 1: {
        const v = (p.v * p.t1) / 2;
        return A.standard({
          question: ["The graph shows the velocity of a cyclist.", fig],
          ask: `How far does the cyclist travel in the first ${p.t1} seconds?`,
          plain: { question: [A.keepDiagram(0)], ask: `Distance in the first ${p.t1} s?` },
          answer: A.number(v, { units: "m" }),
          wrong: wrongs(v, [
            {
              code: "ALG.GRAPH.AREA-GRADIENT",
              value: A.number(p.v * p.t1, { units: "m" }),
              feedback: "The area under the first part is a triangle: ½ × base × height.",
            },
          ]),
          solution: [{ say: "", math: `\\frac{1}{2} \\times ${p.t1} \\times ${p.v} = ${v}` }],
        });
      }
      case 2: {
        const v = distance(p);
        return A.variedForm({
          rng,
          forms: [
            {
              question: ["The graph shows the velocity of a cyclist.", fig],
              ask: "Find the total distance travelled.",
              plain: { question: [A.keepDiagram(0)], ask: "Total distance?" },
            },
          ],
          answer: A.number(v, { units: "m" }),
          wrong: wrongs(v, [
            {
              code: "ALG.GRAPH.AREA-GRADIENT",
              value: A.number(p.v * (p.t1 + p.t2 + p.t3), { units: "m" }),
              feedback:
                "The sloping parts are triangles, not rectangles: use the area of a trapezium.",
            },
          ]),
          solution: [
            {
              say: "",
              math: `\\frac{1}{2}(${p.t2} + ${p.t1 + p.t2 + p.t3}) \\times ${p.v} = ${v}`,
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
              statement: ["Lena says the area under a velocity–time graph gives the acceleration."],
              truth: false,
              reasons: [
                {
                  text: "False. Area = velocity × time = distance travelled. The acceleration is the gradient.",
                  correct: true,
                },
                {
                  text: "True. Area measures how fast the speed changes.",
                  code: "ALG.GRAPH.AREA-GRADIENT",
                },
                {
                  text: "True. Area and gradient give the same thing.",
                  code: "ALG.GRAPH.AREA-GRADIENT",
                },
              ],
              solution: [{ say: "Check the units: (m/s) × s = m." }],
            }),
          [
            {
              statement: "Ana says the gradient of a velocity–time graph gives the acceleration.",
              truth: true,
              right: "True. Acceleration is the rate of change of velocity.",
              wrong: [
                ["False. It gives the distance.", "ALG.GRAPH.AREA-GRADIENT"],
                ["False. It gives the speed."],
              ],
            },
            {
              claim: "The area under a velocity–time graph gives the distance travelled.",
              truth: "always",
              right: "Always, for positive velocity. Area = velocity × time.",
              wrong: [
                ["Never. It gives the acceleration.", "ALG.GRAPH.AREA-GRADIENT"],
                ["Sometimes. Only for straight lines."],
              ],
            },
            {
              statement:
                "On a velocity–time graph, a flat line at 10 m/s for 5 s. Sol says the distance is 2 m.",
              truth: false,
              right: "False. Area = 10 × 5 = 50 m.",
              wrong: [
                ["True. 10 ÷ 5 = 2.", "ALG.GRAPH.AREA-GRADIENT"],
                ["True. Use the gradient.", "ALG.GRAPH.AREA-GRADIENT"],
              ],
            },
          ],
        );
    }
  },

  verify(p, question) {
    if (question.key.depth === 1) return numberAnswer(question) === (p.v * p.t1) / 2;
    if (question.key.depth === 2) return numberAnswer(question) === distance(p);
    return true;
  },
});
