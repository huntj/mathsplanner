/**
 * @statement GF-G16.b
 * @author @huntj
 * @ai-assisted yes: Claude wrote this generator for the GCSE sub-statements
 */
// GF-G16.b: Find the volume of prisms
import * as A from "@mathsplanner/archetypes";
import { defineGenerator, reject, type QuestionDraft } from "@mathsplanner/core";
import { wrongs } from "../shared/angles.ts";
import { numberAnswer } from "../shared/counting.ts";
import { cuboid } from "../shared/mea.ts";
import { wedge } from "../shared/solids.ts";
import { orClaims } from "../shared/variety.ts";

interface Params {
  l: number;
  w: number;
  h: number;
  a: number;
  b: number;
  len: number;
}

export default defineGenerator<Params>({
  id: "GF-G16.b",
  version: "1.2.0",
  depths: [1, 2, 4],
  misconceptions: ["MEA.VOLUME.ADDS", "MEA.AREA.TRIANGLE-HALF"],

  params(rng) {
    const p = {
      l: rng.int(3, 12),
      w: rng.int(2, 8),
      h: rng.int(2, 8),
      a: rng.int(3, 12),
      b: rng.int(3, 12),
      len: rng.int(5, 20),
    };
    if (p.l === p.w || p.w === p.h || p.l === p.h) reject("three different edges");
    if ((p.a * p.b) % 2 !== 0) reject("a whole-number cross-section");
    // A prism long enough that its back edges sit clear of the labels on its front.
    if (p.len < 1.5 * p.b) reject("a prism that draws clearly");
    return p;
  },

  build(p, depth, rng): QuestionDraft {
    switch (depth) {
      case 1: {
        const v = p.l * p.w * p.h;
        return A.standard({
          question: [A.figure(cuboid(p.l, p.w, p.h))],
          ask: "Find the volume of the cuboid, in cm³.",
          answer: A.number(v),
          wrong: wrongs(v, [
            {
              code: "MEA.VOLUME.ADDS",
              value: A.number(p.l + p.w + p.h),
              feedback: "Volume is length × width × height.",
            },
          ]),
          solution: [
            { say: "", math: `${p.l} \\times ${p.w} \\times ${p.h} = ${v} \\text{ cm}^3` },
          ],
        });
      }
      case 2: {
        const v = ((p.a * p.b) / 2) * p.len;
        const door = () =>
          wedge(p.a, p.b, p.len, {
            a: `${p.a}\\text{ cm}`,
            b: `${p.b}\\text{ cm}`,
            len: `${p.len}\\text{ cm}`,
          });
        return A.variedForm({
          rng,
          forms: [
            {
              question: [
                "The prism has a right-angled triangle as its cross-section.",
                A.figure(door()),
              ],
              ask: "Find its volume, in cm³.",
              plain: { question: [A.keepDiagram(0)], ask: "Volume, in cm³?" },
            },
            {
              question: ["The diagram shows a wedge-shaped door stop.", A.figure(door())],
              ask: "Find the volume of the door stop, in cm³.",
              plain: { question: [A.keepDiagram(0)], ask: "Volume, in cm³?" },
            },
          ],
          answer: A.number(v),
          wrong: wrongs(v, [
            {
              code: "MEA.AREA.TRIANGLE-HALF",
              value: A.number(p.a * p.b * p.len),
              feedback: "The cross-section is a triangle: its area is ½ × base × height.",
            },
          ]),
          solution: [
            {
              say: "Area of cross-section × length: ",
              math: `\\frac{1}{2} \\times ${p.a} \\times ${p.b} \\times ${p.len} = ${v} \\text{ cm}^3`,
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
              claim: ["Doubling the length of a prism doubles its volume."],
              truth: "always",
              reasons: [
                {
                  text: "Always. Volume = area of cross-section × length, and the cross-section does not change.",
                  correct: true,
                },
                { text: "Sometimes. Only for cuboids." },
                { text: "Never. It makes the volume 8 times bigger.", code: "MEA.VOLUME.ADDS" },
              ],
              solution: [{ say: "Only one of the three dimensions doubles." }],
            }),
          [
            {
              statement:
                "A prism has cross-section area 12 cm² and length 5 cm. Leo says its volume is 60 cm³.",
              truth: true,
              right: "True. Volume = cross-section × length.",
              wrong: [
                ["False. It is 17 cm³.", "MEA.VOLUME.ADDS"],
                ["False. It is 30 cm³.", "MEA.AREA.TRIANGLE-HALF"],
              ],
            },
            {
              claim: "The volume of a prism is its cross-section area times its length.",
              truth: "always",
              right: "Always. Each layer has the same cross-section.",
              wrong: [["Never. Add them.", "MEA.VOLUME.ADDS"], ["Sometimes. Only for cuboids."]],
            },
            {
              statement:
                "A triangular prism has a triangle of base 4 cm and height 3 cm, and length 10 cm. Mia says its volume is 120 cm³.",
              truth: false,
              right: "False. The triangle's area is ½ × 4 × 3 = 6 cm², so the volume is 60 cm³.",
              wrong: [
                ["True. 4 × 3 × 10 = 120.", "MEA.AREA.TRIANGLE-HALF"],
                ["True. Multiply all the lengths.", "MEA.AREA.TRIANGLE-HALF"],
              ],
            },
          ],
        );
    }
  },

  verify(p, question) {
    if (question.key.depth === 1) return numberAnswer(question) === p.l * p.w * p.h;
    if (question.key.depth === 2) return numberAnswer(question) === ((p.a * p.b) / 2) * p.len;
    return true;
  },
});
