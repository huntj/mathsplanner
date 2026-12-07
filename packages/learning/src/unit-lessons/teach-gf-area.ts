// Teacher plans for GCSE Foundation, Area and volume: triangles, parallelograms and trapezia,
// prisms and cylinders. Each opens with the pupil lesson's real-world problem.
import type { TeachPlan } from "./teach-plan.ts";
import { tn, range, reject, draw } from "./vary.ts";
import { PRISM } from "./y8-shapes.ts";

const area: TeachPlan = {
  lesson: "gf-area/area",
  preflight: [
    {
      prompt: "The area of a 6 by 4 rectangle?",
      answer: "24",
      reteach: "Rows times columns: 6 rows of 4 squares.",
    },
    { prompt: "Half of 24?", answer: "12", reteach: "Share 24 into two equal parts." },
    {
      prompt: "The area of a triangle is…",
      answer: "$\\frac12 \\times$ base × height",
      reteach: "A triangle is half of a rectangle round it.",
    },
  ],
  problem: {
    title: "The flower bed",
    context:
      "A trapezium flower bed has parallel sides of 10 m and 6 m, 4 m apart. A bag of compost covers 5 m².",
    find: "How many bags you need.",
    steps: [
      { step: "Pick the formula", result: "trapezium: $\\frac12(a + b)h$" },
      { step: "Work it out", result: "$\\frac12(10 + 6) \\times 4 = 32$ m²" },
      { step: "Bags", result: "$32 \\div 5 = 6.4$: round up" },
    ],
    answer: "7 bags",
  },
  nonExample: {
    text: "A rectangle 8 m by 4 m.",
    why: "Length × width, no half: a rectangle has no slant to worry about.",
  },
  hinge: {
    prompt: "A trapezium: parallel sides 8 and 4, height 3. Its area is…",
    options: [
      { text: "36", means: "Forgot the half." },
      { text: "18", correct: true, means: "$\\frac12 \\times 12 \\times 3$." },
      { text: "96", means: "Multiplied all three." },
    ],
  },
  faded: [
    {
      problem: "Triangle, base 10, height 6.",
      steps: [
        { step: "Formula", result: "$\\frac12 bh$" },
        { step: "So", result: "30" },
      ],
      answer: "30",
    },
    {
      problem: "Parallelogram, base 7, height 4.",
      steps: [
        { step: "Formula", result: "$bh$" },
        { step: "So", result: "28" },
      ],
      answer: "28",
    },
    {
      problem: "Trapezium, sides 4 and 6, height 5.",
      steps: [
        { step: "Add the sides", result: "10" },
        { step: "Halve", result: "5" },
        { step: "× height", result: "25" },
      ],
      answer: "25",
    },
  ],
  youDo: {
    problem: "A parallelogram is 9 cm along the base, 5 cm on the slant and 4 cm high. Its area?",
    steps: [
      { step: "Pick the formula", result: "parallelogram: $bh$" },
      { step: "Use the perpendicular height", result: "4, not the 5 cm slant" },
      { step: "Work it out; units squared", result: "36 cm²" },
    ],
    answer: "36 cm²",
  },
  change: [
    {
      prompt: "Triangle, base 10, height 6?",
      answer: "30",
      vary: (r) => {
        const [b, h] = [r.int(2, 15), r.int(2, 12)];
        if ((b * h) % 2) reject();
        return { prompt: `Triangle, base ${b}, height ${h}?`, answer: `${(b * h) / 2}` };
      },
    },
    {
      prompt: "Parallelogram, base 10, height 6?",
      changed: "Parallelogram.",
      answer: "60",
      vary: (r) => {
        const [b, h] = [r.int(2, 15), r.int(2, 12)];
        return { prompt: `Parallelogram, base ${b}, height ${h}?`, answer: `${b * h}` };
      },
    },
    {
      prompt: "Trapezium, 10 and 2, height 6?",
      changed: "Trapezium.",
      answer: "36",
      vary: (r) => {
        const [[a, b], h] = [draw(r, range(2, 15), 2, (p, q) => p > q), r.int(2, 12)];
        if (((a + b) * h) % 2) reject();
        return { prompt: `Trapezium, ${a} and ${b}, height ${h}?`, answer: `${((a + b) * h) / 2}` };
      },
    },
    {
      prompt: "Triangle, base 5, height 6?",
      changed: "Half the base.",
      answer: "15",
      vary: (r) => {
        const [b, h] = [r.int(2, 15), r.int(2, 12)];
        if ((b * h) % 2) reject();
        return { prompt: `Triangle, base ${b}, height ${h}?`, answer: `${(b * h) / 2}` };
      },
    },
    {
      prompt: "Trapezium, 10 and 4, height 6?",
      changed: "Bigger top.",
      answer: "42",
      vary: (r) => {
        const [[a, b], h] = [draw(r, range(2, 15), 2, (p, q) => p > q), r.int(2, 12)];
        if (((a + b) * h) % 2) reject();
        return { prompt: `Trapezium, ${a} and ${b}, height ${h}?`, answer: `${((a + b) * h) / 2}` };
      },
    },
  ],
  unknown: [
    {
      prompt: "A triangle has area 24 and base 8. Height?",
      answer: "6",
      vary: (r) => {
        const [b, h] = [r.int(2, 15), r.int(2, 12)];
        if ((b * h) % 2) reject();
        return {
          prompt: `A triangle has area ${(b * h) / 2} and base ${b}. Height?`,
          answer: `${h}`,
        };
      },
    },
    {
      prompt: "A parallelogram has area 35 and height 5. Base?",
      answer: "7",
      vary: (r) => {
        const [b, h] = [r.int(2, 15), r.int(2, 12)];
        return {
          prompt: `A parallelogram has area ${b * h} and height ${h}. Base?`,
          answer: `${b}`,
        };
      },
    },
    {
      prompt: "A trapezium: sides 3 and 7, area 20. Height?",
      answer: "4",
      vary: (r) => {
        const [[a, b], h] = [draw(r, range(2, 15), 2, (p, q) => p < q), r.int(2, 12)];
        if (((a + b) * h) % 2) reject();
        return {
          prompt: `A trapezium: sides ${a} and ${b}, area ${((a + b) * h) / 2}. Height?`,
          answer: `${h}`,
        };
      },
    },
    { prompt: "Which height do you use?", answer: "The perpendicular height" },
  ],
  contexts: [
    {
      problem: "A triangular sail has base 3 m and height 5 m. Its area?",
      steps: [
        { step: "Formula", result: "$\\frac12 \\times 3 \\times 5$" },
        { step: "So", result: "7.5" },
      ],
      answer: "7.5 m²",
    },
    {
      problem: "A trapezium lawn: sides 12 m and 8 m, 5 m apart. Seed covers 10 m² a box. Boxes?",
      steps: [
        { step: "Area", result: "50 m²" },
        { step: "Boxes", result: "5" },
      ],
      answer: "5 boxes",
    },
  ],
  exit: [
    { prompt: "Triangle, base 10, height 6", answer: "30" },
    { prompt: "Trapezium, 4 and 6, height 5", answer: "25" },
    { prompt: "A parallelogram tile: base 20 cm, height 15 cm. Its area?", answer: "300 cm²" },
  ],
};

const prisms: TeachPlan = {
  lesson: "gf-area/prisms",
  preflight: [
    {
      prompt: "Volume of a 5 by 2 by 2 cuboid?",
      answer: "20",
      reteach: "Length × width × height: $5 \\times 2 \\times 2$.",
    },
    {
      prompt: "Area of a triangle, base 4, height 3?",
      answer: "6",
      reteach: "Half of base times height: $\\frac12 \\times 12$.",
    },
    {
      prompt: "Volume units for cm?",
      answer: "cm³",
      reteach: "Three lengths multiplied: cubed units.",
    },
  ],
  problem: {
    title: "The chocolate bar",
    context:
      "A chocolate bar is a triangular prism. Its end has base 4 cm and height 3 cm, and it's 20 cm long.",
    find: "Its volume.",
    picture: PRISM,
    steps: [
      { step: "Find the cross-section", result: "the triangle end" },
      { step: "Work out its area", result: "$\\frac12 \\times 4 \\times 3 = 6$ cm²" },
      { step: "Multiply by the length", result: "$6 \\times 20 = 120$ cm³" },
    ],
    answer: "120 cm³",
  },
  nonExample: {
    text: "A square-based pyramid.",
    why: "It comes to a point: the cross-section doesn't repeat. Not a prism.",
  },
  hinge: {
    prompt: "A triangular prism: base 6, height 4, length 10. Volume?",
    options: [
      { text: "240 cm³", means: "Forgot the half for the triangle." },
      { text: "120 cm³", correct: true, means: "$12 \\times 10$." },
      { text: "20 cm³", means: "Added the lengths." },
    ],
  },
  faded: [
    {
      problem: "Cross-section 25 cm², length 8 cm.",
      steps: [
        { step: "Multiply", result: "$25 \\times 8$" },
        { step: "So", result: "200 cm³" },
      ],
      answer: "200 cm³",
    },
    {
      problem: "Triangle end: base 5, height 4. Length 10.",
      steps: [
        { step: "Cross-section", result: "10 cm²" },
        { step: "× length", result: "100 cm³" },
      ],
      answer: "100 cm³",
    },
    {
      problem: "Volume 90 cm³, length 9 cm. The cross-section?",
      steps: [
        { step: "Volume = area × length", result: "$90 = A \\times 9$" },
        { step: "Divide", result: "10" },
        { step: "Units", result: "10 cm²" },
      ],
      answer: "10 cm²",
    },
  ],
  youDo: {
    problem:
      "A trapezium-shaped trough: sides 30 cm and 50 cm, 20 cm deep, 100 cm long. Its volume?",
    steps: [
      { step: "Find the cross-section", result: "the trapezium" },
      { step: "Work out its area", result: "$\\frac12 \\times 80 \\times 20 = 800$ cm²" },
      { step: "Multiply by the length", result: "$80\\,000$ cm³" },
    ],
    answer: "80 000 cm³",
  },
  change: [
    {
      prompt: "Triangle 6 by 4, length 10?",
      answer: "120",
      vary: (r) => {
        const [b, h, l] = [r.int(2, 12), r.int(2, 12), r.int(2, 15)];
        if ((b * h) % 2) reject();
        return { prompt: `Triangle ${b} by ${h}, length ${l}?`, answer: `${(b * h * l) / 2}` };
      },
    },
    {
      prompt: "Length 5?",
      changed: "Shorter.",
      answer: "60",
      vary: (r) => {
        const [b, h, l] = [r.int(2, 12), r.int(2, 12), r.int(2, 15)];
        if ((b * h) % 2) reject();
        return { prompt: `Triangle ${b} by ${h}, length ${l}?`, answer: `${(b * h * l) / 2}` };
      },
    },
    {
      prompt: "Triangle 12 by 4, length 5?",
      changed: "Wider.",
      answer: "120",
      vary: (r) => {
        const [b, h, l] = [r.int(2, 12), r.int(2, 12), r.int(2, 15)];
        if ((b * h) % 2) reject();
        return { prompt: `Triangle ${b} by ${h}, length ${l}?`, answer: `${(b * h * l) / 2}` };
      },
    },
    {
      prompt: "Rectangle 6 by 4, length 5?",
      changed: "A cuboid.",
      answer: "120",
      vary: (r) => {
        const [a, b, l] = [r.int(2, 12), r.int(2, 12), r.int(2, 15)];
        return { prompt: `Rectangle ${a} by ${b}, length ${l}?`, answer: tn(a * b * l) };
      },
    },
    {
      prompt: "Rectangle 6 by 4, length 10?",
      changed: "Longer.",
      answer: "240",
      vary: (r) => {
        const [a, b, l] = [r.int(2, 12), r.int(2, 12), r.int(2, 15)];
        return { prompt: `Rectangle ${a} by ${b}, length ${l}?`, answer: tn(a * b * l) };
      },
    },
  ],
  unknown: [
    {
      prompt: "Volume 200, cross-section 25. Length?",
      answer: "8",
      vary: (r) => {
        const [a, l] = [r.int(5, 40), r.int(2, 15)];
        return { prompt: `Volume ${a * l}, cross-section ${a}. Length?`, answer: `${l}` };
      },
    },
    { prompt: "Does it matter which way the prism lies?", answer: "No" },
    { prompt: "A cube is a prism. Its cross-section?", answer: "A square" },
    {
      prompt: "Double the length: the volume?",
      answer: "Doubles",
      vary: (r) => {
        const [what, does] = r.pick([
          ["Double", "Doubles"],
          ["Treble", "Trebles"],
          ["Halve", "Halves"],
        ] as const);
        return { prompt: `${what} the length: the volume?`, answer: does };
      },
    },
  ],
  contexts: [
    {
      problem: "A tent is a triangular prism: end base 2 m, height 1.5 m, 3 m long. Its volume?",
      steps: [
        { step: "End", result: "1.5 m²" },
        { step: "× 3", result: "4.5" },
      ],
      answer: "4.5 m³",
    },
    {
      problem:
        "A step is an L-shaped prism with cross-section 0.3 m², 1.2 m wide. Concrete needed?",
      steps: [
        { step: "Multiply", result: "$0.3 \\times 1.2$" },
        { step: "So", result: "0.36" },
      ],
      answer: "0.36 m³",
    },
  ],
  exit: [
    { prompt: "Cross-section 25 cm², length 8 cm", answer: "200 cm³" },
    { prompt: "Volume 90, length 9. Cross-section?", answer: "10 cm²" },
    { prompt: "A ramp: triangle end base 2 m, height 0.5 m, 4 m wide. Volume?", answer: "2 m³" },
  ],
};

const cylinders: TeachPlan = {
  lesson: "gf-area/cylinders",
  preflight: [
    {
      prompt: "Area of a circle, radius 4, in terms of π?",
      answer: "$16\\pi$",
      reteach: "$\\pi r^2$: $4^2 = 16$.",
    },
    {
      prompt: "Work out $16 \\times 11$.",
      answer: "176",
      reteach: "$16 \\times 10 = 160$, plus 16 more.",
    },
    {
      prompt: "The radius of a circle with diameter 10?",
      answer: "5",
      reteach: "The radius is half the diameter.",
    },
  ],
  problem: {
    title: "The tin of soup",
    context: "A soup tin has a radius of 4 cm and a height of 11 cm.",
    find: "Whether it holds 500 cm³ of soup.",
    steps: [
      { step: "The radius", result: "4 cm" },
      { step: "Circle area: $\\pi r^2$", result: "$16\\pi$" },
      { step: "Multiply by the height", result: "$176\\pi \\approx 553$ cm³" },
    ],
    answer: "Yes: about 553 cm³",
  },
  nonExample: {
    text: "A cone 11 cm tall.",
    why: "It narrows to a point: the circle doesn't repeat. Not $\\pi r^2 h$.",
  },
  hinge: {
    prompt: "A cylinder: radius 5, height 3. Volume?",
    options: [
      { text: "$30\\pi$", means: "Did $5^2$ as $5 \\times 2$." },
      { text: "$75\\pi$", correct: true, means: "$25\\pi \\times 3$." },
      { text: "$15\\pi$", means: "Forgot to square." },
    ],
  },
  faded: [
    {
      problem: "Radius 2, height 10, in terms of π.",
      steps: [
        { step: "Circle", result: "$4\\pi$" },
        { step: "× height", result: "$40\\pi$" },
      ],
      answer: "$40\\pi$",
    },
    {
      problem: "Diameter 10, height 2, in terms of π.",
      steps: [
        { step: "Radius", result: "5" },
        { step: "Volume", result: "$25\\pi \\times 2 = 50\\pi$" },
      ],
      answer: "$50\\pi$",
    },
    {
      problem: "$V = 45\\pi$, $r = 3$. The height?",
      steps: [
        { step: "Circle", result: "$9\\pi$" },
        { step: "Divide", result: "$45\\pi \\div 9\\pi$" },
        { step: "So", result: "5" },
      ],
      answer: "5",
    },
  ],
  youDo: {
    problem: "A water tank: diameter 2 m, height 1.5 m. Its volume, to 1 d.p.?",
    steps: [
      { step: "Find the radius: halve the diameter", result: "1 m" },
      { step: "Circle area: $\\pi r^2$", result: "$\\pi$" },
      { step: "Multiply by the height", result: "$1.5\\pi \\approx 4.7$ m³" },
    ],
    answer: "4.7 m³",
  },
  change: [
    {
      prompt: "Radius 5, height 2?",
      answer: "$50\\pi$",
      vary: (r) => {
        const [rad, h] = [r.int(2, 10), r.int(2, 12)];
        return { prompt: `Radius ${rad}, height ${h}?`, answer: `$${rad * rad * h}\\pi$` };
      },
    },
    {
      prompt: "Radius 5, height 4?",
      changed: "Taller.",
      answer: "$100\\pi$",
      vary: (r) => {
        const [rad, h] = [r.int(2, 10), r.int(2, 12)];
        return { prompt: `Radius ${rad}, height ${h}?`, answer: `$${rad * rad * h}\\pi$` };
      },
    },
    {
      prompt: "Diameter 10, height 2?",
      changed: "Diameter.",
      answer: "$50\\pi$",
      vary: (r) => {
        const [rad, h] = [r.int(1, 10), r.int(2, 12)];
        return { prompt: `Diameter ${2 * rad}, height ${h}?`, answer: `$${rad * rad * h}\\pi$` };
      },
    },
    {
      prompt: "Radius 10, height 2?",
      changed: "Double radius.",
      answer: "$200\\pi$",
      vary: (r) => {
        const [rad, h] = [r.int(2, 10), r.int(2, 12)];
        return { prompt: `Radius ${rad}, height ${h}?`, answer: `$${rad * rad * h}\\pi$` };
      },
    },
    {
      prompt: "$V = 50\\pi$, $r = 5$. Height?",
      changed: "Backwards.",
      answer: "2",
      vary: (r) => {
        const [rad, h] = [r.int(2, 10), r.int(2, 12)];
        return { prompt: `$V = ${rad * rad * h}\\pi$, $r = ${rad}$. Height?`, answer: `${h}` };
      },
    },
  ],
  unknown: [
    {
      prompt: "Double the radius: the volume…",
      answer: "× 4",
      vary: (r) => {
        const [what, does] = r.pick([
          ["Double", "× 4"],
          ["Treble", "× 9"],
          ["Halve", "÷ 4"],
        ] as const);
        return { prompt: `${what} the radius: the volume…`, answer: does };
      },
    },
    {
      prompt: "Double the height: the volume…",
      answer: "× 2",
      vary: (r) => {
        const [what, does] = r.pick([
          ["Double", "× 2"],
          ["Treble", "× 3"],
          ["Halve", "÷ 2"],
        ] as const);
        return { prompt: `${what} the height: the volume…`, answer: does };
      },
    },
    {
      prompt: "$V = 36\\pi$, $h = 4$. Radius?",
      answer: "3",
      vary: (r) => {
        const [rad, h] = [r.int(2, 10), r.int(2, 12)];
        return { prompt: `$V = ${rad * rad * h}\\pi$, $h = ${h}$. Radius?`, answer: `${rad}` };
      },
    },
    {
      prompt: "1 litre is how many cm³?",
      answer: "1000",
      vary: (r) => {
        const n = r.int(2, 9);
        return { prompt: `${n} litres is how many cm³?`, answer: tn(1000 * n) };
      },
    },
  ],
  contexts: [
    {
      problem: "A mug: radius 4 cm, height 10 cm. Does it hold 0.5 litres?",
      steps: [
        { step: "Volume", result: "$160\\pi \\approx 503$ cm³" },
        { step: "Compare", result: "503 > 500" },
      ],
      answer: "Yes, just",
    },
    {
      problem: "A round cake tin: diameter 20 cm, depth 5 cm. Its volume to the nearest cm³?",
      steps: [
        { step: "Radius 10", result: "$100\\pi$" },
        { step: "× 5", result: "$500\\pi \\approx 1571$" },
      ],
      answer: "1571 cm³",
    },
  ],
  exit: [
    { prompt: "Radius 2, height 10, in terms of π", answer: "$40\\pi$" },
    { prompt: "$V = 45\\pi$, $r = 3$. Height?", answer: "5" },
    {
      prompt: "A paint tin: diameter 12 cm, height 10 cm. Its volume in terms of π?",
      answer: "$360\\pi$ cm³",
    },
  ],
};

export const gfAreaPlans: TeachPlan[] = [area, prisms, cylinders];
