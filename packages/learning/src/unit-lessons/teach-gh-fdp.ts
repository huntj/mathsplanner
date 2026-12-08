// Teacher plans for GCSE Higher, Recurring decimals and bounds: recurring decimals to fractions
// and back, and calculating with bounds. Each opens with the pupil lesson's real-world problem.
import type { TeachPlan } from "./teach-plan.ts";
import { tn, fr, round, hcfOf, reject, WORDS, recurring } from "./vary.ts";

const recurringToFraction: TeachPlan = {
  lesson: "gh-fdp/recurring-to-fraction",
  preflight: [
    {
      prompt: "$0.\\dot{4}\\dot{5}$ means…",
      answer: "0.454545…",
      reteach: "The dots mark the first and last repeating digits.",
    },
    {
      prompt: "$100 \\times 0.4545$",
      answer: "45.45",
      reteach: "Times 100 moves each digit two places left.",
    },
    {
      prompt: "Simplify $\\frac{45}{99}$.",
      answer: "$\\frac{5}{11}$",
      reteach: "Divide top and bottom by 9.",
    },
  ],
  problem: {
    title: "The scales",
    context: "Shop scales show 0.454545… kg of sweets.",
    find: "Whether that's exactly $\\frac{5}{11}$ kg, with a proof.",
    steps: [
      { step: "Let x be the decimal", result: "$x = 0.4545…$" },
      { step: "Two repeating digits: × 100", result: "$100x = 45.4545…$" },
      { step: "Subtract, solve, simplify", result: "$99x = 45$, $x = \\frac{5}{11}$" },
    ],
    answer: "Yes: $\\frac{5}{11}$",
  },
  nonExample: {
    text: "0.45",
    why: "It stops: just $\\frac{45}{100} = \\frac{9}{20}$. No algebra needed.",
  },
  hinge: {
    prompt: "To convert $0.\\dot{3}\\dot{6}$, multiply x by…",
    options: [
      { text: "10", means: "Two digits repeat: 10 leaves a messy tail." },
      { text: "100", correct: true, means: "Then $99x = 36$." },
      { text: "1000", means: "Too far: tails don't line up." },
    ],
  },
  faded: [
    {
      problem: "$0.\\dot{5}$",
      steps: [
        { step: "$10x - x$", result: "$9x = 5$" },
        { step: "So", result: "$\\frac59$" },
      ],
      answer: "$\\frac59$",
    },
    {
      problem: "$0.\\dot{2}\\dot{7}$",
      steps: [
        { step: "$100x - x$", result: "$99x = 27$" },
        { step: "Simplify", result: "$\\frac{3}{11}$" },
      ],
      answer: "$\\frac{3}{11}$",
    },
    {
      problem: "$0.1\\dot{6}$",
      steps: [
        { step: "$10x = 1.666…$, $100x = 16.666…$", result: "subtract" },
        { step: "$90x = 15$", result: "$x = \\frac{15}{90}$" },
        { step: "Simplify", result: "$\\frac16$" },
      ],
      answer: "$\\frac16$",
    },
  ],
  youDo: {
    problem: "Prove $0.\\dot{1}2\\dot{3} = \\frac{41}{333}$.",
    steps: [
      { step: "Let x be the decimal", result: "$x = 0.123123…$" },
      { step: "Three digits: × 1000", result: "$1000x = 123.123…$" },
      { step: "Subtract, solve, simplify", result: "$999x = 123$, $x = \\frac{41}{333}$" },
    ],
    answer: "$\\frac{41}{333}$",
  },
  change: [
    {
      prompt: "$0.\\dot{3}\\dot{6}$",
      answer: "$\\frac{4}{11}$",
      vary: (r) => {
        const n = r.int(10, 98);
        if (n % 11 === 0) reject();
        return { prompt: `$${recurring(n, 99)}$`, answer: `$${fr(n, 99)}$` };
      },
    },
    {
      prompt: "$0.\\dot{6}$",
      changed: "One digit.",
      answer: "$\\frac23$",
      vary: (r) => {
        const d = r.int(1, 8);
        return { prompt: `$0.\\dot{${d}}$`, answer: `$${fr(d, 9)}$` };
      },
    },
    {
      prompt: "$0.\\dot{0}\\dot{6}$",
      changed: "06 repeats.",
      answer: "$\\frac{2}{33}$",
      vary: (r) => {
        const d = r.int(1, 8);
        return { prompt: `$0.\\dot{0}\\dot{${d}}$`, answer: `$${fr(d, 99)}$` };
      },
    },
    {
      prompt: "$0.\\dot{1}2\\dot{3}$",
      changed: "Three digits.",
      answer: "$\\frac{41}{333}$",
      vary: (r) => {
        const n = r.int(101, 998);
        if (n % 111 === 0) reject();
        return { prompt: `$${recurring(n, 999)}$`, answer: `$${fr(n, 999)}$` };
      },
    },
    {
      prompt: "$0.\\dot{9}$",
      changed: "Nines.",
      answer: "1",
      vary: (r) => {
        const k = r.int(1, 9);
        return { prompt: `$${k}.\\dot{9}$`, answer: `${k + 1}` };
      },
    },
  ],
  unknown: [
    {
      prompt: "Two repeating digits: multiply by…",
      answer: "100",
      vary: (r) => {
        const k = r.int(1, 4);
        return {
          prompt: `${WORDS[k]} repeating digit${k === 1 ? "" : "s"}: multiply by…`,
          answer: tn(10 ** k),
        };
      },
    },
    {
      prompt: "$0.\\dot{\\square} = \\frac79$",
      answer: "7",
      vary: (r) => {
        const d = r.int(1, 8);
        return { prompt: `$0.\\dot{\\square} = ${fr(d, 9)}$`, answer: `${d}` };
      },
    },
    {
      prompt: "$1.\\dot{3}$ as a fraction?",
      answer: "$\\frac43$",
      vary: (r) => {
        const [k, d] = [r.int(1, 5), r.int(1, 8)];
        return { prompt: `$${k}.\\dot{${d}}$ as a fraction?`, answer: `$${fr(9 * k + d, 9)}$` };
      },
    },
    { prompt: "Why subtract x?", answer: "The repeating tails cancel" },
  ],
  contexts: [
    {
      problem: "A meter reads 0.818181… litres. As a fraction?",
      steps: [
        { step: "$99x = 81$", result: "$\\frac{81}{99}$" },
        { step: "Simplify", result: "$\\frac{9}{11}$" },
      ],
      answer: "$\\frac{9}{11}$ litre",
    },
    {
      problem: "A calculator shows 0.3333… of a cake left. As a fraction?",
      steps: [
        { step: "$9x = 3$", result: "$\\frac39$" },
        { step: "Simplify", result: "$\\frac13$" },
      ],
      answer: "$\\frac13$",
    },
  ],
  exit: [
    { prompt: "$0.\\dot{5}$", answer: "$\\frac59$" },
    { prompt: "$0.\\dot{2}\\dot{7}$", answer: "$\\frac{3}{11}$" },
    { prompt: "A rain gauge shows 0.6363… cm. As a fraction?", answer: "$\\frac{7}{11}$" },
  ],
};

const fractionToRecurring: TeachPlan = {
  lesson: "gh-fdp/fraction-to-recurring",
  preflight: [
    { prompt: "$1 \\div 4$", answer: "0.25", reteach: "A quarter: 25 hundredths." },
    { prompt: "$1 \\div 3$", answer: "0.333…", reteach: "3 into 10 is 3 r 1, again and again." },
    {
      prompt: "Which primes divide 40?",
      answer: "2 and 5",
      reteach: "Split 40 into primes: $40 = 2^3 \\times 5$.",
    },
  ],
  problem: {
    title: "The pizza",
    context: "A pizza is cut into 11 equal slices. You eat 3.",
    find: "The decimal of the pizza you ate.",
    steps: [
      { step: "Simplify", result: "$\\frac{3}{11}$" },
      { step: "Bottom has 11: it recurs", result: "divide" },
      { step: "Remainder 3 comes back", result: "$0.\\dot{2}\\dot{7}$" },
    ],
    answer: "$0.\\dot{2}\\dot{7}$",
  },
  nonExample: {
    text: "$\\frac38$",
    why: "The bottom is only 2s: it stops, 0.375.",
  },
  hinge: {
    prompt: "$\\frac17$ as a decimal…",
    options: [
      { text: "Never repeats", means: "The remainders must repeat." },
      { text: "$0.\\dot{1}4285\\dot{7}$", correct: true, means: "Six digits repeat." },
      { text: "0.14", means: "Rounded." },
    ],
  },
  faded: [
    {
      problem: "$\\frac{4}{11}$",
      steps: [
        { step: "Divide", result: "0.3636…" },
        { step: "Dots", result: "$0.\\dot{3}\\dot{6}$" },
      ],
      answer: "$0.\\dot{3}\\dot{6}$",
    },
    {
      problem: "Which terminates: $\\frac78$ or $\\frac76$?",
      steps: [
        { step: "8 = $2^3$", result: "only 2s" },
        { step: "6 = 2 × 3", result: "a 3" },
      ],
      answer: "$\\frac78$",
    },
    {
      problem: "$\\frac16$",
      steps: [
        { step: "Divide", result: "0.1666…" },
        { step: "Only 6 repeats", result: "one dot" },
        { step: "So", result: "$0.1\\dot{6}$" },
      ],
      answer: "$0.1\\dot{6}$",
    },
  ],
  youDo: {
    problem: "A race is split into 7 equal laps. You've run 2. As a decimal?",
    steps: [
      { step: "Simplify", result: "$\\frac27$" },
      { step: "Bottom 7: it recurs", result: "divide" },
      { step: "Remainders repeat after six", result: "$0.\\dot{2}8571\\dot{4}$" },
    ],
    answer: "$0.\\dot{2}8571\\dot{4}$",
  },
  change: [
    {
      prompt: "$\\frac17$",
      answer: "$0.\\dot{1}4285\\dot{7}$",
      vary: (r) => {
        const k = r.int(1, 6);
        return { prompt: `$${fr(k, 7)}$`, answer: `$${recurring(k, 7)}$` };
      },
    },
    {
      prompt: "$\\frac19$",
      changed: "Ninths.",
      answer: "$0.\\dot{1}$",
      vary: (r) => {
        const k = r.int(1, 8);
        return { prompt: `$${fr(k, 9)}$`, answer: `$${recurring(k, 9)}$` };
      },
    },
    {
      prompt: "$\\frac{1}{11}$",
      changed: "Elevenths.",
      answer: "$0.\\dot{0}\\dot{9}$",
      vary: (r) => {
        const k = r.int(1, 10);
        return { prompt: `$${fr(k, 11)}$`, answer: `$${recurring(k, 11)}$` };
      },
    },
    {
      prompt: "$\\frac16$",
      changed: "Sixths.",
      answer: "$0.1\\dot{6}$",
      vary: (r) => {
        const [p, q] = r.pick([
          [1, 6],
          [5, 6],
          [1, 12],
          [5, 12],
          [7, 12],
          [11, 12],
          [1, 15],
          [2, 15],
          [4, 15],
          [7, 15],
          [1, 18],
          [5, 18],
        ] as const);
        return { prompt: `$${fr(p, q)}$`, answer: `$${recurring(p, q)}$` };
      },
    },
    {
      prompt: "$\\frac18$",
      changed: "Eighths.",
      answer: "0.125",
      vary: (r) => {
        const q = r.pick([4, 8, 16, 20, 25, 40]);
        const p = r.int(1, q - 1);
        if (hcfOf(p, q) !== 1) reject();
        return { prompt: `$${fr(p, q)}$`, answer: tn(p / q) };
      },
    },
  ],
  unknown: [
    { prompt: "When does a fraction terminate?", answer: "Bottom only 2s and 5s" },
    {
      prompt: "$\\frac{\\square}{9} = 0.\\dot{4}$",
      answer: "4",
      vary: (r) => {
        const d = r.int(1, 8);
        return { prompt: `$\\frac{\\square}{9} = 0.\\dot{${d}}$`, answer: `${d}` };
      },
    },
    {
      prompt: "Does $\\frac{3}{12}$ terminate?",
      answer: "Yes: it's $\\frac14$",
      vary: (r) => {
        const [[a, b], m] = [
          r.pick([
            [1, 2],
            [1, 4],
            [3, 4],
            [1, 5],
            [2, 5],
            [3, 5],
            [1, 8],
            [3, 8],
            [3, 10],
            [7, 20],
          ] as const),
          r.pick([3, 7, 9]),
        ];
        return {
          prompt: `Does $\\frac{${a * m}}{${b * m}}$ terminate?`,
          answer: `Yes: it's $${fr(a, b)}$`,
        };
      },
    },
    {
      prompt: "Most digits that $\\frac{1}{13}$ can repeat?",
      answer: "12",
      vary: (r) => {
        const p = r.pick([7, 11, 13, 17, 19, 23, 29, 31]);
        return { prompt: `Most digits that $\\frac{1}{${p}}$ can repeat?`, answer: `${p - 1}` };
      },
    },
  ],
  contexts: [
    {
      problem: "£5 split between 3 people. Each, as a decimal of a pound?",
      steps: [
        { step: "$\\frac53$", result: "1.666…" },
        { step: "Dots", result: "$1.\\dot{6}$" },
      ],
      answer: "$1.\\dot{6}$",
    },
    {
      problem: "A recipe uses $\\frac{5}{12}$ of a bag. As a decimal?",
      steps: [
        { step: "Divide", result: "0.41666…" },
        { step: "Dots", result: "$0.41\\dot{6}$" },
      ],
      answer: "$0.41\\dot{6}$",
    },
  ],
  exit: [
    { prompt: "$\\frac{4}{11}$", answer: "$0.\\dot{3}\\dot{6}$" },
    { prompt: "Which terminates: $\\frac78$ or $\\frac76$?", answer: "$\\frac78$" },
    { prompt: "2 of 9 tickets win. As a decimal?", answer: "$0.\\dot{2}$" },
  ],
};

const bounds: TeachPlan = {
  lesson: "gh-fdp/bounds",
  preflight: [
    {
      prompt: "Upper bound of 100 m, nearest metre?",
      answer: "100.5",
      reteach: "Half a metre above: add 0.5.",
    },
    {
      prompt: "Lower bound of 12.3 s, to 1 d.p.?",
      answer: "12.25",
      reteach: "Half of 0.1 below: 0.05 less.",
    },
    {
      prompt: "To make a fraction biggest…",
      answer: "Big top, small bottom",
      reteach: "Dividing by less gives more.",
    },
  ],
  problem: {
    title: "The fastest possible",
    context: "A runner covers 100 m (to the nearest metre) in 12.3 s (to 1 d.p.).",
    find: "The fastest she could have gone.",
    steps: [
      { step: "Each value's bounds", result: "100.5; 12.25" },
      { step: "÷: upper with lower for the biggest", result: "$\\frac{100.5}{12.25}$" },
      { step: "Work out", result: "8.20 m/s (3 s.f.)" },
    ],
    answer: "8.20 m/s",
  },
  nonExample: {
    text: "100 ÷ 12.3",
    why: "That's the value from the rounded numbers, not a bound.",
  },
  hinge: {
    prompt: "x = 9.2, y = 3.6 (1 d.p.). The lower bound of x − y is…",
    options: [
      { text: "5.6", means: "Took away the smallest y." },
      { text: "5.5", correct: true, means: "$9.15 - 3.65$." },
      { text: "5.7", means: "That's the upper bound." },
    ],
  },
  faded: [
    {
      problem: "Upper bound of 5 × 3 (nearest whole).",
      steps: [
        { step: "Uppers", result: "5.5, 3.5" },
        { step: "Multiply", result: "19.25" },
      ],
      answer: "19.25",
    },
    {
      problem: "The upper bound of $a \\div b$ uses…",
      steps: [
        { step: "Top", result: "upper a" },
        { step: "Bottom", result: "lower b" },
      ],
      answer: "Upper a, lower b",
    },
    {
      problem: "Upper bound of 8.5, to 1 d.p.",
      steps: [
        { step: "Unit", result: "0.1" },
        { step: "Half", result: "0.05" },
        { step: "Add", result: "8.55" },
      ],
      answer: "8.55",
    },
  ],
  youDo: {
    problem:
      "A car goes 50 km (nearest km) in 7.0 min (1 d.p.). Its lowest possible average speed, in km/min to 3 s.f.?",
    steps: [
      { step: "Each value's bounds", result: "49.5–50.5; 6.95–7.05" },
      { step: "Smallest: lower top, upper bottom", result: "$\\frac{49.5}{7.05}$" },
      { step: "Work out", result: "7.02" },
    ],
    answer: "7.02 km/min",
  },
  change: [
    {
      prompt: "x = 9.2, y = 3.6: lower x − y?",
      answer: "5.5",
      vary: (r) => {
        const [x, y] = [r.int(50, 99) / 10, r.int(11, 49) / 10];
        return {
          prompt: `x = ${tn(x)}, y = ${tn(y)}: lower x − y?`,
          answer: tn(round(x - y - 0.1, 2)),
        };
      },
    },
    {
      prompt: "Upper x − y?",
      changed: "Upper.",
      answer: "5.7",
      vary: (r) => {
        const [x, y] = [r.int(50, 99) / 10, r.int(11, 49) / 10];
        return {
          prompt: `x = ${tn(x)}, y = ${tn(y)}: upper x − y?`,
          answer: tn(round(x - y + 0.1, 2)),
        };
      },
    },
    {
      prompt: "Upper x + y?",
      changed: "Add.",
      answer: "12.9",
      vary: (r) => {
        const [x, y] = [r.int(50, 99) / 10, r.int(11, 49) / 10];
        return {
          prompt: `x = ${tn(x)}, y = ${tn(y)}: upper x + y?`,
          answer: tn(round(x + y + 0.1, 2)),
        };
      },
    },
    {
      prompt: "Lower x + y?",
      changed: "Lower add.",
      answer: "12.7",
      vary: (r) => {
        const [x, y] = [r.int(50, 99) / 10, r.int(11, 49) / 10];
        return {
          prompt: `x = ${tn(x)}, y = ${tn(y)}: lower x + y?`,
          answer: tn(round(x + y - 0.1, 2)),
        };
      },
    },
    {
      prompt: "Upper x × y?",
      changed: "Multiply.",
      answer: "33.7625",
      vary: (r) => {
        const [x, y] = [r.int(50, 99) / 10, r.int(11, 49) / 10];
        return {
          prompt: `x = ${tn(x)}, y = ${tn(y)}: upper x × y?`,
          answer: tn(round((x + 0.05) * (y + 0.05), 4)),
        };
      },
    },
  ],
  unknown: [
    {
      prompt: "Biggest a − b uses…",
      answer: "Upper a, lower b",
      vary: (r) => {
        const [big, [op, a, b]] = [
          r.bool(),
          r.pick([
            ["+", 1, 1],
            ["−", 1, -1],
            ["×", 1, 1],
            ["÷", 1, -1],
          ] as const),
        ];
        const side = (s: number) => (s > 0 === big ? "upper" : "lower");
        const ans = `${side(a)} a, ${side(b)} b`;
        return {
          prompt: `${big ? "Biggest" : "Smallest"} a ${op} b uses…`,
          answer: ans.charAt(0).toUpperCase() + ans.slice(1),
        };
      },
    },
    {
      prompt: "Smallest a ÷ b uses…",
      answer: "Lower a, upper b",
      vary: (r) => {
        const [big, [op, a, b]] = [
          r.bool(),
          r.pick([
            ["+", 1, 1],
            ["−", 1, -1],
            ["×", 1, 1],
            ["÷", 1, -1],
          ] as const),
        ];
        const side = (s: number) => (s > 0 === big ? "upper" : "lower");
        const ans = `${side(a)} a, ${side(b)} b`;
        return {
          prompt: `${big ? "Biggest" : "Smallest"} a ${op} b uses…`,
          answer: ans.charAt(0).toUpperCase() + ans.slice(1),
        };
      },
    },
    {
      prompt: "Lower bound of 3.40 (2 d.p.)?",
      answer: "3.395",
      vary: (r) => {
        const p = r.int(1, 2);
        const v = r.int(11, 999) / 10 ** p;
        return {
          prompt: `Lower bound of ${v.toFixed(p)} (${p} d.p.)?`,
          answer: tn(round(v - 0.5 / 10 ** p, p + 1)),
        };
      },
    },
    { prompt: "Why give an answer to fewer s.f.?", answer: "Bounds limit its accuracy" },
  ],
  contexts: [
    {
      problem: "A room is 4.5 m by 3.2 m (1 d.p.). Its largest possible area?",
      steps: [
        { step: "Uppers", result: "4.55, 3.25" },
        { step: "Multiply", result: "14.7875" },
      ],
      answer: "14.79 m²",
    },
    {
      problem:
        "20 kg (nearest kg) shared into 4.4 kg bags (1 d.p.). Most bags possible, as a decimal?",
      steps: [
        { step: "Upper ÷ lower", result: "$20.5 \\div 4.35$" },
        { step: "Work out", result: "4.71" },
      ],
      answer: "4.71",
    },
  ],
  exit: [
    { prompt: "Upper bound of 5 × 3 (nearest whole)", answer: "19.25" },
    { prompt: "The upper bound of $a \\div b$ uses…", answer: "Upper a, lower b" },
    {
      prompt: "A 400 m (nearest m) run in 60 s (nearest s). Fastest speed, 3 s.f.?",
      answer: "6.73 m/s",
    },
  ],
};

export const ghFdpPlans: TeachPlan[] = [recurringToFraction, fractionToRecurring, bounds];
