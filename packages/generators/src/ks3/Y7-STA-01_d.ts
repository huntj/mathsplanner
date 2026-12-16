/**
 * @statement Y7-STA-01.d
 * @author @huntj
 * @ai-assisted yes: Claude wrote this generator for the Key Stage 3 sub-statements
 */
// Y7-STA-01.d: Compare distributions using averages and range
import * as A from "@mathsplanner/archetypes";
import { defineGenerator, type QuestionDraft } from "@mathsplanner/core";
import { chosenText } from "../shared/counting.ts";
import { orClaims } from "../shared/variety.ts";

interface Params {
  meanA: number;
  meanB: number;
  rangeA: number;
  rangeB: number;
  bFirst: boolean;
}

export default defineGenerator<Params>({
  id: "Y7-STA-01.d",
  version: "1.1.0",
  depths: [1, 2, 4],
  misconceptions: ["STA.RANGE.HIGHER-BETTER", "STA.COMPARE"],

  params(rng) {
    const meanA = rng.int(12, 30);
    const rangeA = rng.int(4, 12);
    return {
      meanA,
      meanB: meanA + rng.int(2, 8),
      rangeA,
      rangeB: rangeA + rng.int(3, 10),
      bFirst: rng.bool(),
    };
  },

  build(p, depth, rng): QuestionDraft {
    const plainStem = `Red: mean ${p.meanA}, range ${p.rangeA}. Blue: mean ${p.meanB}, range ${p.rangeB}.`;
    const stem = `Two teams play darts. Team Red has a mean score of ${p.meanA} and a range of ${p.rangeA}. Team Blue has a mean of ${p.meanB} and a range of ${p.rangeB}.`;
    switch (depth) {
      case 1:
        return A.choice({
          rng,
          question: [stem],
          ask: "Which team scored higher on average?",
          plain: { question: plainStem, ask: "Which is higher on average?" },
          correct: "Team Blue",
          distractors: [
            {
              content: "Team Red",
              code: "STA.RANGE.HIGHER-BETTER",
              feedback: "Compare the means for the average; the range only shows spread.",
            },
            {
              content: "You cannot tell",
              feedback: "The mean is an average: compare the two means.",
            },
          ],
          solution: [{ say: `Blue's mean, ${p.meanB}, is higher than Red's, ${p.meanA}.` }],
        });
      case 2:
        return A.choice({
          rng,
          archetype: "varied-form",
          question: [stem],
          ask: "Which team's scores were more consistent?",
          plain: { question: plainStem, ask: "Which is more consistent?" },
          correct: "Team Red",
          distractors: [
            {
              content: "Team Blue",
              code: "STA.RANGE.HIGHER-BETTER",
              feedback: "A bigger range means the scores were more spread out, so less consistent.",
            },
            { content: "Both the same", feedback: "The ranges are different." },
          ],
          solution: [
            { say: `Red's smaller range, ${p.rangeA}, means its scores were closer together.` },
          ],
        });
      default:
        return orClaims(
          rng,
          () =>
            A.trueOrFalseWhy({
              rng,
              statement: [
                `Team Red's best score was higher than Team Blue's best. Sid says this proves Team Red did better overall.`,
              ],
              truth: false,
              reasons: [
                {
                  text: `False. One high score says little; compare an average, where Blue's mean of ${p.meanB} beats Red's ${p.meanA}.`,
                  correct: true,
                },
                {
                  text: "True. The team with the highest score always did better.",
                  code: "STA.COMPARE",
                },
                {
                  text: "True. A bigger range means better scores.",
                  code: "STA.RANGE.HIGHER-BETTER",
                },
              ],
              solution: [{ say: "Compare an average and a measure of spread, not single values." }],
            }),
          [
            {
              statement: `Class A's test marks have a mean of ${p.meanA} and a range of ${p.rangeA}; class B's have a mean of ${p.meanB} and a range of ${p.rangeB}. Ali says class A's marks are more consistent.`,
              truth: true,
              right: `True. Class A's smaller range, ${p.rangeA} against ${p.rangeB}, means its marks are closer together.`,
              wrong: [
                ["False. The bigger range is more consistent.", "STA.RANGE.HIGHER-BETTER"],
                ["False. Consistency is decided by the mean.", "STA.COMPARE"],
              ],
            },
            {
              statement: `Class A's test marks have a mean of ${p.meanA} and a range of ${p.rangeA}; class B's have a mean of ${p.meanB} and a range of ${p.rangeB}. Bea says class A did better on average.`,
              truth: false,
              right: `False. Class B's mean, ${p.meanB}, is higher than class A's, ${p.meanA}.`,
              wrong: [
                ["True. Class A has the smaller range, so it did better.", "STA.COMPARE"],
                ["True. Averages are compared using the range.", "STA.COMPARE"],
              ],
            },
            {
              claim: "The group with the higher mean also has the bigger range.",
              truth: "sometimes",
              right:
                "Sometimes. The mean measures a typical value and the range measures spread, so they can go either way.",
              wrong: [
                ["Always. A higher average means more spread.", "STA.COMPARE"],
                ["Never. A higher mean always goes with a smaller range.", "STA.COMPARE"],
              ],
            },
          ],
        );
    }
  },

  verify(_p, question) {
    if (question.key.depth === 1) return chosenText(question) === "Team Blue";
    if (question.key.depth === 2) return chosenText(question) === "Team Red";
    return true;
  },
});
