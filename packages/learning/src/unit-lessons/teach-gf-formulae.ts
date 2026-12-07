// Teacher plans for GCSE Foundation, Formulae: substituting, using formulae, the standard formulae
// and changing the subject. Each opens with the pupil lesson's real-world problem.
import type { TeachPlan } from "./teach-plan.ts";
import { tn, fixed, range, reject, draw } from "./vary.ts";

const expressions: TeachPlan = {
  lesson: "gf-formulae/expressions",
  preflight: [
    { prompt: "If $n = 5$, what is $3n$?", answer: "15", reteach: "Swap n for 5: $3 \\times 5$." },
    {
      prompt: "Work out $-4 \\times -2$.",
      answer: "8",
      reteach: "Two negatives multiply to make a positive.",
    },
    {
      prompt: "Work out $(-3)^2$.",
      answer: "9",
      reteach: "$(-3) \\times (-3)$: two negatives, so positive 9.",
    },
  ],
  problem: {
    title: "The game score",
    context:
      "A game scores $a^2 - 4b$. Ana gets $a = 3$ and $b = -2$. Two friends work it out as 1 and 17.",
    find: "Who is right.",
    steps: [
      { step: "Write each value in brackets", result: "$(3)^2 - 4(-2)$" },
      { step: "Powers first, then ×", result: "$9 - (-8)$" },
      { step: "Taking away a negative adds", result: "$9 + 8 = 17$" },
    ],
    answer: "17",
  },
  nonExample: {
    text: "$a = 3$, $b = 2$: $a^2 - 4b$",
    why: "No negatives: $9 - 8 = 1$ is right here. The sign trap needs a negative.",
  },
  hinge: {
    prompt: "$a = 5$, $b = -3$. Work out $a - b^2$.",
    options: [
      { text: "14", means: "Added the 9." },
      { text: "−4", correct: true, means: "$5 - 9$." },
      { text: "8", means: "Took away $-3$, not $(-3)^2$." },
    ],
  },
  faded: [
    {
      problem: "$x = -2$. Work out $x^2 + 3x$.",
      steps: [
        { step: "Brackets", result: "$(-2)^2 + 3(-2)$" },
        { step: "Work out", result: "$4 - 6 = -2$" },
      ],
      answer: "−2",
    },
    {
      problem: "$p = 4$, $q = -1$. Work out $\\frac{5p + q}{p - q}$.",
      steps: [
        { step: "Top and bottom", result: "19; 5" },
        { step: "Divide", result: "3.8" },
      ],
      answer: "3.8",
    },
    {
      problem: "$a = 2$. Work out $5a^2$.",
      steps: [
        { step: "Power first", result: "$a^2 = 4$" },
        { step: "Then ×", result: "$5 \\times 4$" },
        { step: "So", result: "20" },
      ],
      answer: "20",
    },
  ],
  youDo: {
    problem: "$m = -3$, $n = 4$. Work out $2m^2 - n$.",
    steps: [
      { step: "Write each value in brackets", result: "$2(-3)^2 - (4)$" },
      { step: "Powers first, then ×", result: "$2 \\times 9 = 18$" },
      { step: "Then −", result: "$18 - 4 = 14$" },
    ],
    answer: "14",
  },
  change: [
    {
      prompt: "$p = 4$, $q = -3$: $p - q$",
      answer: "7",
      vary: (r) => {
        const [p, q] = [r.int(2, 9), r.int(-9, -1)];
        return { prompt: `$p = ${p}$, $q = ${q}$: $p - q$`, answer: tn(p - q) };
      },
    },
    {
      prompt: "$p - q^2$",
      changed: "Square q.",
      answer: "−5",
      vary: (r) => {
        const [p, q] = [r.int(2, 9), r.int(-6, -1)];
        return { prompt: `$p = ${p}$, $q = ${q}$: $p - q^2$`, answer: tn(p - q * q) };
      },
    },
    {
      prompt: "$p^2 - q$",
      changed: "Square p.",
      answer: "19",
      vary: (r) => {
        const [p, q] = [r.int(2, 9), r.int(-9, -1)];
        return { prompt: `$p = ${p}$, $q = ${q}$: $p^2 - q$`, answer: tn(p * p - q) };
      },
    },
    {
      prompt: "$pq$",
      changed: "Multiply.",
      answer: "−12",
      vary: (r) => {
        const [p, q] = [r.int(2, 9), r.int(-9, -1)];
        return { prompt: `$p = ${p}$, $q = ${q}$: $pq$`, answer: tn(p * q) };
      },
    },
    {
      prompt: "$pq^2$",
      changed: "Square q.",
      answer: "36",
      vary: (r) => {
        const [p, q] = [r.int(2, 9), r.int(-6, -1)];
        return { prompt: `$p = ${p}$, $q = ${q}$: $pq^2$`, answer: tn(p * q * q) };
      },
    },
  ],
  unknown: [
    {
      prompt: "$x = \\square$ makes $3x + 1 = 13$.",
      answer: "4",
      vary: (r) => {
        const [a, x, b] = [r.int(2, 9), r.int(1, 12), r.int(1, 9)];
        return { prompt: `$x = \\square$ makes $${a}x + ${b} = ${a * x + b}$.`, answer: `${x}` };
      },
    },
    {
      prompt: "$p = 3$, $q = 5$: $\\frac{p + q}{2}$",
      answer: "4",
      vary: (r) => {
        const [p, q] = draw(r, range(1, 15), 2, (a, b) => a !== b && (a + b) % 2 === 0);
        return { prompt: `$p = ${p}$, $q = ${q}$: $\\frac{p + q}{2}$`, answer: `${(p + q) / 2}` };
      },
    },
    {
      prompt: "Find a value of x where $x^2 = 25$ but $x \\ne 5$.",
      answer: "−5",
      vary: (r) => {
        const n = r.int(2, 12);
        return {
          prompt: `Find a value of x where $x^2 = ${n * n}$ but $x \\ne ${n}$.`,
          answer: tn(-n),
        };
      },
    },
    {
      prompt: "$y = -1$: is $y^3$ positive or negative?",
      answer: "Negative: −1",
      vary: (r) => {
        const [y, n] = [r.int(-4, -1), r.int(2, 5)];
        const v = y ** n;
        return {
          prompt: `$y = ${y}$: is $y^${n}$ positive or negative?`,
          answer: `${v > 0 ? "Positive" : "Negative"}: ${tn(v)}`,
        };
      },
    },
  ],
  contexts: [
    {
      problem: "Profit is $10s - 50$ pounds for s sales. Profit for 3 sales?",
      steps: [
        { step: "Substitute", result: "$10(3) - 50$" },
        { step: "Work out", result: "−20" },
      ],
      answer: "−£20: a loss",
    },
    {
      problem: "A temperature formula gives $2t - 5$. Find it when $t = -4$.",
      steps: [
        { step: "Substitute", result: "$2(-4) - 5$" },
        { step: "Work out", result: "−13" },
      ],
      answer: "−13",
    },
  ],
  exit: [
    { prompt: "$x = -2$: $x^2 + 3x$", answer: "−2" },
    { prompt: "$a = 2$: $5a^2$", answer: "20" },
    { prompt: "A score is $3h - 2m$. Find it for $h = 4$, $m = -1$.", answer: "14" },
  ],
};

const formulae: TeachPlan = {
  lesson: "gf-formulae/formulae",
  preflight: [
    {
      prompt: "Work out $3^2$.",
      answer: "9",
      reteach: "Squared means times by itself: $3 \\times 3$.",
    },
    {
      prompt: "Work out $\\frac12 \\times 9.8$.",
      answer: "4.9",
      reteach: "A half of something means halve it: $9.8 \\div 2$.",
    },
    {
      prompt: "Work out $\\sqrt{25}$.",
      answer: "5",
      reteach: "Which number times itself makes 25? $5 \\times 5$.",
    },
  ],
  problem: {
    title: "The falling stone",
    context: "A dropped stone falls $s = \\frac12 g t^2$ metres in t seconds, with $g = 9.8$.",
    find: "How far it falls in 3 seconds.",
    steps: [
      { step: "Write the formula", result: "$s = \\frac12 g t^2$" },
      { step: "Swap in the values, in brackets", result: "$s = \\frac12 (9.8)(3)^2$" },
      { step: "Work it out in order", result: "$0.5 \\times 9.8 \\times 9 = 44.1$" },
    ],
    answer: "44.1 m",
  },
  nonExample: {
    text: "$s = \\frac12 g t$",
    why: "A different formula: t isn't squared. Copy the formula exactly.",
  },
  hinge: {
    prompt: "$v^2 = u^2 + 2as$, with $u = 3$, $a = 4$, $s = 2$. Find v.",
    options: [
      { text: "25", means: "That's $v^2$." },
      { text: "5", correct: true, means: "$\\sqrt{25}$." },
      { text: "7", means: "Rooted each part: $3 + 4$." },
    ],
  },
  faded: [
    {
      problem: "$v = u + at$, with $u = 2$, $a = 3$, $t = 4$.",
      steps: [
        { step: "Substitute", result: "$2 + 3 \\times 4$" },
        { step: "Work out", result: "14" },
      ],
      answer: "$v = 14$",
    },
    {
      problem: "$E = mc^2$, with $m = 2$, $c = 3$.",
      steps: [
        { step: "Power first", result: "$c^2 = 9$" },
        { step: "Multiply", result: "18" },
      ],
      answer: "$E = 18$",
    },
    {
      problem: "$F = \\frac95 C + 32$, with $C = -15$.",
      steps: [
        { step: "Substitute", result: "$\\frac95(-15) + 32$" },
        { step: "Multiply", result: "−27" },
        { step: "Add", result: "5" },
      ],
      answer: "$F = 5$",
    },
  ],
  youDo: {
    problem: "$C = 2\\pi r$. Find C when $r = 4$ cm, to 1 d.p.",
    steps: [
      { step: "Write the formula", result: "$C = 2\\pi r$" },
      { step: "Swap in the values, in brackets", result: "$C = 2 \\times \\pi \\times (4)$" },
      { step: "Work it out; give the units", result: "25.1 cm" },
    ],
    answer: "25.1 cm",
  },
  change: [
    {
      prompt: "$F = \\frac95 C + 32$, $C = 0$",
      answer: "32",
      vary: (r) => {
        const c = 5 * r.int(0, 8);
        return { prompt: `$F = \\frac95 C + 32$, $C = ${c}$`, answer: tn((9 * c) / 5 + 32) };
      },
    },
    {
      prompt: "$C = 100$",
      changed: "Boiling.",
      answer: "212",
      vary: (r) => {
        const c = 5 * r.int(8, 30);
        return { prompt: `$F = \\frac95 C + 32$, $C = ${c}$`, answer: tn((9 * c) / 5 + 32) };
      },
    },
    {
      prompt: "$C = -5$",
      changed: "Below zero.",
      answer: "23",
      vary: (r) => {
        const c = -5 * r.int(1, 3);
        return { prompt: `$F = \\frac95 C + 32$, $C = ${c}$`, answer: tn((9 * c) / 5 + 32) };
      },
    },
    {
      prompt: "$C = -15$",
      changed: "Colder.",
      answer: "5",
      vary: (r) => {
        const c = -5 * r.int(2, 6);
        return { prompt: `$F = \\frac95 C + 32$, $C = ${c}$`, answer: tn((9 * c) / 5 + 32) };
      },
    },
    {
      prompt: "$C = -40$",
      changed: "Colder still.",
      answer: "−40",
      vary: (r) => {
        const c = -5 * r.int(4, 10);
        return { prompt: `$F = \\frac95 C + 32$, $C = ${c}$`, answer: tn((9 * c) / 5 + 32) };
      },
    },
  ],
  unknown: [
    {
      prompt: "$v = u + at$: $u = 5$, $t = 2$, $v = 11$. Find a.",
      answer: "3",
      vary: (r) => {
        const [a, u, t] = [r.int(1, 9), r.int(0, 20), r.int(2, 10)];
        return {
          prompt: `$v = u + at$: $u = ${u}$, $t = ${t}$, $v = ${u + a * t}$. Find a.`,
          answer: `${a}`,
        };
      },
    },
    {
      prompt: "$A = lw$: $A = 24$, $l = 6$. Find w.",
      answer: "4",
      vary: (r) => {
        const [l, w] = [r.int(2, 12), r.int(2, 12)];
        return { prompt: `$A = lw$: $A = ${l * w}$, $l = ${l}$. Find w.`, answer: `${w}` };
      },
    },
    {
      prompt: "$E = mc^2$: $E = 50$, $m = 2$. Find c.",
      answer: "5",
      vary: (r) => {
        const [m, c] = [r.int(2, 9), r.int(2, 9)];
        return { prompt: `$E = mc^2$: $E = ${m * c * c}$, $m = ${m}$. Find c.`, answer: `${c}` };
      },
    },
    {
      prompt: "$P = 2(l + w)$: $l = 7$, $w = 3$. Find P.",
      answer: "20",
      vary: (r) => {
        const [l, w] = [r.int(2, 15), r.int(1, 9)];
        return {
          prompt: `$P = 2(l + w)$: $l = ${l}$, $w = ${w}$. Find P.`,
          answer: `${2 * (l + w)}`,
        };
      },
    },
  ],
  contexts: [
    {
      problem: "A plumber charges $C = 40 + 25h$ pounds for h hours. Cost for 3 hours?",
      steps: [
        { step: "Substitute", result: "$40 + 25(3)$" },
        { step: "Work out", result: "115" },
      ],
      answer: "£115",
    },
    {
      problem: "A turkey cooks for $T = 20w + 90$ minutes, w in kg. A 5 kg turkey?",
      steps: [
        { step: "Substitute", result: "$20(5) + 90$" },
        { step: "Work out", result: "190 minutes" },
      ],
      answer: "190 minutes",
    },
  ],
  exit: [
    { prompt: "$v = u + at$: $u = 2$, $a = 3$, $t = 4$", answer: "14" },
    { prompt: "$E = mc^2$: $m = 2$, $c = 3$", answer: "18" },
    { prompt: "A taxi charges $C = 3 + 1.5m$ for m miles. Cost for 6 miles?", answer: "£12" },
  ],
};

const standard: TeachPlan = {
  lesson: "gf-formulae/standard",
  preflight: [
    {
      prompt: "The area of a rectangle is…",
      answer: "length × width",
      reteach: "Count the squares in rows: length lots of width.",
    },
    {
      prompt: "Work out $150 \\div 2.5$.",
      answer: "60",
      reteach: "Times both by 2: $300 \\div 5 = 60$.",
    },
    {
      prompt: "Work out $\\frac12 \\times 16$.",
      answer: "8",
      reteach: "A half of 16: halve it, 8.",
    },
  ],
  problem: {
    title: "The flower bed",
    context: "A flower bed is a trapezium. Its parallel sides are 6 m and 10 m, 4 m apart.",
    find: "Its area.",
    steps: [
      { step: "Name the shape", result: "trapezium" },
      { step: "Write its formula", result: "$A = \\frac12(a + b)h$" },
      { step: "Substitute and work it out", result: "$\\frac12(6 + 10) \\times 4 = 32$" },
    ],
    answer: "32 m²",
  },
  nonExample: {
    text: "A rectangle 6 m by 4 m.",
    why: "Two equal pairs of sides: length × width, 24 m². No trapezium formula.",
  },
  hinge: {
    prompt: "A circle has radius 3 cm. Its area is…",
    options: [
      { text: "18.8 cm²", means: "Used $2 \\times 3$ for $r^2$." },
      { text: "28.3 cm²", correct: true, means: "$\\pi \\times 9$." },
      { text: "113.1 cm²", means: "Used the diameter as r." },
    ],
  },
  faded: [
    {
      problem: "A triangle has base 10 cm, height 6 cm. Its area?",
      steps: [
        { step: "Formula", result: "$A = \\frac12 bh$" },
        { step: "Substitute", result: "$\\frac12 \\times 10 \\times 6 = 30$" },
      ],
      answer: "30 cm²",
    },
    {
      problem: "A car goes 90 km in 1.5 h. Its speed?",
      steps: [
        { step: "Formula", result: "speed = distance ÷ time" },
        { step: "Substitute", result: "$90 \\div 1.5 = 60$" },
      ],
      answer: "60 km/h",
    },
    {
      problem: "A circle has radius 6 cm. Its circumference?",
      steps: [
        { step: "Name it", result: "circumference" },
        { step: "Formula", result: "$C = 2\\pi r$" },
        { step: "Substitute", result: "$2 \\times \\pi \\times 6 = 37.7$" },
      ],
      answer: "37.7 cm",
    },
  ],
  youDo: {
    problem: "A trapezium has parallel sides 3 cm and 5 cm, height 2 cm. Its area?",
    steps: [
      { step: "Name the shape", result: "trapezium" },
      { step: "Write its formula", result: "$A = \\frac12(a + b)h$" },
      {
        step: "Substitute, work it out, add the units",
        result: "$\\frac12 \\times 8 \\times 2 = 8$ cm²",
      },
    ],
    answer: "8 cm²",
  },
  change: [
    {
      prompt: "Circle, radius 6 cm: area?",
      answer: "113.1 cm²",
      vary: (r) => {
        const n = r.int(2, 15);
        return {
          prompt: `Circle, radius ${n} cm: area?`,
          answer: `${fixed(Math.PI * n * n, 1)} cm²`,
        };
      },
    },
    {
      prompt: "Circle, radius 6 cm: circumference?",
      changed: "Round the edge.",
      answer: "37.7 cm",
      vary: (r) => {
        const n = r.int(2, 15);
        return {
          prompt: `Circle, radius ${n} cm: circumference?`,
          answer: `${fixed(2 * Math.PI * n, 1)} cm`,
        };
      },
    },
    {
      prompt: "Circle, diameter 6 cm: area?",
      changed: "Diameter.",
      answer: "28.3 cm²",
      vary: (r) => {
        const n = r.int(2, 20);
        return {
          prompt: `Circle, diameter ${n} cm: area?`,
          answer: `${fixed((Math.PI * n * n) / 4, 1)} cm²`,
        };
      },
    },
    {
      prompt: "Semicircle, radius 6 cm: area?",
      changed: "Half.",
      answer: "56.5 cm²",
      vary: (r) => {
        const n = r.int(2, 15);
        return {
          prompt: `Semicircle, radius ${n} cm: area?`,
          answer: `${fixed((Math.PI * n * n) / 2, 1)} cm²`,
        };
      },
    },
    {
      prompt: "Square, side 6 cm: area?",
      changed: "A square.",
      answer: "36 cm²",
      vary: (r) => {
        const n = r.int(2, 15);
        return { prompt: `Square, side ${n} cm: area?`, answer: `${n * n} cm²` };
      },
    },
  ],
  unknown: [
    {
      prompt: "A rectangle has area 48 cm² and length 8 cm. Width?",
      answer: "6 cm",
      vary: (r) => {
        const [l, w] = draw(r, range(2, 15), 2, (a, b) => a > b);
        return {
          prompt: `A rectangle has area ${l * w} cm² and length ${l} cm. Width?`,
          answer: `${w} cm`,
        };
      },
    },
    {
      prompt: "A triangle has area 20 cm², base 5 cm. Height?",
      answer: "8 cm",
      vary: (r) => {
        const [b, h] = [r.int(2, 12), r.int(2, 12)];
        if ((b * h) % 2 !== 0) reject();
        return {
          prompt: `A triangle has area ${(b * h) / 2} cm², base ${b} cm. Height?`,
          answer: `${h} cm`,
        };
      },
    },
    {
      prompt: "A cuboid is 2 by 3 by 5 cm. Volume?",
      answer: "30 cm³",
      vary: (r) => {
        const [a, b, c] = [r.int(2, 9), r.int(2, 9), r.int(2, 12)];
        return {
          prompt: `A cuboid is ${a} by ${b} by ${c} cm. Volume?`,
          answer: `${a * b * c} cm³`,
        };
      },
    },
    {
      prompt: "Which formula: $\\pi r^2$ or $2\\pi r$, for a fence round a pond?",
      answer: "$2\\pi r$",
      vary: (r) => {
        const [what, f] = r.pick([
          ["a fence round a pond", "2\\pi r"],
          ["grass seed for a round lawn", "\\pi r^2"],
          ["ribbon round a cake", "2\\pi r"],
          ["paint for a round table top", "\\pi r^2"],
          ["edging for a round flower bed", "2\\pi r"],
        ] as const);
        return { prompt: `Which formula: $\\pi r^2$ or $2\\pi r$, for ${what}?`, answer: `$${f}$` };
      },
    },
  ],
  contexts: [
    {
      problem: "A round table top has radius 0.5 m. Its area to 2 d.p.?",
      steps: [
        { step: "Formula", result: "$\\pi r^2$" },
        { step: "Substitute", result: "$\\pi \\times 0.25 = 0.79$" },
      ],
      answer: "0.79 m²",
    },
    {
      problem: "A train goes 240 miles at 80 mph. How long does it take?",
      steps: [
        { step: "Formula", result: "time = distance ÷ speed" },
        { step: "Substitute", result: "$240 \\div 80 = 3$" },
      ],
      answer: "3 hours",
    },
  ],
  exit: [
    { prompt: "Area of a triangle, base 10, height 6", answer: "30" },
    { prompt: "Speed: 90 km in 1.5 h", answer: "60 km/h" },
    { prompt: "A patio is a trapezium: sides 3 m and 5 m, 2 m apart. Area?", answer: "8 m²" },
  ],
};

const rearrange: TeachPlan = {
  lesson: "gf-formulae/rearrange",
  preflight: [
    {
      prompt: "Solve $3x + 2 = 14$.",
      answer: "4",
      reteach: "Take 2 from both sides, then divide both by 3.",
    },
    {
      prompt: "The inverse of “add u” is…",
      answer: "subtract u",
      reteach: "Inverse operations undo each other.",
    },
    {
      prompt: "Solve $\\frac{x}{4} = 5$.",
      answer: "20",
      reteach: "Undo divide by 4: times both sides by 4.",
    },
  ],
  problem: {
    title: "How long will it take?",
    context: "A car's speed is $v = u + at$. You know v, u and a.",
    find: "A formula for the time, t.",
    steps: [
      { step: "List what's been done to t", result: "× a, then + u" },
      { step: "Undo the last step first, on both sides", result: "$v - u = at$" },
      { step: "Keep going until it's on its own", result: "$\\frac{v - u}{a} = t$" },
    ],
    answer: "$t = \\frac{v - u}{a}$",
  },
  nonExample: {
    text: "$v = u + at$, find v.",
    why: "v is already the subject: just substitute.",
  },
  hinge: {
    prompt: "Make a the subject of $v = u + at$.",
    options: [
      { text: "$a = v - u - t$", means: "Took t away, but t multiplies a." },
      { text: "$a = \\frac{v - u}{t}$", correct: true, means: "Undo + u, then ÷ t." },
      { text: "$a = \\frac{v}{t} - u$", means: "Undid in the wrong order." },
    ],
  },
  faded: [
    {
      problem: "Make x the subject of $y = 5x$.",
      steps: [
        { step: "Done to x", result: "× 5" },
        { step: "Undo", result: "$x = \\frac{y}{5}$" },
      ],
      answer: "$x = \\frac{y}{5}$",
    },
    {
      problem: "Make x the subject of $y = 2x - 3$.",
      steps: [
        { step: "Undo − 3", result: "$y + 3 = 2x$" },
        { step: "Undo × 2", result: "$x = \\frac{y + 3}{2}$" },
      ],
      answer: "$x = \\frac{y + 3}{2}$",
    },
    {
      problem: "Make x the subject of $y = 2(x - 7)$.",
      steps: [
        { step: "Done to x", result: "− 7, then × 2" },
        { step: "Undo × 2", result: "$\\frac{y}{2} = x - 7$" },
        { step: "Undo − 7", result: "$x = \\frac{y}{2} + 7$" },
      ],
      answer: "$x = \\frac{y}{2} + 7$",
    },
  ],
  youDo: {
    problem: "Make m the subject of $F = ma + 4$.",
    steps: [
      { step: "List what's been done to m", result: "× a, then + 4" },
      { step: "Undo the last step first, on both sides", result: "$F - 4 = ma$" },
      { step: "Keep going until it's on its own", result: "$m = \\frac{F - 4}{a}$" },
    ],
    answer: "$m = \\frac{F - 4}{a}$",
  },
  change: [
    {
      prompt: "x from $y = 2x - 7$",
      answer: "$x = \\frac{y + 7}{2}$",
      vary: (r) => {
        const [a, b] = [r.int(2, 9), r.int(1, 12)];
        return { prompt: `x from $y = ${a}x - ${b}$`, answer: `$x = \\frac{y + ${b}}{${a}}$` };
      },
    },
    {
      prompt: "x from $y = 2(x - 7)$",
      changed: "A bracket.",
      answer: "$x = \\frac{y}{2} + 7$",
      vary: (r) => {
        const [a, b] = [r.int(2, 9), r.int(1, 12)];
        return { prompt: `x from $y = ${a}(x - ${b})$`, answer: `$x = \\frac{y}{${a}} + ${b}$` };
      },
    },
    {
      prompt: "x from $y = 7 - 2x$",
      changed: "Minus 2x.",
      answer: "$x = \\frac{7 - y}{2}$",
      vary: (r) => {
        const [a, b] = [r.int(2, 9), r.int(1, 12)];
        return { prompt: `x from $y = ${b} - ${a}x$`, answer: `$x = \\frac{${b} - y}{${a}}$` };
      },
    },
    {
      prompt: "x from $y = \\frac{2x - 7}{3}$",
      changed: "Divided by 3.",
      answer: "$x = \\frac{3y + 7}{2}$",
      vary: (r) => {
        const [[a, c], b] = [draw(r, range(2, 9), 2), r.int(1, 12)];
        return {
          prompt: `x from $y = \\frac{${a}x - ${b}}{${c}}$`,
          answer: `$x = \\frac{${c}y + ${b}}{${a}}$`,
        };
      },
    },
    {
      prompt: "x from $y = 2x^2$",
      changed: "Squared.",
      answer: "$x = \\sqrt{\\frac{y}{2}}$",
      vary: (r) => {
        const a = r.int(2, 9);
        return { prompt: `x from $y = ${a}x^2$`, answer: `$x = \\sqrt{\\frac{y}{${a}}}$` };
      },
    },
  ],
  unknown: [
    {
      prompt: "Make m the subject of $F = ma$.",
      answer: "$m = \\frac{F}{a}$",
      vary: (r) => {
        const [f, v, ans] = r.pick([
          ["F = ma", "m", "\\frac{F}{a}"],
          ["F = ma", "a", "\\frac{F}{m}"],
          ["V = IR", "I", "\\frac{V}{R}"],
          ["d = st", "t", "\\frac{d}{s}"],
          ["A = lw", "w", "\\frac{A}{l}"],
        ] as const);
        return { prompt: `Make ${v} the subject of $${f}$.`, answer: `$${v} = ${ans}$` };
      },
    },
    {
      prompt: "Make r the subject of $C = 2\\pi r$.",
      answer: "$r = \\frac{C}{2\\pi}$",
      vary: (r) => {
        const [f, v, ans] = r.pick([
          ["C = 2\\pi r", "r", "\\frac{C}{2\\pi}"],
          ["C = \\pi d", "d", "\\frac{C}{\\pi}"],
          ["P = 4s", "s", "\\frac{P}{4}"],
          ["A = \\frac{1}{2}bh", "h", "\\frac{2A}{b}"],
          ["V = lwh", "h", "\\frac{V}{lw}"],
          ["A = \\frac{1}{2}bh", "b", "\\frac{2A}{h}"],
        ] as const);
        return { prompt: `Make ${v} the subject of $${f}$.`, answer: `$${v} = ${ans}$` };
      },
    },
    {
      prompt: "$P = 2l + 2w$. Make l the subject.",
      answer: "$l = \\frac{P - 2w}{2}$",
      vary: (r) => {
        const [f, v, ans] = r.pick([
          ["P = 2l + 2w", "l", "\\frac{P - 2w}{2}"],
          ["P = 2l + 2w", "w", "\\frac{P - 2l}{2}"],
          ["y = mx + c", "x", "\\frac{y - c}{m}"],
          ["v = u + at", "t", "\\frac{v - u}{a}"],
          ["v = u + at", "u", "v - at"],
          ["y = mx + c", "c", "y - mx"],
          ["P = 2a + b", "a", "\\frac{P - b}{2}"],
        ] as const);
        return { prompt: `$${f}$. Make ${v} the subject.`, answer: `$${v} = ${ans}$` };
      },
    },
    {
      prompt: "$A = \\pi r^2$. The last step to undo when finding r?",
      answer: "Square root",
      vary: (r) => {
        const [f, v, ans] = r.pick([
          ["A = \\pi r^2", "r", "Square root"],
          ["A = s^2", "s", "Square root"],
          ["V = s^3", "s", "Cube root"],
          ["y = \\sqrt{x}", "x", "Square"],
          ["V = \\pi r^2 h", "r", "Square root"],
          ["E = mc^2", "c", "Square root"],
        ] as const);
        return { prompt: `$${f}$. The last step to undo when finding ${v}?`, answer: ans };
      },
    },
  ],
  contexts: [
    {
      problem: "A taxi costs $C = 3 + 2m$. Make m the subject, then find m when $C = 15$.",
      steps: [
        { step: "Rearrange", result: "$m = \\frac{C - 3}{2}$" },
        { step: "Substitute", result: "6" },
      ],
      answer: "$m = \\frac{C - 3}{2}$; 6 miles",
    },
    {
      problem: "Distance is $d = st$. Make t the subject. How long for 150 miles at 50 mph?",
      steps: [
        { step: "Rearrange", result: "$t = \\frac{d}{s}$" },
        { step: "Substitute", result: "3" },
      ],
      answer: "$t = \\frac{d}{s}$; 3 hours",
    },
  ],
  exit: [
    { prompt: "Make x the subject: $y = 5x$", answer: "$x = \\frac{y}{5}$" },
    { prompt: "Make x the subject: $y = 2x - 3$", answer: "$x = \\frac{y + 3}{2}$" },
    { prompt: "Pay is $P = 12h$. Make h the subject.", answer: "$h = \\frac{P}{12}$" },
  ],
};

export const gfFormulaePlans: TeachPlan[] = [expressions, formulae, standard, rearrange];
