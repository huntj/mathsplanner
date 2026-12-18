/**
 * @statement Y8-POS-01.b
 * @author @huntj
 * @ai-assisted yes: Claude wrote this generator for the Key Stage 3 sub-statements
 */
// Y8-POS-01.b: Describe rotations
import * as A from "@mathsplanner/archetypes";
import { defineGenerator, reject, type QuestionDraft } from "@mathsplanner/core";
import { chosenText } from "../shared/counting.ts";
import { coord, gridFits, pointsGrid } from "../shared/pos.ts";
import { orClaims } from "../shared/variety.ts";

interface Params {
  x: number;
  y: number;
  ccw: boolean;
}

export default defineGenerator<Params>({
  id: "Y8-POS-01.b",
  version: "1.2.0",
  depths: [1, 2, 4],
  misconceptions: ["GEO.TURNS.DIRECTION", "POS.REFLECT.WRONG-AXIS", "POS.ROTATE.CENTRE"],

  params(rng) {
    const p = { x: rng.int(1, 6), y: rng.int(1, 6), ccw: rng.bool() };
    if (p.x === p.y) reject("a point off the diagonal");
    if (
      !gridFits([
        [p.x, p.y],
        [-p.y, p.x],
        [p.y, -p.x],
        [-p.x, -p.y],
      ])
    )
      reject("a grid that fits a phone");
    return p;
  },

  build(p, depth, rng): QuestionDraft {
    switch (depth) {
      case 1: {
        const image: [number, number] = p.ccw ? [-p.y, p.x] : [p.y, -p.x];
        const right = `A rotation of 90° ${p.ccw ? "anticlockwise" : "clockwise"} about the origin`;
        return A.choice({
          rng,
          question: [
            "Point ",
            A.math(`P${coord([p.x, p.y])}`),
            " moves to ",
            A.math(`P'${coord(image)}`),
            ".",
            A.figure(
              pointsGrid(
                [
                  { at: [p.x, p.y], label: "P" },
                  { at: image, label: "P'" },
                ],
                `P at ${coord([p.x, p.y])} and P' at ${coord(image)}.`,
              ),
            ),
          ],
          ask: "Which transformation does this?",
          correct: right,
          distractors: [
            {
              content: `A rotation of 90° ${p.ccw ? "clockwise" : "anticlockwise"} about the origin`,
              code: "GEO.TURNS.DIRECTION",
              feedback: "Sketch it: which way does the point turn around the origin?",
            },
            {
              content: "A rotation of 180° about the origin",
              feedback: `A half turn would send it to (${-p.x}, ${-p.y}).`,
            },
          ],
          solution: [{ say: `${right}.` }],
        });
      }
      case 2: {
        const right = "A rotation of 180° about the origin";
        return A.choice({
          rng,
          archetype: "varied-form",
          question: [
            "A triangle with a corner at ",
            A.math(coord([p.x, p.y])),
            " is transformed. That corner moves to ",
            A.math(coord([-p.x, -p.y])),
            ", and the triangle is not flipped over.",
            A.figure(
              pointsGrid(
                [
                  { at: [p.x, p.y], label: "P" },
                  { at: [-p.x, -p.y], label: "P'" },
                ],
                `The corner P at ${coord([p.x, p.y])} and its image P' at ${coord([-p.x, -p.y])}.`,
              ),
            ),
          ],
          ask: "Describe the transformation.",
          plain: {
            question: [
              "Corner ",
              A.math(coord([p.x, p.y])),
              " moves to ",
              A.math(coord([-p.x, -p.y])),
              ". Not flipped.",
              A.keepDiagram(0),
            ],
            ask: "Which transformation?",
          },
          correct: right,
          distractors: [
            {
              content: "A reflection in the y-axis",
              code: "POS.REFLECT.WRONG-AXIS",
              feedback: `A reflection in the y-axis keeps y the same: (${-p.x}, ${p.y}).`,
            },
            {
              content: `A rotation of 180° about ${coord([p.x, p.y])}`,
              code: "POS.ROTATE.CENTRE",
              feedback: "That corner would not move if it were the centre.",
            },
          ],
          solution: [{ say: "Both coordinates change sign: a half turn about (0, 0)." }],
        });
      }
      default:
        return orClaims(
          rng,
          () =>
            A.trueOrFalseWhy({
              rng,
              statement: [
                "Eva says that to describe a rotation fully you need the angle, the direction and the centre.",
              ],
              truth: true,
              reasons: [
                {
                  text: "True. Without the centre or the direction, more than one rotation would fit (except a half turn, where direction does not matter).",
                  correct: true,
                },
                { text: "False. The angle is enough.", code: "POS.ROTATE.CENTRE" },
                {
                  text: "False. Rotations always turn about the origin.",
                  code: "POS.ROTATE.CENTRE",
                },
              ],
              solution: [{ say: "Rotation: angle, direction, centre." }],
            }),
          [
            {
              statement:
                "Leo says a rotation of 90° clockwise is the same as a rotation of 270° anticlockwise about the same centre.",
              truth: true,
              right:
                "True. Turning 270° one way ends in the same place as turning 90° the other way.",
              wrong: [
                ["False. 90° clockwise is the same as 90° anticlockwise.", "GEO.TURNS.DIRECTION"],
                ["False. Rotations through different angles are never the same."],
              ],
            },
            {
              statement:
                "The point (2, 0) is rotated 90° anticlockwise about the origin. Zoe says it moves to (0, −2).",
              truth: false,
              right:
                "False. Anticlockwise from the positive x-axis goes up, to (0, 2). (0, −2) is clockwise.",
              wrong: [
                ["True. Anticlockwise turns it downwards.", "GEO.TURNS.DIRECTION"],
                ["True. It is reflected in the x-axis.", "POS.REFLECT.WRONG-AXIS"],
              ],
            },
            {
              claim:
                "Rotating a shape 180° about a point gives the same image whichever way you turn.",
              truth: "always",
              right:
                "Always. Half a turn clockwise and half a turn anticlockwise end in the same place.",
              wrong: [
                [
                  "Never. Clockwise and anticlockwise always give different images.",
                  "GEO.TURNS.DIRECTION",
                ],
                ["Sometimes. Only when the centre is the origin.", "POS.ROTATE.CENTRE"],
              ],
            },
          ],
        );
    }
  },

  verify(p, question) {
    if (question.key.depth === 1)
      return (
        chosenText(question) ===
        `A rotation of 90° ${p.ccw ? "anticlockwise" : "clockwise"} about the origin`
      );
    if (question.key.depth === 2)
      return chosenText(question) === "A rotation of 180° about the origin";
    return true;
  },
});
