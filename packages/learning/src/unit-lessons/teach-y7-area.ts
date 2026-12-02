// Teacher plans for Year 7, Perimeter, area and volume: perimeter, the areas of triangles,
// parallelograms and trapezia, and the volumes of cuboids and prisms. See teach-plan.ts.
import type { TeachPlan } from "./teach-plan.ts";
import { tn, range, reject, draw, an, An } from "./vary.ts";

const perimeter: TeachPlan = {
  lesson: "y7-area/perimeter",
  preflight: [
    {
      prompt: "What is $10 + 5 + 4 + 5$?",
      answer: "$24$",
      reteach: "Add in pairs: $10 + 4 = 14$, $5 + 5 = 10$, then 24.",
    },
    { prompt: "What is $8 \\times 2$?", answer: "$16$", reteach: "Double 8: $8 + 8 = 16$." },
    {
      prompt: "How many sides does a rectangle have?",
      answer: "$4$",
      reteach: "Two long sides and two short ones: 4 in all.",
    },
  ],
  problem: {
    title: "Fencing a garden",
    context: "A garden has sides of 10 m, 5 m, 4 m and 5 m. Fencing costs £12 a metre.",
    picture: {
      kind: "shape",
      points: [
        { x: 0, y: 0 },
        { x: 10, y: 0 },
        { x: 7, y: 4 },
        { x: 3, y: 4 },
      ],
      sides: ["10 m", "5 m", "4 m", "5 m"],
    },
    find: "The cost of fencing all the way round.",
    steps: [
      { step: "Find every side", result: "10, 5, 4 and 5" },
      { step: "Add them all up", result: "$10 + 5 + 4 + 5 = 24$" },
      { step: "Give a length unit", result: "24 m" },
      { step: "The cost", result: "$24 \\times 12 = 288$" },
    ],
    answer: "£288",
  },
  nonExample: {
    text: "How much turf covers the garden?",
    why: "That's the area inside, in m², not the distance round the edge.",
  },
  hinge: {
    prompt: "A rectangle is 7 cm by 3 cm. What is its perimeter?",
    options: [
      { text: "21 cm", means: "Worked out the area." },
      { text: "10 cm", means: "Added only two of the sides." },
      { text: "20 cm", correct: true, means: "$7 + 3 + 7 + 3$." },
      { text: "20 cm²", means: "Right number, but an area unit: perimeter is a length." },
    ],
  },
  faded: [
    {
      problem: "Find the perimeter of a square with sides of 6 cm.",
      steps: [
        { step: "Find every side", result: "6, 6, 6 and 6" },
        { step: "Add them, with a length unit", result: "24 cm" },
      ],
      answer: "24 cm",
    },
    {
      problem: "Find the perimeter of a rectangle 9 cm by 4 cm.",
      steps: [
        { step: "Find every side", result: "9, 4, 9 and 4" },
        { step: "Add them, with a length unit", result: "26 cm" },
      ],
      answer: "26 cm",
    },
    {
      problem:
        "An isosceles triangle has two sides of 7 cm and a base of 5 cm. Find its perimeter.",
      steps: [
        { step: "Find every side", result: "7, 7 and 5" },
        { step: "Add them, with a length unit", result: "19 cm" },
      ],
      answer: "19 cm",
    },
  ],
  youDo: {
    problem: "A parallelogram has sides of 9 cm and 6 cm. Find its perimeter.",
    steps: [
      { step: "Find every side: opposite sides are equal", result: "9, 6, 9 and 6" },
      { step: "Add them, with a length unit", result: "30 cm" },
    ],
    answer: "30 cm",
  },
  change: [
    {
      prompt: "A square has sides of 5 cm. Perimeter?",
      answer: "20 cm",
      vary: (r) => {
        const s = r.int(2, 25);
        return { prompt: `A square has sides of ${s} cm. Perimeter?`, answer: `${4 * s} cm` };
      },
    },
    {
      prompt: "A rectangle is 5 cm by 3 cm. Perimeter?",
      changed: "Not a square.",
      answer: "16 cm",
      vary: (r) => {
        const [l, w] = draw(r, range(2, 15), 2, (x, y) => x > y);
        return {
          prompt: `A rectangle is ${l} cm by ${w} cm. Perimeter?`,
          answer: `${2 * (l + w)} cm`,
        };
      },
    },
    {
      prompt: "A rectangle is 10 cm by 3 cm. Perimeter?",
      changed: "Longer.",
      answer: "26 cm",
      vary: (r) => {
        const [l, w] = [r.int(10, 30), r.int(2, 9)];
        return {
          prompt: `A rectangle is ${l} cm by ${w} cm. Perimeter?`,
          answer: `${2 * (l + w)} cm`,
        };
      },
    },
    {
      prompt: "An equilateral triangle has sides of 5 cm. Perimeter?",
      changed: "Three sides.",
      answer: "15 cm",
      vary: (r) => {
        const s = r.int(2, 25);
        return {
          prompt: `An equilateral triangle has sides of ${s} cm. Perimeter?`,
          answer: `${3 * s} cm`,
        };
      },
    },
    {
      prompt: "A regular hexagon has sides of 5 cm. Perimeter?",
      changed: "Six sides.",
      answer: "30 cm",
      vary: (r) => {
        const [name, n] = r.pick([
          ["pentagon", 5],
          ["hexagon", 6],
          ["octagon", 8],
          ["decagon", 10],
        ] as const);
        const s = r.int(2, 15);
        return {
          prompt: `A regular ${name} has sides of ${s} cm. Perimeter?`,
          answer: `${n * s} cm`,
        };
      },
    },
  ],
  unknown: [
    {
      prompt: "A square has a perimeter of 36 cm. How long is a side?",
      answer: "9 cm",
      vary: (r) => {
        const s = r.int(2, 25);
        return {
          prompt: `A square has a perimeter of ${4 * s} cm. How long is a side?`,
          answer: `${s} cm`,
        };
      },
    },
    {
      prompt: "A rectangle has a perimeter of 30 cm and a length of 10 cm. What is its width?",
      answer: "5 cm",
      vary: (r) => {
        const [l, w] = draw(r, range(2, 20), 2, (x, y) => x > y);
        return {
          prompt: `A rectangle has a perimeter of ${2 * (l + w)} cm and a length of ${l} cm. What is its width?`,
          answer: `${w} cm`,
        };
      },
    },
    {
      prompt: "An equilateral triangle has a perimeter of 27 cm. How long is a side?",
      answer: "9 cm",
      vary: (r) => {
        const s = r.int(2, 25);
        return {
          prompt: `An equilateral triangle has a perimeter of ${3 * s} cm. How long is a side?`,
          answer: `${s} cm`,
        };
      },
    },
    {
      prompt: "A rectangle 4 cm by x cm has a perimeter of 22 cm. Find x.",
      answer: "7",
      vary: (r) => {
        const [a, x] = [r.int(2, 12), r.int(2, 15)];
        return {
          prompt: `A rectangle ${a} cm by x cm has a perimeter of ${2 * (a + x)} cm. Find x.`,
          answer: `${x}`,
        };
      },
    },
  ],
  contexts: [
    {
      problem: "A football pitch is 100 m by 60 m. How far is one lap round the edge?",
      steps: [
        { step: "Find every side", result: "100, 60, 100 and 60" },
        { step: "Add them, with a length unit", result: "320 m" },
      ],
      answer: "320 m",
    },
    {
      problem: "Ribbon goes round a square card with sides of 15 cm. How much ribbon is needed?",
      steps: [
        { step: "Find every side", result: "four sides of 15 cm" },
        { step: "Add them, with a length unit", result: "60 cm" },
      ],
      answer: "60 cm",
    },
  ],
  exit: [
    { prompt: "A rectangle is 8 cm by 5 cm. Perimeter?", answer: "26 cm" },
    { prompt: "A square has a perimeter of 48 cm. How long is a side?", answer: "12 cm" },
    { prompt: "A pool is 25 m by 10 m. How far is one lap round the edge?", answer: "70 m" },
  ],
};

const triangle: TeachPlan = {
  lesson: "y7-area/triangle",
  preflight: [
    {
      prompt: "A rectangle is 6 cm by 4 cm. What is its area?",
      answer: "24 cm²",
      reteach: "Count the squares: 4 rows of 6, which is $6 \\times 4 = 24$.",
    },
    {
      prompt: "What is half of 24?",
      answer: "$12$",
      reteach: "Share 24 into two equal halves: 12 and 12.",
    },
    {
      prompt: "What is $\\frac12 \\times 8 \\times 5$?",
      answer: "$20$",
      reteach: "$8 \\times 5 = 40$, then halve it.",
    },
  ],
  problem: {
    title: "Painting a gable",
    context:
      "The end wall of a shed is a triangle with a base of 6 m and a height of 4 m. A tin of paint covers 5 m².",
    picture: {
      kind: "shape",
      points: [
        { x: 0, y: 0 },
        { x: 6, y: 0 },
        { x: 3, y: 4 },
      ],
      sides: ["6 m", null, null],
      dashed: [
        [
          { x: 3, y: 4 },
          { x: 3, y: 0 },
        ],
      ],
    },
    find: "How many tins are needed.",
    steps: [
      { step: "Find the base and the height at right angles to it", result: "6 m and 4 m" },
      { step: "Times them", result: "$6 \\times 4 = 24$" },
      { step: "Halve it, with units squared", result: "12 m²" },
      { step: "Tins", result: "$12 \\div 5 = 2.4$, so 3 tins" },
    ],
    answer: "3 tins.",
  },
  nonExample: {
    text: "A rectangle 6 m by 4 m.",
    why: "A rectangle's area is base times height, 24 m²: it isn't halved.",
  },
  hinge: {
    prompt: "A triangle has a base of 10 cm and a height of 6 cm. What is its area?",
    options: [
      { text: "60 cm²", means: "Forgot to halve." },
      { text: "30 cm²", correct: true, means: "$\\frac12 \\times 10 \\times 6$." },
      { text: "16 cm²", means: "Added the base and height." },
    ],
  },
  faded: [
    {
      problem: "A triangle has a base of 8 cm and a height of 5 cm. Find its area.",
      steps: [
        { step: "Times the base and height", result: "$8 \\times 5 = 40$" },
        { step: "Halve it", result: "20 cm²" },
      ],
      answer: "20 cm²",
    },
    {
      problem: "A triangle has a base of 12 cm and a height of 7 cm. Find its area.",
      steps: [
        { step: "Times the base and height", result: "$12 \\times 7 = 84$" },
        { step: "Halve it", result: "42 cm²" },
      ],
      answer: "42 cm²",
    },
    {
      problem:
        "A triangle has a base of 9 cm, a height of 4 cm and a sloping side of 5 cm. Find its area.",
      steps: [
        { step: "The base and the height at right angles", result: "9 and 4, not the 5" },
        { step: "Times them", result: "36" },
        { step: "Halve it", result: "18 cm²" },
      ],
      answer: "18 cm²",
    },
  ],
  youDo: {
    problem: "A triangle has a base of 14 cm and a height of 5 cm. Find its area.",
    steps: [
      { step: "Times the base and height", result: "$14 \\times 5 = 70$" },
      { step: "Halve it, with units squared", result: "35 cm²" },
    ],
    answer: "35 cm²",
  },
  change: [
    {
      prompt: "Base 10 cm, height 6 cm. Area?",
      answer: "30 cm²",
      vary: (r) => {
        const [b, h] = [r.int(2, 20), r.int(2, 12)];
        if ((b * h) % 2) reject();
        return { prompt: `Base ${b} cm, height ${h} cm. Area?`, answer: `${(b * h) / 2} cm²` };
      },
    },
    {
      prompt: "Base 20 cm, height 6 cm. Area?",
      changed: "Double the base.",
      answer: "60 cm²",
      vary: (r) => {
        const [b, h] = [r.int(2, 20), r.int(2, 12)];
        if ((b * h) % 2) reject();
        return { prompt: `Base ${b} cm, height ${h} cm. Area?`, answer: `${(b * h) / 2} cm²` };
      },
    },
    {
      prompt: "Base 20 cm, height 12 cm. Area?",
      changed: "Double the height too.",
      answer: "120 cm²",
      vary: (r) => {
        const [b, h] = [r.int(2, 20), r.int(2, 12)];
        if ((b * h) % 2) reject();
        return { prompt: `Base ${b} cm, height ${h} cm. Area?`, answer: `${(b * h) / 2} cm²` };
      },
    },
    {
      prompt: "A right-angled triangle with shorter sides 10 cm and 6 cm. Area?",
      changed: "The height is a side.",
      answer: "30 cm²",
      vary: (r) => {
        const [b, h] = [r.int(2, 20), r.int(2, 12)];
        if ((b * h) % 2) reject();
        return {
          prompt: `A right-angled triangle with shorter sides ${b} cm and ${h} cm. Area?`,
          answer: `${(b * h) / 2} cm²`,
        };
      },
    },
    {
      prompt: "An obtuse triangle, base 10 cm, height 6 cm outside it. Area?",
      changed: "The height falls outside.",
      answer: "30 cm²",
      vary: (r) => {
        const [b, h] = [r.int(2, 20), r.int(2, 12)];
        if ((b * h) % 2) reject();
        return {
          prompt: `An obtuse triangle, base ${b} cm, height ${h} cm outside it. Area?`,
          answer: `${(b * h) / 2} cm²`,
        };
      },
    },
  ],
  unknown: [
    {
      prompt: "A triangle has an area of 24 cm² and a base of 8 cm. What is its height?",
      answer: "6 cm",
      vary: (r) => {
        const [b, h] = [r.int(2, 20), r.int(2, 12)];
        if ((b * h) % 2) reject();
        return {
          prompt: `A triangle has an area of ${(b * h) / 2} cm² and a base of ${b} cm. What is its height?`,
          answer: `${h} cm`,
        };
      },
    },
    {
      prompt: "A triangle has an area of 15 cm² and a height of 5 cm. What is its base?",
      answer: "6 cm",
      vary: (r) => {
        const [b, h] = [r.int(2, 20), r.int(2, 12)];
        if ((b * h) % 2) reject();
        return {
          prompt: `A triangle has an area of ${(b * h) / 2} cm² and a height of ${h} cm. What is its base?`,
          answer: `${b} cm`,
        };
      },
    },
    {
      prompt: "A 10 cm by 4 cm rectangle is cut corner to corner. What is each triangle's area?",
      answer: "20 cm²",
      vary: (r) => {
        const [l, w] = [r.int(3, 20), r.int(2, 12)];
        return {
          prompt: `${An(l)} ${l} cm by ${w} cm rectangle is cut corner to corner. What is each triangle's area?`,
          answer: `${tn((l * w) / 2)} cm²`,
        };
      },
    },
    {
      prompt: "A triangle's base and height are equal, and its area is 18 cm². How long are they?",
      answer: "6 cm",
      vary: (r) => {
        const s = r.pick([2, 4, 6, 8, 10, 12, 14, 16, 20, 3, 5]);
        return {
          prompt: `A triangle's base and height are equal, and its area is ${tn((s * s) / 2)} cm². How long are they?`,
          answer: `${s} cm`,
        };
      },
    },
  ],
  contexts: [
    {
      problem: "A sail has a base of 3 m and a height of 5 m. What is its area?",
      steps: [
        { step: "Times the base and height", result: "15" },
        { step: "Halve it", result: "7.5 m²" },
      ],
      answer: "7.5 m²",
    },
    {
      problem:
        "A flower bed is a triangle with base 4 m and height 3 m. One packet of seed covers 2 m². How many packets?",
      steps: [
        { step: "Times and halve", result: "$\\frac12 \\times 4 \\times 3 = 6$ m²" },
        { step: "Packets", result: "$6 \\div 2 = 3$" },
      ],
      answer: "3 packets",
    },
  ],
  exit: [
    { prompt: "A triangle has a base of 12 cm and a height of 5 cm. Area?", answer: "30 cm²" },
    { prompt: "A triangle has an area of 20 cm² and a base of 10 cm. Height?", answer: "4 cm" },
    {
      prompt: "A triangular road sign has a base of 80 cm and a height of 70 cm. Area?",
      answer: "2800 cm²",
    },
  ],
};

const parallelogram: TeachPlan = {
  lesson: "y7-area/parallelogram",
  preflight: [
    {
      prompt: "A rectangle is 4 m by 3 m. What is its area?",
      answer: "12 m²",
      reteach: "Length times width: $4 \\times 3 = 12$, in square metres.",
    },
    {
      prompt: "What is $9 \\times 4$?",
      answer: "$36$",
      reteach: "$9 \\times 4$ is $10 \\times 4 = 40$, take away 4.",
    },
    {
      prompt: "What is $8 \\times 2.5$?",
      answer: "$20$",
      reteach: "$8 \\times 2 = 16$ and $8 \\times 0.5 = 4$: 20.",
    },
  ],
  problem: {
    title: "A sloping parking space",
    context:
      "A parking space is a parallelogram. Its base is 5 m, its height (at right angles) is 2.4 m and its sloping side is 3 m.",
    picture: {
      kind: "shape",
      points: [
        { x: 0, y: 0 },
        { x: 5, y: 0 },
        { x: 6.8, y: 2.4 },
        { x: 1.8, y: 2.4 },
      ],
      sides: ["5 m", "3 m", null, null],
      dashed: [
        [
          { x: 1.8, y: 2.4 },
          { x: 1.8, y: 0 },
        ],
      ],
    },
    find: "The area of the space.",
    steps: [
      {
        step: "Find the base and the height at right angles",
        result: "5 m and 2.4 m, not the 3 m slope",
      },
      { step: "Times them", result: "$5 \\times 2.4 = 12$" },
      { step: "Give the units squared", result: "12 m²" },
    ],
    answer: "12 m²: the same as a 5 m by 2.4 m rectangle.",
  },
  nonExample: {
    text: "The distance round the parking space.",
    why: "That's the perimeter, which does use the sloping sides: $5 + 3 + 5 + 3 = 16$ m.",
  },
  hinge: {
    prompt: "A parallelogram has a base of 8 cm, a height of 5 cm and a slope of 6 cm. Area?",
    options: [
      { text: "48 cm²", means: "Used the slope, not the height." },
      { text: "20 cm²", means: "Halved it, as for a triangle." },
      { text: "40 cm²", correct: true, means: "Base times height: $8 \\times 5$." },
      { text: "26 cm", means: "Found the perimeter." },
    ],
  },
  faded: [
    {
      problem: "A parallelogram has a base of 7 cm and a height of 4 cm. Find its area.",
      steps: [
        { step: "The base and height", result: "7 and 4" },
        { step: "Times them, with units squared", result: "28 cm²" },
      ],
      answer: "28 cm²",
    },
    {
      problem:
        "A parallelogram has a base of 10 cm, a height of 3 cm and a slope of 4 cm. Find its area.",
      steps: [
        { step: "The base and height, not the slope", result: "10 and 3" },
        { step: "Times them, with units squared", result: "30 cm²" },
      ],
      answer: "30 cm²",
    },
    {
      problem: "A parallelogram has a base of 6.5 cm and a height of 4 cm. Find its area.",
      steps: [
        { step: "The base and height", result: "6.5 and 4" },
        { step: "Times them, with units squared", result: "26 cm²" },
      ],
      answer: "26 cm²",
    },
  ],
  youDo: {
    problem:
      "A parallelogram has a base of 12 cm, a height of 5 cm and a slope of 6 cm. Find its area.",
    steps: [
      { step: "The base and height, not the slope", result: "12 and 5" },
      { step: "Times them, with units squared", result: "60 cm²" },
    ],
    answer: "60 cm²",
  },
  change: [
    {
      prompt: "Base 6 cm, height 4 cm. Area?",
      answer: "24 cm²",
      vary: (r) => {
        const [b, h] = [r.int(2, 15), r.int(2, 12)];
        return { prompt: `Base ${b} cm, height ${h} cm. Area?`, answer: `${b * h} cm²` };
      },
    },
    {
      prompt: "Base 6 cm, height 4 cm, slope 5 cm. Area?",
      changed: "A sloping side is shown.",
      answer: "24 cm²",
      vary: (r) => {
        const [b, h] = [r.int(2, 15), r.int(2, 12)];
        const s = h + r.int(1, 4);
        return {
          prompt: `Base ${b} cm, height ${h} cm, slope ${s} cm. Area?`,
          answer: `${b * h} cm²`,
        };
      },
    },
    {
      prompt: "Base 12 cm, height 4 cm. Area?",
      changed: "Double the base.",
      answer: "48 cm²",
      vary: (r) => {
        const [b, h] = [r.int(2, 15), r.int(2, 12)];
        return { prompt: `Base ${b} cm, height ${h} cm. Area?`, answer: `${b * h} cm²` };
      },
    },
    {
      prompt: "Base 6 cm, height 8 cm. Area?",
      changed: "Double the height instead.",
      answer: "48 cm²",
      vary: (r) => {
        const [b, h] = [r.int(2, 15), r.int(2, 12)];
        return { prompt: `Base ${b} cm, height ${h} cm. Area?`, answer: `${b * h} cm²` };
      },
    },
    {
      prompt: "A rectangle 6 cm by 4 cm. Area?",
      changed: "Straightened up.",
      answer: "24 cm²",
      vary: (r) => {
        const [b, h] = [r.int(2, 15), r.int(2, 12)];
        return { prompt: `A rectangle ${b} cm by ${h} cm. Area?`, answer: `${b * h} cm²` };
      },
    },
  ],
  unknown: [
    {
      prompt: "A parallelogram has an area of 40 cm² and a base of 8 cm. Height?",
      answer: "5 cm",
      vary: (r) => {
        const [b, h] = [r.int(2, 15), r.int(2, 12)];
        return {
          prompt: `A parallelogram has an area of ${b * h} cm² and a base of ${b} cm. Height?`,
          answer: `${h} cm`,
        };
      },
    },
    {
      prompt: "A parallelogram has an area of 36 cm² and a height of 4 cm. Base?",
      answer: "9 cm",
      vary: (r) => {
        const [b, h] = [r.int(2, 15), r.int(2, 12)];
        return {
          prompt: `A parallelogram has an area of ${b * h} cm² and a height of ${h} cm. Base?`,
          answer: `${b} cm`,
        };
      },
    },
    {
      prompt: "Give a base and height for a parallelogram of area 24 cm².",
      answer: "Such as 6 cm and 4 cm",
      vary: (r) => {
        const [b, h] = [r.int(2, 12), r.int(2, 12)];
        return {
          prompt: `Give a base and height for a parallelogram of area ${b * h} cm².`,
          answer: `Such as ${b} cm and ${h} cm`,
        };
      },
    },
    {
      prompt: "A triangle and a parallelogram share a base and height. Compare their areas.",
      answer: "The triangle is half the parallelogram",
    },
  ],
  contexts: [
    {
      problem: "The face of a slanted brick is a parallelogram: base 20 cm, height 8 cm. Area?",
      steps: [
        { step: "The base and height", result: "20 and 8" },
        { step: "Times them, with units squared", result: "160 cm²" },
      ],
      answer: "160 cm²",
    },
    {
      problem: "A field is a parallelogram with a base of 50 m and a height of 30 m. Area?",
      steps: [
        { step: "The base and height", result: "50 and 30" },
        { step: "Times them, with units squared", result: "1500 m²" },
      ],
      answer: "1500 m²",
    },
  ],
  exit: [
    { prompt: "Base 9 cm, height 6 cm. Area?", answer: "54 cm²" },
    { prompt: "Area 45 cm², base 9 cm. Height?", answer: "5 cm" },
    { prompt: "A tile: base 15 cm, height 10 cm, slope 12 cm. Area?", answer: "150 cm²" },
  ],
};

const trapezium: TeachPlan = {
  lesson: "y7-area/trapezium",
  preflight: [
    { prompt: "What is $3 + 7$?", answer: "$10$", reteach: "Count on 7 from 3: 10." },
    {
      prompt: "A parallelogram has a base of 5 m and a height of 4 m. Area?",
      answer: "20 m²",
      reteach: "Base times height: $5 \\times 4 = 20$.",
    },
    {
      prompt: "What is half of 56?",
      answer: "$28$",
      reteach: "Half of 50 is 25 and half of 6 is 3: 28.",
    },
  ],
  problem: {
    title: "A garden bed",
    context:
      "A garden bed is a trapezium. Its parallel sides are 3 m and 7 m, and they are 2 m apart. A bag of compost covers 4 m².",
    picture: {
      kind: "shape",
      points: [
        { x: 0, y: 0 },
        { x: 7, y: 0 },
        { x: 5, y: 2 },
        { x: 2, y: 2 },
      ],
      sides: ["7 m", null, "3 m", null],
      dashed: [
        [
          { x: 2, y: 2 },
          { x: 2, y: 0 },
        ],
      ],
    },
    find: "How many bags of compost are needed.",
    steps: [
      { step: "Add the two parallel sides", result: "$3 + 7 = 10$" },
      { step: "Times by the height", result: "$10 \\times 2 = 20$" },
      { step: "Halve it, with units squared", result: "10 m²" },
      { step: "Bags", result: "$10 \\div 4 = 2.5$, so 3 bags" },
    ],
    answer: "3 bags.",
  },
  nonExample: {
    text: "A four-sided shape with no parallel sides.",
    why: "Not a trapezium: the formula needs a pair of parallel sides.",
  },
  hinge: {
    prompt: "A trapezium has parallel sides of 4 cm and 6 cm, 5 cm apart. Area?",
    options: [
      { text: "50 cm²", means: "Forgot to halve." },
      { text: "120 cm²", means: "Multiplied all three numbers." },
      { text: "25 cm²", correct: true, means: "$\\frac12 \\times (4 + 6) \\times 5$." },
      { text: "15 cm²", means: "Added all three numbers." },
    ],
  },
  faded: [
    {
      problem: "Parallel sides 2 cm and 8 cm, height 4 cm. Find the area.",
      steps: [
        { step: "Add the parallel sides", result: "10" },
        { step: "Times by the height", result: "40" },
        { step: "Halve it", result: "20 cm²" },
      ],
      answer: "20 cm²",
    },
    {
      problem: "Parallel sides 5 cm and 9 cm, height 6 cm. Find the area.",
      steps: [
        { step: "Add the parallel sides", result: "14" },
        { step: "Times by the height", result: "84" },
        { step: "Halve it", result: "42 cm²" },
      ],
      answer: "42 cm²",
    },
    {
      problem: "Parallel sides 3.5 cm and 6.5 cm, height 4 cm. Find the area.",
      steps: [
        { step: "Add the parallel sides", result: "10" },
        { step: "Times by the height", result: "40" },
        { step: "Halve it", result: "20 cm²" },
      ],
      answer: "20 cm²",
    },
  ],
  youDo: {
    problem: "A trapezium has parallel sides of 6 cm and 10 cm, 5 cm apart. Find its area.",
    steps: [
      { step: "Add the parallel sides", result: "16" },
      { step: "Times by the height", result: "80" },
      { step: "Halve it, with units squared", result: "40 cm²" },
    ],
    answer: "40 cm²",
  },
  change: [
    {
      prompt: "Parallel sides 4 and 6 cm, height 2 cm. Area?",
      answer: "10 cm²",
      vary: (r) => {
        const [a, b, h] = [r.int(2, 12), r.int(2, 12), r.int(2, 10)];
        if (a === b || ((a + b) * h) % 2) reject();
        return {
          prompt: `Parallel sides ${a} and ${b} cm, height ${h} cm. Area?`,
          answer: `${((a + b) * h) / 2} cm²`,
        };
      },
    },
    {
      prompt: "Parallel sides 4 and 6 cm, height 4 cm. Area?",
      changed: "Double the height.",
      answer: "20 cm²",
      vary: (r) => {
        const [a, b, h] = [r.int(2, 12), r.int(2, 12), r.int(2, 10)];
        if (a === b || ((a + b) * h) % 2) reject();
        return {
          prompt: `Parallel sides ${a} and ${b} cm, height ${h} cm. Area?`,
          answer: `${((a + b) * h) / 2} cm²`,
        };
      },
    },
    {
      prompt: "Parallel sides 4 and 8 cm, height 4 cm. Area?",
      changed: "A longer side.",
      answer: "24 cm²",
      vary: (r) => {
        const [a, b, h] = [r.int(2, 12), r.int(2, 12), r.int(2, 10)];
        if (a === b || ((a + b) * h) % 2) reject();
        return {
          prompt: `Parallel sides ${a} and ${b} cm, height ${h} cm. Area?`,
          answer: `${((a + b) * h) / 2} cm²`,
        };
      },
    },
    {
      prompt: "Parallel sides 6 and 6 cm, height 4 cm. Area?",
      changed: "Equal sides: a parallelogram.",
      answer: "24 cm²",
      vary: (r) => {
        const [a, h] = [r.int(2, 12), r.int(2, 10)];
        return {
          prompt: `Parallel sides ${a} and ${a} cm, height ${h} cm. Area?`,
          answer: `${a * h} cm²`,
        };
      },
    },
    {
      prompt: "Parallel sides 0 and 8 cm, height 4 cm. Area?",
      changed: "One side shrinks to a point: a triangle.",
      answer: "16 cm²",
      vary: (r) => {
        const [b, h] = [r.int(2, 14), r.int(2, 10)];
        if ((b * h) % 2) reject();
        return {
          prompt: `Parallel sides 0 and ${b} cm, height ${h} cm. Area?`,
          answer: `${(b * h) / 2} cm²`,
        };
      },
    },
  ],
  unknown: [
    {
      prompt: "Parallel sides 5 and 7 cm, area 30 cm². Height?",
      answer: "5 cm",
      vary: (r) => {
        const [a, b, h] = [r.int(2, 12), r.int(2, 12), r.int(2, 10)];
        if (a === b || ((a + b) * h) % 2) reject();
        return {
          prompt: `Parallel sides ${a} and ${b} cm, area ${((a + b) * h) / 2} cm². Height?`,
          answer: `${h} cm`,
        };
      },
    },
    {
      prompt: "Height 4 cm, area 24 cm², one parallel side 5 cm. The other?",
      answer: "7 cm",
      vary: (r) => {
        const [a, b, h] = [r.int(2, 12), r.int(2, 12), r.int(2, 10)];
        if (a === b || ((a + b) * h) % 2) reject();
        return {
          prompt: `Height ${h} cm, area ${((a + b) * h) / 2} cm², one parallel side ${a} cm. The other?`,
          answer: `${b} cm`,
        };
      },
    },
    {
      prompt: "Give parallel sides for a trapezium of height 3 cm and area 30 cm².",
      answer: "Any adding to 20, such as 8 cm and 12 cm",
      vary: (r) => {
        const [h, total] = [r.int(2, 8), r.int(6, 24)];
        if ((h * total) % 2) reject();
        const a = r.int(1, Math.floor((total - 1) / 2));
        return {
          prompt: `Give parallel sides for a trapezium of height ${h} cm and area ${(h * total) / 2} cm².`,
          answer: `Any adding to ${total}, such as ${a} cm and ${total - a} cm`,
        };
      },
    },
    {
      prompt: "Which is bigger: a trapezium with sides 4 and 8, height 5, or a 6 by 5 rectangle?",
      answer: "Neither: both are 30",
      vary: (r) => {
        const [a, d, h] = [r.int(2, 8), r.int(1, 4) * 2, r.int(2, 9)];
        const mid = a + d / 2;
        return {
          prompt: `Which is bigger: a trapezium with sides ${a} and ${a + d}, height ${h}, or ${an(mid)} ${mid} by ${h} rectangle?`,
          answer: `Neither: both are ${mid * h}`,
        };
      },
    },
  ],
  contexts: [
    {
      problem:
        "A side of a lampshade is a trapezium: parallel sides 20 cm and 30 cm, height 15 cm. Area?",
      steps: [
        { step: "Add the parallel sides", result: "50" },
        { step: "Times by the height", result: "750" },
        { step: "Halve it", result: "375 cm²" },
      ],
      answer: "375 cm²",
    },
    {
      problem: "The side of a ramp is a trapezium: parallel sides 1 m and 0.4 m, 3 m apart. Area?",
      steps: [
        { step: "Add the parallel sides", result: "1.4" },
        { step: "Times by the height", result: "4.2" },
        { step: "Halve it", result: "2.1 m²" },
      ],
      answer: "2.1 m²",
    },
  ],
  exit: [
    { prompt: "Parallel sides 5 and 7 cm, height 4 cm. Area?", answer: "24 cm²" },
    { prompt: "Parallel sides 3 and 9 cm, area 30 cm². Height?", answer: "5 cm" },
    { prompt: "A stage front is a trapezium: 8 m and 6 m, 2 m high. Area?", answer: "14 m²" },
  ],
};

const cuboid: TeachPlan = {
  lesson: "y7-area/cuboid",
  preflight: [
    { prompt: "What is $4 \\times 3$?", answer: "$12$", reteach: "Four lots of 3: 3, 6, 9, 12." },
    {
      prompt: "What is $12 \\times 5$?",
      answer: "$60$",
      reteach: "$10 \\times 5 = 50$ and $2 \\times 5 = 10$: 60.",
    },
    {
      prompt: "A layer of cubes is 4 long and 3 wide. How many cubes?",
      answer: "$12$",
      reteach: "3 rows of 4: $4 \\times 3 = 12$.",
    },
  ],
  problem: {
    title: "Filling a fish tank",
    context: "A fish tank is 50 cm long, 30 cm wide and 40 cm high. 1000 cm³ of water is 1 litre.",
    picture: { kind: "cuboid", w: 5, d: 3, h: 4, labels: ["50 cm", "30 cm", "40 cm"] },
    find: "How many litres it holds.",
    steps: [
      { step: "Count the cubes in one layer: length × width", result: "$50 \\times 30 = 1500$" },
      {
        step: "Times by the number of layers: the height",
        result: "$1500 \\times 40 = 60\\,000$ cm³",
      },
      { step: "In litres", result: "$60\\,000 \\div 1000 = 60$" },
    ],
    answer: "60 litres.",
  },
  nonExample: {
    text: "How much glass covers the outside of the tank?",
    why: "That's surface area, in cm²: add the areas of the faces, don't multiply three lengths.",
  },
  hinge: {
    prompt: "A cuboid is 5 cm by 4 cm by 3 cm. What is its volume?",
    options: [
      { text: "12 cm³", means: "Added the three lengths." },
      { text: "20 cm³", means: "Found one layer only." },
      { text: "60 cm³", correct: true, means: "$5 \\times 4 = 20$ in a layer, 3 layers." },
      { text: "94 cm²", means: "Found the surface area." },
    ],
  },
  faded: [
    {
      problem: "A cuboid is 4 cm by 3 cm by 2 cm. Find its volume.",
      steps: [
        { step: "One layer", result: "$4 \\times 3 = 12$" },
        { step: "Times by the layers, in cm³", result: "$12 \\times 2 = 24$ cm³" },
      ],
      answer: "24 cm³",
    },
    {
      problem: "A cuboid is 6 cm by 5 cm by 4 cm. Find its volume.",
      steps: [
        { step: "One layer", result: "$6 \\times 5 = 30$" },
        { step: "Times by the layers, in cm³", result: "$30 \\times 4 = 120$ cm³" },
      ],
      answer: "120 cm³",
    },
    {
      problem: "A cuboid is 10 cm by 2.5 cm by 4 cm. Find its volume.",
      steps: [
        { step: "One layer", result: "$10 \\times 2.5 = 25$" },
        { step: "Times by the layers, in cm³", result: "$25 \\times 4 = 100$ cm³" },
      ],
      answer: "100 cm³",
    },
  ],
  youDo: {
    problem: "A cuboid is 7 cm long, 3 cm wide and 4 cm high. Find its volume.",
    steps: [
      { step: "One layer", result: "$7 \\times 3 = 21$" },
      { step: "Times by the layers, in cm³", result: "$21 \\times 4 = 84$ cm³" },
    ],
    answer: "84 cm³",
  },
  change: [
    {
      prompt: "A cuboid 2 cm by 3 cm by 4 cm. Volume?",
      answer: "24 cm³",
      vary: (r) => {
        const [a, b, c] = [r.int(2, 6), r.int(2, 6), r.int(2, 10)];
        return {
          prompt: `A cuboid ${a} cm by ${b} cm by ${c} cm. Volume?`,
          answer: `${a * b * c} cm³`,
        };
      },
    },
    {
      prompt: "A cuboid 4 cm by 3 cm by 4 cm. Volume?",
      changed: "Double the length.",
      answer: "48 cm³",
      vary: (r) => {
        const [a, b, c] = [r.int(2, 6), r.int(2, 6), r.int(2, 10)];
        return {
          prompt: `A cuboid ${a} cm by ${b} cm by ${c} cm. Volume?`,
          answer: `${a * b * c} cm³`,
        };
      },
    },
    {
      prompt: "A cuboid 4 cm by 6 cm by 4 cm. Volume?",
      changed: "Double the width too.",
      answer: "96 cm³",
      vary: (r) => {
        const [a, b, c] = [r.int(3, 10), r.int(3, 10), r.int(3, 10)];
        return {
          prompt: `A cuboid ${a} cm by ${b} cm by ${c} cm. Volume?`,
          answer: `${tn(a * b * c)} cm³`,
        };
      },
    },
    {
      prompt: "A cube with edges of 3 cm. Volume?",
      changed: "All edges equal.",
      answer: "27 cm³",
      vary: (r) => {
        const s = r.int(2, 12);
        return { prompt: `A cube with edges of ${s} cm. Volume?`, answer: `${tn(s ** 3)} cm³` };
      },
    },
    {
      prompt: "A cuboid 2 m by 3 m by 4 m. Volume?",
      changed: "Metres, not centimetres.",
      answer: "24 m³",
      vary: (r) => {
        const [a, b, c] = [r.int(2, 6), r.int(2, 6), r.int(2, 10)];
        const unit = r.pick(["m", "mm", "km"]);
        return {
          prompt: `A cuboid ${a} ${unit} by ${b} ${unit} by ${c} ${unit}. Volume?`,
          answer: `${a * b * c} ${unit}³`,
        };
      },
    },
  ],
  unknown: [
    {
      prompt: "A cuboid has a volume of 60 cm³ and a base 3 cm by 4 cm. Height?",
      answer: "5 cm",
      vary: (r) => {
        const [a, b, c] = [r.int(2, 6), r.int(2, 6), r.int(2, 10)];
        return {
          prompt: `A cuboid has a volume of ${a * b * c} cm³ and a base ${a} cm by ${b} cm. Height?`,
          answer: `${c} cm`,
        };
      },
    },
    {
      prompt: "A cube has a volume of 64 cm³. How long is an edge?",
      answer: "4 cm",
      vary: (r) => {
        const s = r.int(2, 10);
        return {
          prompt: `A cube has a volume of ${tn(s ** 3)} cm³. How long is an edge?`,
          answer: `${s} cm`,
        };
      },
    },
    {
      prompt:
        "A cuboid has a volume of 100 cm³ and a height of 5 cm. What is the area of its base?",
      answer: "20 cm²",
      vary: (r) => {
        const [base, h] = [r.int(4, 30), r.int(2, 10)];
        return {
          prompt: `A cuboid has a volume of ${base * h} cm³ and a height of ${h} cm. What is the area of its base?`,
          answer: `${base} cm²`,
        };
      },
    },
    {
      prompt: "How many 1 cm cubes fill a 10 cm cube?",
      answer: "1000",
      vary: (r) => {
        const s = r.int(2, 12);
        return { prompt: `How many 1 cm cubes fill ${an(s)} ${s} cm cube?`, answer: tn(s ** 3) };
      },
    },
  ],
  contexts: [
    {
      problem: "A box is 20 cm by 10 cm by 5 cm. What is its volume?",
      steps: [
        { step: "One layer", result: "$20 \\times 10 = 200$" },
        { step: "Times by the layers", result: "$200 \\times 5 = 1000$ cm³" },
      ],
      answer: "1000 cm³: exactly 1 litre",
    },
    {
      problem: "A sandpit is 2 m by 1.5 m and 0.3 m deep. How much sand fills it?",
      steps: [
        { step: "One layer", result: "$2 \\times 1.5 = 3$" },
        { step: "Times by the depth", result: "$3 \\times 0.3 = 0.9$ m³" },
      ],
      answer: "0.9 m³",
    },
  ],
  exit: [
    { prompt: "A cuboid is 6 cm by 4 cm by 2 cm. Volume?", answer: "48 cm³" },
    { prompt: "Volume 72 cm³, base 6 cm by 4 cm. Height?", answer: "3 cm" },
    { prompt: "A carton is 10 cm by 6 cm by 20 cm. Volume?", answer: "1200 cm³" },
  ],
};

const prism: TeachPlan = {
  lesson: "y7-area/prism",
  preflight: [
    {
      prompt: "A triangle has a base of 4 cm and a height of 3 cm. Area?",
      answer: "6 cm²",
      reteach: "Times them, then halve: $4 \\times 3 = 12$, half is 6.",
    },
    {
      prompt: "A cuboid is 3 cm by 4 cm by 5 cm. Volume?",
      answer: "60 cm³",
      reteach: "One layer is $3 \\times 4 = 12$; 5 layers make 60.",
    },
    {
      prompt: "What is $6 \\times 10$?",
      answer: "$60$",
      reteach: "Times 10: the digits move one column left.",
    },
  ],
  problem: {
    title: "A tent",
    context:
      "A tent is a triangular prism. Its end is a triangle with a base of 1.5 m and a height of 2 m. It is 3 m long.",
    find: "The space inside the tent.",
    steps: [
      {
        step: "Find the area of the end: the cross-section",
        result: "$\\frac12 \\times 1.5 \\times 2 = 1.5$ m²",
      },
      { step: "Times by the length", result: "$1.5 \\times 3 = 4.5$" },
      { step: "Give cubic units", result: "4.5 m³" },
    ],
    answer: "4.5 m³",
  },
  nonExample: {
    text: "A pyramid.",
    why: "Its cross-section shrinks to a point: it isn't the same all along, so it isn't a prism.",
  },
  hinge: {
    prompt: "A prism has a cross-section of 12 cm² and is 5 cm long. What is its volume?",
    options: [
      { text: "17 cm³", means: "Added them." },
      { text: "30 cm³", means: "Halved it, as for a triangle." },
      { text: "60 cm²", means: "Right number, but an area unit: volume is cubic." },
      { text: "60 cm³", correct: true, means: "Cross-section times length." },
    ],
  },
  faded: [
    {
      problem: "A prism has a cross-section of 8 cm² and is 6 cm long. Find its volume.",
      steps: [
        { step: "The cross-section", result: "8 cm²" },
        { step: "Times by the length, in cubic units", result: "48 cm³" },
      ],
      answer: "48 cm³",
    },
    {
      problem:
        "A triangular prism has an end with base 4 cm and height 5 cm, and is 10 cm long. Find its volume.",
      steps: [
        { step: "The cross-section", result: "$\\frac12 \\times 4 \\times 5 = 10$ cm²" },
        { step: "Times by the length, in cubic units", result: "100 cm³" },
      ],
      answer: "100 cm³",
    },
    {
      problem:
        "A prism's end is a trapezium with parallel sides 2 cm and 4 cm, height 3 cm. It is 5 cm long. Find its volume.",
      steps: [
        { step: "The cross-section", result: "$\\frac12 \\times 6 \\times 3 = 9$ cm²" },
        { step: "Times by the length, in cubic units", result: "45 cm³" },
      ],
      answer: "45 cm³",
    },
  ],
  youDo: {
    problem:
      "A triangular prism has an end with base 6 cm and height 4 cm, and is 10 cm long. Find its volume.",
    steps: [
      { step: "The cross-section", result: "$\\frac12 \\times 6 \\times 4 = 12$ cm²" },
      { step: "Times by the length, in cubic units", result: "120 cm³" },
    ],
    answer: "120 cm³",
  },
  change: [
    {
      prompt: "Cross-section 10 cm², length 4 cm. Volume?",
      answer: "40 cm³",
      vary: (r) => {
        const [a, l] = [r.int(3, 30), r.int(2, 12)];
        return {
          prompt: `Cross-section ${a} cm², length ${l} cm. Volume?`,
          answer: `${a * l} cm³`,
        };
      },
    },
    {
      prompt: "Cross-section 10 cm², length 8 cm. Volume?",
      changed: "Double the length.",
      answer: "80 cm³",
      vary: (r) => {
        const [a, l] = [r.int(3, 30), r.int(2, 12)];
        return {
          prompt: `Cross-section ${a} cm², length ${l} cm. Volume?`,
          answer: `${a * l} cm³`,
        };
      },
    },
    {
      prompt: "Cross-section 20 cm², length 8 cm. Volume?",
      changed: "Double the end too.",
      answer: "160 cm³",
      vary: (r) => {
        const [a, l] = [r.int(3, 30), r.int(2, 12)];
        return {
          prompt: `Cross-section ${a} cm², length ${l} cm. Volume?`,
          answer: `${a * l} cm³`,
        };
      },
    },
    {
      prompt: "Cross-section 10 cm², length 0.5 cm. Volume?",
      changed: "A thin slice.",
      answer: "5 cm³",
      vary: (r) => {
        const a = r.int(2, 30) * 2;
        const l = r.pick([0.5, 1.5, 2.5]);
        return {
          prompt: `Cross-section ${a} cm², length ${tn(l)} cm. Volume?`,
          answer: `${a * l} cm³`,
        };
      },
    },
    {
      prompt: "A cube with edges of 3 cm. Volume?",
      changed: "A cube is a prism too.",
      answer: "27 cm³",
      vary: (r) => {
        const s = r.int(2, 12);
        return { prompt: `A cube with edges of ${s} cm. Volume?`, answer: `${tn(s ** 3)} cm³` };
      },
    },
  ],
  unknown: [
    {
      prompt: "A prism has a volume of 60 cm³ and a cross-section of 12 cm². Length?",
      answer: "5 cm",
      vary: (r) => {
        const [a, l] = [r.int(3, 30), r.int(2, 12)];
        return {
          prompt: `A prism has a volume of ${a * l} cm³ and a cross-section of ${a} cm². Length?`,
          answer: `${l} cm`,
        };
      },
    },
    {
      prompt: "A prism has a volume of 90 cm³ and is 9 cm long. Cross-section?",
      answer: "10 cm²",
      vary: (r) => {
        const [a, l] = [r.int(3, 30), r.int(2, 12)];
        return {
          prompt: `A prism has a volume of ${a * l} cm³ and is ${l} cm long. Cross-section?`,
          answer: `${a} cm²`,
        };
      },
    },
    {
      prompt:
        "A triangular prism has an end of base 6 cm, height 4 cm and a volume of 120 cm³. Length?",
      answer: "10 cm",
      vary: (r) => {
        const [b, h, l] = [r.int(2, 12), r.int(2, 10), r.int(2, 15)];
        if ((b * h) % 2) reject();
        return {
          prompt: `A triangular prism has an end of base ${b} cm, height ${h} cm and a volume of ${((b * h) / 2) * l} cm³. Length?`,
          answer: `${l} cm`,
        };
      },
    },
    {
      prompt:
        "Two prisms have the same volume. One is twice as long. Compare their cross-sections.",
      answer: "The longer one's is half the size",
      vary: (r) => {
        const [words, k] = r.pick([
          ["three times", 3],
          ["four times", 4],
          ["five times", 5],
          ["ten times", 10],
        ] as const);
        return {
          prompt: `Two prisms have the same volume. One is ${words} as long. Compare their cross-sections.`,
          answer: `The longer one's is $\\frac{1}{${k}}$ of the size`,
        };
      },
    },
  ],
  contexts: [
    {
      problem:
        "A chocolate bar is a triangular prism: its end has base 3 cm and height 3 cm, and it is 20 cm long. Volume?",
      steps: [
        { step: "The cross-section", result: "$\\frac12 \\times 3 \\times 3 = 4.5$ cm²" },
        { step: "Times by the length", result: "90 cm³" },
      ],
      answer: "90 cm³",
    },
    {
      problem:
        "A swimming pool's side is a trapezium of area 30 m². The pool is 10 m wide. How much water does it hold?",
      steps: [
        { step: "The cross-section", result: "30 m²" },
        { step: "Times by the width", result: "300 m³" },
      ],
      answer: "300 m³",
    },
  ],
  exit: [
    { prompt: "Cross-section 15 cm², length 4 cm. Volume?", answer: "60 cm³" },
    { prompt: "Volume 80 cm³, length 10 cm. Cross-section?", answer: "8 cm²" },
    {
      prompt: "A doorstop is a triangular prism: end base 6 cm, height 4 cm, 8 cm long. Volume?",
      answer: "96 cm³",
    },
  ],
};

export const y7AreaPlans: TeachPlan[] = [
  perimeter,
  triangle,
  parallelogram,
  trapezium,
  cuboid,
  prism,
];
