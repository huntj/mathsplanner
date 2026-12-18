/**
 * @statement Y8-GEO-02.a
 * @author @huntj
 * @ai-assisted yes: Claude wrote this generator for the Key Stage 3 sub-statements
 */
// Y8-GEO-02.a: Use the conventions for labelling triangles
import * as A from "@mathsplanner/archetypes";
import { defineGenerator, type QuestionDraft } from "@mathsplanner/core";
import { chosenText } from "../shared/counting.ts";
import { triangleFromSides } from "../shared/geo.ts";
import { orClaims } from "../shared/variety.ts";

const NAMES = [
  ["A", "B", "C"],
  ["P", "Q", "R"],
  ["X", "Y", "Z"],
  ["L", "M", "N"],
];

interface Params {
  n: number;
  v: number;
}

export default defineGenerator<Params>({
  id: "Y8-GEO-02.a",
  version: "1.2.0",
  depths: [1, 2, 4],
  misconceptions: ["GEO.TRIANGLE.SIDE-LABELS"],

  params(rng) {
    return { n: rng.int(0, NAMES.length - 1), v: rng.int(0, 2) };
  },

  build(p, depth, rng): QuestionDraft {
    const [a = "A", b = "B", c = "C"] = NAMES[p.n] ?? [];
    const pts = [a, b, c] as string[];
    const at = pts[p.v] ?? "A";
    const others = pts.filter((x) => x !== at);
    const opposite = `${others[0]}${others[1]}`;
    switch (depth) {
      case 1:
        return A.choice({
          rng,
          question: [
            `In triangle ${a}${b}${c}, which side is labelled `,
            A.math(at.toLowerCase()),
            "?",
            A.figure(triangleFromSides(6, 5, 4.5, { names: { A: a, B: b, C: c } })),
          ],
          correct: A.math(opposite),
          distractors: others.map((o) => ({
            content: A.math(`${at}${o}`),
            code: "GEO.TRIANGLE.SIDE-LABELS",
            feedback: `Side ${at.toLowerCase()} is opposite angle ${at}, so it does not touch ${at}.`,
          })),
          solution: [
            { say: `Side ${at.toLowerCase()} is opposite vertex ${at}: `, math: opposite },
          ],
        });
      case 2:
        return A.choice({
          rng,
          archetype: "varied-form",
          question: [
            `In triangle ${a}${b}${c}, which angle is opposite the side `,
            A.math(opposite),
            "?",
            A.figure(triangleFromSides(6, 5, 4.5, { names: { A: a, B: b, C: c } })),
          ],
          correct: A.math(`\\angle ${at}`),
          distractors: others.map((o) => ({
            content: A.math(`\\angle ${o}`),
            code: "GEO.TRIANGLE.SIDE-LABELS",
            feedback: `Angle ${o} touches side ${opposite}. The opposite angle is at the vertex not on that side.`,
          })),
          solution: [
            { say: `${opposite} does not touch ${at}, so it is opposite `, math: `\\angle ${at}` },
          ],
        });
      default:
        return orClaims(
          rng,
          () =>
            A.trueOrFalseWhy({
              rng,
              statement: [
                `Ali says side ${at.toLowerCase()} of triangle ${a}${b}${c} is one of the sides next to angle ${at}.`,
              ],
              truth: false,
              reasons: [
                {
                  text: `False. By convention, side ${at.toLowerCase()} is opposite angle ${at}: it is ${opposite}.`,
                  correct: true,
                },
                {
                  text: "True. Each side is named after the angle it touches.",
                  code: "GEO.TRIANGLE.SIDE-LABELS",
                },
                {
                  text: `True. Side ${at.toLowerCase()} starts at ${at}.`,
                  code: "GEO.TRIANGLE.SIDE-LABELS",
                },
              ],
              solution: [
                { say: "Small letter for a side, the same capital for the angle opposite it." },
              ],
            }),
          [
            {
              statement: "In triangle ABC, Jo says side a is opposite angle A.",
              truth: true,
              right: "True. Side a is opposite vertex A, so it is BC.",
              wrong: [
                ["False. Side a is next to angle A.", "GEO.TRIANGLE.SIDE-LABELS"],
                ["False. Side a is AB."],
              ],
            },
            {
              statement: "In triangle PQR, Sam says the side opposite angle Q is PQ.",
              truth: false,
              right: "False. PQ touches Q. The side opposite Q is PR.",
              wrong: [
                ["True. PQ has Q in its name.", "GEO.TRIANGLE.SIDE-LABELS"],
                ["True. Any side can be opposite Q."],
              ],
            },
            {
              claim: "The angle ∠ABC is at the middle letter, B.",
              truth: "always",
              right: "Always. ∠ABC is the angle at B, between BA and BC.",
              wrong: [
                ["Sometimes. Only when the letters are in alphabetical order."],
                ["Never. It is the angle at A, the first letter.", "GEO.TRIANGLE.SIDE-LABELS"],
              ],
            },
          ],
        );
    }
  },

  verify(p, question) {
    const pts = NAMES[p.n] ?? ["A", "B", "C"];
    const at = pts[p.v] ?? "A";
    const others = pts.filter((x) => x !== at);
    if (question.key.depth === 1) return chosenText(question) === `${others[0]}${others[1]}`;
    if (question.key.depth === 2) return chosenText(question) === `\\angle ${at}`;
    return true;
  },
});
