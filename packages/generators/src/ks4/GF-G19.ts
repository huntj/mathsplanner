/**
 * @statement GF-G19
 * @author @huntj
 * @ai-assisted yes: Claude wrote this generator in Phase 7
 */
// GF-G19: Apply the concepts of congruence and similarity, including the relationships between
// lengths in similar figures
import * as A from "@mathsplanner/archetypes";
import { defineGenerator, reject, type QuestionDraft } from "@mathsplanner/core";
import { wrongs } from "../shared/angles.ts";
import { chosenText, numberAnswer } from "../shared/counting.ts";
import { similarPair } from "../shared/geo.ts";
import { orClaims } from "../shared/variety.ts";

interface Params {
  a: number;
  b: number;
  k: number;
  given: number;
  claim: number;
}

// [what is known, criterion]
/** What is equal, the condition, and what is equal in short for the plain form. */
const GIVEN: [string, string, string][] = [
  ["all three pairs of sides are equal", "SSS", "Equal: 3 pairs of sides."],
  [
    "two pairs of sides and the angle between them are equal",
    "SAS",
    "Equal: 2 pairs of sides and the angle between.",
  ],
  [
    "two pairs of angles and the side between them are equal",
    "ASA",
    "Equal: 2 pairs of angles and the side between.",
  ],
  [
    "both have a right angle, and the hypotenuses and one other pair of sides are equal",
    "RHS",
    "Both right-angled. Equal: hypotenuses and one other side.",
  ],
];

export default defineGenerator<Params>({
  id: "GF-G19",
  version: "1.2.0",
  depths: [1, 2, 4],
  misconceptions: ["RAT.ADDITIVE", "GEO.CONGRUENCE.AAA", "GEO.CONGRUENCE.SSA"],

  params(rng) {
    const a = rng.int(4, 12) * 2;
    const b = rng.int(3, 15) * 2;
    if (a === b) reject("different sides");
    if (Math.max(a, b) > 1.6 * Math.min(a, b)) reject("triangles that draw well");
    return {
      a,
      b,
      k: rng.pick([1.5, 2.5, 0.5]),
      given: rng.int(0, GIVEN.length - 1),
      claim: rng.int(0, 1),
    };
  },

  build(p, depth, rng): QuestionDraft {
    switch (depth) {
      case 1: {
        const x = p.b * p.k;
        return A.standard({
          question: [
            "Triangle ABC is similar to triangle DEF.",
            A.figure(
              similarPair(p.a, p.b, p.k, {
                ab: `${p.a}\\text{ cm}`,
                bc: `${p.b}\\text{ cm}`,
                de: `${p.a * p.k}\\text{ cm}`,
                ef: "x",
              }),
            ),
          ],
          ask: "Work out the length x.",
          plain: { question: ["ABC is similar to DEF.", A.keepDiagram(0)], ask: "Find x." },
          answer: A.number(x, { units: "cm" }),
          wrong: wrongs(x, [
            {
              code: "RAT.ADDITIVE",
              value: A.number(p.b + p.a * p.k - p.a),
              feedback: `Find the scale factor: ${p.a * p.k} ÷ ${p.a} = ${p.k}. Multiply, do not add.`,
            },
          ]),
          solution: [
            {
              say: `Scale factor = ${p.a * p.k} ÷ ${p.a} = ${p.k}. EF = ${p.b} × ${p.k} = ${x} cm.`,
            },
          ],
        });
      }
      case 2: {
        const [text, crit, short] = GIVEN[p.given] as (typeof GIVEN)[number];
        return A.choice({
          rng,
          archetype: "varied-form",
          question: `In two triangles, ${text}.`,
          ask: "Which condition shows that they are congruent?",
          plain: { question: [`Two triangles. ${short}`], ask: "Which condition?" },
          correct: crit,
          distractors: [...GIVEN.map((g) => g[1]).filter((c) => c !== crit), "AAA"]
            .slice(0, 3)
            .map((c) => ({
              content: c,
              ...(c === "AAA" ? { code: "GEO.CONGRUENCE.AAA" } : {}),
              feedback:
                "Match the condition to what is equal: S for a side, A for an angle, R for a right angle, H for the hypotenuse.",
            })),
          solution: [{ say: `${text[0]?.toUpperCase()}${text.slice(1)}: ${crit}.` }],
        });
      }
      default:
        return orClaims(
          rng,
          () =>
            A.trueOrFalseWhy({
              rng,
              statement:
                p.claim === 0
                  ? "Ben says two triangles with all three angles equal must be congruent."
                  : "Ben says two triangles with all three angles equal must be similar.",
              truth: p.claim === 1,
              reasons: [
                {
                  text:
                    p.claim === 1
                      ? "True. Equal angles mean the same shape, so the triangles are similar; they may be different sizes."
                      : "False. Equal angles only show they are similar: one could be an enlargement of the other.",
                  correct: true,
                },
                {
                  text: `${p.claim === 1 ? "False" : "True"}. AAA proves congruence.`,
                  code: "GEO.CONGRUENCE.AAA",
                },
                {
                  text: `${p.claim === 1 ? "False" : "True"}. Any three equal measurements prove congruence.`,
                  code: "GEO.CONGRUENCE.SSA",
                },
              ],
              solution: [
                {
                  say: "Congruence needs SSS, SAS, ASA or RHS. Equal angles alone give similarity.",
                },
              ],
            }),
          [
            {
              statement: "Two triangles have all three sides equal. Ana says they are congruent.",
              truth: true,
              right: "True. This is SSS.",
              wrong: [
                ["False. Their angles may differ.", "GEO.CONGRUENCE.AAA"],
                ["False. One may be a reflection."],
              ],
            },
            {
              claim: "Two similar shapes have equal corresponding angles.",
              truth: "always",
              right: "Always. Similar shapes are enlargements of each other.",
              wrong: [
                ["Never. Bigger shapes have bigger angles.", "RAT.ADDITIVE"],
                ["Sometimes. Only if they are the same size."],
              ],
            },
            {
              statement:
                "Two triangles have two sides and a non-included angle equal. Kai says they must be congruent.",
              truth: false,
              right: "False. SSA is not a test for congruence; two different triangles can fit.",
              wrong: [
                ["True. Three facts fix a triangle.", "GEO.CONGRUENCE.SSA"],
                ["True. Any three matching parts will do.", "GEO.CONGRUENCE.SSA"],
              ],
            },
          ],
        );
    }
  },

  verify(p, question) {
    if (question.archetype === "standard") return numberAnswer(question) === p.b * p.k;
    if (question.archetype === "varied-form")
      return chosenText(question) === (GIVEN[p.given] as (typeof GIVEN)[number])[1];
    return true;
  },
});
