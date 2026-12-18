/**
 * @statement GF-G18.b
 * @author @huntj
 * @ai-assisted yes: Claude wrote this generator for the GCSE sub-statements
 */
// GF-G18.b: Calculate the area of a sector
import * as A from "@mathsplanner/archetypes";
import { defineGenerator, type QuestionDraft } from "@mathsplanner/core";
import { wrongs } from "../shared/angles.ts";
import { numberAnswer } from "../shared/counting.ts";
import { sectorMarked } from "../shared/circles.ts";
import { sector } from "../shared/mea.ts";
import { orClaims } from "../shared/variety.ts";

interface Params {
  r: number;
  theta: number;
}

const r1 = (v: number) => Math.round(v * 10) / 10;

export default defineGenerator<Params>({
  id: "GF-G18.b",
  version: "1.2.0",
  depths: [1, 2, 4],
  misconceptions: ["MEA.CIRCLE.FORMULA", "GEO.SECTOR.FRACTION"],

  params(rng) {
    return { r: rng.int(3, 12), theta: rng.pick([40, 50, 60, 72, 80, 100, 120, 135, 150]) };
  },

  build(p, depth, rng): QuestionDraft {
    const area = r1((p.theta / 360) * Math.PI * p.r * p.r);
    switch (depth) {
      case 1:
        return A.standard({
          question: [A.figure(sector(p.r, p.theta))],
          ask: "Find the area of the sector, in cm², to 1 decimal place.",
          plain: { question: [A.keepDiagram(0)], ask: "Area, to 1 d.p.?" },
          answer: A.number(area, { accuracy: { dp: 1 } }),
          wrong: wrongs(area, [
            {
              code: "MEA.CIRCLE.FORMULA",
              value: A.number(r1((p.theta / 360) * 2 * Math.PI * p.r), { accuracy: { dp: 1 } }),
              feedback: "That is the arc length. Area uses πr².",
            },
          ]),
          solution: [
            {
              say: "",
              math: `\\frac{${p.theta}}{360} \\times \\pi \\times ${p.r}^2 = ${area} \\text{ cm}^2`,
            },
          ],
        });
      case 2: {
        const v = r1(((360 - p.theta) / 360) * Math.PI * p.r * p.r);
        const cut = () =>
          sectorMarked(p.theta, { r: `${p.r}\\text{ cm}`, angle: `${p.theta}^\\circ` }, true);
        return A.variedForm({
          rng,
          forms: [
            {
              question: ["A circular pizza has the shaded slice cut out.", A.figure(cut())],
              ask: "Find the area of pizza left, in cm², to 1 decimal place.",
              plain: {
                question: ["Shaded sector removed.", A.keepDiagram(0)],
                ask: "Area left, to 1 d.p.?",
              },
            },
            {
              question: ["The shaded sector is removed from the circle.", A.figure(cut())],
              ask: "Find the area that is left, in cm², to 1 decimal place.",
              plain: {
                question: ["Shaded sector removed.", A.keepDiagram(0)],
                ask: "Area left, to 1 d.p.?",
              },
            },
          ],
          answer: A.number(v, { accuracy: { dp: 1 } }),
          wrong: wrongs(v, [
            {
              code: "GEO.SECTOR.FRACTION",
              value: A.number(area, { accuracy: { dp: 1 } }),
              feedback: `That is the slice taken out. What is left has angle 360° − ${p.theta}° = ${360 - p.theta}°.`,
            },
          ]),
          solution: [
            {
              say: "",
              math: `\\frac{${360 - p.theta}}{360} \\times \\pi \\times ${p.r}^2 = ${v} \\text{ cm}^2`,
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
                "Rob says doubling the angle of a sector, with the radius unchanged, doubles its area.",
              ],
              truth: true,
              reasons: [
                {
                  text: "True. The area is (angle ÷ 360) × πr², so it is proportional to the angle.",
                  correct: true,
                },
                { text: "False. It multiplies the area by 4.", code: "GEO.SECTOR.FRACTION" },
                { text: "False. The area only depends on the radius.", code: "MEA.CIRCLE.FORMULA" },
              ],
              solution: [
                {
                  say: "Doubling the radius would multiply the area by 4; doubling the angle doubles it.",
                },
              ],
            }),
          [
            {
              statement: "Leo says a 60° sector of a circle of radius 6 cm has area $6\\pi$ cm².",
              truth: true,
              right: "True. 60/360 × π × 36 = 6π.",
              wrong: [
                ["False. It is 36π cm².", "GEO.SECTOR.FRACTION"],
                ["False. It is 2π cm².", "MEA.CIRCLE.FORMULA"],
              ],
            },
            {
              claim: "Doubling the radius of a sector, with the same angle, doubles its area.",
              truth: "never",
              right: "Never. Area depends on r², so it is multiplied by 4.",
              wrong: [
                ["Always. Twice as wide, twice the area.", "MEA.CIRCLE.FORMULA"],
                ["Sometimes. Only for small angles."],
              ],
            },
            {
              statement: "Kim says a 120° sector is half of the circle.",
              truth: false,
              right: "False. 120/360 = 1/3 of the circle.",
              wrong: [
                ["True. 120° is half of 240°.", "GEO.SECTOR.FRACTION"],
                ["True. Use 180° as the whole.", "GEO.SECTOR.FRACTION"],
              ],
            },
          ],
        );
    }
  },

  verify(p, question) {
    if (question.key.depth === 1)
      return numberAnswer(question) === r1((p.theta / 360) * Math.PI * p.r * p.r);
    if (question.key.depth === 2)
      return numberAnswer(question) === r1(((360 - p.theta) / 360) * Math.PI * p.r * p.r);
    return true;
  },
});
