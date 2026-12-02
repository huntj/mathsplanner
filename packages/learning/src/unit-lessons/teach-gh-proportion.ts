// Teacher plans for GCSE Higher, Proportion and rates of change: proportion equations, graphs of
// proportion, changing units in algebra, and rates of change on curves. Each opens with the pupil
// lesson's real-world problem.
import type { TeachPlan } from "./teach-plan.ts";

const equations: TeachPlan = {
  lesson: "gh-proportion/equations",
  preflight: [
    {
      prompt: "$y = kx$; $y = 12$ when $x = 3$. k?",
      answer: "4",
      reteach: "k is y over x: $12 \\div 3$.",
    },
    { prompt: "$20^2$", answer: "400", reteach: "$2^2 = 4$, then two zeros." },
    { prompt: "$6 \\div 400$", answer: "0.015", reteach: "$6 \\div 4 = 1.5$, then ÷ 100." },
  ],
  problem: {
    title: "Stopping distance",
    context:
      "A car's braking distance is proportional to the square of its speed. At 20 mph it is 6 m.",
    find: "The distance at 50 mph.",
    steps: [
      { step: "Write it with k", result: "$d = kv^2$" },
      { step: "Find k", result: "$6 = 400k$, $k = 0.015$" },
      { step: "Use it", result: "$0.015 \\times 2500 = 37.5$" },
    ],
    answer: "37.5 m",
  },
  nonExample: {
    text: "$d = 2v + 3$",
    why: "The + 3 means it isn't proportion.",
  },
  hinge: {
    prompt: "$y \\propto x^2$; $y = 20$ when $x = 2$. Then k is…",
    options: [
      { text: "10", means: "Didn't square the 2." },
      { text: "5", correct: true, means: "$20 = 4k$." },
      { text: "80", means: "Multiplied." },
    ],
  },
  faded: [
    {
      problem: "$y \\propto x$; $y = 15$ at $x = 5$. y at $x = 8$?",
      steps: [
        { step: "k", result: "3" },
        { step: "y", result: "24" },
      ],
      answer: "24",
    },
    {
      problem: "$y \\propto \\frac1x$; $y = 6$ at $x = 2$. y at $x = 4$?",
      steps: [
        { step: "k", result: "12" },
        { step: "y", result: "3" },
      ],
      answer: "3",
    },
    {
      problem: "$y \\propto x^3$; $y = 16$ at $x = 2$. y at $x = 3$?",
      steps: [
        { step: "$16 = 8k$", result: "$k = 2$" },
        { step: "$2 \\times 27$", result: "54" },
        { step: "So", result: "54" },
      ],
      answer: "54",
    },
  ],
  youDo: {
    problem:
      "Light intensity I is inversely proportional to the square of distance d. I = 36 at d = 2. Find I at d = 3.",
    steps: [
      { step: "Write it with k", result: "$I = \\frac{k}{d^2}$" },
      { step: "Find k", result: "$36 = \\frac{k}{4}$, $k = 144$" },
      { step: "Use it", result: "$\\frac{144}{9} = 16$" },
    ],
    answer: "16",
  },
  change: [
    { prompt: "$y = 20$ at $x = 2$; $x = 6$, $y \\propto x^2$?", answer: "180" },
    { prompt: "$y \\propto x$?", changed: "Direct.", answer: "60" },
    { prompt: "$y \\propto \\frac1x$?", changed: "Inverse.", answer: "$\\frac{20}{3}$" },
    { prompt: "$y \\propto x^3$?", changed: "Cube.", answer: "540" },
    {
      prompt: "$y \\propto \\sqrt{x}$, $y = 20$ at $x = 4$; $x = 9$?",
      changed: "Root.",
      answer: "30",
    },
  ],
  unknown: [
    { prompt: "$y \\propto x^2$: x triples, y ×", answer: "9" },
    { prompt: "$y \\propto \\frac{1}{x^2}$: x doubles, y ×", answer: "$\\frac14$" },
    { prompt: "$y = kx^2$, $y = 50$ at $x = 5$. k?", answer: "2" },
    { prompt: "$y \\propto x^3$: y × 8 means x ×", answer: "2" },
  ],
  contexts: [
    {
      problem: "A sphere's mass ∝ its radius cubed. r = 2 cm: 40 g. r = 3 cm?",
      steps: [
        { step: "k", result: "5" },
        { step: "$5 \\times 27$", result: "135 g" },
      ],
      answer: "135 g",
    },
    {
      problem: "Time to fill a pool ∝ 1 ÷ number of hoses. 3 hoses: 8 h. 4 hoses?",
      steps: [
        { step: "k", result: "24" },
        { step: "÷ 4", result: "6 h" },
      ],
      answer: "6 hours",
    },
  ],
  exit: [
    { prompt: "$y \\propto x$; $y = 15$ at $x = 5$. y at $x = 8$?", answer: "24" },
    { prompt: "$y \\propto x^2$: x triples, y ×", answer: "9" },
    { prompt: "Fall distance ∝ time squared: 20 m in 2 s. In 3 s?", answer: "45 m" },
  ],
};

const graphs: TeachPlan = {
  lesson: "gh-proportion/graphs",
  preflight: [
    {
      prompt: "$y = 1.5x$ is…",
      answer: "A straight line through the origin",
      reteach: "y = kx: no constant term.",
    },
    { prompt: "$y = \\frac4x$ when $x = 2$?", answer: "2", reteach: "Swap x for 2: $4 \\div 2$." },
    {
      prompt: "x: 1, 2, 4; y: 8, 4, 2. xy?",
      answer: "8 each time",
      reteach: "$1 \\times 8$, $2 \\times 4$, $4 \\times 2$.",
    },
  ],
  problem: {
    title: "More painters",
    context:
      "The more painters help, the less time a wall takes. The graph of time against painters falls.",
    find: "What kind of proportion it is.",
    steps: [
      { step: "Straight through (0, 0)?", result: "no" },
      { step: "Falling, never touching the axes?", result: "yes" },
      { step: "So", result: "$t \\propto \\frac1p$" },
    ],
    answer: "Inverse: $t \\propto \\frac1p$",
  },
  nonExample: {
    text: "A straight line falling from (0, 10) to (5, 0).",
    why: "It reaches the axis: linear, not inverse proportion.",
  },
  hinge: {
    prompt: "$y = \\frac6x$: as x increases, y decreases. Its graph is…",
    options: [
      { text: "A straight line sloping down", means: "The product is constant, not the change." },
      { text: "A curve that never touches the axes", correct: true, means: "Inverse proportion." },
      { text: "A ∪ curve", means: "That's $y = x^2$." },
    ],
  },
  faded: [
    {
      problem: "A direct proportion graph passes through…",
      steps: [
        { step: "x = 0", result: "y = 0" },
        { step: "So", result: "(0, 0)" },
      ],
      answer: "(0, 0)",
    },
    {
      problem: "Constant product xy means…",
      steps: [
        { step: "$y = \\frac{k}{x}$", result: "inverse" },
        { step: "So", result: "inverse proportion" },
      ],
      answer: "Inverse proportion",
    },
    {
      problem: "x: 1, 2, 3; y: 3, 12, 27. Which proportion?",
      steps: [
        { step: "$\\frac{y}{x^2}$", result: "3, 3, 3" },
        { step: "So", result: "$y = 3x^2$" },
        { step: "Graph", result: "a curve through 0, steepening" },
      ],
      answer: "$y \\propto x^2$",
    },
  ],
  youDo: {
    problem: "Speed and journey time for a fixed distance. Sketch and name the proportion.",
    steps: [
      { step: "Straight through (0, 0)?", result: "no" },
      { step: "Falling, never touching the axes?", result: "faster: less time" },
      { step: "So", result: "$t \\propto \\frac1s$" },
    ],
    answer: "Inverse",
  },
  change: [
    { prompt: "Straight through (0, 0)?", answer: "$y \\propto x$" },
    { prompt: "Curve through (0, 0), steepening?", changed: "Curve.", answer: "$y \\propto x^2$" },
    { prompt: "Falling, never touching?", changed: "Falling.", answer: "$y \\propto \\frac1x$" },
    { prompt: "Straight, not through (0, 0)?", changed: "Offset.", answer: "Not proportion" },
    {
      prompt: "Curve through (0, 0), flattening?",
      changed: "Root.",
      answer: "$y \\propto \\sqrt x$",
    },
  ],
  unknown: [
    { prompt: "x doubles, y halves:", answer: "Inverse" },
    { prompt: "x doubles, y × 4:", answer: "$y \\propto x^2$" },
    { prompt: "$\\frac{y}{x}$ constant:", answer: "Direct" },
    { prompt: "Which proportion is a straight line?", answer: "Direct" },
  ],
  contexts: [
    {
      problem: "Cost of fuel against litres. Shape?",
      steps: [
        { step: "Price per litre fixed", result: "direct" },
        { step: "Graph", result: "straight through (0, 0)" },
      ],
      answer: "Straight through the origin",
    },
    {
      problem: "Area of a square against its side. Shape?",
      steps: [
        { step: "$A = s^2$", result: "square" },
        { step: "Graph", result: "curve, steepening" },
      ],
      answer: "A steepening curve through 0",
    },
  ],
  exit: [
    { prompt: "A direct proportion graph passes through…", answer: "(0, 0)" },
    { prompt: "x doubles, y halves:", answer: "Inverse" },
    {
      prompt: "Pizza slices each against number of friends sharing. Which proportion?",
      answer: "Inverse",
    },
  ],
};

const units: TeachPlan = {
  lesson: "gh-proportion/units",
  preflight: [
    { prompt: "1 m in cm?", answer: "100", reteach: "Centi means a hundredth." },
    { prompt: "$100^2$", answer: "10 000", reteach: "Two zeros, twice: four zeros." },
    { prompt: "$(10a)^3$", answer: "$1000a^3$", reteach: "Cube the 10 and the a." },
  ],
  problem: {
    title: "The carpet",
    context: "A room is x m by 2x m. The carpet shop prices by the cm².",
    find: "The area in cm².",
    steps: [
      { step: "Length conversion", result: "1 m = 100 cm" },
      { step: "Convert each length", result: "$100x$ cm and $200x$ cm" },
      { step: "Multiply", result: "$20\\,000x^2$" },
    ],
    answer: "$20\\,000x^2$ cm²",
  },
  nonExample: {
    text: "A length of x m in cm.",
    why: "Just × 100: no squaring.",
  },
  hinge: {
    prompt: "A cube of side a cm, in mm³, is…",
    options: [
      { text: "$10a^3$", means: "Only cubed the a." },
      { text: "$1000a^3$", correct: true, means: "$(10a)^3$." },
      { text: "$100a^3$", means: "Squared the 10." },
    ],
  },
  faded: [
    {
      problem: "1 m² in cm².",
      steps: [
        { step: "$100^2$", result: "10 000" },
        { step: "So", result: "10 000" },
      ],
      answer: "10 000",
    },
    {
      problem: "1 m³ in cm³.",
      steps: [
        { step: "$100^3$", result: "1 000 000" },
        { step: "So", result: "1 000 000" },
      ],
      answer: "1 000 000",
    },
    {
      problem: "v m/s in km/h.",
      steps: [
        { step: "Per hour", result: "× 3600" },
        { step: "In km", result: "÷ 1000" },
        { step: "So", result: "$3.6v$" },
      ],
      answer: "$3.6v$ km/h",
    },
  ],
  youDo: {
    problem: "A box is $x$ m by $x$ m by $3x$ m. Its volume in cm³?",
    steps: [
      { step: "Length conversion", result: "× 100" },
      { step: "Convert each length", result: "$100x$, $100x$, $300x$" },
      { step: "Multiply", result: "$3\\,000\\,000x^3$" },
    ],
    answer: "$3\\,000\\,000x^3$ cm³",
  },
  change: [
    { prompt: "Cube side a cm, in mm³?", answer: "$1000a^3$ mm³" },
    { prompt: "Square side a cm, in mm²?", changed: "Area.", answer: "$100a^2$ mm²" },
    { prompt: "x m by 3x m, in cm²?", changed: "Rectangle.", answer: "$30\\,000x^2$ cm²" },
    { prompt: "v m/s in km/h?", changed: "Speed.", answer: "$3.6v$ km/h" },
    { prompt: "a cm in m?", changed: "Length.", answer: "$\\frac{a}{100}$ m" },
  ],
  unknown: [
    { prompt: "10 m/s in km/h?", answer: "36" },
    { prompt: "$A$ m² in cm²?", answer: "$10\\,000A$" },
    { prompt: "$V$ cm³ in litres?", answer: "$\\frac{V}{1000}$" },
    { prompt: "Density $\\rho$ g/cm³ in kg/m³?", answer: "$1000\\rho$" },
  ],
  contexts: [
    {
      problem: "A tank is x m by x m by x m. How many litres, in terms of x?",
      steps: [
        { step: "cm³", result: "$1\\,000\\,000x^3$" },
        { step: "÷ 1000", result: "$1000x^3$ litres" },
      ],
      answer: "$1000x^3$ litres",
    },
    {
      problem: "A field is 2y km by y km. Area in m²?",
      steps: [
        { step: "Lengths", result: "2000y and 1000y" },
        { step: "Multiply", result: "$2\\,000\\,000y^2$" },
      ],
      answer: "$2\\,000\\,000y^2$ m²",
    },
  ],
  exit: [
    { prompt: "1 m² in cm²?", answer: "10 000" },
    { prompt: "10 m/s in km/h?", answer: "36" },
    { prompt: "A rug is x m by 4x m. Area in cm²?", answer: "$40\\,000x^2$ cm²" },
  ],
};

const rates: TeachPlan = {
  lesson: "gh-proportion/rates",
  preflight: [
    {
      prompt: "$d = \\frac{t^2}{2}$ at $t = 4$?",
      answer: "8",
      reteach: "Square 4, then halve: $16 \\div 2$.",
    },
    {
      prompt: "Gradient from (0, 0) to (4, 8)?",
      answer: "2",
      reteach: "Change in y ÷ change in x: $8 \\div 4$.",
    },
    {
      prompt: "A tangent touches a curve…",
      answer: "At one point",
      reteach: "It just touches, matching the curve's steepness there.",
    },
  ],
  problem: {
    title: "Average and instant",
    context: "A ball rolls down a ramp: $d = \\frac{t^2}{2}$ metres after t seconds.",
    find: "Its average speed over 4 s, and its speed at 2 s.",
    steps: [
      { step: "Average: a chord", result: "$\\frac{8 - 0}{4 - 0} = 2$" },
      { step: "Instant: a tangent at t = 2", result: "through (2, 2) and (4, 6)" },
      { step: "Gradient", result: "2 m/s" },
    ],
    answer: "Both 2 m/s",
  },
  nonExample: {
    text: "A straight distance–time line.",
    why: "Constant speed: one gradient everywhere. No tangent needed.",
  },
  hinge: {
    prompt: "Average speed from t = 1 to t = 3 (d = 0.5 then 4.5) is…",
    options: [
      { text: "1.5 m/s", means: "Didn't take away the start values." },
      { text: "2 m/s", correct: true, means: "$\\frac{4}{2}$." },
      { text: "4.5 m/s", means: "Just the final distance." },
    ],
  },
  faded: [
    {
      problem: "(0, 0) to (5, 20): average rate.",
      steps: [
        { step: "Change ÷ change", result: "$20 \\div 5$" },
        { step: "So", result: "4" },
      ],
      answer: "4",
    },
    {
      problem: "A chord's gradient gives…",
      steps: [
        { step: "Between two points", result: "average" },
        { step: "So", result: "the average rate" },
      ],
      answer: "The average rate",
    },
    {
      problem: "A tangent at t = 3 passes through (3, 4.5) and (5, 10.5). The speed at 3 s?",
      steps: [
        { step: "Rise", result: "6" },
        { step: "Run", result: "2" },
        { step: "Gradient", result: "3 m/s" },
      ],
      answer: "3 m/s",
    },
  ],
  youDo: {
    problem:
      "A tank fills: V = 20 at t = 2 and V = 50 at t = 5. The tangent at t = 4 goes through (4, 38) and (6, 58). Average rate from 2 to 5, and rate at 4?",
    steps: [
      { step: "Average: a chord", result: "$\\frac{30}{3} = 10$" },
      { step: "Instant: a tangent", result: "$\\frac{20}{2} = 10$" },
      { step: "Units", result: "litres per second" },
    ],
    answer: "Both 10 litres/s",
  },
  change: [
    { prompt: "From (1, 0.5) to (3, 4.5)?", answer: "2" },
    { prompt: "From (3, 4.5) to (5, 12.5)?", changed: "Later.", answer: "4" },
    { prompt: "From (0, 10) to (5, 0)?", changed: "Falling.", answer: "−2" },
    { prompt: "From (2, 7) to (2.5, 9)?", changed: "Short.", answer: "4" },
    { prompt: "From (0, 5) to (4, 5)?", changed: "Flat.", answer: "0" },
  ],
  unknown: [
    { prompt: "Distance–time: gradient means…", answer: "Speed" },
    { prompt: "Velocity–time: gradient means…", answer: "Acceleration" },
    { prompt: "Why is a tangent's gradient an estimate?", answer: "It's drawn by eye" },
    { prompt: "A curve getting steeper means…", answer: "Speeding up" },
  ],
  contexts: [
    {
      problem: "Population: 2000 in 2010, 2600 in 2016. Average growth rate?",
      steps: [
        { step: "Change", result: "600" },
        { step: "÷ 6", result: "100 a year" },
      ],
      answer: "100 people a year",
    },
    {
      problem: "A cooling cup: 80 °C at 0 min, 50 °C at 10 min. Average rate?",
      steps: [
        { step: "Change", result: "−30" },
        { step: "÷ 10", result: "−3 °C a minute" },
      ],
      answer: "−3 °C per minute",
    },
  ],
  exit: [
    { prompt: "A chord's gradient gives…", answer: "The average rate" },
    { prompt: "(0, 0) to (5, 20): average rate?", answer: "4" },
    {
      prompt: "A car goes 30 m in 4 s, then 80 m by 8 s. Average speed from 4 to 8 s?",
      answer: "12.5 m/s",
    },
  ],
};

export const ghProportionPlans: TeachPlan[] = [equations, graphs, units, rates];
