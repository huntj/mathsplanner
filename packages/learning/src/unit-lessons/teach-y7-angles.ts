// Teacher plans for Year 7, Angle facts: angles at a point, on a straight line, at crossing lines,
// in a triangle, in any polygon, and in regular polygons. See teach-plan.ts for the stages.
import type { TeachPlan } from "./teach-plan.ts";
import { range, reject, draw, SHAPES, REGULAR, an } from "./vary.ts";

const fullTurn: TeachPlan = {
  lesson: "y7-angles/full-turn",
  preflight: [
    {
      prompt: "Work out $360 - 150$.",
      answer: "$210$",
      reteach: "Take 100, then 50: 360, 260, 210.",
    },
    {
      prompt: "How many right angles make a full turn?",
      answer: "$4$",
      reteach: "Turn a quarter four times and you are back where you started: 4 right angles.",
    },
    {
      prompt: "Work out $120 + 110$.",
      answer: "$230$",
      reteach: "Add the hundreds, then the tens: 200 + 30.",
    },
  ],
  problem: {
    title: "The last slice",
    context:
      "A pizza is cut into four slices. At the centre, three of them make 80°, 115° and 95°.",
    picture: {
      kind: "angles",
      rays: [0, 80, 195, 290],
      arcs: [
        { from: 0, to: 1, label: "80°" },
        { from: 1, to: 2, label: "115°" },
        { from: 2, to: 3, label: "95°" },
        { from: 3, to: 0, label: "?", find: true },
      ],
    },
    find: "The angle of the last slice.",
    steps: [
      { step: "Check the angles meet at one point", result: "all at the centre" },
      { step: "Add the angles you know", result: "$80 + 115 + 95 = 290°$" },
      { step: "Take the total away from 360°", result: "$360 - 290 = 70°$" },
    ],
    answer: "70°: angles at a point add up to 360°.",
  },
  nonExample: {
    text: "Two angles sit on a straight line: 110° and x.",
    why: "Only half a turn: they add up to 180°, not 360°.",
  },
  hinge: {
    prompt: "Angles at a point are 150°, 100° and x. What is x?",
    options: [
      { text: "$250°$", means: "Added the two, and stopped." },
      { text: "$110°$", correct: true, means: "$360 - 250$." },
      { text: "$210°$", means: "Took only 150 from 360." },
    ],
  },
  faded: [
    {
      problem: "Angles at a point are 90°, 140° and x. Find x.",
      steps: [
        { step: "Add the angles you know", result: "$90 + 140 = 230°$" },
        { step: "Take it from 360°", result: "$x = 130°$" },
      ],
      answer: "$130°$",
    },
    {
      problem: "Angles at a point are 75°, 105°, 120° and x. Find x.",
      steps: [
        { step: "Add the angles you know", result: "$300°$" },
        { step: "Take it from 360°", result: "$x = 60°$" },
      ],
      answer: "$60°$",
    },
    {
      problem: "Angles at a point are x, x and 160°. Find x.",
      steps: [
        { step: "Take the known angle from 360°", result: "$360 - 160 = 200°$" },
        { step: "Two equal angles share it", result: "$x = 100°$" },
      ],
      answer: "$100°$",
    },
  ],
  youDo: {
    problem: "Angles at a point are 135°, 95° and x. Find x.",
    steps: [
      { step: "Add the angles you know", result: "$135 + 95 = 230°$" },
      { step: "Take it from 360°", result: "$x = 130°$" },
    ],
    answer: "$130°$",
  },
  change: [
    {
      prompt: "Angles at a point: 100°, 120° and x. Find x.",
      answer: "$140°$",
      vary: (r) => {
        const [a, b] = [r.int(4, 18) * 10, r.int(4, 18) * 10];
        if (a + b >= 340) reject();
        return {
          prompt: `Angles at a point: ${a}°, ${b}° and x. Find x.`,
          answer: `$${360 - a - b}°$`,
        };
      },
    },
    {
      prompt: "Angles at a point: 100°, 120°, 90° and x. Find x.",
      changed: "A fourth angle.",
      answer: "$50°$",
      vary: (r) => {
        const [a, b, c] = [r.int(30, 150), r.int(30, 150), r.pick([90, 60, 45, 80])];
        if (a + b + c >= 345) reject();
        return {
          prompt: `Angles at a point: ${a}°, ${b}°, ${c}° and x. Find x.`,
          answer: `$${360 - a - b - c}°$`,
        };
      },
    },
    {
      prompt: "Angles at a point: 100°, x and x. Find x.",
      changed: "Two equal unknowns.",
      answer: "$130°$",
      vary: (r) => {
        const a = r.int(5, 32) * 10;
        return {
          prompt: `Angles at a point: ${a}°, x and x. Find x.`,
          answer: `$${(360 - a) / 2}°$`,
        };
      },
    },
    {
      prompt: "Angles at a point: x, x and x. Find x.",
      changed: "All three equal.",
      answer: "$120°$",
      vary: (r) => {
        const n = r.pick([2, 4, 5, 6, 8, 9, 10, 12]);
        return {
          prompt: `Angles at a point: ${Array(n).fill("x").join(", ").replace(/, x$/, " and x")}. Find x.`,
          answer: `$${360 / n}°$`,
        };
      },
    },
    {
      prompt: "Angles at a point: x, 2x and 90°. Find x.",
      changed: "One is twice the other.",
      answer: "$90°$",
      vary: (r) => {
        const [k, a] = [r.int(2, 5), r.int(3, 21) * 10];
        const x = (360 - a) / (1 + k);
        if (!Number.isInteger(x)) reject();
        return { prompt: `Angles at a point: x, ${k}x and ${a}°. Find x.`, answer: `$${x}°$` };
      },
    },
  ],
  unknown: [
    {
      prompt: "Four equal angles meet at a point. How big is each?",
      answer: "$90°$",
      vary: (r) => {
        const [word, n] = r.pick([
          ["Three", 3],
          ["Five", 5],
          ["Six", 6],
          ["Eight", 8],
          ["Nine", 9],
          ["Ten", 10],
          ["Twelve", 12],
          ["Two", 2],
        ] as const);
        return {
          prompt: `${word} equal angles meet at a point. How big is each?`,
          answer: `$${360 / n}°$`,
        };
      },
    },
    {
      prompt: "Angles at a point are 70°, 150° and one more. What is it?",
      answer: "$140°$",
      vary: (r) => {
        const [a, b] = [r.int(20, 200), r.int(20, 120)];
        if (a + b >= 340) reject();
        return {
          prompt: `Angles at a point are ${a}°, ${b}° and one more. What is it?`,
          answer: `$${360 - a - b}°$`,
        };
      },
    },
    {
      prompt: "How many 45° angles fit round a point?",
      answer: "8",
      vary: (r) => {
        const a = r.pick([90, 60, 40, 30, 20, 120, 36, 72, 24, 15]);
        return { prompt: `How many ${a}° angles fit round a point?`, answer: `${360 / a}` };
      },
    },
    {
      prompt: "Angles at a point: x, x + 20° and 100°. Find x.",
      answer: "$120°$",
      vary: (r) => {
        const [c, d] = [r.int(1, 6) * 10, r.int(5, 20) * 10];
        return {
          prompt: `Angles at a point: x, x + ${c}° and ${d}°. Find x.`,
          answer: `$${(360 - c - d) / 2}°$`,
        };
      },
    },
  ],
  contexts: [
    {
      problem:
        "A pie chart has slices of 120°, 90° and 75°, and one more. How big is the last slice?",
      steps: [
        { step: "Add the angles you know", result: "$120 + 90 + 75 = 285°$" },
        { step: "Take it from 360°", result: "$75°$" },
      ],
      answer: "75°",
    },
    {
      problem: "A wheel has 5 equally spaced spokes. What angle is between neighbouring spokes?",
      steps: [
        { step: "They meet at the hub: a full turn", result: "$360°$" },
        { step: "Five equal angles", result: "$360 \\div 5 = 72°$" },
      ],
      answer: "72°",
    },
  ],
  exit: [
    { prompt: "Angles at a point are 90°, 150° and x. Find x.", answer: "$120°$" },
    { prompt: "Three equal angles meet at a point. How big is each?", answer: "$120°$" },
    {
      prompt: "A pie chart has slices of 100° and 140°, and one more. How big is it?",
      answer: "$120°$",
    },
  ],
};

const halfTurn: TeachPlan = {
  lesson: "y7-angles/half-turn",
  preflight: [
    {
      prompt: "How many degrees is a straight line?",
      answer: "$180°$",
      reteach: "A half turn: two right angles, $2 \\times 90 = 180$.",
    },
    { prompt: "Work out $180 - 65$.", answer: "$115$", reteach: "Take 60, then 5: 120, then 115." },
    {
      prompt: "Work out $40 + 75$.",
      answer: "$115$",
      reteach: "Add the tens, then the ones: 110 + 5.",
    },
  ],
  problem: {
    title: "How far back?",
    context:
      "A laptop's keyboard lies flat on the desk. The screen is tilted 110° up from the keyboard.",
    picture: {
      kind: "angles",
      rays: [0, 110, 180],
      arcs: [
        { from: 0, to: 1, label: "110°" },
        { from: 1, to: 2, label: "?", find: true },
      ],
    },
    find: "The angle between the back of the screen and the desk.",
    steps: [
      { step: "Check the angles sit on one straight line", result: "the keyboard and the desk" },
      { step: "Add the angles you know", result: "$110°$" },
      { step: "Take the total away from 180°", result: "$180 - 110 = 70°$" },
    ],
    answer: "70°: angles on a straight line add up to 180°.",
  },
  nonExample: {
    text: "Angles round a point: 110°, 90° and x.",
    why: "A full turn, not a straight line: they add up to 360°.",
  },
  hinge: {
    prompt: "Angles on a straight line are 35°, 65° and x. What is x?",
    options: [
      { text: "$260°$", means: "Used 360° instead of 180°." },
      { text: "$100°$", means: "Gave the total of the two known angles." },
      { text: "$80°$", correct: true, means: "$180 - 100$." },
      { text: "$145°$", means: "Took only the 35° away." },
    ],
  },
  faded: [
    {
      problem: "Angles on a straight line are 50° and x. Find x.",
      steps: [
        { step: "The angles you know", result: "$50°$" },
        { step: "Take it from 180°", result: "$x = 130°$" },
      ],
      answer: "$130°$",
    },
    {
      problem: "Angles on a straight line are 30°, 85° and x. Find x.",
      steps: [
        { step: "Add the angles you know", result: "$115°$" },
        { step: "Take it from 180°", result: "$x = 65°$" },
      ],
      answer: "$65°$",
    },
    {
      problem: "Angles on a straight line are x and 2x. Find x.",
      steps: [
        { step: "Together they make 180°", result: "$3x = 180°$" },
        { step: "Divide by 3", result: "$x = 60°$" },
      ],
      answer: "$60°$",
    },
  ],
  youDo: {
    problem: "Angles on a straight line are 55°, 70° and x. Find x.",
    steps: [
      { step: "Add the angles you know", result: "$55 + 70 = 125°$" },
      { step: "Take it from 180°", result: "$x = 55°$" },
    ],
    answer: "$55°$",
  },
  change: [
    {
      prompt: "On a straight line: 100° and x. Find x.",
      answer: "$80°$",
      vary: (r) => {
        const a = r.int(10, 170);
        return { prompt: `On a straight line: ${a}° and x. Find x.`, answer: `$${180 - a}°$` };
      },
    },
    {
      prompt: "On a straight line: 100°, 30° and x. Find x.",
      changed: "Another angle.",
      answer: "$50°$",
      vary: (r) => {
        const [a, b] = [r.int(20, 120), r.int(10, 60)];
        if (a + b >= 170) reject();
        return {
          prompt: `On a straight line: ${a}°, ${b}° and x. Find x.`,
          answer: `$${180 - a - b}°$`,
        };
      },
    },
    {
      prompt: "On a straight line: x and x. Find x.",
      changed: "Two equal angles.",
      answer: "$90°$",
    },
    {
      prompt: "On a straight line: x, x and x. Find x.",
      changed: "Three equal angles.",
      answer: "$60°$",
      vary: (r) => {
        const n = r.pick([2, 4, 5, 6, 9, 10]);
        return {
          prompt: `On a straight line: ${Array(n).fill("x").join(", ").replace(/, x$/, " and x")}. Find x.`,
          answer: `$${180 / n}°$`,
        };
      },
    },
    {
      prompt: "On a straight line: x and 2x. Find x.",
      changed: "One is twice the other.",
      answer: "$60°$",
      vary: (r) => {
        const k = r.pick([3, 4, 5, 8, 9, 11, 14, 17]);
        return {
          prompt: `On a straight line: x and ${k}x. Find x.`,
          answer: `$${180 / (1 + k)}°$`,
        };
      },
    },
  ],
  unknown: [
    {
      prompt: "$x + 40° = 180°$. Find x.",
      answer: "$140°$",
      vary: (r) => {
        const a = r.int(10, 170);
        return { prompt: `$x + ${a}° = 180°$. Find x.`, answer: `$${180 - a}°$` };
      },
    },
    {
      prompt: "On a straight line, one angle is 3 times the other. Find both.",
      answer: "45° and 135°",
      vary: (r) => {
        const k = r.pick([2, 4, 5, 8, 9, 11]);
        const x = 180 / (k + 1);
        return {
          prompt: `On a straight line, one angle is ${k} times the other. Find both.`,
          answer: `${x}° and ${k * x}°`,
        };
      },
    },
    {
      prompt: "Can 100° and 90° sit together on a straight line?",
      answer: "No: they make 190°",
      vary: (r) => {
        const a = r.int(5, 17) * 10;
        const b = 180 - a + r.pick([-20, -10, 0, 10, 20]);
        return {
          prompt: `Can ${a}° and ${b}° sit together on a straight line?`,
          answer: a + b === 180 ? "Yes: they make 180°" : `No: they make ${a + b}°`,
        };
      },
    },
    {
      prompt: "On a straight line: 25°, x and 25°. Find x.",
      answer: "$130°$",
      vary: (r) => {
        const a = r.int(5, 85);
        return {
          prompt: `On a straight line: ${a}°, x and ${a}°. Find x.`,
          answer: `$${180 - 2 * a}°$`,
        };
      },
    },
  ],
  contexts: [
    {
      problem:
        "A ladder leans on a wall, making 75° with the flat ground on one side. What angle is on the other side?",
      steps: [
        { step: "The ground is a straight line", result: "the angles add to 180°" },
        { step: "Take it from 180°", result: "$180 - 75 = 105°$" },
      ],
      answer: "105°",
    },
    {
      problem: "A road bends 35° away from going straight on. What is the angle inside the bend?",
      steps: [
        { step: "Straight on is a straight line", result: "the angles add to 180°" },
        { step: "Take it from 180°", result: "$180 - 35 = 145°$" },
      ],
      answer: "145°",
    },
  ],
  exit: [
    { prompt: "On a straight line: 70° and x. Find x.", answer: "$110°$" },
    { prompt: "On a straight line: x and 3x. Find x.", answer: "$45°$" },
    {
      prompt:
        "A door opens 125° from the wall it sits in. What angle is it from the other part of the wall?",
      answer: "55°",
    },
  ],
};

const crossing: TeachPlan = {
  lesson: "y7-angles/crossing-lines",
  preflight: [
    {
      prompt: "On a straight line, one angle is 35°. What is the other?",
      answer: "$145°$",
      reteach: "Angles on a straight line add to 180°: $180 - 35$.",
    },
    {
      prompt: "At a point, two angles are 100° and 120°. What is the third?",
      answer: "$140°$",
      reteach: "Angles at a point add to 360°: $360 - 220$.",
    },
    { prompt: "Work out $180 - 140$.", answer: "$40$", reteach: "Count up from 140 to 180: 40." },
  ],
  problem: {
    title: "Open scissors",
    context:
      "The blades of a pair of open scissors make 35°. The blades and handles cross at the pivot.",
    picture: {
      kind: "angles",
      rays: [0, 35, 180, 215],
      arcs: [
        { from: 0, to: 1, label: "35°" },
        { from: 2, to: 3, label: "?", find: true },
      ],
    },
    find: "The angle between the handles, and between a blade and a handle.",
    steps: [
      { step: "Opposite angles are equal", result: "the handles make 35°" },
      { step: "Angles next to each other add up to 180°", result: "$180 - 35 = 145°$" },
      { step: "Give a reason for each angle", result: "vertically opposite; on a straight line" },
    ],
    answer: "The handles make 35°; a blade and a handle make 145°.",
  },
  nonExample: {
    text: "Two lines meet at a corner but don't cross.",
    why: "Only one angle is made: there are no opposite angles.",
  },
  hinge: {
    prompt: "Two lines cross. One angle is 70°. What is the angle opposite it?",
    options: [
      { text: "$110°$", means: "Found the angle next to it, not opposite." },
      { text: "$70°$", correct: true, means: "Vertically opposite angles are equal." },
      { text: "$290°$", means: "Took it from 360°." },
      { text: "$20°$", means: "Took it from 90°." },
    ],
  },
  faded: [
    {
      problem:
        "Two lines cross. One angle is 50°. Find the angle opposite, and the one next to it.",
      steps: [
        { step: "Opposite angles are equal", result: "$50°$" },
        { step: "Next to each other add to 180°", result: "$130°$" },
      ],
      answer: "50° and 130°",
    },
    {
      problem:
        "Two lines cross. One angle is 125°. Find the angle opposite, and the one next to it.",
      steps: [
        { step: "Opposite angles are equal", result: "$125°$" },
        { step: "Next to each other add to 180°", result: "$55°$" },
      ],
      answer: "125° and 55°",
    },
    {
      problem: "Two lines cross. Two angles next to each other are x and 3x. Find them.",
      steps: [
        { step: "Next to each other add to 180°", result: "$4x = 180°$" },
        { step: "Divide by 4", result: "$x = 45°$, $3x = 135°$" },
      ],
      answer: "45° and 135°",
    },
  ],
  youDo: {
    problem: "Two lines cross. One angle is 130°. Find the other three.",
    steps: [
      { step: "Opposite angles are equal", result: "$130°$" },
      { step: "Next to each other add to 180°", result: "$50°$ and $50°$" },
      { step: "Give a reason for each", result: "vertically opposite; on a straight line" },
    ],
    answer: "130°, 50° and 50°",
  },
  change: [
    {
      prompt: "Two lines cross at 40°. What is the angle opposite?",
      answer: "$40°$",
      vary: (r) => {
        const a = r.int(10, 85);
        return {
          prompt: `Two lines cross at ${a}°. What is the angle opposite?`,
          answer: `$${a}°$`,
        };
      },
    },
    {
      prompt: "Two lines cross at 40°. What is the angle next to it?",
      changed: "Next to, not opposite.",
      answer: "$140°$",
      vary: (r) => {
        const a = r.int(10, 85);
        return {
          prompt: `Two lines cross at ${a}°. What is the angle next to it?`,
          answer: `$${180 - a}°$`,
        };
      },
    },
    {
      prompt: "Two lines cross at 90°. What are the other three?",
      changed: "A right angle.",
      answer: "All 90°",
    },
    {
      prompt: "Two lines cross at 165°. What is the angle opposite?",
      changed: "An obtuse angle.",
      answer: "$165°$",
      vary: (r) => {
        const a = r.int(95, 175);
        return {
          prompt: `Two lines cross at ${a}°. What is the angle opposite?`,
          answer: `$${a}°$`,
        };
      },
    },
    {
      prompt: "Two lines cross at 165°. What is the angle next to it?",
      changed: "Next to it again.",
      answer: "$15°$",
      vary: (r) => {
        const a = r.int(95, 175);
        return {
          prompt: `Two lines cross at ${a}°. What is the angle next to it?`,
          answer: `$${180 - a}°$`,
        };
      },
    },
  ],
  unknown: [
    {
      prompt: "Opposite angles are 3x and 60°. Find x.",
      answer: "$20°$",
      vary: (r) => {
        const [k, x] = [r.int(2, 6), r.int(5, 30)];
        if (k * x >= 180) reject();
        return { prompt: `Opposite angles are ${k}x and ${k * x}°. Find x.`, answer: `$${x}°$` };
      },
    },
    {
      prompt: "Angles next to each other are x and x + 40°. Find x.",
      answer: "$70°$",
      vary: (r) => {
        const d = r.int(1, 14) * 10;
        return {
          prompt: `Angles next to each other are x and x + ${d}°. Find x.`,
          answer: `$${(180 - d) / 2}°$`,
        };
      },
    },
    { prompt: "All four angles at a crossing are equal. How big is each?", answer: "$90°$" },
    { prompt: "What do all four angles at a crossing add up to?", answer: "$360°$" },
  ],
  contexts: [
    {
      problem: "A road crosses a railway at 75°. What are the other angles between them?",
      steps: [
        { step: "Opposite angles are equal", result: "$75°$" },
        { step: "Next to each other add to 180°", result: "$105°$ and $105°$" },
      ],
      answer: "75°, 105° and 105°",
    },
    {
      problem:
        "An X-shaped support has an angle of 50° at the top. What is the angle at the bottom?",
      steps: [
        { step: "Top and bottom are opposite", result: "opposite angles are equal" },
        { step: "So", result: "$50°$" },
      ],
      answer: "50°",
    },
  ],
  exit: [
    { prompt: "Two lines cross. One angle is 70°. What is the angle opposite?", answer: "$70°$" },
    { prompt: "Angles next to each other at a crossing are x and 2x. Find x.", answer: "$60°$" },
    { prompt: "Scissor blades open at 40°. What angle do the handles make?", answer: "40°" },
  ],
};

const triangle: TeachPlan = {
  lesson: "y7-angles/triangle",
  preflight: [
    {
      prompt: "On a straight line, one angle is 72°. What is the other?",
      answer: "$108°$",
      reteach: "Angles on a straight line add to 180°: $180 - 72$.",
    },
    {
      prompt: "What is $180 - 50 - 70$?",
      answer: "$60$",
      reteach: "Take away both: $180 - 50 = 130$, then $130 - 70 = 60$.",
    },
    {
      prompt: "Work out $90 + 35$.",
      answer: "$125$",
      reteach: "Add the tens: 90 + 30 = 120, then 5 more.",
    },
  ],
  problem: {
    title: "The top of the roof",
    context:
      "The end of a roof is an isosceles triangle. Each slope makes 35° with the beam along the bottom.",
    picture: {
      kind: "shape",
      points: [
        { x: 0, y: 0 },
        { x: 8, y: 0 },
        { x: 4, y: 2.8 },
      ],
      angles: ["35°", "35°", "?"],
    },
    find: "The angle where the slopes meet at the top.",
    steps: [
      { step: "Add the angles you know", result: "$35 + 35 = 70°$" },
      { step: "Take the total away from 180°", result: "$180 - 70 = 110°$" },
    ],
    answer: "110°: angles in a triangle add up to 180°.",
  },
  nonExample: {
    text: "A four-sided shape has angles of 80°, 90°, 100° and x.",
    why: "Four sides make two triangles: the angles add up to 360°, not 180°.",
  },
  hinge: {
    prompt: "A triangle has angles of 50° and 60°. What is the third?",
    options: [
      { text: "$110°$", means: "Gave the total of the two." },
      { text: "$250°$", means: "Used 360°." },
      { text: "$70°$", correct: true, means: "$180 - 110$." },
      { text: "$130°$", means: "Took only the 50° away." },
    ],
  },
  faded: [
    {
      problem: "A triangle has angles of 90° and 35°. Find the third.",
      steps: [
        { step: "Add the angles you know", result: "$125°$" },
        { step: "Take it from 180°", result: "$55°$" },
      ],
      answer: "$55°$",
    },
    {
      problem: "An isosceles triangle has a top angle of 40°. Find the two base angles.",
      steps: [
        { step: "Take the known angle from 180°", result: "$140°$" },
        { step: "The two base angles are equal", result: "$70°$ each" },
      ],
      answer: "70° and 70°",
    },
    {
      problem: "An isosceles triangle has base angles of 65°. Find the top angle.",
      steps: [
        { step: "Add the two base angles", result: "$65 + 65 = 130°$" },
        { step: "Take it from 180°", result: "$50°$" },
      ],
      answer: "$50°$",
    },
  ],
  youDo: {
    problem: "A triangle has angles of 52° and 71°. Find the third.",
    steps: [
      { step: "Add the angles you know", result: "$52 + 71 = 123°$" },
      { step: "Take it from 180°", result: "$57°$" },
    ],
    answer: "$57°$",
  },
  change: [
    {
      prompt: "A triangle has angles of 60° and 60°. Find the third.",
      answer: "$60°$",
      vary: (r) => {
        const [a, b] = [r.int(30, 80), r.int(30, 80)];
        return {
          prompt: `A triangle has angles of ${a}° and ${b}°. Find the third.`,
          answer: `$${180 - a - b}°$`,
        };
      },
    },
    {
      prompt: "A triangle has angles of 90° and 60°. Find the third.",
      changed: "A right angle.",
      answer: "$30°$",
      vary: (r) => {
        const b = r.int(10, 80);
        return {
          prompt: `A triangle has angles of 90° and ${b}°. Find the third.`,
          answer: `$${90 - b}°$`,
        };
      },
    },
    {
      prompt: "A triangle has angles of 100° and 60°. Find the third.",
      changed: "An obtuse angle.",
      answer: "$20°$",
      vary: (r) => {
        const a = r.int(95, 150);
        const b = r.int(10, 170 - a);
        return {
          prompt: `A triangle has angles of ${a}° and ${b}°. Find the third.`,
          answer: `$${180 - a - b}°$`,
        };
      },
    },
    {
      prompt: "An isosceles triangle has a top angle of 100°. Find the base angles.",
      changed: "Two equal angles.",
      answer: "40° each",
      vary: (r) => {
        const a = r.int(5, 34) * 4 + r.pick([0, 2]);
        return {
          prompt: `An isosceles triangle has a top angle of ${a}°. Find the base angles.`,
          answer: `${(180 - a) / 2}° each`,
        };
      },
    },
    {
      prompt: "An equilateral triangle: find each angle.",
      changed: "All three equal.",
      answer: "60° each",
    },
  ],
  unknown: [
    {
      prompt: "A triangle's angles are x, 2x and 3x. Find them.",
      answer: "30°, 60° and 90°",
      vary: (r) => {
        const [k, m] = draw(r, range(2, 7), 2, (p, q) => p < q);
        const x = 180 / (1 + k + m);
        if (!Number.isInteger(x)) reject();
        return {
          prompt: `A triangle's angles are x, ${k}x and ${m}x. Find them.`,
          answer: `${x}°, ${k * x}° and ${m * x}°`,
        };
      },
    },
    { prompt: "A right-angled triangle is isosceles. Find its other angles.", answer: "45° each" },
    {
      prompt: "Can a triangle have two obtuse angles?",
      answer: "No: two would add to more than 180°",
    },
    {
      prompt: "A triangle has angles of 25° and 100°. Find the third.",
      answer: "$55°$",
      vary: (r) => {
        const [a, b] = [r.int(10, 60), r.int(91, 140)];
        if (a + b >= 175) reject();
        return {
          prompt: `A triangle has angles of ${a}° and ${b}°. Find the third.`,
          answer: `$${180 - a - b}°$`,
        };
      },
    },
  ],
  contexts: [
    {
      problem:
        "A ramp has a right angle at the back and 15° at the ground. What angle is at the top?",
      steps: [
        { step: "Add the angles you know", result: "$90 + 15 = 105°$" },
        { step: "Take it from 180°", result: "$75°$" },
      ],
      answer: "75°",
    },
    {
      problem:
        "A coat hanger is an isosceles triangle with a top angle of 130°. Find each bottom angle.",
      steps: [
        { step: "Take the known angle from 180°", result: "$50°$" },
        { step: "The two bottom angles are equal", result: "$25°$ each" },
      ],
      answer: "25° each",
    },
  ],
  exit: [
    { prompt: "A triangle has angles of 45° and 85°. Find the third.", answer: "$50°$" },
    {
      prompt: "An isosceles triangle has a top angle of 70°. Find the base angles.",
      answer: "55° each",
    },
    {
      prompt:
        "A ramp makes 20° with the ground, with a right angle at the back. What angle is at the top?",
      answer: "70°",
    },
  ],
};

const polygons: TeachPlan = {
  lesson: "y7-angles/polygons",
  preflight: [
    {
      prompt: "A triangle has angles of 70° and 45°. Find the third.",
      answer: "$65°$",
      reteach: "Angles in a triangle add to 180°: $180 - 115 = 65$.",
    },
    {
      prompt: "What is $3 \\times 180$?",
      answer: "$540$",
      reteach: "$3 \\times 100 = 300$ and $3 \\times 80 = 240$: 540.",
    },
    {
      prompt: "How many sides does a hexagon have?",
      answer: "$6$",
      reteach: "Hex means six, like the six sides of a honeycomb cell.",
    },
  ],
  problem: {
    title: "The garden corner",
    context: "A garden is a pentagon. Four of its corners measure 100°, 120°, 110° and 95°.",
    find: "The angle at the fifth corner.",
    steps: [
      { step: "Count the sides", result: "$n = 5$" },
      { step: "It splits into n − 2 triangles", result: "3 triangles" },
      { step: "Angle sum", result: "$3 \\times 180 = 540°$" },
      { step: "Take the angles you know from it", result: "$540 - 425 = 115°$" },
    ],
    answer: "115°",
  },
  nonExample: {
    text: "Find the angle sum of a circle.",
    why: "A circle has no straight sides or corners: it isn't a polygon.",
  },
  hinge: {
    prompt: "What is the angle sum of a hexagon?",
    options: [
      { text: "$1080°$", means: "Used 6 triangles: it's n − 2." },
      { text: "$360°$", means: "Used a full turn." },
      { text: "$720°$", correct: true, means: "$4 \\times 180$." },
      { text: "$900°$", means: "Used 5 triangles: one too many." },
    ],
  },
  faded: [
    {
      problem: "Find the angle sum of a quadrilateral.",
      steps: [
        { step: "n − 2 triangles", result: "$4 - 2 = 2$" },
        { step: "Angle sum", result: "$2 \\times 180 = 360°$" },
      ],
      answer: "$360°$",
    },
    {
      problem: "Find the angle sum of a heptagon (7 sides).",
      steps: [
        { step: "n − 2 triangles", result: "$7 - 2 = 5$" },
        { step: "Angle sum", result: "$5 \\times 180 = 900°$" },
      ],
      answer: "$900°$",
    },
    {
      problem: "A pentagon has angles of 110°, 100°, 120° and 90°. Find the fifth.",
      steps: [
        { step: "Angle sum", result: "$3 \\times 180 = 540°$" },
        { step: "Take the angles you know", result: "$540 - 420 = 120°$" },
      ],
      answer: "$120°$",
    },
  ],
  youDo: {
    problem: "Find the angle sum of a decagon (10 sides).",
    steps: [
      { step: "Count the sides, then n − 2 triangles", result: "$10 - 2 = 8$" },
      { step: "Angle sum", result: "$8 \\times 180 = 1440°$" },
    ],
    answer: "$1440°$",
  },
  change: [
    {
      prompt: "Angle sum of a triangle?",
      answer: "$180°$",
      vary: (r) => {
        const [name, n] = r.pick(SHAPES);
        return { prompt: `Angle sum of ${name}?`, answer: `$${(n - 2) * 180}°$` };
      },
    },
    {
      prompt: "Angle sum of a quadrilateral?",
      changed: "One more side.",
      answer: "$360°$",
      vary: (r) => {
        const [name, n] = r.pick(SHAPES);
        return { prompt: `Angle sum of ${name}?`, answer: `$${(n - 2) * 180}°$` };
      },
    },
    {
      prompt: "Angle sum of a pentagon?",
      changed: "One more side.",
      answer: "$540°$",
      vary: (r) => {
        const [name, n] = r.pick(SHAPES);
        return { prompt: `Angle sum of ${name}?`, answer: `$${(n - 2) * 180}°$` };
      },
    },
    {
      prompt: "Angle sum of a hexagon?",
      changed: "One more side.",
      answer: "$720°$",
      vary: (r) => {
        const [name, n] = r.pick(SHAPES);
        return { prompt: `Angle sum of ${name}?`, answer: `$${(n - 2) * 180}°$` };
      },
    },
    {
      prompt: "Angle sum of a 12-sided shape?",
      changed: "Many more sides.",
      answer: "$1800°$",
      vary: (r) => {
        const n = r.int(9, 25);
        return { prompt: `Angle sum of ${an(n)} ${n}-sided shape?`, answer: `$${(n - 2) * 180}°$` };
      },
    },
  ],
  unknown: [
    {
      prompt: "A polygon's angles add to 900°. How many sides?",
      answer: "7",
      vary: (r) => {
        const n = r.int(4, 20);
        return {
          prompt: `A polygon's angles add to ${(n - 2) * 180}°. How many sides?`,
          answer: `${n}`,
        };
      },
    },
    {
      prompt: "A polygon's angles add to 1260°. How many sides?",
      answer: "9",
      vary: (r) => {
        const n = r.int(4, 20);
        return {
          prompt: `A polygon's angles add to ${(n - 2) * 180}°. How many sides?`,
          answer: `${n}`,
        };
      },
    },
    {
      prompt: "Three angles of a quadrilateral are 90°. What is the fourth?",
      answer: "$90°$",
      vary: (r) => {
        const [a, b, c] = [r.int(60, 130), r.int(60, 130), r.int(60, 130)];
        if (a + b + c >= 350) reject();
        return {
          prompt: `Three angles of a quadrilateral are ${a}°, ${b}° and ${c}°. What is the fourth?`,
          answer: `$${360 - a - b - c}°$`,
        };
      },
    },
    {
      prompt: "A quadrilateral's angles are x, x, 2x and 2x. Find x.",
      answer: "$60°$",
      vary: (r) => {
        const ks = [1, r.int(1, 3), r.int(1, 4), r.int(2, 5)];
        const total = ks.reduce((s, k) => s + k, 0);
        const x = 360 / total;
        if (!Number.isInteger(x)) reject();
        const names = ks.map((k) => (k === 1 ? "x" : `${k}x`));
        return {
          prompt: `A quadrilateral's angles are ${names.slice(0, 3).join(", ")} and ${names[3] ?? ""}. Find x.`,
          answer: `$${x}°$`,
        };
      },
    },
  ],
  contexts: [
    {
      problem:
        "A field is a quadrilateral with corners of 85°, 95° and 110°. What is the fourth corner?",
      steps: [
        { step: "Angle sum", result: "$360°$" },
        { step: "Take the angles you know", result: "$360 - 290 = 70°$" },
      ],
      answer: "70°",
    },
    {
      problem: "A STOP sign is an octagon. What do its angles add up to?",
      steps: [
        { step: "n − 2 triangles", result: "$8 - 2 = 6$" },
        { step: "Angle sum", result: "$6 \\times 180 = 1080°$" },
      ],
      answer: "1080°",
    },
  ],
  exit: [
    { prompt: "What is the angle sum of a pentagon?", answer: "$540°$" },
    { prompt: "A polygon's angles add to 720°. How many sides?", answer: "6" },
    {
      prompt: "A quadrilateral has angles of 100°, 80° and 90°. Find the fourth.",
      answer: "$90°$",
    },
  ],
};

const regular: TeachPlan = {
  lesson: "y7-angles/regular",
  preflight: [
    {
      prompt: "What do a hexagon's angles add up to?",
      answer: "$720°$",
      reteach: "A hexagon splits into $6 - 2 = 4$ triangles: $4 \\times 180 = 720$.",
    },
    {
      prompt: "What is $360 \\div 8$?",
      answer: "$45$",
      reteach: "Halve three times: 180, 90, 45.",
    },
    { prompt: "Work out $180 - 45$.", answer: "$135$", reteach: "Take 40, then 5: 140, then 135." },
  ],
  problem: {
    title: "Tiling a floor",
    context: "A designer tries to tile a floor with regular pentagons. Three meet at a point.",
    find: "Whether they fit, and the size of any gap.",
    steps: [
      { step: "Exterior angle: 360° ÷ the number of sides", result: "$360 \\div 5 = 72°$" },
      { step: "Interior angle: 180° − the exterior angle", result: "$180 - 72 = 108°$" },
      { step: "Three of them at a point", result: "$3 \\times 108 = 324°$" },
      { step: "What's left of 360°", result: "$360 - 324 = 36°$" },
    ],
    answer: "They leave a 36° gap: regular pentagons don't tile.",
  },
  nonExample: {
    text: "Find each angle of an irregular pentagon by $540 \\div 5$.",
    why: "Only a regular polygon has equal angles: an irregular one's angles differ.",
  },
  hinge: {
    prompt: "What is the interior angle of a regular hexagon?",
    options: [
      { text: "$60°$", means: "Gave the exterior angle." },
      { text: "$720°$", means: "Gave the angle sum." },
      { text: "$108°$", means: "Used a pentagon." },
      { text: "$120°$", correct: true, means: "Exterior $60°$, so $180 - 60$." },
    ],
  },
  faded: [
    {
      problem: "A square: find the exterior and interior angles.",
      steps: [
        { step: "Exterior: 360° ÷ 4", result: "$90°$" },
        { step: "Interior: 180° − exterior", result: "$90°$" },
      ],
      answer: "90° and 90°",
    },
    {
      problem: "A regular hexagon: find the exterior and interior angles.",
      steps: [
        { step: "Exterior: 360° ÷ 6", result: "$60°$" },
        { step: "Interior: 180° − exterior", result: "$120°$" },
      ],
      answer: "60° and 120°",
    },
    {
      problem: "A regular polygon has exterior angles of 30°. How many sides?",
      steps: [
        { step: "Sides: 360° ÷ the exterior angle", result: "$360 \\div 30$" },
        { step: "Work it out", result: "12 sides" },
      ],
      answer: "12",
    },
  ],
  youDo: {
    problem: "A regular decagon (10 sides): find the exterior and interior angles.",
    steps: [
      { step: "Exterior: 360° ÷ 10", result: "$36°$" },
      { step: "Interior: 180° − exterior", result: "$144°$" },
    ],
    answer: "36° and 144°",
  },
  change: [
    {
      prompt: "An equilateral triangle: exterior and interior angles?",
      answer: "120° and 60°",
      vary: (r) => {
        const [name, n] = r.pick(REGULAR);
        return {
          prompt: `${name}: exterior and interior angles?`,
          answer: `${360 / n}° and ${180 - 360 / n}°`,
        };
      },
    },
    {
      prompt: "A square: exterior and interior angles?",
      changed: "One more side.",
      answer: "90° and 90°",
      vary: (r) => {
        const [name, n] = r.pick(REGULAR);
        return {
          prompt: `${name}: exterior and interior angles?`,
          answer: `${360 / n}° and ${180 - 360 / n}°`,
        };
      },
    },
    {
      prompt: "A regular pentagon: exterior and interior angles?",
      changed: "One more side.",
      answer: "72° and 108°",
      vary: (r) => {
        const [name, n] = r.pick(REGULAR);
        return {
          prompt: `${name}: exterior and interior angles?`,
          answer: `${360 / n}° and ${180 - 360 / n}°`,
        };
      },
    },
    {
      prompt: "A regular hexagon: exterior and interior angles?",
      changed: "One more side.",
      answer: "60° and 120°",
      vary: (r) => {
        const [name, n] = r.pick(REGULAR);
        return {
          prompt: `${name}: exterior and interior angles?`,
          answer: `${360 / n}° and ${180 - 360 / n}°`,
        };
      },
    },
    {
      prompt: "A regular 12-sided shape: exterior and interior angles?",
      changed: "Many more sides.",
      answer: "30° and 150°",
      vary: (r) => {
        const n = r.pick([15, 18, 20, 24, 30, 36, 40, 45, 60, 72]);
        return {
          prompt: `A regular ${n}-sided shape: exterior and interior angles?`,
          answer: `${360 / n}° and ${180 - 360 / n}°`,
        };
      },
    },
  ],
  unknown: [
    {
      prompt: "A regular polygon's exterior angle is 40°. How many sides?",
      answer: "9",
      vary: (r) => {
        const n = r.pick([3, 4, 5, 6, 8, 9, 10, 12, 15, 18, 20, 24, 30, 36]);
        return {
          prompt: `A regular polygon's exterior angle is ${360 / n}°. How many sides?`,
          answer: `${n}`,
        };
      },
    },
    {
      prompt: "A regular polygon's interior angle is 150°. How many sides?",
      answer: "12",
      vary: (r) => {
        const n = r.pick([3, 4, 5, 6, 8, 9, 10, 12, 15, 18, 20, 24, 30, 36]);
        return {
          prompt: `A regular polygon's interior angle is ${180 - 360 / n}°. How many sides?`,
          answer: `${n}`,
        };
      },
    },
    {
      prompt: "Can a regular polygon have an exterior angle of 50°?",
      answer: "No: $360 \\div 50$ is not a whole number",
      vary: (r) => {
        const a = r.int(7, 130);
        const n = 360 / a;
        return {
          prompt: `Can a regular polygon have an exterior angle of ${a}°?`,
          answer: Number.isInteger(n)
            ? `Yes: $360 \\div ${a} = ${n}$ sides`
            : `No: $360 \\div ${a}$ is not a whole number`,
        };
      },
    },
    {
      prompt: "A regular polygon's interior angle is 140°. How many sides?",
      answer: "9",
      vary: (r) => {
        const n = r.pick([3, 4, 5, 6, 8, 9, 10, 12, 15, 18, 20, 24, 30, 36]);
        return {
          prompt: `A regular polygon's interior angle is ${180 - 360 / n}°. How many sides?`,
          answer: `${n}`,
        };
      },
    },
  ],
  contexts: [
    {
      problem: "Can regular hexagons tile a floor with no gaps?",
      steps: [
        { step: "Interior angle", result: "$120°$" },
        { step: "Three at a point", result: "$3 \\times 120 = 360°$" },
      ],
      answer: "Yes: three fit exactly round a point.",
    },
    {
      problem: "A 50p coin is a regular 7-sided shape. What is its exterior angle, roughly?",
      steps: [
        { step: "Exterior: 360° ÷ 7", result: "$360 \\div 7$" },
        { step: "Work it out", result: "about 51.4°" },
      ],
      answer: "About 51.4°",
    },
  ],
  exit: [
    { prompt: "What is the interior angle of a regular octagon?", answer: "$135°$" },
    { prompt: "A regular polygon's exterior angle is 24°. How many sides?", answer: "15" },
    { prompt: "Do squares tile a floor? Why?", answer: "Yes: $4 \\times 90 = 360°$" },
  ],
};

export const y7AnglesPlans: TeachPlan[] = [
  fullTurn,
  halfTurn,
  crossing,
  triangle,
  polygons,
  regular,
];
