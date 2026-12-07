// Teacher plans for GCSE Foundation, Calculation: ordering, inequality symbols, negatives,
// decimals, fractions, very big and small numbers, inverse operations and the order of operations.
// Each opens with the pupil lesson's real-world problem. See teach-plan.ts for the stages.
import type { TeachPlan } from "./teach-plan.ts";
import { tn, ln, fr, mix, round, hcfOf, range, reject, draw } from "./vary.ts";

const order: TeachPlan = {
  lesson: "gf-calculation/order",
  preflight: [
    {
      prompt: "Which is bigger: −3 or −7?",
      answer: "−3",
      reteach: "On a number line, −3 is to the right of −7: nearer zero.",
    },
    {
      prompt: "Which is bigger: 0.4 or 0.35?",
      answer: "0.4",
      reteach: "Write 0.40 and 0.35: compare the tenths, 4 beats 3.",
    },
    {
      prompt: "Write $\\frac34$ as a decimal.",
      answer: "0.75",
      reteach: "Top ÷ bottom: $3 \\div 4 = 0.75$.",
    },
  ],
  problem: {
    title: "The long jump",
    context: "Four jumpers clear 0.6 m, $\\frac23$ m, 0.65 m and $\\frac58$ m above the bar.",
    find: "Who cleared it by least, and who by most.",
    steps: [
      {
        step: "Write every fraction as a decimal",
        result: "$\\frac23 = 0.667$, $\\frac58 = 0.625$",
      },
      { step: "Same number of decimal places", result: "0.600, 0.667, 0.650, 0.625" },
      { step: "Compare place by place", result: "0.6, $\\frac58$, 0.65, $\\frac23$" },
    ],
    answer: "Least 0.6 m; most $\\frac23$ m",
  },
  nonExample: {
    text: "0.6, 0.65 and 0.7: all decimals already.",
    why: "No fractions to convert: just line up the places and compare.",
  },
  hinge: {
    prompt: "Order −4, −9 and 2, smallest first.",
    options: [
      {
        text: "−4, −9, 2",
        means: "Ordered the negatives by their size, not their place on the line.",
      },
      { text: "−9, −4, 2", correct: true, means: "−9 is furthest below zero." },
      { text: "2, −4, −9", means: "Largest first." },
    ],
  },
  faded: [
    {
      problem: "Order 0.4, 0.35 and 0.345, smallest first.",
      steps: [
        { step: "Same places", result: "0.400, 0.350, 0.345" },
        { step: "Compare", result: "0.345, 0.35, 0.4" },
      ],
      answer: "0.345, 0.35, 0.4",
    },
    {
      problem: "Order $\\frac35$, 0.58 and $\\frac{7}{12}$, smallest first.",
      steps: [
        { step: "Decimals", result: "0.600, 0.580, 0.583" },
        { step: "Compare", result: "0.58, $\\frac{7}{12}$, $\\frac35$" },
      ],
      answer: "0.58, $\\frac{7}{12}$, $\\frac35$",
    },
    {
      problem: "Order −6.2, −6.02 and −6.5, smallest first.",
      steps: [
        { step: "Same places", result: "−6.20, −6.02, −6.50" },
        { step: "Below zero, further down is smaller", result: "−6.5 is furthest" },
        { step: "Order", result: "−6.5, −6.2, −6.02" },
      ],
      answer: "−6.5, −6.2, −6.02",
    },
  ],
  youDo: {
    problem: "Order $\\frac38$, 0.4, $\\frac13$ and 0.35, smallest first.",
    steps: [
      { step: "Write every fraction as a decimal", result: "0.375, 0.333" },
      { step: "Same number of decimal places", result: "0.375, 0.400, 0.333, 0.350" },
      { step: "Compare place by place", result: "$\\frac13$, 0.35, $\\frac38$, 0.4" },
    ],
    answer: "$\\frac13$, 0.35, $\\frac38$, 0.4",
  },
  change: [
    {
      prompt: "Bigger: 0.4 or 0.35?",
      answer: "0.4",
      vary: (r) => {
        const [d, k] = [r.int(2, 9), r.int(1, 9)];
        return {
          prompt: `Bigger: ${tn(d / 10)} or ${tn((10 * d - k) / 100)}?`,
          answer: tn(d / 10),
        };
      },
    },
    {
      prompt: "Bigger: 0.4 or 0.345?",
      changed: "More digits.",
      answer: "0.4",
      vary: (r) => {
        const [d, k] = [r.int(2, 9), r.int(11, 99)];
        if (k % 10 === 0) reject();
        return {
          prompt: `Bigger: ${tn(d / 10)} or ${tn((100 * d - k) / 1000)}?`,
          answer: tn(d / 10),
        };
      },
    },
    {
      prompt: "Bigger: 0.04 or 0.35?",
      changed: "A zero after the point.",
      answer: "0.35",
      vary: (r) => {
        const [d, b] = [r.int(1, 9), r.int(11, 99)];
        if (b % 10 === 0) reject();
        return { prompt: `Bigger: ${tn(d / 100)} or ${tn(b / 100)}?`, answer: tn(b / 100) };
      },
    },
    {
      prompt: "Bigger: −0.4 or −0.35?",
      changed: "Below zero.",
      answer: "−0.35",
      vary: (r) => {
        const [d, k] = [r.int(2, 9), r.int(1, 9)];
        return {
          prompt: `Bigger: ${tn(-d / 10)} or ${tn(-(10 * d - k) / 100)}?`,
          answer: tn(-(10 * d - k) / 100),
        };
      },
    },
    {
      prompt: "Bigger: $\\frac25$ or 0.35?",
      changed: "A fraction.",
      answer: "$\\frac25$",
      vary: (r) => {
        const [n, d] = r.pick([
          [1, 4],
          [3, 4],
          [2, 5],
          [3, 5],
          [4, 5],
          [3, 8],
          [5, 8],
          [7, 10],
          [3, 20],
        ] as const);
        const x = round(n / d + r.pick([-0.05, -0.03, -0.01, 0.01, 0.03, 0.05]), 2);
        return {
          prompt: `Bigger: $${fr(n, d)}$ or ${tn(x)}?`,
          answer: x > n / d ? tn(x) : `$${fr(n, d)}$`,
        };
      },
    },
  ],
  unknown: [
    {
      prompt: "Give a decimal between $\\frac13$ and $\\frac25$.",
      answer: "Such as 0.35",
      vary: (r) => {
        const fs = [
          [1, 5],
          [1, 4],
          [1, 3],
          [2, 5],
          [1, 2],
          [3, 5],
          [2, 3],
          [3, 4],
          [4, 5],
        ] as const;
        const i = r.int(0, fs.length - 2);
        const [[a, b], [c, d]] = [fs[i] ?? [1, 5], fs[i + 1] ?? [1, 4]];
        return {
          prompt: `Give a decimal between $${fr(a, b)}$ and $${fr(c, d)}$.`,
          answer: `Such as ${tn(round((a / b + c / d) / 2, 3))}`,
        };
      },
    },
    {
      prompt: "Which is largest: $\\frac35$, 0.58, $\\frac{4}{7}$?",
      answer: "$\\frac35$",
      vary: (r) => {
        const pool = [
          [1, 3],
          [2, 5],
          [3, 7],
          [4, 9],
          [1, 2],
          [5, 9],
          [4, 7],
          [3, 5],
          [5, 8],
          [2, 3],
          [7, 10],
          [5, 7],
          [3, 4],
        ] as const;
        const [[a, b], [c, d]] = draw(
          r,
          pool,
          2,
          (p, q) => Math.abs(p[0] / p[1] - q[0] / q[1]) > 0.02,
        );
        const x = round(a / b + r.pick([-0.02, 0.02]), 2);
        const items = [
          { show: `$${fr(a, b)}$`, v: a / b },
          { show: tn(x), v: x },
          { show: `$${fr(c, d)}$`, v: c / d },
        ];
        const best = items.reduce((p, q) => (q.v > p.v ? q : p));
        return {
          prompt: `Which is largest: ${items.map((t) => t.show).join(", ")}?`,
          answer: best.show,
        };
      },
    },
    {
      prompt: "$\\frac38$ as a decimal is…",
      answer: "0.375",
      vary: (r) => {
        const d = r.pick([4, 5, 8, 20, 25]);
        const n = r.pick(range(1, d - 1).filter((x) => hcfOf(x, d) === 1));
        return { prompt: `$${fr(n, d)}$ as a decimal is…`, answer: tn(n / d) };
      },
    },
    {
      prompt: "Which is smallest: −6.2, −6.02, −6.25?",
      answer: "−6.25",
      vary: (r) => {
        const [w, d, e] = [r.int(1, 9), r.int(1, 9), r.int(1, 9)];
        const xs = r.shuffle([-(w + d / 10), -(w + d / 100), -(w + d / 10 + e / 100)]);
        return {
          prompt: `Which is smallest: ${xs.map(tn).join(", ")}?`,
          answer: tn(-(w + d / 10 + e / 100)),
        };
      },
    },
  ],
  contexts: [
    {
      problem: "Three bags of flour: 1.25 kg, $1\\frac15$ kg and 1.3 kg. Which is lightest?",
      steps: [
        { step: "Decimals", result: "1.25, 1.20, 1.30" },
        { step: "Compare", result: "$1\\frac15$ kg" },
      ],
      answer: "$1\\frac15$ kg",
    },
    {
      problem: "Overnight lows: −2.5 °C, −3 °C, −2.45 °C. Which was coldest?",
      steps: [
        { step: "Same places", result: "−2.50, −3.00, −2.45" },
        { step: "Furthest below zero", result: "−3 °C" },
      ],
      answer: "−3 °C",
    },
  ],
  exit: [
    { prompt: "Which is largest: $\\frac35$, 0.55, $\\frac{7}{12}$?", answer: "$\\frac35$" },
    { prompt: "Which is smallest: −6.2, −6.5, −6.02?", answer: "−6.5" },
    {
      prompt: "Runners finish in 12.5 s, $12\\frac38$ s and 12.45 s. Who won?",
      answer: "$12\\frac38$ s",
    },
  ],
};

const symbols: TeachPlan = {
  lesson: "gf-calculation/symbols",
  preflight: [
    {
      prompt: "Is $5 > 3$ true?",
      answer: "Yes",
      reteach: "The open end faces the bigger number: 5 is bigger.",
    },
    {
      prompt: "Which symbol goes between 7 and 9: 7 ? 9",
      answer: "<",
      reteach: "7 is less than 9, and the point faces the smaller.",
    },
    {
      prompt: "Does 'at least 18' include 18?",
      answer: "Yes",
      reteach: "At least 18 means 18 or more.",
    },
  ],
  problem: {
    title: "The lift sign",
    context: "A lift sign says “Maximum 8 people”.",
    find: "The rule for the number of people, p, with a symbol.",
    steps: [
      { step: "Read the words", result: "maximum: at most" },
      { step: "At most: ≤", result: "$p \\le 8$" },
      { step: "Check the end value: in or out?", result: "8 people is allowed: in" },
    ],
    answer: "$p \\le 8$",
  },
  nonExample: {
    text: "$p = 8$",
    why: "That says exactly 8. The sign allows any number up to 8.",
  },
  hinge: {
    prompt: "List the whole numbers with $3 \\le n < 6$.",
    options: [
      { text: "3, 4, 5, 6", means: "Included 6: < leaves it out." },
      { text: "4, 5", means: "Left out 3: ≤ includes it." },
      { text: "3, 4, 5", correct: true, means: "3 in, 6 out." },
    ],
  },
  faded: [
    {
      problem: "Write “you must be at least 18” for age a.",
      steps: [
        { step: "At least", result: "≥" },
        { step: "Write it", result: "$a \\ge 18$" },
      ],
      answer: "$a \\ge 18$",
    },
    {
      problem: "Write “less than 5 kg” for mass m.",
      steps: [
        { step: "Less than", result: "<" },
        { step: "Write it", result: "$m < 5$" },
      ],
      answer: "$m < 5$",
    },
    {
      problem: "List the whole numbers with $-1 \\le n < 2$.",
      steps: [
        { step: "The ends", result: "−1 in; 2 out" },
        { step: "Between", result: "0, 1" },
        { step: "List", result: "−1, 0, 1" },
      ],
      answer: "−1, 0, 1",
    },
  ],
  youDo: {
    problem:
      "A ride says “You must be over 1.2 m tall”. Write it for height h. Can a 1.2 m child ride?",
    steps: [
      { step: "Read the words", result: "over: more than" },
      { step: "More than: >", result: "$h > 1.2$" },
      { step: "Check the end value", result: "1.2 is out" },
    ],
    answer: "$h > 1.2$; no",
  },
  change: [
    {
      prompt: "Whole numbers with $3 \\le n \\le 6$?",
      answer: "3, 4, 5, 6",
      vary: (r) => {
        const a = r.int(-3, 8);
        const b = r.int(a + 2, a + 5);
        return {
          prompt: `Whole numbers with $${ln(a)} \\le n \\le ${ln(b)}$?`,
          answer: range(a, b).map(tn).join(", "),
        };
      },
    },
    {
      prompt: "With $3 \\le n < 6$?",
      changed: "6 left out.",
      answer: "3, 4, 5",
      vary: (r) => {
        const a = r.int(-3, 8);
        const b = r.int(a + 2, a + 5);
        return {
          prompt: `Whole numbers with $${ln(a)} \\le n < ${ln(b)}$?`,
          answer: range(a, b - 1)
            .map(tn)
            .join(", "),
        };
      },
    },
    {
      prompt: "With $3 < n < 6$?",
      changed: "3 left out too.",
      answer: "4, 5",
      vary: (r) => {
        const a = r.int(-3, 8);
        const b = r.int(a + 3, a + 6);
        return {
          prompt: `Whole numbers with $${ln(a)} < n < ${ln(b)}$?`,
          answer: range(a + 1, b - 1)
            .map(tn)
            .join(", "),
        };
      },
    },
    {
      prompt: "With $3 < n \\le 6$?",
      changed: "6 back in.",
      answer: "4, 5, 6",
      vary: (r) => {
        const a = r.int(-3, 8);
        const b = r.int(a + 2, a + 5);
        return {
          prompt: `Whole numbers with $${ln(a)} < n \\le ${ln(b)}$?`,
          answer: range(a + 1, b)
            .map(tn)
            .join(", "),
        };
      },
    },
    {
      prompt: "With $-2 < n \\le 1$?",
      changed: "Below zero.",
      answer: "−1, 0, 1",
      vary: (r) => {
        const a = r.int(-8, -2);
        const b = r.int(a + 2, 3);
        return {
          prompt: `Whole numbers with $${ln(a)} < n \\le ${ln(b)}$?`,
          answer: range(a + 1, b)
            .map(tn)
            .join(", "),
        };
      },
    },
  ],
  unknown: [
    {
      prompt: "“More than 4” is…",
      answer: "$n > 4$",
      vary: (r) => {
        const [words, sign] = r.pick([
          ["More than", ">"],
          ["Less than", "<"],
          ["At least", "\\ge"],
          ["At most", "\\le"],
        ] as const);
        const n = r.int(-5, 20);
        return { prompt: `“${words} ${tn(n)}” is…`, answer: `$n ${sign} ${ln(n)}$` };
      },
    },
    {
      prompt: "Write an inequality whose whole numbers are 2, 3, 4.",
      answer: "Such as $2 \\le n \\le 4$",
      vary: (r) => {
        const a = r.int(-4, 9);
        const b = r.int(a + 1, a + 4);
        return {
          prompt: `Write an inequality whose whole numbers are ${range(a, b).map(tn).join(", ")}.`,
          answer: `Such as $${ln(a)} \\le n \\le ${ln(b)}$`,
        };
      },
    },
    {
      prompt: "$x \\ge 5$: is 5 a solution?",
      answer: "Yes",
      vary: (r) => {
        const [sign, test] = r.pick([
          ["\\ge", (p: number, q: number) => p >= q],
          ["\\le", (p: number, q: number) => p <= q],
          [">", (p: number, q: number) => p > q],
          ["<", (p: number, q: number) => p < q],
        ] as const);
        const n = r.int(-5, 12);
        const k = n + r.int(-1, 1);
        return {
          prompt: `$x ${sign} ${ln(n)}$: is ${tn(k)} a solution?`,
          answer: test(k, n) ? "Yes" : "No",
        };
      },
    },
    {
      prompt: "Which is true: $-3 < -5$ or $-3 > -5$?",
      answer: "$-3 > -5$",
      vary: (r) => {
        const [a, b] = draw(r, range(-9, 3), 2);
        const right = `$${ln(a)} ${a > b ? ">" : "<"} ${ln(b)}$`;
        return {
          prompt: `Which is true: $${ln(a)} < ${ln(b)}$ or $${ln(a)} > ${ln(b)}$?`,
          answer: right,
        };
      },
    },
  ],
  contexts: [
    {
      problem: "A parcel must weigh no more than 2 kg. Write it for mass m.",
      steps: [
        { step: "No more than: at most", result: "≤" },
        { step: "Write it", result: "$m \\le 2$" },
      ],
      answer: "$m \\le 2$",
    },
    {
      problem: "A film is for ages 12 and over. Write it for age a.",
      steps: [
        { step: "12 and over: at least", result: "≥" },
        { step: "Write it", result: "$a \\ge 12$" },
      ],
      answer: "$a \\ge 12$",
    },
  ],
  exit: [
    { prompt: "“More than 4” is…", answer: "$n > 4$" },
    { prompt: "Whole numbers with $-1 \\le n < 2$?", answer: "−1, 0, 1" },
    { prompt: "A bridge says “Max weight 7.5 t”. Write it for weight w.", answer: "$w \\le 7.5$" },
  ],
};

const negatives: TeachPlan = {
  lesson: "gf-calculation/negatives",
  preflight: [
    {
      prompt: "Work out $-3 + 5$.",
      answer: "2",
      reteach: "Start at −3, go up 5 on a number line.",
    },
    {
      prompt: "Work out $2 - 6$.",
      answer: "−4",
      reteach: "Start at 2, go down 6: past zero to −4.",
    },
    {
      prompt: "Work out $-4 \\times 3$.",
      answer: "−12",
      reteach: "Different signs multiply to a negative.",
    },
  ],
  problem: {
    title: "The diver",
    context: "A diver is at −12 m. She rises 5 m, then dives until she is 3 times as deep.",
    find: "Where she ends up.",
    steps: [
      { step: "Rising: add on the number line", result: "$-12 + 5 = -7$" },
      { step: "3 times as deep: × 3", result: "$-7 \\times 3$" },
      { step: "Different signs: negative", result: "$-21$" },
    ],
    answer: "−21 m",
  },
  nonExample: {
    text: "$12 + 5$",
    why: "No negatives: ordinary adding. The sign rules matter only with negatives.",
  },
  hinge: {
    prompt: "$-2 \\times -3 \\times -1$ is…",
    options: [
      { text: "6", means: "Lost the third negative." },
      { text: "−6", correct: true, means: "6, then × −1." },
      { text: "−5", means: "Added." },
    ],
  },
  faded: [
    {
      problem: "The difference between 4 °C and −18 °C.",
      steps: [
        { step: "Take away", result: "$4 - (-18)$" },
        { step: "Taking a negative: add", result: "22 °C" },
      ],
      answer: "22 °C",
    },
    {
      problem: "Work out $-6 \\times -5$.",
      steps: [
        { step: "Same signs", result: "positive" },
        { step: "Multiply", result: "30" },
      ],
      answer: "30",
    },
    {
      problem: "Work out $15 \\div -3 + 2$.",
      steps: [
        { step: "Divide first", result: "$15 \\div -3$" },
        { step: "Different signs", result: "−5" },
        { step: "Add", result: "−3" },
      ],
      answer: "−3",
    },
  ],
  youDo: {
    problem: "A freezer is at −18 °C. It warms by 6 °C, then the temperature halves. Where is it?",
    steps: [
      { step: "Warming: add", result: "$-18 + 6 = -12$" },
      { step: "Halve: ÷ 2", result: "$-12 \\div 2$" },
      { step: "Different signs: negative", result: "−6 °C" },
    ],
    answer: "−6 °C",
  },
  change: [
    {
      prompt: "$-2 \\times -3$",
      answer: "6",
      vary: (r) => {
        const [a, b] = [r.int(2, 12), r.int(2, 12)];
        return { prompt: `$-${a} \\times -${b}$`, answer: `${a * b}` };
      },
    },
    {
      prompt: "$-2 \\times -3 \\times -1$",
      changed: "A third negative.",
      answer: "−6",
      vary: (r) => {
        const [a, b, c] = [r.int(2, 6), r.int(2, 6), r.int(1, 4)];
        return { prompt: `$-${a} \\times -${b} \\times -${c}$`, answer: tn(-a * b * c) };
      },
    },
    {
      prompt: "$-2 \\times -3 \\times -1 \\times -1$",
      changed: "A fourth.",
      answer: "6",
      vary: (r) => {
        const [a, b, c, d] = [r.int(2, 5), r.int(2, 5), r.int(1, 3), r.int(1, 3)];
        return {
          prompt: `$-${a} \\times -${b} \\times -${c} \\times -${d}$`,
          answer: `${a * b * c * d}`,
        };
      },
    },
    {
      prompt: "$(-1)^5$",
      changed: "A power.",
      answer: "−1",
      vary: (r) => {
        const n = r.int(2, 12);
        return { prompt: `$(-1)^{${n}}$`, answer: n % 2 === 0 ? "1" : "−1" };
      },
    },
    {
      prompt: "$(-2)^2$",
      changed: "Squared.",
      answer: "4",
      vary: (r) => {
        const n = r.pick([2, 3]);
        const b = r.int(2, n === 2 ? 12 : 5);
        return { prompt: `$(-${b})^${n}$`, answer: tn((-b) ** n) };
      },
    },
  ],
  unknown: [
    {
      prompt: "$-4 \\times \\square = 20$. Find □.",
      answer: "−5",
      vary: (r) => {
        const [a, b, pos] = [r.int(2, 9), r.int(2, 9), r.bool()];
        return {
          prompt: `$-${a} \\times \\square = ${ln(pos ? a * b : -a * b)}$. Find □.`,
          answer: tn(pos ? -b : b),
        };
      },
    },
    {
      prompt: "$\\square - 7 = -2$. Find □.",
      answer: "5",
      vary: (r) => {
        const [b, c] = [r.int(2, 12), r.int(-9, -1)];
        return { prompt: `$\\square - ${b} = ${c}$. Find □.`, answer: tn(c + b) };
      },
    },
    {
      prompt: "$\\square \\div -3 = 6$. Find □.",
      answer: "−18",
      vary: (r) => {
        const [b, c] = [r.int(2, 9), r.int(2, 9)];
        const neg = r.bool();
        return {
          prompt: `$\\square \\div -${b} = ${neg ? -c : c}$. Find □.`,
          answer: tn(neg ? b * c : -b * c),
        };
      },
    },
    {
      prompt: "Two numbers multiply to −12 and add to 1. Find them.",
      answer: "4 and −3",
      vary: (r) => {
        const [q, p] = draw(r, range(1, 9), 2, (a, b) => a < b);
        const flip = r.bool();
        const [x, y] = flip ? [-p, q] : [p, -q];
        return {
          prompt: `Two numbers multiply to ${tn(x * y)} and add to ${tn(x + y)}. Find them.`,
          answer: `${tn(x)} and ${tn(y)}`,
        };
      },
    },
  ],
  contexts: [
    {
      problem: "A bank balance is −£35. £60 is paid in. The new balance?",
      steps: [
        { step: "Add", result: "$-35 + 60$" },
        { step: "So", result: "£25" },
      ],
      answer: "£25",
    },
    {
      problem:
        "Overnight the temperature falls 2 °C an hour for 5 hours from 3 °C. The temperature then?",
      steps: [
        { step: "The fall", result: "$-2 \\times 5 = -10$" },
        { step: "Add", result: "$3 - 10 = -7$" },
      ],
      answer: "−7 °C",
    },
  ],
  exit: [
    { prompt: "$-6 \\times -5$", answer: "30" },
    { prompt: "$\\square \\times -4 = 28$. Find □.", answer: "−7" },
    { prompt: "A submarine at −40 m rises 15 m. Where is it?", answer: "−25 m" },
  ],
};

const decimals: TeachPlan = {
  lesson: "gf-calculation/decimals",
  preflight: [
    {
      prompt: "Work out $24 \\times 3$.",
      answer: "72",
      reteach: "$20 \\times 3 = 60$, $4 \\times 3 = 12$.",
    },
    {
      prompt: "Work out $0.6 \\times 10$.",
      answer: "6",
      reteach: "Times 10 moves each digit one place left.",
    },
    {
      prompt: "How many decimal places in 0.35?",
      answer: "2",
      reteach: "Count the digits after the point.",
    },
  ],
  problem: {
    title: "Cutting rope",
    context: "A 7.2 m rope is cut into pieces 0.06 m long. There's no calculator.",
    find: "How many pieces there are.",
    steps: [
      { step: "÷: times both by 100", result: "$720 \\div 6$" },
      { step: "Divide by the whole number", result: "120" },
    ],
    answer: "120 pieces",
  },
  nonExample: {
    text: "$720 \\div 6$",
    why: "Already whole numbers: nothing to move. Just divide.",
  },
  hinge: {
    prompt: "$8.4 \\div 0.2$ is…",
    options: [
      { text: "4.2", means: "Divided by 2, not 0.2." },
      { text: "42", correct: true, means: "$84 \\div 2$." },
      { text: "1.68", means: "Multiplied." },
    ],
  },
  faded: [
    {
      problem: "Work out $4.80 \\times 0.35$.",
      steps: [
        { step: "As whole numbers", result: "$48 \\times 35 = 1680$" },
        { step: "3 decimal places", result: "1.680" },
      ],
      answer: "1.68",
    },
    {
      problem: "Work out $6 \\div 0.3$.",
      steps: [
        { step: "Times both by 10", result: "$60 \\div 3$" },
        { step: "Divide", result: "20" },
      ],
      answer: "20",
    },
    {
      problem: "Work out $2.5 \\times 1.2$.",
      steps: [
        { step: "As whole numbers", result: "$25 \\times 12 = 300$" },
        { step: "Decimal places", result: "2" },
        { step: "Place the point", result: "3.00" },
      ],
      answer: "3",
    },
  ],
  youDo: {
    problem: "Ham costs £4.80 a kilogram. What do 0.35 kg cost?",
    steps: [
      { step: "Multiply as whole numbers", result: "$480 \\times 35 = 16\\,800$" },
      { step: "Count the decimal places", result: "4" },
      { step: "Place the point", result: "1.6800: £1.68" },
    ],
    answer: "£1.68",
  },
  change: [
    {
      prompt: "$8.4 \\div 2$",
      answer: "4.2",
      vary: (r) => {
        const [b, k] = [r.int(2, 9), r.int(2, 20)];
        if (k % 10 === 0) reject();
        return { prompt: `$${ln((b * k) / 10)} \\div ${b}$`, answer: tn(k / 10) };
      },
    },
    {
      prompt: "$8.4 \\div 0.2$",
      changed: "Divide by a decimal.",
      answer: "42",
      vary: (r) => {
        const [b, k] = [r.int(2, 9), r.int(2, 20)];
        return { prompt: `$${ln((b * k) / 10)} \\div ${ln(b / 10)}$`, answer: tn(k) };
      },
    },
    {
      prompt: "$8.4 \\div 0.02$",
      changed: "Smaller still.",
      answer: "420",
      vary: (r) => {
        const [b, k] = [r.int(2, 9), r.int(2, 20)];
        return { prompt: `$${ln((b * k) / 10)} \\div ${ln(b / 100)}$`, answer: tn(10 * k) };
      },
    },
    {
      prompt: "$0.84 \\div 0.2$",
      changed: "A smaller number.",
      answer: "4.2",
      vary: (r) => {
        const [b, k] = [r.int(2, 9), r.int(2, 20)];
        if (k % 10 === 0) reject();
        return { prompt: `$${ln((b * k) / 100)} \\div ${ln(b / 10)}$`, answer: tn(k / 10) };
      },
    },
    {
      prompt: "$8.4 \\times 0.2$",
      changed: "Multiply.",
      answer: "1.68",
      vary: (r) => {
        const [a, b] = [r.int(11, 99), r.int(2, 9)];
        if (a % 10 === 0) reject();
        return { prompt: `$${ln(a / 10)} \\times ${ln(b / 10)}$`, answer: tn((a * b) / 100) };
      },
    },
  ],
  unknown: [
    {
      prompt: "$0.4 \\times \\square = 0.12$. Find □.",
      answer: "0.3",
      vary: (r) => {
        const [a, b] = [r.int(2, 9), r.int(2, 9)];
        return {
          prompt: `$${ln(a / 10)} \\times \\square = ${ln((a * b) / 100)}$. Find □.`,
          answer: tn(b / 10),
        };
      },
    },
    {
      prompt: "$\\square \\div 0.5 = 18$. Find □.",
      answer: "9",
      vary: (r) => {
        const d = r.pick([0.5, 0.25, 0.2, 0.1]);
        const n = r.pick(range(2, 40).filter((x) => Number.isInteger(x * d)));
        return { prompt: `$\\square \\div ${ln(d)} = ${n}$. Find □.`, answer: tn(n * d) };
      },
    },
    {
      prompt: "$0.3 \\times 0.2$: how many decimal places?",
      answer: "2: 0.06",
      vary: (r) => {
        const [x, y] = [r.int(2, 9), r.int(2, 9)];
        if ((x * y) % 10 === 0) reject();
        const [p, q] = [r.int(1, 2), r.int(1, 2)];
        return {
          prompt: `$${ln(x / 10 ** p)} \\times ${ln(y / 10 ** q)}$: how many decimal places?`,
          answer: `${p + q}: ${tn((x * y) / 10 ** (p + q))}`,
        };
      },
    },
    {
      prompt: "Does dividing by 0.5 make a number bigger or smaller?",
      answer: "Bigger: it doubles",
    },
  ],
  contexts: [
    {
      problem: "Paint costs £3.60 a litre. What do 2.5 litres cost?",
      steps: [
        { step: "As whole numbers", result: "$360 \\times 25 = 9000$" },
        { step: "Place the point", result: "£9.00" },
      ],
      answer: "£9",
    },
    {
      problem: "How many 0.25 kg bags from 3.5 kg of sugar?",
      steps: [
        { step: "Times both by 100", result: "$350 \\div 25$" },
        { step: "Divide", result: "14" },
      ],
      answer: "14 bags",
    },
  ],
  exit: [
    { prompt: "$0.4 \\times 0.3$", answer: "0.12" },
    { prompt: "$\\square \\div 0.3 = 20$. Find □.", answer: "6" },
    { prompt: "How many 0.4 m pieces from a 6 m pipe?", answer: "15" },
  ],
};

const fractions: TeachPlan = {
  lesson: "gf-calculation/fractions",
  preflight: [
    {
      prompt: "$\\frac12 + \\frac14 =$",
      answer: "$\\frac34$",
      reteach: "Make the parts the same: $\\frac24 + \\frac14$.",
    },
    {
      prompt: "Write $2\\frac13$ as an improper fraction.",
      answer: "$\\frac73$",
      reteach: "2 wholes are 6 thirds, plus 1: 7 thirds.",
    },
    {
      prompt: "Write $\\frac{15}{4}$ as a mixed number.",
      answer: "$3\\frac34$",
      reteach: "4 goes into 15 three times, 3 over.",
    },
  ],
  problem: {
    title: "Shelves",
    context: "A plank is $5\\frac14$ m long. Each shelf is $\\frac34$ m.",
    find: "How many shelves you can cut.",
    steps: [
      { step: "Turn mixed numbers into improper fractions", result: "$\\frac{21}{4}$" },
      { step: "÷: flip the second, then ×", result: "$\\frac{21}{4} \\times \\frac43$" },
      { step: "Simplify", result: "7" },
    ],
    answer: "7 shelves",
  },
  nonExample: {
    text: "$\\frac34 + \\frac34$",
    why: "The bottoms already match: add the tops. No flipping or converting.",
  },
  hinge: {
    prompt: "$2\\frac12 \\times 1\\frac12$ is…",
    options: [
      { text: "$2\\frac14$", means: "Multiplied wholes and parts separately." },
      { text: "$3\\frac34$", correct: true, means: "$\\frac52 \\times \\frac32 = \\frac{15}{4}$." },
      { text: "4", means: "Added." },
    ],
  },
  faded: [
    {
      problem: "Work out $\\frac35 + \\frac14$.",
      steps: [
        { step: "Common denominator", result: "$\\frac{12}{20} + \\frac{5}{20}$" },
        { step: "Add", result: "$\\frac{17}{20}$" },
      ],
      answer: "$\\frac{17}{20}$",
    },
    {
      problem: "Work out $\\frac23 \\div \\frac16$.",
      steps: [
        { step: "Flip and ×", result: "$\\frac23 \\times \\frac61$" },
        { step: "Simplify", result: "4" },
      ],
      answer: "4",
    },
    {
      problem: "Work out $2\\frac13 + 1\\frac34$.",
      steps: [
        { step: "Improper", result: "$\\frac73 + \\frac74$" },
        {
          step: "Common denominator",
          result: "$\\frac{28}{12} + \\frac{21}{12} = \\frac{49}{12}$",
        },
        { step: "Mixed number", result: "$4\\frac{1}{12}$" },
      ],
      answer: "$4\\frac{1}{12}$",
    },
  ],
  youDo: {
    problem: "Work out $3\\frac12 \\div 1\\frac14$.",
    steps: [
      { step: "Turn mixed numbers into improper fractions", result: "$\\frac72 \\div \\frac54$" },
      { step: "Flip the second, then ×", result: "$\\frac72 \\times \\frac45 = \\frac{28}{10}$" },
      { step: "Simplify, as a mixed number", result: "$2\\frac45$" },
    ],
    answer: "$2\\frac45$",
  },
  change: [
    {
      prompt: "$2\\frac12 + 1\\frac12$",
      answer: "4",
      vary: (r) => {
        const q = r.int(2, 8);
        const [a, b] = [r.int(1, 4), r.int(1, 4)];
        const [p, s] = [r.int(1, q - 1), r.int(1, q - 1)];
        return {
          prompt: `$${mix(a * q + p, q)} + ${mix(b * q + s, q)}$`,
          answer: `$${mix(a * q + p + b * q + s, q)}$`,
        };
      },
    },
    {
      prompt: "$2\\frac12 - 1\\frac12$",
      changed: "Take away.",
      answer: "1",
      vary: (r) => {
        const q = r.int(2, 8);
        const [b, k] = [r.int(1, 4), r.int(1, 3)];
        const [p, s] = [r.int(1, q - 1), r.int(1, q - 1)];
        return {
          prompt: `$${mix((b + k) * q + p, q)} - ${mix(b * q + s, q)}$`,
          answer: `$${mix(k * q + p - s, q)}$`,
        };
      },
    },
    {
      prompt: "$2\\frac12 \\times 1\\frac12$",
      changed: "Multiply.",
      answer: "$3\\frac34$",
      vary: (r) => {
        const [q, t] = [r.int(2, 5), r.int(2, 5)];
        const [a, b] = [r.int(1, 3), r.int(1, 3)];
        const [p, s] = [r.int(1, q - 1), r.int(1, t - 1)];
        const [m, n] = [a * q + p, b * t + s];
        return { prompt: `$${mix(m, q)} \\times ${mix(n, t)}$`, answer: `$${mix(m * n, q * t)}$` };
      },
    },
    {
      prompt: "$2\\frac12 \\div 1\\frac12$",
      changed: "Divide.",
      answer: "$1\\frac23$",
      vary: (r) => {
        const [q, t] = [r.int(2, 5), r.int(2, 5)];
        const [a, b] = [r.int(1, 3), r.int(1, 3)];
        const [p, s] = [r.int(1, q - 1), r.int(1, t - 1)];
        const [m, n] = [a * q + p, b * t + s];
        return { prompt: `$${mix(m, q)} \\div ${mix(n, t)}$`, answer: `$${mix(m * t, q * n)}$` };
      },
    },
    {
      prompt: "$2\\frac12 \\div \\frac12$",
      changed: "Divide by a half.",
      answer: "5",
      vary: (r) => {
        const q = r.int(2, 6);
        const [a, p] = [r.int(1, 5), r.int(1, q - 1)];
        if (hcfOf(p, q) !== 1) reject();
        return { prompt: `$${mix(a * q + p, q)} \\div ${fr(1, q)}$`, answer: `${a * q + p}` };
      },
    },
  ],
  unknown: [
    {
      prompt: "$\\frac34 \\times \\square = \\frac{3}{10}$. Find □.",
      answer: "$\\frac25$",
      vary: (r) => {
        const [a, b] = draw(r, range(1, 9), 2, (x, y) => x < y && hcfOf(x, y) === 1);
        const [c, d] = draw(r, range(1, 9), 2, (x, y) => x < y && hcfOf(x, y) === 1);
        return {
          prompt: `$${fr(a, b)} \\times \\square = ${fr(a * c, b * d)}$. Find □.`,
          answer: `$${fr(c, d)}$`,
        };
      },
    },
    {
      prompt: "$\\square - \\frac13 = \\frac12$. Find □.",
      answer: "$\\frac56$",
      vary: (r) => {
        const [a, b] = draw(r, range(1, 6), 2, (x, y) => x < y && hcfOf(x, y) === 1);
        const [c, d] = draw(r, range(1, 6), 2, (x, y) => x < y && hcfOf(x, y) === 1);
        if (b === d) reject();
        return {
          prompt: `$\\square - ${fr(a, b)} = ${fr(c, d)}$. Find □.`,
          answer: `$${mix(a * d + c * b, b * d)}$`,
        };
      },
    },
    {
      prompt: "How many $\\frac14$s in 3?",
      answer: "12",
      vary: (r) => {
        const [q, n] = [r.int(2, 10), r.int(2, 9)];
        return { prompt: `How many $${fr(1, q)}$s in ${n}?`, answer: `${n * q}` };
      },
    },
    { prompt: "Does dividing by $\\frac12$ halve or double?", answer: "Double" },
  ],
  contexts: [
    {
      problem:
        "A recipe needs $\\frac23$ cup of milk; you make $1\\frac12$ times it. How much milk?",
      steps: [
        { step: "Multiply", result: "$\\frac23 \\times \\frac32$" },
        { step: "Simplify", result: "1" },
      ],
      answer: "1 cup",
    },
    {
      problem: "A $4\\frac12$ m ribbon is cut into $\\frac34$ m pieces. How many?",
      steps: [
        { step: "Divide", result: "$\\frac92 \\times \\frac43$" },
        { step: "Simplify", result: "6" },
      ],
      answer: "6 pieces",
    },
  ],
  exit: [
    { prompt: "$\\frac34 \\times \\frac25$", answer: "$\\frac{3}{10}$" },
    { prompt: "$\\square \\div \\frac12 = 3$. Find □.", answer: "$1\\frac12$" },
    { prompt: "A $6\\frac14$ kg sack fills bags of $1\\frac14$ kg. How many bags?", answer: "5" },
  ],
};

const bigAndSmall: TeachPlan = {
  lesson: "gf-calculation/big-and-small",
  preflight: [
    {
      prompt: "How many zeros in one million?",
      answer: "6",
      reteach: "1 000 000: two groups of three zeros, so six.",
    },
    {
      prompt: "Work out $0.7 \\div 10$.",
      answer: "0.07",
      reteach: "Divide by 10: each digit moves one place right.",
    },
    {
      prompt: "Write 4.5 thousand in figures.",
      answer: "4500",
      reteach: "Times by 1000: $4.5 \\times 1000 = 4500$.",
    },
  ],
  problem: {
    title: "Headlines",
    context: "A headline says: “UK population: 67.4 million.”",
    find: "That number in figures.",
    steps: [
      { step: "A million: 6 zeros", result: "1 000 000" },
      { step: "Times by 1 000 000", result: "$67.4 \\times 1\\,000\\,000$" },
      { step: "Write it", result: "67 400 000" },
    ],
    answer: "67 400 000",
  },
  nonExample: {
    text: "“67 thousand”.",
    why: "A thousand has 3 zeros, not 6: 67 000 is a thousand times smaller.",
  },
  hinge: {
    prompt: "0.035 as a fraction is…",
    options: [
      { text: "$\\frac{35}{100}$", means: "Named the wrong column." },
      { text: "$\\frac{35}{1000}$", correct: true, means: "The 5 is in the thousandths." },
      { text: "$\\frac{3}{5}$", means: "Read the digits." },
    ],
  },
  faded: [
    {
      problem: "Write £1.2 billion in figures.",
      steps: [
        { step: "A billion", result: "9 zeros" },
        { step: "Multiply", result: "1 200 000 000" },
      ],
      answer: "£1 200 000 000",
    },
    {
      problem: "Write 5.2 million in figures.",
      steps: [
        { step: "A million", result: "6 zeros" },
        { step: "Multiply", result: "5 200 000" },
      ],
      answer: "5 200 000",
    },
    {
      problem: "Write 0.0035 as a fraction.",
      steps: [
        { step: "The last digit's column", result: "ten-thousandths" },
        { step: "The digits", result: "35" },
        { step: "Write it", result: "$\\frac{35}{10\\,000}$" },
      ],
      answer: "$\\frac{35}{10\\,000}$",
    },
  ],
  youDo: {
    problem: "A virus is 0.00012 mm across. Write it as a fraction.",
    steps: [
      { step: "Name the column of the last digit", result: "hundred-thousandths" },
      { step: "The digits", result: "12" },
      { step: "Write it", result: "$\\frac{12}{100\\,000}$" },
    ],
    answer: "$\\frac{12}{100\\,000}$ mm",
  },
  change: [
    {
      prompt: "3.5 as a fraction?",
      answer: "$\\frac{35}{10}$",
      vary: (r) => {
        const n = r.int(11, 99);
        if (n % 10 === 0) reject();
        return { prompt: `${tn(n / 10)} as a fraction?`, answer: `$\\frac{${n}}{10}$` };
      },
    },
    {
      prompt: "0.35?",
      changed: "Ten times smaller.",
      answer: "$\\frac{35}{100}$",
      vary: (r) => {
        const n = r.int(11, 99);
        if (n % 10 === 0) reject();
        return { prompt: `${tn(n / 100)} as a fraction?`, answer: `$\\frac{${n}}{100}$` };
      },
    },
    {
      prompt: "0.035?",
      changed: "Smaller again.",
      answer: "$\\frac{35}{1000}$",
      vary: (r) => {
        const n = r.int(11, 99);
        if (n % 10 === 0) reject();
        return { prompt: `${tn(n / 1000)} as a fraction?`, answer: `$\\frac{${n}}{1000}$` };
      },
    },
    {
      prompt: "0.0035?",
      changed: "Smaller again.",
      answer: "$\\frac{35}{10\\,000}$",
      vary: (r) => {
        const n = r.int(11, 99);
        if (n % 10 === 0) reject();
        return { prompt: `${tn(n / 10000)} as a fraction?`, answer: `$\\frac{${n}}{10\\,000}$` };
      },
    },
    {
      prompt: "3.5 million?",
      changed: "Big, not small.",
      answer: "3 500 000",
      vary: (r) => {
        const n = r.int(11, 99);
        if (n % 10 === 0) reject();
        return { prompt: `${tn(n / 10)} million?`, answer: tn(n * 100000) };
      },
    },
  ],
  unknown: [
    { prompt: "One billion is…", answer: "1 000 000 000" },
    { prompt: "How many millions in a billion?", answer: "1000" },
    {
      prompt: "Which is largest: 0.05, 0.005, 0.0499?",
      answer: "0.05",
      vary: (r) => {
        const d = r.int(2, 9);
        const xs = r.shuffle([d / 100, d / 1000, (100 * d - 1) / 10000]);
        return { prompt: `Which is largest: ${xs.map(tn).join(", ")}?`, answer: tn(d / 100) };
      },
    },
    {
      prompt: "2 500 000 in millions?",
      answer: "2.5 million",
      vary: (r) => {
        const n = r.int(11, 99);
        if (n % 10 === 0) reject();
        return { prompt: `${tn(n * 100000)} in millions?`, answer: `${tn(n / 10)} million` };
      },
    },
  ],
  contexts: [
    {
      problem: "A football club is sold for £2.3 billion. In figures?",
      steps: [
        { step: "A billion", result: "9 zeros" },
        { step: "Multiply", result: "£2 300 000 000" },
      ],
      answer: "£2 300 000 000",
    },
    {
      problem: "A grain of sand weighs 0.0007 g. As a fraction?",
      steps: [
        { step: "Last digit's column", result: "ten-thousandths" },
        { step: "Write it", result: "$\\frac{7}{10\\,000}$" },
      ],
      answer: "$\\frac{7}{10\\,000}$ g",
    },
  ],
  exit: [
    { prompt: "5.2 million in figures?", answer: "5 200 000" },
    { prompt: "450 000 000 in millions?", answer: "450 million" },
    { prompt: "A town budget is £3.75 million. In figures?", answer: "£3 750 000" },
  ],
};

const inverse: TeachPlan = {
  lesson: "gf-calculation/inverse",
  preflight: [
    { prompt: "Work out $16 + 5$.", answer: "21", reteach: "Count on 5 from 16 on a number line." },
    {
      prompt: "Work out $21 \\div 3$.",
      answer: "7",
      reteach: "How many 3s make 21? Count in threes.",
    },
    { prompt: "What undoes × 3?", answer: "÷ 3", reteach: "Inverse operations undo each other." },
  ],
  problem: {
    title: "Think of a number",
    context: "Zoe thinks of a number. She multiplies it by 3, then takes away 5. She gets 16.",
    find: "Her number.",
    steps: [
      { step: "List the steps in order", result: "× 3, then − 5" },
      { step: "Undo the last step first", result: "$16 + 5 = 21$" },
      { step: "Then the first", result: "$21 \\div 3 = 7$" },
      { step: "Check", result: "$7 \\times 3 - 5 = 16$ ✓" },
    ],
    answer: "7",
  },
  nonExample: {
    text: "Undoing × 3 first.",
    why: "Undo in reverse order: the − 5 was done last, so it's undone first.",
  },
  hinge: {
    prompt: "“Subtract 3, then multiply by 5, gives 35.” The number is…",
    options: [
      { text: "4", means: "Undid − 3 by subtracting again." },
      { text: "10", correct: true, means: "$35 \\div 5 = 7$, then $7 + 3$." },
      { text: "7.6", means: "Undid in the wrong order." },
    ],
  },
  faded: [
    {
      problem: "× 2, then + 6, gives 20. The number?",
      steps: [
        { step: "Undo + 6", result: "14" },
        { step: "Undo × 2", result: "7" },
      ],
      answer: "7",
    },
    {
      problem: "÷ 4, then + 2, gives 30. The number?",
      steps: [
        { step: "Undo + 2", result: "28" },
        { step: "Undo ÷ 4", result: "112" },
      ],
      answer: "112",
    },
    {
      problem: "Square, then − 1, gives 80. The positive number?",
      steps: [
        { step: "The steps", result: "square, then − 1" },
        { step: "Undo − 1", result: "81" },
        { step: "Undo square: √", result: "9" },
      ],
      answer: "9",
    },
  ],
  youDo: {
    problem: "+ 4, then × 3, gives 27. The number?",
    steps: [
      { step: "List the steps in order", result: "+ 4, then × 3" },
      { step: "Undo the last step first", result: "$27 \\div 3 = 9$" },
      { step: "Then the first, and check", result: "$9 - 4 = 5$; $9 \\times 3 = 27$ ✓" },
    ],
    answer: "5",
  },
  change: [
    {
      prompt: "× 4, then + 2, gives 30.",
      answer: "7",
      vary: (r) => {
        const [a, b, x] = [r.int(2, 9), r.int(1, 9), r.int(1, 12)];
        return { prompt: `× ${a}, then + ${b}, gives ${a * x + b}.`, answer: `${x}` };
      },
    },
    {
      prompt: "+ 2, then × 4, gives 30.",
      changed: "Order swapped.",
      answer: "5.5",
      vary: (r) => {
        const [a, b] = [r.pick([2, 4]), r.int(1, 9)];
        const x = r.int(1, 12) + 0.5;
        return { prompt: `+ ${b}, then × ${a}, gives ${(x + b) * a}.`, answer: tn(x) };
      },
    },
    {
      prompt: "× 4, then − 2, gives 30.",
      changed: "Minus.",
      answer: "8",
      vary: (r) => {
        const [a, b, x] = [r.int(2, 9), r.int(1, 9), r.int(1, 12)];
        return { prompt: `× ${a}, then − ${b}, gives ${a * x - b}.`, answer: `${x}` };
      },
    },
    {
      prompt: "÷ 4, then + 2, gives 30.",
      changed: "Divide.",
      answer: "112",
      vary: (r) => {
        const [a, b, k] = [r.int(2, 9), r.int(1, 9), r.int(2, 15)];
        return { prompt: `÷ ${a}, then + ${b}, gives ${k + b}.`, answer: `${a * k}` };
      },
    },
    {
      prompt: "× 4, then + 2, gives −6.",
      changed: "A negative result.",
      answer: "−2",
      vary: (r) => {
        const [a, b, x] = [r.int(2, 9), r.int(1, 9), r.int(-9, -1)];
        return { prompt: `× ${a}, then + ${b}, gives ${tn(a * x + b)}.`, answer: tn(x) };
      },
    },
  ],
  unknown: [
    {
      prompt: "The inverse of × 7?",
      answer: "÷ 7",
      vary: (r) => {
        const [op, inv] = r.pick([
          ["×", "÷"],
          ["÷", "×"],
          ["+", "−"],
          ["−", "+"],
        ] as const);
        const n = r.int(2, 12);
        return { prompt: `The inverse of ${op} ${n}?`, answer: `${inv} ${n}` };
      },
    },
    {
      prompt: "The inverse of squaring?",
      answer: "Square root",
      vary: (r) => {
        const [op, answer] = r.pick([
          ["squaring", "Square root"],
          ["cubing", "Cube root"],
          ["square rooting", "Squaring"],
          ["halving", "Doubling"],
          ["doubling", "Halving"],
        ] as const);
        return { prompt: `The inverse of ${op}?`, answer };
      },
    },
    {
      prompt: "Check $23.4 \\div 6 = 3.9$ without dividing.",
      answer: "$3.9 \\times 6 = 23.4$ ✓",
      vary: (r) => {
        const [q, d] = [r.int(11, 99) / 10, r.int(2, 9)];
        return {
          prompt: `Check $${ln(q * d)} \\div ${d} = ${ln(q)}$ without dividing.`,
          answer: `$${ln(q)} \\times ${d} = ${ln(q * d)}$ ✓`,
        };
      },
    },
    {
      prompt: "A number × 5, then − 4, gives 31. Write it as an equation.",
      answer: "$5n - 4 = 31$",
      vary: (r) => {
        const [a, b, x] = [r.int(2, 9), r.int(1, 9), r.int(2, 12)];
        const minus = r.bool();
        return {
          prompt: `A number × ${a}, then ${minus ? "−" : "+"} ${b}, gives ${minus ? a * x - b : a * x + b}. Write it as an equation.`,
          answer: `$${a}n ${minus ? "-" : "+"} ${b} = ${minus ? a * x - b : a * x + b}$`,
        };
      },
    },
  ],
  contexts: [
    {
      problem: "A taxi charges £3 plus £2 a mile. A ride costs £15. How many miles?",
      steps: [
        { step: "Undo + 3", result: "12" },
        { step: "Undo × 2", result: "6" },
      ],
      answer: "6 miles",
    },
    {
      problem: "A price had 20% added, then £5 off. It's now £43. The first price?",
      steps: [
        { step: "Undo − 5", result: "48" },
        { step: "Undo × 1.2", result: "40" },
      ],
      answer: "£40",
    },
  ],
  exit: [
    { prompt: "× 2, then + 6, gives 20. Number?", answer: "7" },
    { prompt: "The inverse of + 9?", answer: "− 9" },
    {
      prompt: "A plumber charges £30 plus £20 an hour. A bill is £110. How many hours?",
      answer: "4",
    },
  ],
};

const priority: TeachPlan = {
  lesson: "gf-calculation/priority",
  preflight: [
    {
      prompt: "Work out $2^2$.",
      answer: "4",
      reteach: "Squared means times by itself: $2 \\times 2$.",
    },
    { prompt: "Work out $3 + 4 \\times 2$.", answer: "11", reteach: "× before +: 8, then 11." },
    {
      prompt: "Work out $\\sqrt{25}$.",
      answer: "5",
      reteach: "Which number times itself makes 25? $5 \\times 5$.",
    },
  ],
  problem: {
    title: "Two calculators",
    context:
      "Two pupils type $3 + 4 \\times 2^2$ into different calculators. One gets 28, the other 19.",
    find: "Which is right.",
    steps: [
      { step: "Brackets first", result: "none" },
      { step: "Then powers", result: "$2^2 = 4$" },
      { step: "Then ×, then +", result: "$4 \\times 4 = 16$; $3 + 16 = 19$" },
    ],
    answer: "19",
  },
  nonExample: {
    text: "$(3 + 4) \\times 2^2$",
    why: "The brackets change it: 7 first, then $7 \\times 4 = 28$. A different calculation.",
  },
  hinge: {
    prompt: "$2 \\times 3^2$ is…",
    options: [
      { text: "36", means: "Squared $2 \\times 3$." },
      { text: "18", correct: true, means: "Power first: $2 \\times 9$." },
      { text: "12", means: "Doubled 3 and doubled again." },
    ],
  },
  faded: [
    {
      problem: "Work out $6 + 4 \\times 3$.",
      steps: [
        { step: "× first", result: "12" },
        { step: "Then +", result: "18" },
      ],
      answer: "18",
    },
    {
      problem: "Work out $(5 - 2)^2 + 1$.",
      steps: [
        { step: "Brackets, then power", result: "9" },
        { step: "Then +", result: "10" },
      ],
      answer: "10",
    },
    {
      problem: "Work out $\\dfrac{\\sqrt{16 + 9}}{2 + 3}$.",
      steps: [
        { step: "Under the root", result: "$\\sqrt{25} = 5$" },
        { step: "Below the line", result: "5" },
        { step: "Divide", result: "1" },
      ],
      answer: "1",
    },
  ],
  youDo: {
    problem: "Work out $20 - 2 \\times 3^2$.",
    steps: [
      { step: "Brackets first", result: "none" },
      { step: "Then powers", result: "$3^2 = 9$" },
      { step: "Then ×, then −", result: "$2 \\times 9 = 18$; $20 - 18 = 2$" },
    ],
    answer: "2",
  },
  change: [
    {
      prompt: "$2 \\times 3^2$",
      answer: "18",
      vary: (r) => {
        const [a, b] = [r.int(2, 9), r.int(2, 9)];
        return { prompt: `$${a} \\times ${b}^2$`, answer: `${a * b * b}` };
      },
    },
    {
      prompt: "$(2 \\times 3)^2$",
      changed: "Brackets.",
      answer: "36",
      vary: (r) => {
        const [a, b] = [r.int(2, 5), r.int(2, 5)];
        return { prompt: `$(${a} \\times ${b})^2$`, answer: `${(a * b) ** 2}` };
      },
    },
    {
      prompt: "$2^2 \\times 3$",
      changed: "Power moves.",
      answer: "12",
      vary: (r) => {
        const [a, b] = [r.int(2, 9), r.int(2, 9)];
        return { prompt: `$${a}^2 \\times ${b}$`, answer: `${a * a * b}` };
      },
    },
    {
      prompt: "$2 + 3^2$",
      changed: "Add.",
      answer: "11",
      vary: (r) => {
        const [a, b] = [r.int(2, 12), r.int(2, 9)];
        return { prompt: `$${a} + ${b}^2$`, answer: `${a + b * b}` };
      },
    },
    {
      prompt: "$(2 + 3)^2$",
      changed: "Brackets again.",
      answer: "25",
      vary: (r) => {
        const [a, b] = [r.int(1, 7), r.int(1, 7)];
        return { prompt: `$(${a} + ${b})^2$`, answer: `${(a + b) ** 2}` };
      },
    },
  ],
  unknown: [
    {
      prompt: "Put brackets in $2 + 3 \\times 4$ to make 20.",
      answer: "$(2 + 3) \\times 4$",
      vary: (r) => {
        const [a, b, c] = [r.int(1, 9), r.int(1, 9), r.int(2, 9)];
        return {
          prompt: `Put brackets in $${a} + ${b} \\times ${c}$ to make ${(a + b) * c}.`,
          answer: `$(${a} + ${b}) \\times ${c}$`,
        };
      },
    },
    {
      prompt: "The reciprocal of 5?",
      answer: "$\\frac15$",
      vary: (r) => {
        const n = r.int(2, 12);
        return { prompt: `The reciprocal of ${n}?`, answer: `$${fr(1, n)}$` };
      },
    },
    {
      prompt: "The reciprocal of 0.25?",
      answer: "4",
      vary: (r) => {
        const d = r.pick([0.5, 0.25, 0.2, 0.125, 0.1, 0.05, 0.04]);
        return { prompt: `The reciprocal of ${tn(d)}?`, answer: tn(1 / d) };
      },
    },
    {
      prompt: "$12 - \\square \\times 2 = 4$. Find □.",
      answer: "4",
      vary: (r) => {
        const [x, b, c] = [r.int(1, 9), r.int(2, 9), r.int(0, 20)];
        return { prompt: `$${c + x * b} - \\square \\times ${b} = ${c}$. Find □.`, answer: `${x}` };
      },
    },
  ],
  contexts: [
    {
      problem:
        "A ruler is £2 and pens are £4 each. Ana buys a ruler and three pens. Tom works out $2 + 3 \\times 4 = 20$. Right?",
      steps: [
        { step: "× first", result: "12" },
        { step: "Then +", result: "14" },
      ],
      answer: "No: £14",
    },
    {
      problem: "A square patio is $(3 + 2)$ m wide. Its area?",
      steps: [
        { step: "Brackets", result: "5" },
        { step: "Square", result: "25 m²" },
      ],
      answer: "25 m²",
    },
  ],
  exit: [
    { prompt: "$6 + 4 \\times 3$", answer: "18" },
    { prompt: "Put brackets in $10 - 4 \\div 2$ to make 3.", answer: "$(10 - 4) \\div 2$" },
    {
      prompt: "A meal: £5 starter and two £8 mains. Write and work out the total.",
      answer: "$5 + 2 \\times 8 = £21$",
    },
  ],
};

export const gfCalculationPlans: TeachPlan[] = [
  order,
  symbols,
  negatives,
  decimals,
  fractions,
  bigAndSmall,
  inverse,
  priority,
];
