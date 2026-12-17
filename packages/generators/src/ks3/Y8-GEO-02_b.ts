/**
 * @statement Y8-GEO-02.b
 * @author @huntj
 * @ai-assisted yes: Claude wrote this generator for the Key Stage 3 sub-statements
 */
// Y8-GEO-02.b: Use the criteria for congruent triangles
import * as A from "@mathsplanner/archetypes";
import { defineGenerator, type QuestionDraft } from "@mathsplanner/core";
import { chosenText } from "../shared/counting.ts";
import { orClaims } from "../shared/variety.ts";

/** [what is equal, the condition, the same in a few words]. */
const CASES: [string, string, string][] = [
  ["all three pairs of sides are equal", "SSS", "Three pairs of sides equal."],
  [
    "two pairs of sides and the angle between them are equal",
    "SAS",
    "Two sides and the angle between equal.",
  ],
  [
    "two pairs of angles and the side between them are equal",
    "ASA",
    "Two angles and the side between equal.",
  ],
  [
    "both have a right angle, and their hypotenuses and one other pair of sides are equal",
    "RHS",
    "Right angle, hypotenuse and one side equal.",
  ],
];
const NOT_PROOF: [string, string, string][] = [
  [
    "All three pairs of angles are equal",
    "GEO.CONGRUENCE.AAA",
    "Equal angles give the same shape, but one triangle can be an enlargement of the other.",
  ],
  [
    "Two pairs of sides and an angle not between them are equal",
    "GEO.CONGRUENCE.SSA",
    "With the angle not between the sides, two different triangles can often be drawn.",
  ],
];

interface Params {
  c: number;
  n: number;
}

export default defineGenerator<Params>({
  id: "Y8-GEO-02.b",
  version: "1.1.0",
  depths: [1, 2, 4],
  misconceptions: ["GEO.CONGRUENCE.AAA", "GEO.CONGRUENCE.SSA"],

  params(rng) {
    return { c: rng.int(0, CASES.length - 1), n: rng.int(0, NOT_PROOF.length - 1) };
  },

  build(p, depth, rng): QuestionDraft {
    switch (depth) {
      case 1: {
        const [what, right, short] = CASES[p.c] ?? CASES[0] ?? ["", "SSS", ""];
        return A.choice({
          rng,
          question: [`Two triangles are congruent because ${what}. Which condition is this?`],
          plain: { question: [short], ask: "Which congruence condition?" },
          correct: right,
          distractors: [
            ...CASES.filter((_, i) => i !== p.c)
              .slice(0, 1)
              .map(([, o]) => ({
                content: o,
                feedback:
                  "Check whether the angle is between the sides, or the side between the angles.",
              })),
            {
              content: "AAA",
              code: "GEO.CONGRUENCE.AAA",
              feedback: "AAA is not a congruence condition.",
            },
          ],
          solution: [{ say: `${right}.` }],
        });
      }
      case 2: {
        const [right, code, why] = NOT_PROOF[p.n] ?? NOT_PROOF[0] ?? ["", "GEO.CONGRUENCE.AAA", ""];
        return A.choice({
          rng,
          archetype: "varied-form",
          question: ["Which of these facts does NOT prove that two triangles are congruent?"],
          plain: { question: ["Which does NOT prove congruence?"] },
          correct: right,
          distractors: CASES.slice(0, 2).map(([w, c]) => ({
            content: `${w[0]?.toUpperCase()}${w.slice(1)}`,
            code,
            feedback: `That is ${c}, which does prove congruence.`,
          })),
          solution: [{ say: why }],
        });
      }
      default:
        return orClaims(
          rng,
          () =>
            A.trueOrFalseWhy({
              rng,
              statement: ["Mia says two triangles with the same three angles must be congruent."],
              truth: false,
              reasons: [
                {
                  text: "False. They are similar (same shape), but one can be bigger than the other, so not congruent.",
                  correct: true,
                },
                { text: "True. AAA is a congruence condition.", code: "GEO.CONGRUENCE.AAA" },
                { text: "True. Equal angles mean equal sides.", code: "GEO.CONGRUENCE.AAA" },
              ],
              solution: [{ say: "Congruence needs at least one pair of equal sides as well." }],
            }),
          [
            {
              statement:
                "Two triangles have all three sides the same lengths. Ali says they must be congruent.",
              truth: true,
              right: "True. This is SSS: three sides fix the triangle.",
              wrong: [
                ["False. Their angles might be different.", "GEO.CONGRUENCE.AAA"],
                ["False. One might be a reflection of the other."],
              ],
            },
            {
              claim: "Two triangles with two sides and one angle the same are congruent.",
              truth: "sometimes",
              right:
                "Sometimes. Yes when the angle is between the two sides (SAS). Otherwise two different triangles can fit.",
              wrong: [
                ["Always. Three facts are enough to fix a triangle.", "GEO.CONGRUENCE.SSA"],
                ["Never. You need all three sides."],
              ],
            },
            {
              statement:
                "Two right-angled triangles have the same hypotenuse and one other side the same. Ben says they are congruent.",
              truth: true,
              right: "True. This is RHS: right angle, hypotenuse and side.",
              wrong: [
                [
                  "False. Two sides and an angle that is not between them is never enough.",
                  "GEO.CONGRUENCE.SSA",
                ],
                ["False. You need to know the other angles too."],
              ],
            },
          ],
        );
    }
  },

  verify(p, question) {
    if (question.key.depth === 1) return chosenText(question) === CASES[p.c]?.[1];
    if (question.key.depth === 2) return chosenText(question) === NOT_PROOF[p.n]?.[0];
    return true;
  },
});
