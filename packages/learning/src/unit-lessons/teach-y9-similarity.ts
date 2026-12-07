// Teacher plans for Year 9, Shapes, similarity and enlargement: surface area, the volume of a
// cylinder, similar shapes, enlargement, and proving with angle facts. See teach-plan.ts for the
// stages.
import type { TeachPlan } from "./teach-plan.ts";
import { tn, round, hcfOf, range, reject, draw, an, An, pt, WORDS } from "./vary.ts";

const surfaceArea: TeachPlan = {
  lesson: "y9-similarity/surface-area",
  preflight: [
    {
      prompt: "The area of a 5 cm by 3 cm rectangle?",
      answer: "15 cm²",
      reteach: "Length times width: $5 \\times 3$.",
    },
    {
      prompt: "The area of a triangle with base 4 cm and height 3 cm?",
      answer: "6 cm²",
      reteach: "Half the base times the height: $\\frac12 \\times 4 \\times 3$.",
    },
    {
      prompt: "How many faces does a cuboid have?",
      answer: "6",
      reteach: "Three pairs: front and back, top and bottom, two sides.",
    },
  ],
  problem: {
    title: "How much card?",
    context:
      "A chocolate box is a prism, 10 cm long. Its ends are triangles with sides 3, 4 and 5 cm.",
    find: "How much card it takes.",
    steps: [
      { step: "List the faces", result: "2 triangles and 3 rectangles" },
      { step: "The triangles: a right angle between 3 and 4", result: "$2 \\times 6 = 12$" },
      { step: "The rectangles", result: "$3 \\times 10 + 4 \\times 10 + 5 \\times 10 = 120$" },
      { step: "Add them all up", result: "132 cm²" },
    ],
    answer: "132 cm²",
  },
  nonExample: {
    text: "How much chocolate fits inside?",
    why: "That's the volume, in cm³. Surface area is the card on the outside, in cm².",
  },
  hinge: {
    prompt:
      "A triangular prism has ends of area 30 cm² and rectangles 5×4, 12×4 and 13×4. Its surface area is…",
    options: [
      { text: "128 cm²", means: "Missed a rectangle." },
      { text: "150 cm²", means: "Counted one end only." },
      { text: "180 cm²", correct: true, means: "Two ends, 60, and three rectangles, 120." },
    ],
  },
  faded: [
    {
      problem: "A 5 cm by 2 cm by 3 cm cuboid. Surface area?",
      steps: [
        { step: "The pairs of faces", result: "30, 20 and 12" },
        { step: "Add", result: "62 cm²" },
      ],
      answer: "62 cm²",
    },
    {
      problem: "A cube of side 3 cm. Surface area?",
      steps: [
        { step: "One face, six times", result: "$6 \\times 9$" },
        { step: "Add", result: "54 cm²" },
      ],
      answer: "54 cm²",
    },
    {
      problem: "A 4 cm by 2 cm by 1 cm cuboid. Surface area?",
      steps: [
        { step: "List the pairs", result: "4×2, 4×1, 2×1" },
        { step: "Each pair", result: "16, 8 and 4" },
        { step: "Add", result: "28 cm²" },
      ],
      answer: "28 cm²",
    },
  ],
  youDo: {
    problem: "A 6 cm by 4 cm by 2 cm cuboid. Surface area?",
    steps: [
      { step: "List the faces: they come in pairs", result: "6×4, 6×2, 4×2" },
      { step: "Find the area of each pair", result: "48, 24 and 16" },
      { step: "Add them all up", result: "88 cm²" },
    ],
    answer: "88 cm²",
  },
  change: [
    {
      prompt: "A cube of side 1 cm.",
      answer: "6 cm²",
      vary: (r) => {
        const s = r.int(1, 12);
        return { prompt: `A cube of side ${s} cm.`, answer: `${tn(6 * s * s)} cm²` };
      },
    },
    {
      prompt: "A cube of side 2 cm.",
      changed: "Twice the side.",
      answer: "24 cm²",
      vary: (r) => {
        const s = r.int(1, 12);
        return { prompt: `A cube of side ${s} cm.`, answer: `${tn(6 * s * s)} cm²` };
      },
    },
    {
      prompt: "A cube of side 5 cm.",
      changed: "Bigger again.",
      answer: "150 cm²",
      vary: (r) => {
        const s = r.int(1, 12);
        return { prompt: `A cube of side ${s} cm.`, answer: `${tn(6 * s * s)} cm²` };
      },
    },
    {
      prompt: "A cube of side 10 cm.",
      changed: "Double that.",
      answer: "600 cm²",
      vary: (r) => {
        const s = r.pick([10, 20, 30, 40, 50, 100]);
        return { prompt: `A cube of side ${s} cm.`, answer: `${tn(6 * s * s)} cm²` };
      },
    },
    {
      prompt: "A 10 by 10 by 5 cm cuboid.",
      changed: "Half the height.",
      answer: "400 cm²",
      vary: (r) => {
        const [a, b, c] = [r.int(2, 12), r.int(2, 12), r.int(2, 12)];
        return {
          prompt: `${An(a)} ${a} by ${b} by ${c} cm cuboid.`,
          answer: `${tn(2 * (a * b + b * c + a * c))} cm²`,
        };
      },
    },
  ],
  unknown: [
    {
      prompt: "A cube's surface area is 96 cm². Its side?",
      answer: "4 cm",
      vary: (r) => {
        const s = r.int(2, 12);
        return {
          prompt: `A cube's surface area is ${tn(6 * s * s)} cm². Its side?`,
          answer: `${s} cm`,
        };
      },
    },
    {
      prompt: "A cuboid is 5 by 3 by h; surface area 62. Find h.",
      answer: "2 cm",
      vary: (r) => {
        const [a, b, h] = [r.int(2, 9), r.int(2, 9), r.int(1, 9)];
        return {
          prompt: `A cuboid is ${a} by ${b} by h; surface area ${2 * (a * b + a * h + b * h)}. Find h.`,
          answer: `${h} cm`,
        };
      },
    },
    {
      prompt: "How many rectangular faces has a triangular prism?",
      answer: "3",
      vary: (r) => {
        const [name, n] = r.pick([
          ["triangular", 3],
          ["pentagonal", 5],
          ["hexagonal", 6],
          ["octagonal", 8],
        ] as const);
        return {
          prompt: `How many rectangular faces has ${name === "octagonal" ? "an" : "a"} ${name} prism?`,
          answer: `${n}`,
        };
      },
    },
    {
      prompt: "The side of a cube doubles. Its surface area…",
      answer: "Is 4 times as big",
      vary: (r) => {
        const [word, k] = r.pick([
          ["doubles", 2],
          ["trebles", 3],
          ["is multiplied by 4", 4],
          ["is multiplied by 5", 5],
          ["is multiplied by 10", 10],
        ] as const);
        return {
          prompt: `The side of a cube ${word}. Its surface area…`,
          answer: `Is ${k * k} times as big`,
        };
      },
    },
  ],
  contexts: [
    {
      problem: "A gift box is 20 cm by 15 cm by 10 cm. How much wrapping paper, with no overlap?",
      steps: [
        { step: "Pairs", result: "600, 400 and 300" },
        { step: "Add", result: "1300 cm²" },
      ],
      answer: "1300 cm²",
    },
    {
      problem: "A room is 4 m by 3 m, 2.5 m tall. Paint the four walls only. The area?",
      steps: [
        { step: "Two pairs of walls", result: "$2 \\times 10 + 2 \\times 7.5$" },
        { step: "Add", result: "35 m²" },
      ],
      answer: "35 m²",
    },
  ],
  exit: [
    { prompt: "A cube of side 3 cm. Surface area?", answer: "54 cm²" },
    { prompt: "A cube's surface area is 150 cm². Its side?", answer: "5 cm" },
    { prompt: "A cereal box is 30 by 20 by 8 cm. How much card?", answer: "2000 cm²" },
  ],
};

const cylinder: TeachPlan = {
  lesson: "y9-similarity/cylinder",
  preflight: [
    {
      prompt: "The area of a circle with radius 3 cm?",
      answer: "$9\\pi$ cm²",
      reteach: "$\\pi r^2$: square the radius, $3^2 = 9$.",
    },
    {
      prompt: "A prism's cross-section is 12 cm² and it is 5 cm long. Its volume?",
      answer: "60 cm³",
      reteach: "Cross-section times length.",
    },
    {
      prompt: "A circle has diameter 8 cm. Its radius?",
      answer: "4 cm",
      reteach: "The radius is half the diameter: 8 ÷ 2.",
    },
  ],
  problem: {
    title: "Will it fit?",
    context: "A soup tin has a radius of 3.7 cm and a height of 11 cm.",
    find: "Whether 400 cm³ of soup fits.",
    steps: [
      { step: "Find the radius", result: "3.7 cm" },
      { step: "Area of the circle: πr²", result: "$\\pi \\times 13.69 = 43.0$ cm²" },
      { step: "Times by the height", result: "$43.0 \\times 11 = 473.1$ cm³" },
    ],
    answer: "Yes: 473.1 cm³ is plenty for 400 cm³",
  },
  nonExample: {
    text: "A cone, 11 cm tall.",
    why: "It narrows to a point: its volume is a third of the cylinder's. πr²h is for straight sides only.",
  },
  hinge: {
    prompt: "A cylinder: diameter 10 cm, height 4 cm. Its volume, to 1 d.p., is…",
    options: [
      { text: "1256.6 cm³", means: "Used the diameter as the radius." },
      { text: "125.7 cm³", means: "Used the diameter, not squared." },
      { text: "314.2 cm³", correct: true, means: "$\\pi \\times 25 \\times 4$." },
    ],
  },
  faded: [
    {
      problem: "Radius 3 cm, height 10 cm. Volume, to 1 d.p.?",
      steps: [
        { step: "Circle area", result: "28.27 cm²" },
        { step: "Times the height", result: "282.7 cm³" },
      ],
      answer: "282.7 cm³",
    },
    {
      problem: "Radius 2 cm, height 10 cm. Volume, to 1 d.p.?",
      steps: [
        { step: "Circle area", result: "12.57 cm²" },
        { step: "Times the height", result: "125.7 cm³" },
      ],
      answer: "125.7 cm³",
    },
    {
      problem: "Diameter 4 cm, height 7 cm. Volume, to 1 d.p.?",
      steps: [
        { step: "The radius", result: "2 cm" },
        { step: "Circle area", result: "12.57 cm²" },
        { step: "Times the height", result: "88.0 cm³" },
      ],
      answer: "88.0 cm³",
    },
  ],
  youDo: {
    problem: "Diameter 6 cm, height 8 cm. Volume, to 1 d.p.?",
    steps: [
      { step: "Find the radius. Given the diameter? Halve it", result: "3 cm" },
      { step: "Area of the circle: πr²", result: "28.27 cm²" },
      { step: "Times by the height", result: "226.2 cm³" },
    ],
    answer: "226.2 cm³",
  },
  change: [
    {
      prompt: "Radius 2, height 9. Volume?",
      answer: "113.1 cm³",
      vary: (r) => {
        const [a, h] = [r.int(1, 9), r.int(2, 15)];
        return {
          prompt: `Radius ${a}, height ${h}. Volume?`,
          answer: `${tn(round(Math.PI * a * a * h, 1))} cm³`,
        };
      },
    },
    {
      prompt: "Diameter 4, height 9?",
      changed: "The diameter is given.",
      answer: "113.1 cm³",
      vary: (r) => {
        const [d, h] = [2 * r.int(1, 8), r.int(2, 15)];
        return {
          prompt: `Diameter ${d}, height ${h}?`,
          answer: `${tn(round((Math.PI * d * d * h) / 4, 1))} cm³`,
        };
      },
    },
    {
      prompt: "Radius 4, height 9?",
      changed: "Double the radius.",
      answer: "452.4 cm³",
      vary: (r) => {
        const [a, h] = [r.int(1, 9), r.int(2, 15)];
        return {
          prompt: `Radius ${a}, height ${h}?`,
          answer: `${tn(round(Math.PI * a * a * h, 1))} cm³`,
        };
      },
    },
    {
      prompt: "Radius 2, height 18?",
      changed: "Double the height.",
      answer: "226.2 cm³",
      vary: (r) => {
        const [a, h] = [r.int(1, 9), r.int(2, 20)];
        return {
          prompt: `Radius ${a}, height ${h}?`,
          answer: `${tn(round(Math.PI * a * a * h, 1))} cm³`,
        };
      },
    },
    {
      prompt: "Radius 2, height 9, in terms of π?",
      changed: "Exact.",
      answer: "$36\\pi$ cm³",
      vary: (r) => {
        const [a, h] = [r.int(1, 9), r.int(2, 12)];
        return {
          prompt: `Radius ${a}, height ${h}, in terms of π?`,
          answer: `$${a * a * h}\\pi$ cm³`,
        };
      },
    },
  ],
  unknown: [
    {
      prompt: "A cylinder's volume is $50\\pi$; its radius is 5. The height?",
      answer: "2",
      vary: (r) => {
        const [a, h] = [r.int(2, 9), r.int(2, 12)];
        return {
          prompt: `A cylinder's volume is $${a * a * h}\\pi$; its radius is ${a}. The height?`,
          answer: `${h}`,
        };
      },
    },
    {
      prompt: "A cylinder's volume is $72\\pi$; its height is 8. The radius?",
      answer: "3",
      vary: (r) => {
        const [a, h] = [r.int(2, 9), r.int(2, 12)];
        return {
          prompt: `A cylinder's volume is $${a * a * h}\\pi$; its height is ${h}. The radius?`,
          answer: `${a}`,
        };
      },
    },
    {
      prompt: "The radius doubles. The volume…",
      answer: "Is 4 times as big",
      vary: (r) => {
        const [part, word, k] = r.pick([
          ["radius", "doubles", 4],
          ["radius", "trebles", 9],
          ["height", "doubles", 2],
          ["height", "trebles", 3],
          ["radius", "halves", 0.25],
        ] as const);
        return {
          prompt: `The ${part} ${word}. The volume…`,
          answer: k < 1 ? "Is a quarter as big" : `Is ${k} times as big`,
        };
      },
    },
    {
      prompt: "Which is the volume of a cylinder: $\\pi r^2 h$ or $2\\pi r h$?",
      answer: "$\\pi r^2 h$",
    },
  ],
  contexts: [
    {
      problem: "A water tank: radius 0.5 m, height 1.2 m. Its volume, to 2 d.p.?",
      steps: [
        { step: "Circle area", result: "0.785 m²" },
        { step: "Times the height", result: "0.94 m³" },
      ],
      answer: "0.94 m³",
    },
    {
      problem: "A candle: diameter 8 cm, height 12 cm. How much wax, to the nearest cm³?",
      steps: [
        { step: "Radius and area", result: "4 cm; 50.27 cm²" },
        { step: "Times the height", result: "603 cm³" },
      ],
      answer: "603 cm³",
    },
  ],
  exit: [
    { prompt: "Radius 2 cm, height 10 cm. Volume, to 1 d.p.?", answer: "125.7 cm³" },
    { prompt: "Volume $45\\pi$ cm³, radius 3 cm. Height?", answer: "5 cm" },
    { prompt: "A mug: diameter 8 cm, height 10 cm. Does 400 ml fit?", answer: "Yes: 502.7 cm³" },
  ],
};

const similarShapes: TeachPlan = {
  lesson: "y9-similarity/similar-shapes",
  preflight: [
    {
      prompt: "What do you multiply 4 by to get 12?",
      answer: "3",
      reteach: "Undo times 4 by dividing: $12 \\div 4 = 3$.",
    },
    {
      prompt: "What do you multiply 4 by to get 10?",
      answer: "2.5",
      reteach: "Undo times 4 by dividing: $10 \\div 4 = 2.5$.",
    },
    {
      prompt: "Two shapes are similar. What stays the same?",
      answer: "The angles, and the shape",
      reteach: "One is an enlargement of the other: same angles, sides scaled.",
    },
  ],
  problem: {
    title: "How tall is the tree?",
    context: "A 2 m post casts a 3 m shadow. At the same time, a tree casts a 15 m shadow.",
    find: "The height of the tree.",
    steps: [
      { step: "Find a pair of matching sides", result: "the shadows: 3 m and 15 m" },
      { step: "Scale factor = new ÷ old", result: "$15 \\div 3 = 5$" },
      { step: "Multiply the side you want by it", result: "$2 \\times 5 = 10$" },
    ],
    answer: "10 m",
  },
  nonExample: {
    text: "A 4 by 6 rectangle and a 6 by 8 rectangle.",
    why: "4 → 6 is × 1.5 but 6 → 8 isn't: the sides aren't all scaled the same, so they aren't similar.",
  },
  hinge: {
    prompt: "Similar triangles: 4 cm matches 6 cm. The 10 cm side matches x. Find x.",
    options: [
      { text: "6.7 cm", means: "Scale factor old ÷ new." },
      { text: "12 cm", means: "Added 2." },
      { text: "15 cm", correct: true, means: "× 1.5." },
    ],
  },
  faded: [
    {
      problem: "4 cm matches 10 cm. A 6 cm side matches x. Find x.",
      steps: [
        { step: "Scale factor", result: "2.5" },
        { step: "Multiply", result: "15 cm" },
      ],
      answer: "15 cm",
    },
    {
      problem: "3 cm matches 12 cm. A 5 cm side matches x. Find x.",
      steps: [
        { step: "Scale factor", result: "4" },
        { step: "Multiply", result: "20 cm" },
      ],
      answer: "20 cm",
    },
    {
      problem: "10 cm matches 4 cm. A 15 cm side matches x. Find x.",
      steps: [
        { step: "Matching sides", result: "10 → 4" },
        { step: "Scale factor", result: "0.4" },
        { step: "Multiply", result: "6 cm" },
      ],
      answer: "6 cm",
    },
  ],
  youDo: {
    problem: "Similar triangles: 6 cm matches 9 cm. A 4 cm side matches x. Find x.",
    steps: [
      { step: "Find a pair of matching sides", result: "6 → 9" },
      { step: "Scale factor = new ÷ old", result: "1.5" },
      { step: "Multiply the side you want", result: "$4 \\times 1.5 = 6$" },
    ],
    answer: "6 cm",
  },
  change: [
    {
      prompt: "4 → 10. A 6 cm side?",
      answer: "15 cm",
      vary: (r) => {
        const a = r.int(2, 8);
        const b = r.int(a + 1, 20);
        const ss = range(2, 15).filter((x) => x !== a && (x * b) % a === 0);
        if (b % a === 0 || ss.length === 0) reject();
        const s = r.pick(ss);
        return { prompt: `${a} → ${b}. ${An(s)} ${s} cm side?`, answer: `${(s * b) / a} cm` };
      },
    },
    {
      prompt: "4 → 8. A 6 cm side?",
      changed: "Scale factor 2.",
      answer: "12 cm",
      vary: (r) => {
        const [a, k] = [r.int(2, 8), r.int(2, 5)];
        const s = r.pick(range(2, 15).filter((x) => x !== a));
        return { prompt: `${a} → ${a * k}. ${An(s)} ${s} cm side?`, answer: `${s * k} cm` };
      },
    },
    {
      prompt: "4 → 2. A 6 cm side?",
      changed: "Smaller.",
      answer: "3 cm",
      vary: (r) => {
        const [b, k] = [r.int(1, 6), r.int(2, 4)];
        const s = b * k * r.int(1, 4);
        return { prompt: `${b * k} → ${b}. ${An(s)} ${s} cm side?`, answer: `${s / k} cm` };
      },
    },
    {
      prompt: "4 → 10. Which side gives 20 cm?",
      changed: "The unknown moves.",
      answer: "8 cm",
      vary: (r) => {
        const a = r.int(2, 8);
        const b = r.int(a + 1, 20);
        const ts = range(2, 40).filter((x) => x !== b && (x * a) % b === 0);
        if (ts.length === 0) reject();
        const t = r.pick(ts);
        return { prompt: `${a} → ${b}. Which side gives ${t} cm?`, answer: `${(t * a) / b} cm` };
      },
    },
    {
      prompt: "4 → 5. A 6 cm side?",
      changed: "Scale factor 1.25.",
      answer: "7.5 cm",
      vary: (r) => {
        const a = r.pick([2, 4]);
        const b = r.int(a + 1, 15);
        const ss = range(2, 15).filter((x) => (x * b) % a !== 0 && (2 * x * b) % a === 0);
        if (ss.length === 0) reject();
        const s = r.pick(ss);
        return { prompt: `${a} → ${b}. ${An(s)} ${s} cm side?`, answer: `${tn((s * b) / a)} cm` };
      },
    },
  ],
  unknown: [
    {
      prompt: "Which is similar to a 4 cm by 6 cm rectangle: 6 by 9, or 6 by 8?",
      answer: "6 by 9",
      vary: (r) => {
        const [p, q] = draw(r, range(1, 5), 2, (x, y) => x < y && hcfOf(x, y) === 1);
        const [m, n] = draw(r, range(1, 5), 2);
        const right = `${p * n} by ${q * n}`;
        const wrong = `${p * n} by ${q * n + r.pick([-1, 1])}`;
        const [one, two] = r.bool() ? [right, wrong] : [wrong, right];
        return {
          prompt: `Which is similar to ${an(p * m)} ${p * m} cm by ${q * m} cm rectangle: ${one}, or ${two}?`,
          answer: right,
        };
      },
    },
    {
      prompt: "A 3 by 5 photo is enlarged to 12 wide. How tall?",
      answer: "20",
      vary: (r) => {
        const [a, b] = draw(r, range(2, 9), 2);
        const k = r.int(2, 6);
        return {
          prompt: `${An(a)} ${a} by ${b} photo is enlarged to ${a * k} wide. How tall?`,
          answer: `${b * k}`,
        };
      },
    },
    {
      prompt: "Similar shapes: angles 40°, 60°. The third angle in the other?",
      answer: "80°",
      vary: (r) => {
        const [a, b] = draw(
          r,
          range(4, 16).map((k) => 5 * k),
          2,
        );
        if (a + b >= 170) reject();
        return {
          prompt: `Similar shapes: angles ${a}°, ${b}°. The third angle in the other?`,
          answer: `${180 - a - b}°`,
        };
      },
    },
    {
      prompt: "A model is $\\frac{1}{50}$ of the real size. A 3 m room is how long on the model?",
      answer: "6 cm",
      vary: (r) => {
        const n = r.pick([10, 20, 25, 50, 100]);
        const m = r.pick(range(2, 20).filter((x) => (x * 100) % n === 0));
        return {
          prompt: `A model is $\\frac{1}{${n}}$ of the real size. ${An(m)} ${m} m room is how long on the model?`,
          answer: `${(m * 100) / n} cm`,
        };
      },
    },
  ],
  contexts: [
    {
      problem: "A 1.5 m girl casts a 2 m shadow. A building casts a 24 m shadow. How tall is it?",
      steps: [
        { step: "Scale factor", result: "12" },
        { step: "Multiply", result: "18 m" },
      ],
      answer: "18 m",
    },
    {
      problem: "A 10 cm by 15 cm photo is enlarged so the 10 cm side is 25 cm. The other side?",
      steps: [
        { step: "Scale factor", result: "2.5" },
        { step: "Multiply", result: "37.5 cm" },
      ],
      answer: "37.5 cm",
    },
  ],
  exit: [
    { prompt: "5 cm matches 15 cm. A 7 cm side matches x. Find x.", answer: "21 cm" },
    { prompt: "6 cm matches 4 cm. Which side matches 10 cm?", answer: "15 cm" },
    {
      prompt: "A 1 m stick casts a 1.5 m shadow; a pole casts 9 m. The pole's height?",
      answer: "6 m",
    },
  ],
};

const enlargement: TeachPlan = {
  lesson: "y9-similarity/enlargement",
  preflight: [
    {
      prompt: "Double both numbers in (2, 3).",
      answer: "(4, 6)",
      reteach: "Each coordinate times 2.",
    },
    {
      prompt: "Sides of 2, 3 and 4 cm all double. The longest?",
      answer: "8 cm",
      reteach: "Every side is multiplied: $4 \\times 2$.",
    },
    { prompt: "Half of (6, 4)?", answer: "(3, 2)", reteach: "Each coordinate times ½." },
  ],
  problem: {
    title: "The projector",
    context:
      "A projector's lamp is at (0, 0). It makes a slide 3 times bigger on the wall. The slide's corners are at (1, 1), (2, 1) and (1, 3).",
    find: "Where each corner lands.",
    steps: [
      { step: "Take each corner's coordinates", result: "(1, 1), (2, 1), (1, 3)" },
      { step: "Multiply both by the scale factor", result: "(3, 3), (6, 3), (3, 9)" },
      { step: "Plot the new corners and join them", result: "3 times as wide and tall" },
    ],
    answer: "(3, 3), (6, 3) and (3, 9)",
  },
  nonExample: {
    text: "Adding 3 to each coordinate.",
    why: "That slides the shape: a translation. An enlargement multiplies the distances from the centre.",
  },
  hinge: {
    prompt: "(3, 1) is enlarged by scale factor 2 about (0, 0). It goes to…",
    options: [
      { text: "(5, 3)", means: "Added 2." },
      { text: "(6, 2)", correct: true, means: "Both doubled." },
      { text: "(6, 1)", means: "Doubled only x." },
    ],
  },
  faded: [
    {
      problem: "(2, 5), scale factor 3, about (0, 0)?",
      steps: [
        { step: "Multiply x", result: "6" },
        { step: "Multiply y", result: "(6, 15)" },
      ],
      answer: "(6, 15)",
    },
    {
      problem: "(6, 4), scale factor ½, about (0, 0)?",
      steps: [
        { step: "Multiply x", result: "3" },
        { step: "Multiply y", result: "(3, 2)" },
      ],
      answer: "(3, 2)",
    },
    {
      problem: "(3, 2), scale factor −1, about (0, 0)?",
      steps: [
        { step: "Multiply both by −1", result: "signs change" },
        { step: "x", result: "−3" },
        { step: "y", result: "(−3, −2)" },
      ],
      answer: "(−3, −2)",
    },
  ],
  youDo: {
    problem: "Enlarge (2, 1), (4, 1), (2, 2) by scale factor 2 about (0, 0).",
    steps: [
      { step: "Take each corner's coordinates", result: "(2, 1), (4, 1), (2, 2)" },
      { step: "Multiply both by 2", result: "(4, 2), (8, 2), (4, 4)" },
      { step: "Plot and join", result: "twice as big" },
    ],
    answer: "(4, 2), (8, 2), (4, 4)",
  },
  change: [
    {
      prompt: "(3, 1), scale factor 2?",
      answer: "(6, 2)",
      vary: (r) => {
        const [x, y, k] = [r.int(1, 9), r.int(1, 9), r.int(2, 5)];
        return { prompt: `${pt(x, y)}, scale factor ${k}?`, answer: pt(k * x, k * y) };
      },
    },
    {
      prompt: "(3, 1), scale factor 4?",
      changed: "Bigger.",
      answer: "(12, 4)",
      vary: (r) => {
        const [x, y, k] = [r.int(-6, 9), r.int(-6, 9), r.int(2, 6)];
        return { prompt: `${pt(x, y)}, scale factor ${k}?`, answer: pt(k * x, k * y) };
      },
    },
    {
      prompt: "(3, 1), scale factor ⅓?",
      changed: "Smaller.",
      answer: "(1, ⅓)",
      vary: (r) => {
        const d = r.int(2, 4);
        const [a, b] = [r.int(1, 6), r.int(0, 6)];
        return {
          prompt: `${pt(a * d, b * d)}, scale factor ${["½", "⅓", "¼"][d - 2] ?? ""}?`,
          answer: pt(a, b),
        };
      },
    },
    {
      prompt: "(3, 1), scale factor −2?",
      changed: "Negative.",
      answer: "(−6, −2)",
      vary: (r) => {
        const [x, y, k] = [r.int(1, 9), r.int(1, 9), r.int(-4, -1)];
        return { prompt: `${pt(x, y)}, scale factor ${tn(k)}?`, answer: pt(k * x, k * y) };
      },
    },
    {
      prompt: "(0, 0), scale factor 5?",
      changed: "The centre.",
      answer: "(0, 0)",
      vary: (r) => {
        const k = r.int(2, 12);
        return { prompt: `(0, 0), scale factor ${k}?`, answer: "(0, 0)" };
      },
    },
  ],
  unknown: [
    {
      prompt: "(2, 3) goes to (8, 12). The scale factor?",
      answer: "4",
      vary: (r) => {
        const [x, y, k] = [r.int(1, 9), r.int(1, 9), r.int(2, 6)];
        return {
          prompt: `${pt(x, y)} goes to ${pt(k * x, k * y)}. The scale factor?`,
          answer: `${k}`,
        };
      },
    },
    {
      prompt: "After scale factor 3, a corner is at (9, 6). Where was it?",
      answer: "(3, 2)",
      vary: (r) => {
        const [x, y, k] = [r.int(1, 9), r.int(1, 9), r.int(2, 5)];
        return {
          prompt: `After scale factor ${k}, a corner is at ${pt(k * x, k * y)}. Where was it?`,
          answer: pt(x, y),
        };
      },
    },
    {
      prompt: "A side goes from 5 cm to 2 cm. The scale factor?",
      answer: "0.4",
      vary: (r) => {
        const a = r.pick([2, 4, 5, 8, 10]);
        const b = r.int(1, a - 1);
        return {
          prompt: `A side goes from ${a} cm to ${b} cm. The scale factor?`,
          answer: tn(b / a),
        };
      },
    },
    { prompt: "Does an enlargement change the angles?", answer: "No" },
  ],
  contexts: [
    {
      problem:
        "A logo corner at (4, 6) is shrunk by scale factor ½ about (0, 0) for a badge. Where does it go?",
      steps: [
        { step: "Halve x", result: "2" },
        { step: "Halve y", result: "(2, 3)" },
      ],
      answer: "(2, 3)",
    },
    {
      problem:
        "A pinhole camera turns an image upside down: scale factor −½ about (0, 0). Where does (4, 2) go?",
      steps: [
        { step: "Times −½", result: "x: −2" },
        { step: "y", result: "(−2, −1)" },
      ],
      answer: "(−2, −1)",
    },
  ],
  exit: [
    { prompt: "(2, 5), scale factor 3, about (0, 0)?", answer: "(6, 15)" },
    { prompt: "(4, 6) goes to (2, 3). The scale factor?", answer: "½" },
    {
      prompt: "A slide corner at (5, 2) is projected with scale factor 4. Where?",
      answer: "(20, 8)",
    },
  ],
};

const proof: TeachPlan = {
  lesson: "y9-similarity/proof",
  preflight: [
    {
      prompt: "Angles on a straight line: one is 65°. The other?",
      answer: "115°",
      reteach: "Angles on a straight line add to 180°.",
    },
    {
      prompt: "Two lines cross; one angle is 110°. The one opposite?",
      answer: "110°",
      reteach: "Vertically opposite angles are equal.",
    },
    {
      prompt: "Alternate angles on parallel lines are…",
      answer: "Equal",
      reteach: "Alternate angles make a Z shape: they are equal.",
    },
  ],
  problem: {
    title: "Torn corners",
    context:
      "Tear the three corners off a paper triangle. Put them together, and they make a straight line.",
    find: "Whether that works for every triangle.",
    steps: [
      { step: "Draw a line through the top, parallel to the base", result: "a straight line" },
      {
        step: "Find angles you know a fact about",
        result: "two alternate angles, equal to a and b",
      },
      { step: "Chain the steps", result: "$a + b + c = 180°$ (angles on a straight line)" },
    ],
    answer: "Yes: every step uses a known fact, so it works for every triangle",
  },
  nonExample: {
    text: "Measuring ten triangles and finding 180° each time.",
    why: "That shows it for ten triangles, not all of them. A proof works for every case.",
  },
  hinge: {
    prompt: "Which is a proof that a triangle's angles make 180°?",
    options: [
      { text: "Measuring lots of triangles", means: "Examples aren't a proof." },
      {
        text: "A chain of angle facts that works for any triangle",
        correct: true,
        means: "Each step uses a known fact.",
      },
      { text: "Saying they always add to 180°", means: "That assumes what we want to prove." },
    ],
  },
  faded: [
    {
      problem: "Parallel lines, one angle 65°. Find x (alternate) and y (next to x).",
      steps: [
        { step: "x", result: "65°", reason: "alternate angles are equal" },
        { step: "y", result: "115°", reason: "angles on a straight line add up to 180°" },
      ],
      answer: "$x = 65°$, $y = 115°$",
    },
    {
      problem: "Parallel lines, one angle 70°. Find p (alternate) and q (co-interior).",
      steps: [
        { step: "p", result: "70°", reason: "alternate angles are equal" },
        { step: "q", result: "110°", reason: "co-interior angles add up to 180°" },
      ],
      answer: "$p = 70°$, $q = 110°$",
    },
    {
      problem:
        "Prove that a triangle's exterior angle equals the two opposite interior angles, a and b.",
      steps: [
        {
          step: "The third angle",
          result: "$c = 180 - a - b$",
          reason: "angles in a triangle add up to 180°",
        },
        {
          step: "The exterior angle",
          result: "$180 - c$",
          reason: "angles on a straight line add up to 180°",
        },
        { step: "Simplify", result: "$180 - (180 - a - b) = a + b$" },
      ],
      answer: "The exterior angle is $a + b$",
    },
  ],
  youDo: {
    problem: "Prove that a quadrilateral's angles add up to 360°.",
    steps: [
      {
        step: "Find an angle fact you know",
        result: "split it with a diagonal into two triangles",
      },
      {
        step: "Write the step and its reason",
        result: "each makes 180°",
        reason: "angles in a triangle add up to 180°",
      },
      { step: "Chain the steps", result: "$180 + 180 = 360°$" },
    ],
    answer: "Two triangles: 360°, for every quadrilateral",
  },
  change: [
    {
      prompt: "Three triangles each make 180°. A proof?",
      answer: "No: only those three",
      vary: (r) => {
        const n = r.int(2, 9);
        const w = WORDS[n] ?? "";
        return {
          prompt: `${w} triangles each make 180°. A proof?`,
          answer: `No: only those ${w.toLowerCase()}`,
        };
      },
    },
    {
      prompt: "Ten triangles each make 180°. A proof?",
      changed: "More examples.",
      answer: "No: still only ten",
    },
    {
      prompt: "Angle facts show it for any triangle. A proof?",
      changed: "A general argument.",
      answer: "Yes",
    },
    {
      prompt: "One triangle doesn't make 180°. What would that show?",
      changed: "A counter-example.",
      answer: "The claim is false",
    },
    {
      prompt: "Co-interior angles: one is 75°. The other?",
      changed: "A different fact.",
      answer: "105°",
      vary: (r) => {
        const a = r.int(20, 160);
        if (a === 90) reject();
        return { prompt: `Co-interior angles: one is ${a}°. The other?`, answer: `${180 - a}°` };
      },
    },
  ],
  unknown: [
    { prompt: "Which fact proves two Z angles equal?", answer: "Alternate angles are equal" },
    {
      prompt: "An exterior angle is 120°; one opposite interior is 50°. The other?",
      answer: "70°",
      vary: (r) => {
        const e = r.int(60, 170);
        const a = r.int(10, e - 10);
        return {
          prompt: `An exterior angle is ${e}°; one opposite interior is ${a}°. The other?`,
          answer: `${e - a}°`,
        };
      },
    },
    {
      prompt: "Prove a pentagon's angles add to 540°.",
      answer: "Three triangles: $3 \\times 180$",
      vary: (r) => {
        const [name, n] = r.pick([
          ["a quadrilateral's", 4],
          ["a pentagon's", 5],
          ["a hexagon's", 6],
          ["a heptagon's", 7],
          ["an octagon's", 8],
          ["a nonagon's", 9],
          ["a decagon's", 10],
        ] as const);
        return {
          prompt: `Prove ${name} angles add to ${(n - 2) * 180}°.`,
          answer: `${WORDS[n - 2] ?? ""} triangles: $${n - 2} \\times 180$`,
        };
      },
    },
    { prompt: "What does a proof need at every step?", answer: "A known fact as its reason" },
  ],
  contexts: [
    {
      problem:
        "A roof truss is a triangle. Its exterior angle at the eaves is 145°; the top is 110°. Find the other base angle.",
      steps: [
        { step: "Exterior = opposite interiors", result: "$145 = 110 + x$" },
        { step: "Solve", result: "$x = 35°$" },
      ],
      answer: "35°",
    },
    {
      problem: "A tiler says any quadrilateral tile's angles make 360°. How can she prove it?",
      steps: [
        { step: "Draw a diagonal", result: "two triangles" },
        { step: "Each is 180°", result: "360° in all" },
      ],
      answer: "Split it into two triangles: $2 \\times 180°$",
    },
  ],
  exit: [
    { prompt: "Alternate angles are…", answer: "Equal" },
    { prompt: "Co-interior angles: one is 75°. The other?", answer: "105°" },
    {
      prompt: "A hexagonal table top: prove its angles make 720°.",
      answer: "Four triangles: $4 \\times 180°$",
    },
  ],
};

export const y9SimilarityPlans: TeachPlan[] = [
  surfaceArea,
  cylinder,
  similarShapes,
  enlargement,
  proof,
];
