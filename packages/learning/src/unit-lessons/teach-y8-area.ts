// Teacher plans for Year 8, Circles and area: the circumference, the area of a circle, and
// shapes made of pieces. See teach-plan.ts for the stages.
import type { TeachPlan } from "./teach-plan.ts";
import { round, fixed, range, reject, draw, an, An } from "./vary.ts";

const circumference: TeachPlan = {
  lesson: "y8-area/circumference",
  preflight: [
    {
      prompt: "A circle's radius is 4 cm. What is its diameter?",
      answer: "8 cm",
      reteach: "The diameter goes right across, through the centre: two radii, $2 \\times 4$.",
    },
    {
      prompt: "Round 31.416 to 1 decimal place.",
      answer: "$31.4$",
      reteach: "Look at the next digit, 1: less than 5, so keep 31.4.",
    },
    {
      prompt: "Work out $3 \\times 12$.",
      answer: "$36$",
      reteach: "Three twelves: count 12, 24, 36.",
    },
  ],
  problem: {
    title: "The bike wheel",
    context: "A bike wheel is 60 cm across.",
    find: "How far the bike goes in one turn of the wheel.",
    steps: [
      { step: "Find the diameter", result: "$d = 60$ cm" },
      { step: "Times by π", result: "$C = \\pi \\times 60 = 188.49…$" },
      { step: "Round as asked, and give the units", result: "188 cm" },
    ],
    answer: "About 188 cm: nearly 2 m a turn",
  },
  nonExample: {
    text: "Find the perimeter of a 10 cm square.",
    why: "A square has straight sides: add them, $4 \\times 10 = 40$ cm. π is only for circles.",
  },
  hinge: {
    prompt: "A circle has radius 5 cm. Its circumference, to 1 d.p., is…",
    options: [
      { text: "15.7 cm", means: "Used the radius as the diameter." },
      { text: "78.5 cm", means: "Found the area, $\\pi r^2$." },
      { text: "31.4 cm", correct: true, means: "$\\pi \\times 10$." },
    ],
  },
  faded: [
    {
      problem: "A circle has diameter 10 cm. Find its circumference, to 1 d.p.",
      steps: [
        { step: "Times by π", result: "$\\pi \\times 10$" },
        { step: "Round", result: "31.4 cm" },
      ],
      answer: "31.4 cm",
    },
    {
      problem: "A circle has radius 3 cm. Find its circumference, to 1 d.p.",
      steps: [
        { step: "The diameter", result: "6 cm" },
        { step: "Times by π", result: "$\\pi \\times 6 = 18.84…$" },
        { step: "Round", result: "18.8 cm" },
      ],
      answer: "18.8 cm",
    },
    {
      problem: "A semicircle has diameter 10 cm. Find its curved edge, to 1 d.p.",
      steps: [
        { step: "The whole circle's circumference", result: "$\\pi \\times 10 = 31.41…$" },
        { step: "Half of it", result: "15.70…" },
        { step: "Round", result: "15.7 cm" },
      ],
      answer: "15.7 cm",
    },
  ],
  youDo: {
    problem: "A plate has radius 12 cm. Find its circumference, to 1 d.p.",
    steps: [
      { step: "Find the diameter. Given the radius? Double it", result: "24 cm" },
      { step: "Times by π", result: "$\\pi \\times 24 = 75.39…$" },
      { step: "Round as asked, and give the units", result: "75.4 cm" },
    ],
    answer: "75.4 cm",
  },
  change: [
    {
      prompt: "Diameter 10 cm. Circumference, to 1 d.p.?",
      answer: "31.4 cm",
      vary: (r) => {
        const d = r.int(3, 30);
        return {
          prompt: `Diameter ${d} cm. Circumference, to 1 d.p.?`,
          answer: `${fixed(Math.PI * d, 1)} cm`,
        };
      },
    },
    {
      prompt: "Diameter 20 cm. Circumference?",
      changed: "The diameter doubles.",
      answer: "62.8 cm",
      vary: (r) => {
        const d = r.int(3, 30);
        return {
          prompt: `Diameter ${d} cm. Circumference?`,
          answer: `${fixed(Math.PI * d, 1)} cm`,
        };
      },
    },
    {
      prompt: "Radius 10 cm. Circumference?",
      changed: "The radius, not the diameter.",
      answer: "62.8 cm",
      vary: (r) => {
        const a = r.int(2, 20);
        return {
          prompt: `Radius ${a} cm. Circumference?`,
          answer: `${fixed(2 * Math.PI * a, 1)} cm`,
        };
      },
    },
    {
      prompt: "Diameter 10 cm. The curved edge of a semicircle?",
      changed: "Half a circle.",
      answer: "15.7 cm",
      vary: (r) => {
        const d = r.int(3, 30);
        return {
          prompt: `Diameter ${d} cm. The curved edge of a semicircle?`,
          answer: `${fixed((Math.PI * d) / 2, 1)} cm`,
        };
      },
    },
    {
      prompt: "Diameter 10 cm. The whole perimeter of a semicircle?",
      changed: "Add the straight edge.",
      answer: "25.7 cm",
      vary: (r) => {
        const d = r.int(3, 30);
        return {
          prompt: `Diameter ${d} cm. The whole perimeter of a semicircle?`,
          answer: `${fixed((Math.PI * d) / 2 + d, 1)} cm`,
        };
      },
    },
  ],
  unknown: [
    {
      prompt: "A circumference is 31.4 cm. About how long is the diameter?",
      answer: "10 cm",
      vary: (r) => {
        const d = r.int(2, 30);
        return {
          prompt: `A circumference is ${fixed(Math.PI * d, 1)} cm. About how long is the diameter?`,
          answer: `${d} cm`,
        };
      },
    },
    {
      prompt: "A circumference is $12\\pi$ cm. What is the radius?",
      answer: "6 cm",
      vary: (r) => {
        const a = r.int(2, 15);
        return {
          prompt: `A circumference is $${2 * a}\\pi$ cm. What is the radius?`,
          answer: `${a} cm`,
        };
      },
    },
    { prompt: "For every circle, circumference ÷ diameter is…", answer: "π, about 3.14" },
    {
      prompt: "A wheel goes 157 cm a turn. About what is its diameter?",
      answer: "50 cm",
      vary: (r) => {
        const d = r.pick([20, 25, 30, 35, 40, 45, 50, 55, 60, 70, 80, 90]);
        return {
          prompt: `A wheel goes ${round(Math.PI * d)} cm a turn. About what is its diameter?`,
          answer: `${d} cm`,
        };
      },
    },
  ],
  contexts: [
    {
      problem: "A round pond is 4 m across. How long is the fence round it, to 1 d.p.?",
      steps: [
        { step: "Times by π", result: "$\\pi \\times 4 = 12.56…$" },
        { step: "Round", result: "12.6 m" },
      ],
      answer: "12.6 m",
    },
    {
      problem: "A wheel has diameter 50 cm. How far does it roll in 10 turns, to the nearest cm?",
      steps: [
        { step: "One turn", result: "$\\pi \\times 50 = 157.07…$" },
        { step: "Ten turns", result: "1570.7…, so 1571 cm" },
      ],
      answer: "1571 cm",
    },
  ],
  exit: [
    { prompt: "Diameter 5 cm. Circumference, to 1 d.p.?", answer: "15.7 cm" },
    { prompt: "A circumference is $20\\pi$ cm. What is the diameter?", answer: "20 cm" },
    {
      prompt: "A round table has radius 0.6 m. How much trim goes round it, to 1 d.p.?",
      answer: "3.8 m",
    },
  ],
};

const circleArea: TeachPlan = {
  lesson: "y8-area/circle-area",
  preflight: [
    {
      prompt: "Work out $5^2$.",
      answer: "$25$",
      reteach: "5 squared is $5 \\times 5$, not $5 \\times 2$.",
    },
    {
      prompt: "A circle's diameter is 10 cm. What is its radius?",
      answer: "5 cm",
      reteach: "The radius is half the diameter: centre to edge.",
    },
    {
      prompt: "Find the area of a 6 cm by 3 cm rectangle.",
      answer: "18 cm²",
      reteach: "Area is length times width: $6 \\times 3$. Units squared.",
    },
  ],
  problem: {
    title: "The round rug",
    context: "A round rug has a radius of 1.5 m.",
    find: "How much floor it covers.",
    steps: [
      { step: "Find the radius", result: "$r = 1.5$ m" },
      { step: "Square the radius", result: "$1.5^2 = 2.25$" },
      { step: "Times by π", result: "$\\pi \\times 2.25 = 7.068…$" },
      { step: "Give the units squared, and round", result: "7.1 m²" },
    ],
    answer: "7.1 m²",
  },
  nonExample: {
    text: "How much ribbon goes round the rug?",
    why: "That's the distance round: the circumference, $\\pi d$. Area is the space inside.",
  },
  hinge: {
    prompt: "A circle has radius 6 cm. Its area, to 1 d.p., is…",
    options: [
      { text: "37.7 cm²", means: "Found the circumference." },
      { text: "355.3 cm²", means: "Squared $\\pi \\times 6$: only r is squared." },
      { text: "113.1 cm²", correct: true, means: "$\\pi \\times 36$." },
      { text: "452.4 cm²", means: "Squared the diameter, 12." },
    ],
  },
  faded: [
    {
      problem: "Radius 5 cm. Find the area, to 1 d.p.",
      steps: [
        { step: "Square the radius", result: "25" },
        { step: "Times by π, with units", result: "78.5 cm²" },
      ],
      answer: "78.5 cm²",
    },
    {
      problem: "Radius 3 cm. Find the area, to 1 d.p.",
      steps: [
        { step: "Square the radius", result: "9" },
        { step: "Times by π, with units", result: "28.3 cm²" },
      ],
      answer: "28.3 cm²",
    },
    {
      problem: "Diameter 12 cm. Find the area, to 1 d.p.",
      steps: [
        { step: "The radius", result: "6 cm" },
        { step: "Square it", result: "36" },
        { step: "Times by π, with units", result: "113.1 cm²" },
      ],
      answer: "113.1 cm²",
    },
  ],
  youDo: {
    problem: "A pizza has diameter 30 cm. Find its area, to the nearest cm².",
    steps: [
      { step: "Find the radius. Given the diameter? Halve it", result: "15 cm" },
      { step: "Square the radius", result: "225" },
      { step: "Times by π", result: "706.85…" },
      { step: "Give the units squared, and round", result: "707 cm²" },
    ],
    answer: "707 cm²",
  },
  change: [
    {
      prompt: "Radius 3 cm. Area, to 1 d.p.?",
      answer: "28.3 cm²",
      vary: (r) => {
        const a = r.int(2, 12);
        return {
          prompt: `Radius ${a} cm. Area, to 1 d.p.?`,
          answer: `${fixed(Math.PI * a * a, 1)} cm²`,
        };
      },
    },
    {
      prompt: "Diameter 6 cm. Area?",
      changed: "The diameter is given.",
      answer: "28.3 cm²",
      vary: (r) => {
        const a = r.int(2, 10);
        return {
          prompt: `Diameter ${2 * a} cm. Area?`,
          answer: `${fixed(Math.PI * a * a, 1)} cm²`,
        };
      },
    },
    {
      prompt: "Radius 6 cm. Area?",
      changed: "The radius doubles.",
      answer: "113.1 cm²",
      vary: (r) => {
        const a = r.int(2, 12);
        return { prompt: `Radius ${a} cm. Area?`, answer: `${fixed(Math.PI * a * a, 1)} cm²` };
      },
    },
    {
      prompt: "Radius 3 cm. The area of a semicircle?",
      changed: "Half a circle.",
      answer: "14.1 cm²",
      vary: (r) => {
        const a = r.int(2, 12);
        return {
          prompt: `Radius ${a} cm. The area of a semicircle?`,
          answer: `${fixed((Math.PI * a * a) / 2, 1)} cm²`,
        };
      },
    },
    {
      prompt: "Radius 7 cm. Area in terms of π?",
      changed: "Exact, with π.",
      answer: "$49\\pi$ cm²",
      vary: (r) => {
        const a = r.int(2, 12);
        return { prompt: `Radius ${a} cm. Area in terms of π?`, answer: `$${a * a}\\pi$ cm²` };
      },
    },
  ],
  unknown: [
    {
      prompt: "A circle's area is $25\\pi$ cm². What is its radius?",
      answer: "5 cm",
      vary: (r) => {
        const a = r.int(2, 12);
        return {
          prompt: `A circle's area is $${a * a}\\pi$ cm². What is its radius?`,
          answer: `${a} cm`,
        };
      },
    },
    {
      prompt: "A circle's area is $16\\pi$ cm². What is its diameter?",
      answer: "8 cm",
      vary: (r) => {
        const a = r.int(2, 12);
        return {
          prompt: `A circle's area is $${a * a}\\pi$ cm². What is its diameter?`,
          answer: `${2 * a} cm`,
        };
      },
    },
    {
      prompt: "The radius doubles. What happens to the area?",
      answer: "It is 4 times as big",
      vary: (r) => {
        const [words, k] = r.pick([
          ["trebles", 3],
          ["is 4 times as long", 4],
          ["is 5 times as long", 5],
          ["is 6 times as long", 6],
          ["is 10 times as long", 10],
          ["halves", 0.5],
        ] as const);
        return {
          prompt: `The radius ${words}. What happens to the area?`,
          answer: k < 1 ? "It is a quarter as big" : `It is ${k * k} times as big`,
        };
      },
    },
    {
      prompt: "A circle's area is about 314 cm². About what is its radius?",
      answer: "10 cm",
      vary: (r) => {
        const a = r.int(2, 20);
        return {
          prompt: `A circle's area is about ${round(Math.PI * a * a)} cm². About what is its radius?`,
          answer: `${a} cm`,
        };
      },
    },
  ],
  contexts: [
    {
      problem: "A round lawn has radius 4 m. Seed covers 10 m² a box. How many boxes?",
      steps: [
        { step: "The area", result: "$\\pi \\times 16 = 50.3$ m²" },
        { step: "Boxes", result: "$50.3 \\div 10 = 5.03$, so 6 boxes" },
      ],
      answer: "6 boxes",
    },
    {
      problem:
        "A 10-inch pizza and a 12-inch pizza (diameters). How much more pizza is the 12-inch, to the nearest square inch?",
      steps: [
        { step: "The areas", result: "$\\pi \\times 25 = 78.5$ and $\\pi \\times 36 = 113.1$" },
        { step: "The difference", result: "34.6" },
      ],
      answer: "About 35 square inches more",
    },
  ],
  exit: [
    { prompt: "Radius 10 cm. Area, to 1 d.p.?", answer: "314.2 cm²" },
    { prompt: "A circle's area is $4\\pi$ cm². What is its radius?", answer: "2 cm" },
    { prompt: "A round table top has diameter 1 m. Its area, to 2 d.p.?", answer: "0.79 m²" },
  ],
};

const composite: TeachPlan = {
  lesson: "y8-area/composite",
  preflight: [
    {
      prompt: "Find the area of a 6 cm by 4 cm rectangle.",
      answer: "24 cm²",
      reteach: "Length times width: $6 \\times 4 = 24$.",
    },
    {
      prompt: "Work out $\\pi \\times 2^2$, to 1 d.p.",
      answer: "$12.6$",
      reteach: "Square first: $2^2 = 4$, then $\\pi \\times 4 = 12.57$.",
    },
    {
      prompt: "A rectangle is 10 cm wide. A 4 cm piece is cut off its width. What's left?",
      answer: "6 cm",
      reteach: "Take the part away from the whole: $10 - 4$.",
    },
  ],
  problem: {
    title: "The lawn",
    context:
      "A lawn is a 10 m by 4 m rectangle with a semicircle on one end. Grass seed is sold by the m².",
    find: "The area of the lawn.",
    steps: [
      { step: "Split the shape", result: "a rectangle and a semicircle" },
      { step: "Find any missing sides", result: "the semicircle's radius is 2 m" },
      { step: "The rectangle", result: "$10 \\times 4 = 40$ m²" },
      { step: "The semicircle", result: "$\\frac12 \\times \\pi \\times 2^2 = 6.3$ m²" },
      { step: "Add", result: "46.3 m²" },
    ],
    answer: "46.3 m²",
  },
  nonExample: {
    text: "Find the area of a plain 8 cm by 5 cm rectangle.",
    why: "It's one shape already: $8 \\times 5 = 40$ cm². Nothing to split.",
  },
  hinge: {
    prompt:
      "A 10 m by 4 m rectangle has a semicircle on one 4 m end. Its perimeter, to 1 d.p., is…",
    options: [
      { text: "36.6 m", means: "Used a whole circle's circumference for the end." },
      { text: "34.3 m", means: "Counted the joined 4 m edge too." },
      { text: "30.3 m", correct: true, means: "$10 + 10 + 4$ plus half of $\\pi \\times 4$." },
    ],
  },
  faded: [
    {
      problem:
        "An L-shape: an 8 cm by 3 cm rectangle with a 3 cm by 4 cm one on top. Find its area.",
      steps: [
        { step: "Each part", result: "24 and 12" },
        { step: "Add", result: "36 cm²" },
      ],
      answer: "36 cm²",
    },
    {
      problem: "A 10 cm by 8 cm card with a 3 cm by 3 cm hole. Find the area left.",
      steps: [
        { step: "Each part", result: "80 and 9" },
        { step: "Take the hole away", result: "71 cm²" },
      ],
      answer: "71 cm²",
    },
    {
      problem:
        "A 6 cm square with a semicircle of diameter 6 cm on one side. Find its area, to 1 d.p.",
      steps: [
        { step: "The square", result: "36" },
        { step: "The semicircle", result: "$\\frac12 \\times \\pi \\times 9 = 14.1$" },
        { step: "Add", result: "50.1 cm²" },
      ],
      answer: "50.1 cm²",
    },
  ],
  youDo: {
    problem: "A room is an L: a 7 m by 4 m part and a 3 m by 2 m part. Find its floor area.",
    steps: [
      { step: "Split the shape into rectangles", result: "7 by 4 and 3 by 2" },
      { step: "Find each area", result: "28 and 6" },
      { step: "Add", result: "34 m²" },
    ],
    answer: "34 m²",
  },
  change: [
    {
      prompt: "An 8 by 3 rectangle and a 3 by 4 rectangle joined. Area?",
      answer: "36 cm²",
      vary: (r) => {
        const [a, b, c, d] = [r.int(4, 12), r.int(2, 6), r.int(2, 6), r.int(2, 8)];
        return {
          prompt: `${An(a)} ${a} by ${b} rectangle and ${an(c)} ${c} by ${d} rectangle joined. Area?`,
          answer: `${a * b + c * d} cm²`,
        };
      },
    },
    {
      prompt: "The same, but the 3 by 4 is cut out of an 8 by 7.",
      changed: "A hole, not an extra.",
      answer: "44 cm²",
      vary: (r) => {
        const [a, b] = [r.int(6, 12), r.int(5, 10)];
        const [c, d] = [r.int(2, a - 2), r.int(2, b - 2)];
        return {
          prompt: `The same, but the ${c} by ${d} is cut out of ${an(a)} ${a} by ${b}.`,
          answer: `${a * b - c * d} cm²`,
        };
      },
    },
    {
      prompt: "A 10 by 4 rectangle with a semicircle on the 4 cm end. Area?",
      changed: "A curved piece.",
      answer: "46.3 cm²",
      vary: (r) => {
        const a = r.int(6, 15);
        const b = r.pick([2, 4, 6, 8]);
        return {
          prompt: `${An(a)} ${a} by ${b} rectangle with a semicircle on the ${b} cm end. Area?`,
          answer: `${fixed(a * b + (Math.PI * (b / 2) ** 2) / 2, 1)} cm²`,
        };
      },
    },
    {
      prompt: "The same, with a semicircle cut out instead.",
      changed: "Take it away.",
      answer: "33.7 cm²",
      vary: (r) => {
        const a = r.int(6, 15);
        const b = r.pick([2, 4, 6, 8]);
        return {
          prompt: `${An(a)} ${a} by ${b} rectangle with a semicircle cut out of the ${b} cm end. Area?`,
          answer: `${fixed(a * b - (Math.PI * (b / 2) ** 2) / 2, 1)} cm²`,
        };
      },
    },
    {
      prompt: "A 6 by 4 rectangle with a triangle (base 6, height 3) on top. Area?",
      changed: "A triangle.",
      answer: "33 cm²",
      vary: (r) => {
        const [a, b, h] = [r.int(3, 12), r.int(2, 8), r.int(2, 8)];
        if ((a * h) % 2) reject();
        return {
          prompt: `${An(a)} ${a} by ${b} rectangle with a triangle (base ${a}, height ${h}) on top. Area?`,
          answer: `${a * b + (a * h) / 2} cm²`,
        };
      },
    },
  ],
  unknown: [
    {
      prompt: "An L-shape has area 36 cm². One part is 8 by 3. The other is 3 wide. How tall?",
      answer: "4 cm",
      vary: (r) => {
        const [a, b, c, h] = [r.int(5, 12), r.int(2, 5), r.int(2, 5), r.int(2, 9)];
        return {
          prompt: `An L-shape has area ${a * b + c * h} cm². One part is ${a} by ${b}. The other is ${c} wide. How tall?`,
          answer: `${h} cm`,
        };
      },
    },
    {
      prompt: "A 10 by 8 card has a square hole. 71 cm² is left. How wide is the hole?",
      answer: "3 cm",
      vary: (r) => {
        const [a, b] = [r.int(6, 15), r.int(5, 12)];
        const s = r.int(2, Math.min(a, b) - 2);
        return {
          prompt: `${An(a)} ${a} by ${b} card has a square hole. ${a * b - s * s} cm² is left. How wide is the hole?`,
          answer: `${s} cm`,
        };
      },
    },
    {
      prompt: "A shape is a square of side s plus a 2 by 3 rectangle. Its area?",
      answer: "$s^2 + 6$",
      vary: (r) => {
        const [a, b] = draw(r, range(2, 9), 2);
        return {
          prompt: `A shape is a square of side s plus ${an(a)} ${a} by ${b} rectangle. Its area?`,
          answer: `$s^2 + ${a * b}$`,
        };
      },
    },
    { prompt: "Split an L-shape two ways. Do you get the same area?", answer: "Yes" },
  ],
  contexts: [
    {
      problem:
        "A garden is a 12 m by 8 m rectangle with a 3 m by 2 m shed on it. How much lawn is there?",
      steps: [
        { step: "Each part", result: "96 and 6" },
        { step: "Take the shed away", result: "90 m²" },
      ],
      answer: "90 m²",
    },
    {
      problem:
        "A window is a 1 m by 1.5 m rectangle with a semicircle of diameter 1 m on top. Its area, to 2 d.p.?",
      steps: [
        { step: "The rectangle", result: "1.5 m²" },
        { step: "The semicircle", result: "$\\frac12 \\times \\pi \\times 0.25 = 0.39$ m²" },
      ],
      answer: "1.89 m²",
    },
  ],
  exit: [
    { prompt: "An L-shape: 6 by 3 and 2 by 5 joined. Find its area.", answer: "28 cm²" },
    { prompt: "A 10 by 10 tile with a 3 by 3 hole. Find the area left.", answer: "91 cm²" },
    {
      prompt: "A path is an 8 m by 5 m rectangle with a 2 m square cut from one corner. Its area?",
      answer: "36 m²",
    },
  ],
};

export const y8AreaPlans: TeachPlan[] = [circumference, circleArea, composite];
