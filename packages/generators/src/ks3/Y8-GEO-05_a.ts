/**
 * @statement Y8-GEO-05.a
 * @author @huntj
 * @ai-assisted yes: Claude wrote this generator for the Key Stage 3 sub-statements
 */
// Y8-GEO-05.a: Use alternate angles
import * as A from "@mathsplanner/archetypes";
import { defineGenerator, type QuestionDraft } from "@mathsplanner/core";
import { transversal } from "@mathsplanner/diagrams";
import { wrongs } from "../shared/angles.ts";
import { numberAnswer } from "../shared/counting.ts";
import { parallelAngles } from "../shared/geo.ts";
import { orClaims } from "../shared/variety.ts";

interface Params {
  angle: number;
}

export default defineGenerator<Params>({
  id: "Y8-GEO-05.a",
  version: "1.2.0",
  depths: [1, 2, 4],
  misconceptions: ["GEO.PARALLEL.ALTERNATE-SUPPLEMENTARY", "GEO.ANGLES.STRAIGHT-LINE-360"],

  params(rng) {
    return { angle: rng.int(35, 80) };
  },

  build(p, depth, rng): QuestionDraft {
    switch (depth) {
      case 1:
        return A.standard({
          question: [
            "The diagram shows two parallel lines.",
            A.figure(parallelAngles(p.angle, "alternate")),
          ],
          ask: "Find the angle x.",
          plain: { question: [A.keepDiagram(0)], ask: "Find x." },
          answer: A.degrees(p.angle),
          wrong: wrongs(p.angle, [
            {
              code: "GEO.PARALLEL.ALTERNATE-SUPPLEMENTARY",
              value: A.degrees(180 - p.angle),
              feedback: "These are alternate angles (a Z shape), which are equal.",
            },
          ]),
          solution: [{ say: "Alternate angles are equal: ", math: `x = ${p.angle}^\\circ` }],
        });
      case 2:
        return A.variedForm({
          rng,
          forms: [
            {
              question: [
                `Two parallel lines are crossed by a transversal. An angle of ${p.angle}° has an alternate angle y. The angle next to y on the same straight line is z.`,
                A.figure({
                  ...transversal(p.angle),
                  angles: [
                    { vertex: "P", from: "B", to: "Q", value: p.angle, label: `${p.angle}^\\circ` },
                    { vertex: "Q", from: "C", to: "P", value: p.angle, label: "y" },
                    { vertex: "Q", from: "P", to: "D", value: 180 - p.angle, label: "z" },
                  ],
                  description: `Two parallel lines cut by a transversal. One angle is ${p.angle}°; y and z are marked.`,
                }),
              ],
              ask: "Find z.",
              plain: {
                question: [
                  "Parallel lines. ",
                  A.math("y"),
                  ` alternates with ${p.angle}°. `,
                  A.math("z"),
                  " and ",
                  A.math("y"),
                  " are on a straight line.",
                  A.keepDiagram(0),
                ],
                ask: ["Find ", A.math("z"), "."],
              },
            },
          ],
          answer: A.degrees(180 - p.angle),
          wrong: wrongs(180 - p.angle, [
            {
              code: "GEO.ANGLES.STRAIGHT-LINE-360",
              value: A.degrees(360 - p.angle),
              feedback: "Angles on a straight line add up to 180°.",
            },
          ]),
          solution: [
            {
              say: `y = ${p.angle}° (alternate), so `,
              math: `z = 180^\\circ - ${p.angle}^\\circ = ${180 - p.angle}^\\circ`,
            },
          ],
        });
      default:
        return orClaims(
          rng,
          () =>
            A.alwaysSometimesNever({
              rng,
              claim: ["Alternate angles on parallel lines add up to 180°."],
              truth: "sometimes",
              reasons: [
                {
                  text: "Sometimes. Alternate angles are equal, so they add to 180° only when both are 90°.",
                  correct: true,
                },
                {
                  text: "Always. They are on opposite sides of the transversal.",
                  code: "GEO.PARALLEL.ALTERNATE-SUPPLEMENTARY",
                },
                {
                  text: "Never. They add up to 360°.",
                  code: "GEO.PARALLEL.ALTERNATE-SUPPLEMENTARY",
                },
              ],
              solution: [{ say: "Alternate: equal. Co-interior: add to 180°." }],
            }),
          [
            {
              statement:
                "A line crosses two parallel lines. One alternate angle is 65°. Ali says the other is 115°.",
              truth: false,
              right: "False. Alternate angles on parallel lines are equal, so it is 65°.",
              wrong: [
                ["True. Alternate angles add up to 180°.", "GEO.PARALLEL.ALTERNATE-SUPPLEMENTARY"],
                ["True. 360° − 180° − 65° = 115°.", "GEO.ANGLES.STRAIGHT-LINE-360"],
              ],
            },
            {
              statement:
                "Mo says alternate angles, in a Z shape between two parallel lines, are equal.",
              truth: true,
              right: "True. That is the alternate angle fact.",
              wrong: [
                ["False. They add up to 180°.", "GEO.PARALLEL.ALTERNATE-SUPPLEMENTARY"],
                ["False. Only angles on the same line are equal."],
              ],
            },
            {
              claim: "Alternate angles between two lines that are not parallel are equal.",
              truth: "never",
              right: "Never. Alternate angles are equal only when the lines are parallel.",
              wrong: [
                ["Always. Alternate angles are always equal."],
                ["Sometimes. When the crossing line is steep."],
              ],
            },
          ],
        );
    }
  },

  verify(p, question) {
    if (question.key.depth === 1) return numberAnswer(question) === p.angle;
    if (question.key.depth === 2) return numberAnswer(question) === 180 - p.angle;
    return true;
  },
});
