// Teacher plans for Year 8, Angles and shapes: alternate and corresponding angles, naming a
// triangle, congruence, shape properties, and faces, edges and vertices. Angles on parallel lines
// are drawn as the pupil lessons draw them. See teach-plan.ts for the stages.
import { parallels, type Corner } from "./geometry.ts";
import type { TeachPlan } from "./teach-plan.ts";
import { range, reject, draw, TRIANGLES } from "./vary.ts";
import type { DrawingPic, ShapePic } from "./types.ts";
import { PRISM } from "./y8-shapes.ts";

/** Parallel lines crossed at `deg`: an angle marked on the lower line and one on the upper. */
const lines = (deg: number, low: [Corner, string], high: [Corner, string]): DrawingPic =>
  parallels(deg, [
    { on: "lower", corner: low[0], label: low[1] },
    { on: "upper", corner: high[0], label: high[1] },
  ]);

/** A triangle with its corners named, and sides labelled where given. */
const tri = (names: string[], sides?: (string | null)[]): ShapePic => ({
  kind: "shape",
  points: [
    { x: 0, y: 0 },
    { x: 6, y: 0 },
    { x: 2, y: 4 },
  ],
  names,
  ...(sides ? { sides } : {}),
});

const alternate: TeachPlan = {
  lesson: "y8-shapes/alternate",
  preflight: [
    {
      prompt: "Angles on a straight line: one is 70°. Find the other.",
      answer: "110°",
      reteach: "Angles on a straight line add to 180°: $180 - 70$.",
    },
    {
      prompt: "Two lines cross. One angle is 70°. Find the one opposite.",
      answer: "70°",
      reteach: "Vertically opposite angles are equal.",
    },
    {
      prompt: "What does it mean for two lines to be parallel?",
      answer: "They never meet",
      reteach: "Like railway lines: always the same distance apart. Arrows mark them.",
    },
  ],
  problem: {
    title: "The level crossing",
    context: "A road crosses two parallel railway lines. It makes 70° with one of them.",
    picture: lines(70, ["up-right", "70°"], ["down-left", "?"]),
    find: "The angle marked with the other rail.",
    steps: [
      { step: "Find the angles between the parallel lines", result: "70° and ?" },
      { step: "Opposite sides of the crossing line?", result: "yes: a Z shape, alternate" },
      { step: "Alternate angles are equal", result: "70°", reason: "alternate angles are equal" },
    ],
    answer: "70°",
  },
  nonExample: {
    text: "Two lines that aren't parallel, crossed by a third.",
    why: "Without parallel lines, the Z angles needn't be equal. Check for the arrows first.",
  },
  hinge: {
    prompt: "Find y.",
    picture: lines(70, ["up-right", "70°"], ["down-left", "y"]),
    options: [
      { text: "110°", means: "Thinks alternate angles add to 180°." },
      { text: "70°", correct: true, means: "Alternate angles are equal." },
      { text: "20°", means: "Took it from 90°." },
    ],
  },
  faded: [
    {
      problem: "Find x, and give a reason.",
      picture: lines(55, ["up-right", "55°"], ["down-left", "x"]),
      steps: [
        { step: "Between the parallels, opposite sides of the crossing line", result: "alternate" },
        { step: "So", result: "$x = 55°$", reason: "alternate angles are equal" },
      ],
      answer: "$x = 55°$",
    },
    {
      problem: "Find x, and give a reason.",
      picture: lines(40, ["up-right", "40°"], ["down-left", "x"]),
      steps: [
        { step: "Between the parallels, opposite sides of the crossing line", result: "alternate" },
        { step: "So", result: "$x = 40°$", reason: "alternate angles are equal" },
      ],
      answer: "$x = 40°$",
    },
    {
      problem: "Find x, and give a reason.",
      picture: lines(70, ["up-left", "110°"], ["down-right", "x"]),
      steps: [
        { step: "Find the angles between the parallel lines", result: "110° and x" },
        { step: "Opposite sides of the crossing line", result: "alternate" },
        { step: "So", result: "$x = 110°$", reason: "alternate angles are equal" },
      ],
      answer: "$x = 110°$",
    },
  ],
  youDo: {
    problem: "Find x, and give a reason.",
    picture: lines(65, ["up-right", "65°"], ["down-left", "x"]),
    steps: [
      { step: "Find the angles between the parallel lines", result: "65° and x" },
      { step: "Opposite sides of the crossing line? They're alternate", result: "a Z shape" },
      {
        step: "Alternate angles are equal",
        result: "$x = 65°$",
        reason: "alternate angles are equal",
      },
    ],
    answer: "$x = 65°$",
  },
  change: [
    {
      prompt: "Find x.",
      picture: lines(75, ["up-right", "75°"], ["down-left", "x"]),
      answer: "75°",
      vary: (r) => {
        const d = r.pick(range(7, 16).map((k) => 5 * k));
        return {
          prompt: "Find x.",
          picture: lines(d, ["up-right", `${d}°`], ["down-left", "x"]),
          answer: `${d}°`,
        };
      },
    },
    {
      prompt: "Find x.",
      picture: lines(40, ["up-right", "40°"], ["down-left", "x"]),
      changed: "A different angle.",
      answer: "40°",
      vary: (r) => {
        const d = r.pick(range(7, 16).map((k) => 5 * k));
        return {
          prompt: "Find x.",
          picture: lines(d, ["up-right", `${d}°`], ["down-left", "x"]),
          answer: `${d}°`,
        };
      },
    },
    {
      prompt: "Find x.",
      picture: lines(75, ["up-left", "105°"], ["down-right", "x"]),
      changed: "The other Z.",
      answer: "105°",
      vary: (r) => {
        const d = r.pick(range(8, 16).map((k) => 5 * k));
        return {
          prompt: "Find x.",
          picture: lines(d, ["up-left", `${180 - d}°`], ["down-right", "x"]),
          answer: `${180 - d}°`,
        };
      },
    },
    {
      prompt: "Find y.",
      picture: lines(75, ["up-right", "75°"], ["down-right", "y"]),
      changed: "Same side: not a Z.",
      answer: "105°",
      vary: (r) => {
        const d = r.pick(range(8, 16).map((k) => 5 * k));
        return {
          prompt: "Find y.",
          picture: lines(d, ["up-right", `${d}°`], ["down-right", "y"]),
          answer: `${180 - d}°`,
        };
      },
    },
    {
      prompt: "Find x.",
      picture: lines(110, ["up-right", "110°"], ["down-left", "x"]),
      changed: "A steeper crossing.",
      answer: "110°",
      vary: (r) => {
        const d = r.pick(range(20, 28).map((k) => 5 * k));
        return {
          prompt: "Find x.",
          picture: lines(d, ["up-right", `${d}°`], ["down-left", "x"]),
          answer: `${d}°`,
        };
      },
    },
  ],
  unknown: [
    {
      prompt: "Find x.",
      picture: lines(70, ["up-right", "x"], ["down-left", "70°"]),
      answer: "$x = 70°$",
      vary: (r) => {
        const d = r.pick(range(8, 16).map((k) => 5 * k));
        return {
          prompt: "Find x.",
          picture: lines(d, ["up-right", "x"], ["down-left", `${d}°`]),
          answer: `$x = ${d}°$`,
        };
      },
    },
    {
      prompt: "Alternate angles are $3x$ and 60°. Find x.",
      answer: "20",
      vary: (r) => {
        const [a, x] = [r.int(2, 6), r.int(8, 30)];
        if (a * x >= 180) reject();
        return { prompt: `Alternate angles are $${a}x$ and ${a * x}°. Find x.`, answer: `${x}` };
      },
    },
    {
      prompt: "Alternate angles are $x + 20$ and 75°. Find x.",
      answer: "55",
      vary: (r) => {
        const [c, b] = [r.pick([10, 15, 20, 25, 30, 40]), r.int(50, 140)];
        return { prompt: `Alternate angles are $x + ${c}$ and ${b}°. Find x.`, answer: `${b - c}` };
      },
    },
    {
      prompt: "Two Z angles are 50° and 55°. Are the lines parallel?",
      answer: "No: alternate angles would be equal",
      vary: (r) => {
        const a = r.int(40, 130);
        const b = r.bool() ? a : a + r.pick([-5, -3, -2, 2, 3, 5]);
        return {
          prompt: `Two Z angles are ${a}° and ${b}°. Are the lines parallel?`,
          answer:
            a === b ? "Yes: alternate angles are equal" : "No: alternate angles would be equal",
        };
      },
    },
  ],
  contexts: [
    {
      problem:
        "A level crossing: the road makes 70° with one rail. What angle with the other rail, in the Z?",
      picture: lines(70, ["up-right", "70°"], ["down-left", "?"]),
      steps: [
        { step: "Alternate", result: "a Z between the rails" },
        { step: "So", result: "70°", reason: "alternate angles are equal" },
      ],
      answer: "70°",
    },
    {
      problem:
        "A ladder rests across two parallel shelves at 62° to the lower shelf. What angle does it make with the upper shelf, in the Z?",
      picture: lines(62, ["up-right", "62°"], ["down-left", "?"]),
      steps: [
        { step: "Alternate", result: "a Z between the shelves" },
        { step: "So", result: "62°", reason: "alternate angles are equal" },
      ],
      answer: "62°",
    },
  ],
  exit: [
    {
      prompt: "Find x.",
      picture: lines(65, ["up-right", "65°"], ["down-left", "x"]),
      answer: "65°",
    },
    { prompt: "Alternate angles are $2x$ and 80°. Find x.", answer: "40" },
    {
      prompt:
        "A gate's diagonal brace makes 48° with the bottom bar. What angle with the top bar, in the Z?",
      answer: "48°",
    },
  ],
};

const corresponding: TeachPlan = {
  lesson: "y8-shapes/corresponding",
  preflight: [
    {
      prompt: "Angles on a straight line: one is 65°. Find the other.",
      answer: "115°",
      reteach: "Angles on a straight line add to 180°.",
    },
    {
      prompt: "Two parallel lines are crossed. Alternate angles are…",
      answer: "equal",
      reteach: "The Z shape: both between the lines, opposite sides.",
    },
    {
      prompt: "Find the angle opposite 55° where two lines cross.",
      answer: "55°",
      reteach: "Vertically opposite angles are equal.",
    },
  ],
  problem: {
    title: "The shelves",
    context: "A sloping bracket holds two parallel shelves. It makes 65° with the top shelf.",
    picture: lines(65, ["up-right", "?"], ["up-right", "65°"]),
    find: "The angle it makes with the bottom shelf, in the same position.",
    steps: [
      {
        step: "Find the angle in the same position at the other crossing",
        result: "both above, right of the bracket",
      },
      { step: "Same position: they're corresponding, so equal", result: "65°" },
      { step: "Give the reason", result: "65°", reason: "corresponding angles are equal" },
    ],
    answer: "65°",
  },
  nonExample: {
    text: "An angle above one shelf and below the other.",
    why: "Different positions: they aren't corresponding. Check above/below and left/right both match.",
  },
  hinge: {
    prompt: "Find x.",
    picture: lines(70, ["up-right", "70°"], ["up-left", "x"]),
    options: [
      { text: "70°", means: "x is on the other side of the crossing line: not the same position." },
      { text: "110°", correct: true, means: "It corresponds to the 110° beside the 70°." },
      { text: "20°", means: "Took it from 90°." },
    ],
  },
  faded: [
    {
      problem: "Find x, and give a reason.",
      picture: lines(55, ["up-right", "55°"], ["up-right", "x"]),
      steps: [
        { step: "Same position at each crossing", result: "corresponding" },
        { step: "So", result: "$x = 55°$", reason: "corresponding angles are equal" },
      ],
      answer: "$x = 55°$",
    },
    {
      problem: "Find x, and give a reason.",
      picture: lines(60, ["down-left", "60°"], ["down-left", "x"]),
      steps: [
        { step: "Same position at each crossing", result: "corresponding" },
        { step: "So", result: "$x = 60°$", reason: "corresponding angles are equal" },
      ],
      answer: "$x = 60°$",
    },
    {
      problem: "Find x, and give a reason.",
      picture: lines(60, ["up-left", "120°"], ["up-left", "x"]),
      steps: [
        {
          step: "Find the angle in the same position",
          result: "120°, up-left at the other crossing",
        },
        { step: "Same position", result: "corresponding" },
        { step: "So", result: "$x = 120°$", reason: "corresponding angles are equal" },
      ],
      answer: "$x = 120°$",
    },
  ],
  youDo: {
    problem: "Find x, and give a reason.",
    picture: lines(50, ["down-right", "130°"], ["down-right", "x"]),
    steps: [
      { step: "Find the angle in the same position at the other crossing", result: "130°" },
      { step: "Same position: they're corresponding, so equal", result: "$x = 130°$" },
      { step: "Give the reason", result: "$x = 130°$", reason: "corresponding angles are equal" },
    ],
    answer: "$x = 130°$",
  },
  change: [
    {
      prompt: "Find x.",
      picture: lines(60, ["up-right", "60°"], ["up-right", "x"]),
      answer: "60°",
      vary: (r) => {
        const d = r.pick(range(8, 16).map((k) => 5 * k));
        return {
          prompt: "Find x.",
          picture: lines(d, ["up-right", `${d}°`], ["up-right", "x"]),
          answer: `${d}°`,
        };
      },
    },
    {
      prompt: "Find x.",
      picture: lines(60, ["down-left", "60°"], ["down-left", "x"]),
      changed: "The other corner.",
      answer: "60°",
      vary: (r) => {
        const d = r.pick(range(8, 16).map((k) => 5 * k));
        return {
          prompt: "Find x.",
          picture: lines(d, ["down-left", `${d}°`], ["down-left", "x"]),
          answer: `${d}°`,
        };
      },
    },
    {
      prompt: "Find x.",
      picture: lines(60, ["up-left", "120°"], ["up-left", "x"]),
      changed: "An obtuse angle.",
      answer: "120°",
      vary: (r) => {
        const d = r.pick(range(8, 16).map((k) => 5 * k));
        return {
          prompt: "Find x.",
          picture: lines(d, ["up-left", `${180 - d}°`], ["up-left", "x"]),
          answer: `${180 - d}°`,
        };
      },
    },
    {
      prompt: "Find x.",
      picture: lines(60, ["up-right", "60°"], ["up-left", "x"]),
      changed: "Not the same position.",
      answer: "120°",
      vary: (r) => {
        const d = r.pick(range(8, 16).map((k) => 5 * k));
        return {
          prompt: "Find x.",
          picture: lines(d, ["up-right", `${d}°`], ["up-left", "x"]),
          answer: `${180 - d}°`,
        };
      },
    },
    {
      prompt: "Find x.",
      picture: lines(60, ["up-right", "60°"], ["down-left", "x"]),
      changed: "Now a Z.",
      answer: "60°",
      vary: (r) => {
        const d = r.pick(range(8, 16).map((k) => 5 * k));
        return {
          prompt: "Find x.",
          picture: lines(d, ["up-right", `${d}°`], ["down-left", "x"]),
          answer: `${d}°`,
        };
      },
    },
  ],
  unknown: [
    {
      prompt: "Find x.",
      picture: lines(75, ["up-right", "x"], ["up-right", "75°"]),
      answer: "$x = 75°$",
      vary: (r) => {
        const d = r.pick(range(8, 16).map((k) => 5 * k));
        return {
          prompt: "Find x.",
          picture: lines(d, ["up-right", "x"], ["up-right", `${d}°`]),
          answer: `$x = ${d}°$`,
        };
      },
    },
    {
      prompt: "Corresponding angles are $2x$ and 70°. Find x.",
      answer: "35",
      vary: (r) => {
        const [a, x] = [r.int(2, 6), r.int(8, 30)];
        if (a * x >= 180) reject();
        return {
          prompt: `Corresponding angles are $${a}x$ and ${a * x}°. Find x.`,
          answer: `${x}`,
        };
      },
    },
    {
      prompt: "Corresponding angles are $x - 10$ and 100°. Find x.",
      answer: "110",
      vary: (r) => {
        const [c, b] = [r.pick([10, 15, 20, 25, 30, 40]), r.int(40, 140)];
        return {
          prompt: `Corresponding angles are $x - ${c}$ and ${b}°. Find x.`,
          answer: `${b + c}`,
        };
      },
    },
    { prompt: "Which letter do corresponding angles make?", answer: "F" },
  ],
  contexts: [
    {
      problem:
        "A bracket makes 65° with the top shelf. What angle with the bottom shelf, in the same position?",
      picture: lines(65, ["up-right", "?"], ["up-right", "65°"]),
      steps: [
        { step: "Same position", result: "corresponding" },
        { step: "So", result: "65°", reason: "corresponding angles are equal" },
      ],
      answer: "65°",
    },
    {
      problem:
        "Parallel parking lines are crossed by a kerb at 72°. What is the angle in the same position at the next line?",
      picture: lines(72, ["up-right", "72°"], ["up-right", "?"]),
      steps: [
        { step: "Same position", result: "corresponding" },
        { step: "So", result: "72°", reason: "corresponding angles are equal" },
      ],
      answer: "72°",
    },
  ],
  exit: [
    {
      prompt: "Find x.",
      picture: lines(70, ["up-right", "70°"], ["up-right", "x"]),
      answer: "70°",
    },
    { prompt: "Corresponding angles are $3x$ and 120°. Find x.", answer: "40" },
    {
      prompt:
        "A ladder crosses parallel rungs at 80°. The angle in the same position at the next rung?",
      answer: "80°",
    },
  ],
};

const naming: TeachPlan = {
  lesson: "y8-shapes/naming",
  preflight: [
    {
      prompt: "Side AB joins which corners?",
      answer: "A and B",
      reteach: "A side is named by its two ends.",
    },
    {
      prompt: "In triangle PQR, which corner does side QR not touch?",
      answer: "P",
      reteach: "QR runs from Q to R, so P is the corner opposite.",
    },
    {
      prompt: "How many corners does a triangle have?",
      answer: "3",
      reteach: "Three sides, three corners.",
    },
  ],
  problem: {
    title: "Reading a plan",
    context: "A plan of a triangle says: 'Find side b, and the angle ABC.'",
    picture: tri(["A", "B", "C"]),
    find: "Which side and which angle it means.",
    steps: [
      {
        step: "Sides: the small letter of the corner opposite",
        result: "b is opposite B: side AC",
      },
      {
        step: "Angles: three letters; the middle one is the corner",
        result: "ABC is the angle at B",
      },
    ],
    answer: "Side AC, and the angle at B",
  },
  nonExample: {
    text: "'Angle ACB' read as the angle at A.",
    why: "The first letter isn't the corner: the middle letter is. ACB is the angle at C.",
  },
  hinge: {
    prompt: "In triangle ABC, side b is…",
    picture: tri(["A", "B", "C"]),
    options: [
      { text: "AB", means: "Picked a side touching B." },
      { text: "AC", correct: true, means: "Opposite B." },
      { text: "BC", means: "Picked side a." },
    ],
  },
  faded: [
    {
      problem: "In triangle PQR, what is side q?",
      picture: tri(["P", "Q", "R"]),
      steps: [
        { step: "Find the corner Q", result: "Q" },
        { step: "The side opposite", result: "PR" },
      ],
      answer: "PR",
    },
    {
      problem: "In triangle ABC, where is $\\angle ACB$?",
      picture: tri(["A", "B", "C"]),
      steps: [
        { step: "Three letters: A, C, B", result: "the middle one is C" },
        { step: "So it's the angle at", result: "C" },
      ],
      answer: "At C",
    },
    {
      problem: "In triangle XYZ, name side x and the angle at Y with three letters.",
      picture: tri(["X", "Y", "Z"]),
      steps: [
        { step: "Side x: opposite X", result: "YZ" },
        { step: "The angle at Y: Y in the middle", result: "$\\angle XYZ$" },
        { step: "Both", result: "YZ, and $\\angle XYZ$" },
      ],
      answer: "YZ; $\\angle XYZ$",
    },
  ],
  youDo: {
    problem: "In triangle PQR, what is side r, and where is $\\angle QPR$?",
    picture: tri(["P", "Q", "R"]),
    steps: [
      { step: "Sides: the small letter of the corner opposite", result: "r is opposite R: PQ" },
      { step: "Angles: the middle letter is the corner", result: "$\\angle QPR$ is at P" },
    ],
    answer: "PQ; the angle at P",
  },
  change: [
    {
      prompt: "$\\angle BAC$ is the angle at…",
      answer: "A",
      vary: (r) => {
        const [p, q, s] = draw(r, r.pick(TRIANGLES), 3);
        return { prompt: `$\\angle ${p}${q}${s}$ is the angle at…`, answer: q };
      },
    },
    {
      prompt: "$\\angle ACB$ is the angle at…",
      changed: "A different middle letter.",
      answer: "C",
      vary: (r) => {
        const [p, q, s] = draw(r, r.pick(TRIANGLES), 3);
        return { prompt: `$\\angle ${p}${q}${s}$ is the angle at…`, answer: q };
      },
    },
    {
      prompt: "$\\angle CBA$ is the angle at…",
      changed: "Letters in another order.",
      answer: "B",
      vary: (r) => {
        const [p, q, s] = draw(r, r.pick(TRIANGLES), 3);
        return { prompt: `$\\angle ${p}${q}${s}$ is the angle at…`, answer: q };
      },
    },
    {
      prompt: "Side a is…",
      changed: "Now a side.",
      answer: "BC",
      vary: (r) => {
        const names = r.pick(TRIANGLES);
        const corner = r.pick(names);
        const ends = names.filter((p) => p !== corner).join("");
        return { prompt: `Side ${corner.toLowerCase()} is…`, answer: ends };
      },
    },
    {
      prompt: "Side c is…",
      changed: "A different side.",
      answer: "AB",
      vary: (r) => {
        const names = r.pick(TRIANGLES);
        const corner = r.pick(names);
        const ends = names.filter((p) => p !== corner).join("");
        return { prompt: `Side ${corner.toLowerCase()} is…`, answer: ends };
      },
    },
  ],
  unknown: [
    {
      prompt: "Which side is opposite $\\angle ABC$?",
      answer: "AC, side b",
      vary: (r) => {
        const [p, q, s] = draw(r, r.pick(TRIANGLES), 3);
        return {
          prompt: `Which side is opposite $\\angle ${p}${q}${s}$?`,
          answer: `${[p, s].sort().join("")}, side ${q.toLowerCase()}`,
        };
      },
    },
    {
      prompt: "Write the angle at C with three letters.",
      answer: "$\\angle ACB$ or $\\angle BCA$",
      vary: (r) => {
        const [v, p, s] = draw(r, r.pick(TRIANGLES), 3);
        const [x, y] = [p, s].sort();
        return {
          prompt: `Write the angle at ${v} with three letters.`,
          answer: `$\\angle ${x}${v}${y}$ or $\\angle ${y}${v}${x}$`,
        };
      },
    },
    {
      prompt: "Side AB is called…",
      answer: "c",
      vary: (r) => {
        const names = r.pick(TRIANGLES);
        const [p, s] = draw(r, names, 2, (x, y) => x < y);
        const side = names.find((c) => c !== p && c !== s) ?? "";
        return { prompt: `Side ${p}${s} is called…`, answer: side.toLowerCase() };
      },
    },
    {
      prompt: "Are $\\angle ABC$ and $\\angle CBA$ the same angle?",
      answer: "Yes: both at B",
      vary: (r) => {
        const [p, q, s] = draw(r, r.pick(TRIANGLES), 3);
        const same = r.bool();
        const [p2, q2, s2] = same ? [s, q, p] : [q, p, s];
        return {
          prompt: `Are $\\angle ${p}${q}${s}$ and $\\angle ${p2}${q2}${s2}$ the same angle?`,
          answer: same ? `Yes: both at ${q}` : `No: one is at ${q}, one at ${q2}`,
        };
      },
    },
  ],
  contexts: [
    {
      problem:
        "A roof plan says: 'Measure side a and the angle BAC.' What should the builder measure?",
      picture: tri(["A", "B", "C"]),
      steps: [
        { step: "Side a: opposite A", result: "BC" },
        { step: "$\\angle BAC$: the middle letter", result: "the angle at A" },
      ],
      answer: "Side BC and the angle at A",
    },
    {
      problem: "A sail is triangle PQR. The maker needs side p and $\\angle PRQ$. Which are they?",
      picture: tri(["P", "Q", "R"]),
      steps: [
        { step: "Side p: opposite P", result: "QR" },
        { step: "$\\angle PRQ$: the middle letter", result: "the angle at R" },
      ],
      answer: "QR, and the angle at R",
    },
  ],
  exit: [
    { prompt: "In triangle ABC, side a is…", answer: "BC" },
    { prompt: "In triangle PQR, $\\angle PQR$ is the angle at…", answer: "Q" },
    { prompt: "A plan of triangle XYZ says 'find side y'. Which side?", answer: "XZ" },
  ],
};

const congruent: TeachPlan = {
  lesson: "y8-shapes/congruent",
  preflight: [
    {
      prompt: "A triangle is flipped over. Is it the same shape and size?",
      answer: "Yes",
      reteach: "Flipping or turning doesn't change lengths or angles.",
    },
    {
      prompt: "Two triangles have the same angles. Must they be the same size?",
      answer: "No",
      reteach: "One can be an enlargement of the other: same shape, different size.",
    },
    {
      prompt: "Which angle is between sides AB and BC?",
      answer: "The angle at B",
      reteach: "AB and BC share the letter B: they meet at B.",
    },
  ],
  problem: {
    title: "The roof trusses",
    context:
      "Every roof truss on a house must be the same. The builder checks all three sides of each.",
    find: "Whether that is enough.",
    steps: [
      { step: "List what matches", result: "all three sides" },
      { step: "Name the test", result: "SSS" },
    ],
    answer: "Enough: congruent by SSS",
  },
  nonExample: {
    text: "Two triangles with angles 45°, 45° and 90°.",
    why: "Matching angles only prove the same shape. Without a matching side, one could be bigger.",
  },
  hinge: {
    prompt:
      "Two triangles have sides 7 cm and 5 cm, with 40° between them in both. Are they congruent?",
    options: [
      { text: "Yes, by SAS", correct: true, means: "Two sides and the angle between them." },
      { text: "Yes, by SSS", means: "Only two sides are known." },
      { text: "No: we need all three sides", means: "Doesn't know SAS." },
      { text: "No: angles aren't enough", means: "There are sides here too." },
    ],
  },
  faded: [
    {
      problem: "Sides 7, 5 and the 40° between them match in both. Congruent?",
      steps: [
        { step: "Is the angle between the sides?", result: "yes" },
        { step: "The test", result: "SAS: congruent" },
      ],
      answer: "Yes, by SAS",
    },
    {
      problem: "Angles 50° and 60°, and the side between them, match. Congruent?",
      steps: [
        { step: "Two angles and the side between", result: "yes" },
        { step: "The test", result: "ASA: congruent" },
      ],
      answer: "Yes, by ASA",
    },
    {
      problem: "Both have a right angle, hypotenuse 10 cm and another side 6 cm. Congruent?",
      steps: [
        { step: "List what matches", result: "right angle, hypotenuse, a side" },
        { step: "Is there a test?", result: "right angle, hypotenuse, side" },
        { step: "The test", result: "RHS: congruent" },
      ],
      answer: "Yes, by RHS",
    },
  ],
  youDo: {
    problem: "Both triangles have sides 6 cm, 8 cm and 9 cm. Congruent?",
    steps: [
      { step: "List what matches: sides and angles", result: "three sides" },
      { step: "Is a matching angle needed?", result: "no: three sides fix the triangle" },
      { step: "Name the test", result: "SSS" },
    ],
    answer: "Yes, by SSS",
  },
  change: [
    { prompt: "Three sides match.", answer: "Congruent, SSS" },
    {
      prompt: "Two sides and the angle between match.",
      changed: "An angle instead of a side.",
      answer: "Congruent, SAS",
    },
    {
      prompt: "Two sides and an angle not between them match.",
      changed: "The angle moves.",
      answer: "Not necessarily",
    },
    { prompt: "All three angles match.", changed: "No sides at all.", answer: "Not necessarily" },
    {
      prompt: "Two angles and the side between match.",
      changed: "Two angles and a side.",
      answer: "Congruent, ASA",
    },
  ],
  unknown: [
    {
      prompt: "Two angles match. What else proves congruence?",
      answer: "The side between them (ASA)",
    },
    { prompt: "Two sides match. What else, to use SAS?", answer: "The angle between them" },
    {
      prompt: "Right-angled triangles share the hypotenuse. What else for RHS?",
      answer: "One other side",
    },
    { prompt: "Name the four tests.", answer: "SSS, SAS, ASA, RHS" },
  ],
  contexts: [
    {
      problem: "Two kite panels have sides 40 cm, 40 cm and the 70° between them. Same panel?",
      steps: [
        { step: "Two sides and the angle between", result: "match" },
        { step: "The test", result: "SAS" },
      ],
      answer: "Yes, by SAS",
    },
    {
      problem:
        "Two ramps both rise at 90° to the ground, with a 5 m slope and 4 m base. The same size?",
      steps: [
        { step: "Right angle, hypotenuse, side", result: "match" },
        { step: "The test", result: "RHS" },
      ],
      answer: "Yes, by RHS",
    },
  ],
  exit: [
    { prompt: "Two sides and the angle between match. Which test?", answer: "SAS" },
    { prompt: "All three angles match. Is that enough?", answer: "No: angles alone aren't a test" },
    {
      prompt: "Two shelf brackets: right-angled, 30 cm slope, 18 cm base each. Congruent?",
      answer: "Yes, by RHS",
    },
  ],
};

const properties: TeachPlan = {
  lesson: "y8-shapes/properties",
  preflight: [
    {
      prompt: "A quadrilateral has angles 90°, 90° and 110°. Find the fourth.",
      answer: "70°",
      reteach: "Angles in a quadrilateral add to 360°.",
    },
    {
      prompt: "A triangle has angles 50° and 60°. Find the third.",
      answer: "70°",
      reteach: "Angles in a triangle add to 180°.",
    },
    {
      prompt: "What do the little dashes on two sides mean?",
      answer: "They're equal",
      reteach: "Matching marks show equal lengths.",
    },
  ],
  problem: {
    title: "The window frame",
    context: "A window frame has four sides, each 80 cm long.",
    find: "Whether it must be a square.",
    steps: [
      { step: "Name the shape from its marks", result: "four equal sides: a rhombus at least" },
      { step: "Use its rules", result: "a square also needs right angles" },
    ],
    answer: "Not yet: it could be a rhombus. Check for a right angle.",
  },
  nonExample: {
    text: "A shape with two pairs of parallel sides is a rectangle.",
    why: "A parallelogram has two pairs of parallel sides too, without right angles.",
  },
  hinge: {
    prompt: "An isosceles triangle has a 50° angle at the top. Its base angles are…",
    options: [
      { text: "130° each", means: "Forgot to share the 130° between two angles." },
      { text: "50° each", means: "Copied the top angle." },
      { text: "65° each", correct: true, means: "$130 \\div 2$." },
    ],
  },
  faded: [
    {
      problem: "A parallelogram has a 70° angle. Find the other three.",
      steps: [
        { step: "Next to it", result: "$180 - 70 = 110°$" },
        { step: "Opposite angles are equal", result: "70° and 110°" },
      ],
      answer: "110°, 70°, 110°",
    },
    {
      problem: "An isosceles triangle has base angles of 50°. Find the top angle.",
      steps: [
        { step: "The two base angles", result: "100°" },
        { step: "Angles in a triangle", result: "$180 - 100 = 80°$" },
      ],
      answer: "80°",
    },
    {
      problem: "A kite has angles 120° and 80°, and two equal angles. Find them.",
      steps: [
        { step: "Angles in a quadrilateral", result: "360°" },
        { step: "What's left", result: "$360 - 200 = 160°$" },
        { step: "Share it", result: "80° each" },
      ],
      answer: "80° each",
    },
  ],
  youDo: {
    problem: "A rhombus has a 55° angle. Find the other three.",
    steps: [
      { step: "Name the shape: a rhombus is a parallelogram", result: "opposite angles equal" },
      { step: "Next to it", result: "$180 - 55 = 125°$" },
      { step: "Then the angle sums", result: "55°, 125°, 55°, 125° make 360°" },
    ],
    answer: "125°, 55°, 125°",
  },
  change: [
    {
      prompt: "Isosceles triangle, top 50°. Each base angle?",
      answer: "65°",
      vary: (r) => {
        const t = r.pick(range(10, 70).map((k) => 2 * k));
        return {
          prompt: `Isosceles triangle, top ${t}°. Each base angle?`,
          answer: `${(180 - t) / 2}°`,
        };
      },
    },
    {
      prompt: "Isosceles triangle, top 80°. Each base angle?",
      changed: "A bigger top.",
      answer: "50°",
      vary: (r) => {
        const t = r.pick(range(10, 70).map((k) => 2 * k));
        return {
          prompt: `Isosceles triangle, top ${t}°. Each base angle?`,
          answer: `${(180 - t) / 2}°`,
        };
      },
    },
    {
      prompt: "Isosceles triangle, base angles 70°. The top?",
      changed: "The unknown moves.",
      answer: "40°",
      vary: (r) => {
        const b = r.int(25, 85);
        return {
          prompt: `Isosceles triangle, base angles ${b}°. The top?`,
          answer: `${180 - 2 * b}°`,
        };
      },
    },
    {
      prompt: "Parallelogram, one angle 80°. The one next to it?",
      changed: "A quadrilateral.",
      answer: "100°",
      vary: (r) => {
        const a = r.int(30, 150);
        if (a === 90) reject();
        return {
          prompt: `Parallelogram, one angle ${a}°. The one next to it?`,
          answer: `${180 - a}°`,
        };
      },
    },
    {
      prompt: "Kite, angles 110° and 70°, two equal. Each?",
      changed: "A kite.",
      answer: "90°",
      vary: (r) => {
        const [a, b] = [r.int(40, 150), r.int(30, 120)];
        const each = (360 - a - b) / 2;
        if (!Number.isInteger(each) || each < 40 || each > 150 || a === b) reject();
        return { prompt: `Kite, angles ${a}° and ${b}°, two equal. Each?`, answer: `${each}°` };
      },
    },
  ],
  unknown: [
    { prompt: "Four equal sides and a right angle: which shape?", answer: "A square" },
    { prompt: "One pair of parallel sides: which shape?", answer: "A trapezium" },
    {
      prompt: "A rhombus has angle x and 3x next to it. Find x.",
      answer: "45°",
      vary: (r) => {
        const k = r.pick([2, 3, 4, 5, 8, 9]);
        return {
          prompt: `A rhombus has angle x and ${k}x next to it. Find x.`,
          answer: `${180 / (k + 1)}°`,
        };
      },
    },
    { prompt: "Must a rectangle's diagonals be equal?", answer: "Yes" },
  ],
  contexts: [
    {
      problem: "A roof truss is isosceles with 40° at the top. Find the base angles.",
      steps: [
        { step: "What's left", result: "$180 - 40 = 140°$" },
        { step: "Share it", result: "70° each" },
      ],
      answer: "70° each",
    },
    {
      problem: "A garden bed is a parallelogram with a 65° corner. What are the other corners?",
      steps: [
        { step: "Next to it", result: "115°" },
        { step: "Opposite equal", result: "65° and 115°" },
      ],
      answer: "115°, 65°, 115°",
    },
  ],
  exit: [
    { prompt: "One pair of parallel sides. Which shape?", answer: "A trapezium" },
    { prompt: "A parallelogram has a 65° angle. The angle next to it?", answer: "115°" },
    { prompt: "A gable end is isosceles with base angles 65°. The top angle?", answer: "50°" },
  ],
};

const solids: TeachPlan = {
  lesson: "y8-shapes/solids",
  preflight: [
    {
      prompt: "How many faces does a cube have?",
      answer: "6",
      reteach: "Top, bottom, front, back, left, right.",
    },
    {
      prompt: "What shape is each end of a triangular prism?",
      answer: "A triangle",
      reteach: "A prism has the same shape all along: here, a triangle.",
    },
    {
      prompt: "Work out $5 + 6 - 9$.",
      answer: "$2$",
      reteach: "Add first: 5 + 6 = 11. Then take 9 away.",
    },
  ],
  problem: {
    title: "The chocolate box",
    context: "A chocolate box is a triangular prism, made from card.",
    picture: PRISM,
    find: "How many pieces of card, and how many edges to glue.",
    steps: [
      {
        step: "Faces: count the flat surfaces, back ones too",
        result: "2 triangles + 3 rectangles = 5",
      },
      { step: "Edges: count where two faces meet", result: "3 + 3 + 3 = 9" },
      { step: "Vertices, and check", result: "6; $5 + 6 - 9 = 2$ ✓" },
    ],
    answer: "5 pieces, 9 edges",
  },
  nonExample: {
    text: "A cylinder's vertices.",
    why: "A cylinder has no corners: 0 vertices. Its curved surface isn't a flat face.",
  },
  hinge: {
    prompt: "How many edges has a square-based pyramid?",
    options: [
      { text: "5", means: "Counted faces." },
      { text: "8", correct: true, means: "4 round the base, 4 up to the top." },
      { text: "4", means: "Counted only the base." },
      { text: "12", means: "Thinks of a cube." },
    ],
  },
  faded: [
    {
      problem: "A cube: faces, edges, vertices?",
      steps: [
        { step: "Faces and vertices", result: "6 and 8" },
        { step: "Edges", result: "12" },
      ],
      answer: "6, 12, 8",
    },
    {
      problem: "A square-based pyramid: faces, edges, vertices?",
      steps: [
        { step: "Faces and vertices", result: "5 and 5" },
        { step: "Edges", result: "8" },
      ],
      answer: "5, 8, 5",
    },
    {
      problem: "A triangular-based pyramid: faces, edges, vertices?",
      steps: [
        { step: "Faces", result: "4 triangles" },
        { step: "Vertices", result: "4" },
        { step: "Edges, and check", result: "6; $4 + 4 - 6 = 2$ ✓" },
      ],
      answer: "4, 6, 4",
    },
  ],
  youDo: {
    problem: "A cuboid: faces, edges, vertices?",
    steps: [
      { step: "Faces: count the flat surfaces, back ones too", result: "6" },
      { step: "Edges: count where two faces meet", result: "12" },
      { step: "Vertices, and check F + V − E", result: "8; $6 + 8 - 12 = 2$ ✓" },
    ],
    answer: "6, 12, 8",
  },
  change: [
    {
      prompt: "Edges of a cube?",
      answer: "12",
      vary: (r) => {
        const [name, n] = r.pick([
          ["a cube", 4],
          ["a cuboid", 4],
          ["a triangular prism", 3],
          ["a pentagonal prism", 5],
          ["a hexagonal prism", 6],
          ["a heptagonal prism", 7],
          ["an octagonal prism", 8],
          ["a decagonal prism", 10],
        ] as const);
        return { prompt: `Edges of ${name}?`, answer: `${3 * n}` };
      },
    },
    {
      prompt: "Edges of a triangular prism?",
      changed: "Triangle ends.",
      answer: "9",
      vary: (r) => {
        const [name, n] = r.pick([
          ["a cube", 4],
          ["a cuboid", 4],
          ["a triangular prism", 3],
          ["a pentagonal prism", 5],
          ["a hexagonal prism", 6],
          ["a heptagonal prism", 7],
          ["an octagonal prism", 8],
          ["a decagonal prism", 10],
        ] as const);
        return { prompt: `Edges of ${name}?`, answer: `${3 * n}` };
      },
    },
    {
      prompt: "Edges of a pentagonal prism?",
      changed: "Pentagon ends.",
      answer: "15",
      vary: (r) => {
        const [name, n] = r.pick([
          ["a cube", 4],
          ["a cuboid", 4],
          ["a triangular prism", 3],
          ["a pentagonal prism", 5],
          ["a hexagonal prism", 6],
          ["a heptagonal prism", 7],
          ["an octagonal prism", 8],
          ["a decagonal prism", 10],
        ] as const);
        return { prompt: `Edges of ${name}?`, answer: `${3 * n}` };
      },
    },
    {
      prompt: "Edges of a square-based pyramid?",
      changed: "A pyramid.",
      answer: "8",
      vary: (r) => {
        const [name, n] = r.pick([
          ["a triangle-based pyramid", 3],
          ["a square-based pyramid", 4],
          ["a pentagon-based pyramid", 5],
          ["a hexagon-based pyramid", 6],
          ["an octagon-based pyramid", 8],
          ["a decagon-based pyramid", 10],
        ] as const);
        return { prompt: `Edges of ${name}?`, answer: `${2 * n}` };
      },
    },
    {
      prompt: "Edges of a hexagonal prism?",
      changed: "Hexagon ends.",
      answer: "18",
      vary: (r) => {
        const [name, n] = r.pick([
          ["a cube", 4],
          ["a cuboid", 4],
          ["a triangular prism", 3],
          ["a pentagonal prism", 5],
          ["a hexagonal prism", 6],
          ["a heptagonal prism", 7],
          ["an octagonal prism", 8],
          ["a decagonal prism", 10],
        ] as const);
        return { prompt: `Edges of ${name}?`, answer: `${3 * n}` };
      },
    },
  ],
  unknown: [
    {
      prompt: "7 faces and 10 vertices. How many edges?",
      answer: "15",
      vary: (r) => {
        const n = r.int(3, 10);
        const [f, v] = r.bool() ? [n + 2, 2 * n] : [n + 1, n + 1];
        return { prompt: `${f} faces and ${v} vertices. How many edges?`, answer: `${f + v - 2}` };
      },
    },
    {
      prompt: "A prism has 12 vertices. What shape are its ends?",
      answer: "Hexagons",
      vary: (r) => {
        const [ends, n] = r.pick([
          ["Triangles", 3],
          ["Squares or rectangles", 4],
          ["Pentagons", 5],
          ["Heptagons", 7],
          ["Octagons", 8],
          ["Decagons", 10],
        ] as const);
        return { prompt: `A prism has ${2 * n} vertices. What shape are its ends?`, answer: ends };
      },
    },
    {
      prompt: "A solid has 5 faces, 9 edges. Vertices?",
      answer: "6",
      vary: (r) => {
        const n = r.int(3, 10);
        const [f, e] = r.bool() ? [n + 2, 3 * n] : [n + 1, 2 * n];
        return { prompt: `A solid has ${f} faces, ${e} edges. Vertices?`, answer: `${e - f + 2}` };
      },
    },
    {
      prompt: "A pyramid has 6 faces. What is its base?",
      answer: "A pentagon",
      vary: (r) => {
        const [base, n] = r.pick([
          ["A triangle", 3],
          ["A square or other quadrilateral", 4],
          ["A hexagon", 6],
          ["A heptagon", 7],
          ["An octagon", 8],
          ["A decagon", 10],
        ] as const);
        return { prompt: `A pyramid has ${n + 1} faces. What is its base?`, answer: base };
      },
    },
  ],
  contexts: [
    {
      problem: "A tent is a square-based pyramid. How many poles (edges) does its frame need?",
      steps: [
        { step: "Round the base", result: "4" },
        { step: "Up to the top", result: "4, so 8" },
      ],
      answer: "8 poles",
    },
    {
      problem: "A gift box is a hexagonal prism. How many pieces of card (faces)?",
      steps: [
        { step: "The ends", result: "2 hexagons" },
        { step: "The sides", result: "6 rectangles, so 8" },
      ],
      answer: "8 pieces",
    },
  ],
  exit: [
    { prompt: "How many vertices has a cube?", answer: "8" },
    { prompt: "7 faces and 10 vertices. How many edges?", answer: "15" },
    { prompt: "A paperweight is a triangular-based pyramid. How many edges?", answer: "6" },
  ],
};

export const y8ShapesPlans: TeachPlan[] = [
  alternate,
  corresponding,
  naming,
  congruent,
  properties,
  solids,
];
