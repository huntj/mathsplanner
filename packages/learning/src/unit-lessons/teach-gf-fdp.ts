// Teacher plans for GCSE Foundation, Fractions, decimals and percentages: converting, fractions of
// amounts and percentages as multipliers. Each opens with the pupil lesson's real-world problem.
import type { TeachPlan } from "./teach-plan.ts";
import { tn, ln, fr, round, hcfOf, range, reject, draw, an } from "./vary.ts";

const decimalsFractions: TeachPlan = {
  lesson: "gf-fdp/decimals-fractions",
  preflight: [
    {
      prompt: "Write 0.3 as a fraction.",
      answer: "$\\frac{3}{10}$",
      reteach: "One decimal place is tenths: 3 tenths.",
    },
    {
      prompt: "Simplify $\\frac{25}{100}$.",
      answer: "$\\frac14$",
      reteach: "Divide top and bottom by 25.",
    },
    {
      prompt: "How many decimal places in 0.375?",
      answer: "3",
      reteach: "Count the digits after the point: 3, 7, 5.",
    },
  ],
  problem: {
    title: "The recipe",
    context:
      "A recipe needs 0.375 kg of butter. The packs are labelled in fractions of a kilogram.",
    find: "What fraction 0.375 is.",
    steps: [
      { step: "Count the decimal places", result: "3: thousandths" },
      { step: "Write it over 1000", result: "$\\frac{375}{1000}$" },
      { step: "Simplify", result: "÷ 125: $\\frac38$" },
    ],
    answer: "$\\frac38$ kg",
  },
  nonExample: {
    text: "0.5",
    why: "Everyone knows it's a half: no working needed.",
  },
  hinge: {
    prompt: "0.125 as a fraction is…",
    options: [
      { text: "$\\frac{5}{4}$", means: "Used 100, not 1000." },
      { text: "$\\frac18$", correct: true, means: "$\\frac{125}{1000}$." },
      { text: "$\\frac{1}{25}$", means: "Read 125 as 1 over 25." },
    ],
  },
  faded: [
    {
      problem: "0.6 as a fraction.",
      steps: [
        { step: "Tenths", result: "$\\frac{6}{10}$" },
        { step: "Simplify", result: "$\\frac35$" },
      ],
      answer: "$\\frac35$",
    },
    {
      problem: "$\\frac{9}{25}$ as a decimal.",
      steps: [
        { step: "Make the bottom 100", result: "$\\frac{36}{100}$" },
        { step: "Decimal", result: "0.36" },
      ],
      answer: "0.36",
    },
    {
      problem: "0.025 as a fraction.",
      steps: [
        { step: "Thousandths", result: "$\\frac{25}{1000}$" },
        { step: "÷ 25", result: "$\\frac{1}{40}$" },
        { step: "Check", result: "$1 \\div 40 = 0.025$ ✓" },
      ],
      answer: "$\\frac{1}{40}$",
    },
  ],
  youDo: {
    problem: "A plank is 0.625 m. As a fraction of a metre?",
    steps: [
      { step: "Count the decimal places", result: "3" },
      { step: "Write it over 1000", result: "$\\frac{625}{1000}$" },
      { step: "Simplify", result: "÷ 125: $\\frac58$" },
    ],
    answer: "$\\frac58$ m",
  },
  change: [
    {
      prompt: "0.25?",
      answer: "$\\frac14$",
      vary: (r) => {
        const d = r.pick([2, 4, 5, 10]);
        const n = r.pick(range(1, d - 1).filter((x) => hcfOf(x, d) === 1));
        return { prompt: `${tn(n / d)} as a fraction?`, answer: `$${fr(n, d)}$` };
      },
    },
    {
      prompt: "0.125?",
      changed: "Half of it.",
      answer: "$\\frac18$",
      vary: (r) => {
        const n = r.pick([1, 3, 5, 7]);
        return { prompt: `${tn(n / 8)} as a fraction?`, answer: `$${fr(n, 8)}$` };
      },
    },
    {
      prompt: "0.625?",
      changed: "Five of those.",
      answer: "$\\frac58$",
      vary: (r) => {
        const d = r.pick([8, 20, 25, 40]);
        const n = r.pick(range(2, d - 1).filter((x) => hcfOf(x, d) === 1));
        return { prompt: `${tn(n / d)} as a fraction?`, answer: `$${fr(n, d)}$` };
      },
    },
    {
      prompt: "0.2?",
      changed: "Tenths.",
      answer: "$\\frac15$",
      vary: (r) => {
        const d = r.pick([5, 10]);
        const n = r.pick(range(1, d - 1).filter((x) => hcfOf(x, d) === 1));
        return { prompt: `${tn(n / d)} as a fraction?`, answer: `$${fr(n, d)}$` };
      },
    },
    {
      prompt: "0.02?",
      changed: "Hundredths.",
      answer: "$\\frac{1}{50}$",
      vary: (r) => {
        const d = r.pick([50, 25, 20, 100]);
        const n = r.pick(range(1, 9).filter((x) => hcfOf(x, d) === 1));
        return { prompt: `${tn(n / d)} as a fraction?`, answer: `$${fr(n, d)}$` };
      },
    },
  ],
  unknown: [
    {
      prompt: "$\\frac{3}{20}$ as a decimal?",
      answer: "0.15",
      vary: (r) => {
        const d = r.pick([20, 25, 50]);
        const n = r.pick(range(1, d - 1).filter((x) => hcfOf(x, d) === 1));
        return { prompt: `$${fr(n, d)}$ as a decimal?`, answer: tn(n / d) };
      },
    },
    {
      prompt: "$\\frac{\\square}{8} = 0.75$. Find □.",
      answer: "6",
      vary: (r) => {
        const d = r.pick([4, 5, 8, 10, 20, 25]);
        const n = r.int(1, d - 1);
        return { prompt: `$\\frac{\\square}{${d}} = ${ln(n / d)}$. Find □.`, answer: `${n}` };
      },
    },
    {
      prompt: "Which is bigger: $\\frac38$ or 0.4?",
      answer: "0.4",
      vary: (r) => {
        const [n, d] = r.pick([
          [1, 4],
          [3, 4],
          [2, 5],
          [3, 5],
          [3, 8],
          [5, 8],
          [7, 10],
          [3, 20],
        ] as const);
        const x = round(n / d + r.pick([-0.05, -0.03, -0.01, 0.01, 0.03, 0.05]), 2);
        return {
          prompt: `Which is bigger: $${fr(n, d)}$ or ${tn(x)}?`,
          answer: x > n / d ? tn(x) : `$${fr(n, d)}$`,
        };
      },
    },
    {
      prompt: "$\\frac{7}{50}$ as a decimal?",
      answer: "0.14",
      vary: (r) => {
        const d = r.pick([20, 25, 50]);
        const n = r.pick(range(1, d - 1).filter((x) => hcfOf(x, d) === 1));
        return { prompt: `$${fr(n, d)}$ as a decimal?`, answer: tn(n / d) };
      },
    },
  ],
  contexts: [
    {
      problem: "A bottle holds 0.75 litres. As a fraction?",
      steps: [
        { step: "Hundredths", result: "$\\frac{75}{100}$" },
        { step: "Simplify", result: "$\\frac34$" },
      ],
      answer: "$\\frac34$ litre",
    },
    {
      problem: "A survey: $\\frac{11}{20}$ walk to school. As a decimal?",
      steps: [
        { step: "Make the bottom 100", result: "$\\frac{55}{100}$" },
        { step: "Decimal", result: "0.55" },
      ],
      answer: "0.55",
    },
  ],
  exit: [
    { prompt: "0.6 as a fraction", answer: "$\\frac35$" },
    { prompt: "$\\frac{9}{25}$ as a decimal", answer: "0.36" },
    { prompt: "A bag of flour is 0.125 kg. As a fraction?", answer: "$\\frac18$ kg" },
  ],
};

const fractionOf: TeachPlan = {
  lesson: "gf-fdp/fraction-of",
  preflight: [
    {
      prompt: "Work out $85 \\div 5$.",
      answer: "17",
      reteach: "$80 \\div 5 = 16$ and $5 \\div 5 = 1$: add them.",
    },
    {
      prompt: "Work out $17 \\times 2$.",
      answer: "34",
      reteach: "Double 17: $10 \\times 2 + 7 \\times 2$.",
    },
    { prompt: "$\\frac14$ of 20?", answer: "5", reteach: "Split 20 into 4 equal parts: 5 each." },
  ],
  problem: {
    title: "The savings",
    context: "Sam has spent $\\frac34$ of the savings. That was £60.",
    find: "How much Sam started with.",
    steps: [
      { step: "Backwards: divide by the top", result: "$60 \\div 3 = 20$: one quarter" },
      { step: "Then times by the bottom", result: "$20 \\times 4 = 80$" },
      { step: "Check", result: "$\\frac34$ of 80 = 60 ✓" },
    ],
    answer: "£80",
  },
  nonExample: {
    text: "$\\frac34$ of £60.",
    why: "That's forwards: the whole is known. Divide by 4, times by 3.",
  },
  hinge: {
    prompt: "$\\frac34$ of 120 is…",
    options: [
      { text: "120", means: "Multiplied by the bottom, 4." },
      { text: "90", correct: true, means: "$30 \\times 3$." },
      { text: "160", means: "Went backwards." },
    ],
  },
  faded: [
    {
      problem: "$\\frac34$ of 48.",
      steps: [
        { step: "÷ 4", result: "12" },
        { step: "× 3", result: "36" },
      ],
      answer: "36",
    },
    {
      problem: "$\\frac14$ of a number is 9. The number?",
      steps: [
        { step: "One part", result: "9" },
        { step: "× 4", result: "36" },
      ],
      answer: "36",
    },
    {
      problem: "$\\frac37$ of a number is 21. The number?",
      steps: [
        { step: "÷ 3", result: "7: one part" },
        { step: "× 7", result: "49" },
        { step: "Check", result: "$\\frac37$ of 49 = 21 ✓" },
      ],
      answer: "49",
    },
  ],
  youDo: {
    problem: "$\\frac25$ of a class walk to school. That's 12 pupils. How many in the class?",
    steps: [
      { step: "Backwards: divide by the top", result: "$12 \\div 2 = 6$" },
      { step: "Then times by the bottom", result: "$6 \\times 5 = 30$" },
      { step: "Check", result: "$\\frac25$ of 30 = 12 ✓" },
    ],
    answer: "30",
  },
  change: [
    {
      prompt: "$\\frac34$ of 120",
      answer: "90",
      vary: (r) => {
        const [a, b] = draw(r, range(1, 9), 2, (x, y) => x < y && hcfOf(x, y) === 1);
        const n = b * r.int(2, 30);
        return { prompt: `$${fr(a, b)}$ of ${n}`, answer: `${(a * n) / b}` };
      },
    },
    {
      prompt: "$\\frac34$ of a number is 120. Number?",
      changed: "Backwards.",
      answer: "160",
      vary: (r) => {
        const [a, b] = draw(r, range(2, 9), 2, (x, y) => x < y && hcfOf(x, y) === 1);
        const x = b * r.int(2, 30);
        return { prompt: `$${fr(a, b)}$ of a number is ${(a * x) / b}. Number?`, answer: `${x}` };
      },
    },
    {
      prompt: "$\\frac14$ of a number is 120?",
      changed: "A quarter.",
      answer: "480",
      vary: (r) => {
        const [b, n] = [r.int(2, 10), r.int(5, 150)];
        return { prompt: `$${fr(1, b)}$ of a number is ${n}. Number?`, answer: tn(b * n) };
      },
    },
    {
      prompt: "$\\frac34$ of 12",
      changed: "Small.",
      answer: "9",
      vary: (r) => {
        const [a, b] = draw(r, range(1, 9), 2, (x, y) => x < y && hcfOf(x, y) === 1);
        const n = b * r.int(1, 5);
        return { prompt: `$${fr(a, b)}$ of ${n}`, answer: `${(a * n) / b}` };
      },
    },
    {
      prompt: "$\\frac54$ of 12",
      changed: "Top-heavy.",
      answer: "15",
      vary: (r) => {
        const [b, a] = draw(r, range(2, 9), 2, (x, y) => x < y && hcfOf(x, y) === 1);
        const n = b * r.int(1, 6);
        return { prompt: `$${fr(a, b)}$ of ${n}`, answer: `${(a * n) / b}` };
      },
    },
  ],
  unknown: [
    {
      prompt: "$\\frac{\\square}{5}$ of 40 is 24. Find □.",
      answer: "3",
      vary: (r) => {
        const b = r.int(3, 10);
        const a = r.int(2, b - 1);
        const n = b * r.int(2, 10);
        return {
          prompt: `$\\frac{\\square}{${b}}$ of ${n} is ${(a * n) / b}. Find □.`,
          answer: `${a}`,
        };
      },
    },
    {
      prompt: "$\\frac23$ of □ is 18. Find □.",
      answer: "27",
      vary: (r) => {
        const [a, b] = draw(r, range(2, 9), 2, (x, y) => x < y && hcfOf(x, y) === 1);
        const x = b * r.int(2, 12);
        return { prompt: `$${fr(a, b)}$ of □ is ${(a * x) / b}. Find □.`, answer: `${x}` };
      },
    },
    {
      prompt: "Which is more: $\\frac23$ of 60 or $\\frac34$ of 52?",
      answer: "$\\frac23$ of 60 (40 vs 39)",
      vary: (r) => {
        const [[a, b], [c, d]] = draw(
          r,
          [
            [1, 2],
            [2, 3],
            [3, 4],
            [2, 5],
            [3, 5],
            [4, 5],
            [5, 6],
          ] as const,
          2,
        );
        const [n, m] = [b * r.int(4, 15), d * r.int(4, 15)];
        const [x, y] = [(a * n) / b, (c * m) / d];
        if (x === y || Math.abs(x - y) > 6) reject();
        const [one, two] = [`$${fr(a, b)}$ of ${n}`, `$${fr(c, d)}$ of ${m}`];
        return {
          prompt: `Which is more: ${one} or ${two}?`,
          answer: x > y ? `${one} (${x} vs ${y})` : `${two} (${y} vs ${x})`,
        };
      },
    },
    {
      prompt: "$\\frac25$ off £85: the sale price?",
      answer: "£51",
      vary: (r) => {
        const [a, b] = draw(r, range(1, 5), 2, (x, y) => x < y && hcfOf(x, y) === 1);
        const n = b * r.int(4, 30);
        return {
          prompt: `$${fr(a, b)}$ off £${n}: the sale price?`,
          answer: `£${n - (a * n) / b}`,
        };
      },
    },
  ],
  contexts: [
    {
      problem: "A £240 TV has $\\frac13$ off. The sale price?",
      steps: [
        { step: "$\\frac13$ of 240", result: "80" },
        { step: "Take off", result: "£160" },
      ],
      answer: "£160",
    },
    {
      problem: "A tank is $\\frac58$ full with 40 litres. Its full capacity?",
      steps: [
        { step: "÷ 5", result: "8" },
        { step: "× 8", result: "64" },
      ],
      answer: "64 litres",
    },
  ],
  exit: [
    { prompt: "$\\frac34$ of 48", answer: "36" },
    { prompt: "$\\frac37$ of a number is 21. The number?", answer: "49" },
    { prompt: "A bus is $\\frac23$ full with 40 people. How many seats?", answer: "60" },
  ],
};

const percentOf: TeachPlan = {
  lesson: "gf-fdp/percent-of",
  preflight: [
    { prompt: "10% of 420?", answer: "42", reteach: "10% is a tenth: divide by 10." },
    { prompt: "1% of 420?", answer: "4.2", reteach: "1% is a hundredth: divide by 100." },
    {
      prompt: "3% as a decimal?",
      answer: "0.03",
      reteach: "Percent means out of 100: $3 \\div 100$.",
    },
  ],
  problem: {
    title: "Pay rise",
    context: "A wage of £420 a week rises by 3%.",
    find: "The new wage.",
    steps: [
      { step: "Increase: 1 + the percent", result: "$1 + 0.03 = 1.03$" },
      { step: "Multiply", result: "$420 \\times 1.03$" },
      { step: "Work out", result: "£432.60" },
    ],
    answer: "£432.60",
  },
  nonExample: {
    text: "Find 3% of £420.",
    why: "Just the rise, £12.60: not the new wage. Increase needs 1 + the percent.",
  },
  hinge: {
    prompt: "45% of 80 is…",
    options: [
      { text: "28", means: "Took the 5% away." },
      { text: "36", correct: true, means: "$32 + 4$." },
      { text: "116", means: "Increased 80 by 45%." },
    ],
  },
  faded: [
    {
      problem: "20% of 150.",
      steps: [
        { step: "10%", result: "15" },
        { step: "Double", result: "30" },
      ],
      answer: "30",
    },
    {
      problem: "The multiplier for an 8% decrease.",
      steps: [
        { step: "1 − the percent", result: "$1 - 0.08$" },
        { step: "So", result: "0.92" },
      ],
      answer: "0.92",
    },
    {
      problem: "35% of £68, no calculator.",
      steps: [
        { step: "10%, then 30%", result: "6.80; 20.40" },
        { step: "5%", result: "3.40" },
        { step: "Add", result: "£23.80" },
      ],
      answer: "£23.80",
    },
  ],
  youDo: {
    problem: "A £56 jacket is reduced by 15%. The sale price?",
    steps: [
      { step: "Decrease: 1 − the percent", result: "0.85" },
      { step: "Multiply", result: "$56 \\times 0.85$" },
      { step: "Work out", result: "£47.60" },
    ],
    answer: "£47.60",
  },
  change: [
    {
      prompt: "45% of 80?",
      answer: "36",
      vary: (r) => {
        const [p, n] = [5 * r.int(1, 19), 20 * r.int(1, 10)];
        return { prompt: `${p}% of ${n}?`, answer: tn((p * n) / 100) };
      },
    },
    {
      prompt: "55% of 80?",
      changed: "55%.",
      answer: "44",
      vary: (r) => {
        const [p, n] = [5 * r.int(1, 19), 20 * r.int(1, 10)];
        return { prompt: `${p}% of ${n}?`, answer: tn((p * n) / 100) };
      },
    },
    {
      prompt: "95% of 80?",
      changed: "95%.",
      answer: "76",
      vary: (r) => {
        const [p, n] = [r.pick([90, 95, 99, 98]), 20 * r.int(1, 10)];
        return { prompt: `${p}% of ${n}?`, answer: tn((p * n) / 100) };
      },
    },
    {
      prompt: "Increase 80 by 45%?",
      changed: "Increase.",
      answer: "116",
      vary: (r) => {
        const [p, n] = [5 * r.int(1, 19), 20 * r.int(1, 10)];
        return { prompt: `Increase ${n} by ${p}%?`, answer: tn(n + (p * n) / 100) };
      },
    },
    {
      prompt: "Decrease 80 by 45%?",
      changed: "Decrease.",
      answer: "44",
      vary: (r) => {
        const [p, n] = [5 * r.int(1, 19), 20 * r.int(1, 10)];
        return { prompt: `Decrease ${n} by ${p}%?`, answer: tn(n - (p * n) / 100) };
      },
    },
  ],
  unknown: [
    {
      prompt: "Multiplier for a 15% increase?",
      answer: "1.15",
      vary: (r) => {
        const k = r.int(1, 60);
        return { prompt: `Multiplier for ${an(k)} ${k}% increase?`, answer: tn(1 + k / 100) };
      },
    },
    {
      prompt: "Increase 200 by 15%?",
      answer: "230",
      vary: (r) => {
        const [p, n] = [r.int(1, 30), 100 * r.int(1, 9)];
        return { prompt: `Increase ${n} by ${p}%?`, answer: tn(n + (p * n) / 100) };
      },
    },
    {
      prompt: "× 0.7 is a decrease of…",
      answer: "30%",
      vary: (r) => {
        const k = r.int(1, 19) * 5;
        return { prompt: `× ${tn(1 - k / 100)} is a decrease of…`, answer: `${k}%` };
      },
    },
    {
      prompt: "× 1.025 is an increase of…",
      answer: "2.5%",
      vary: (r) => {
        const k = r.pick([0.5, 1.5, 2.5, 3.5, 4.5, 12.5, 17.5]);
        return { prompt: `× ${tn(1 + k / 100)} is an increase of…`, answer: `${tn(k)}%` };
      },
    },
  ],
  contexts: [
    {
      problem: "A £24 restaurant bill adds a 12.5% tip. The total?",
      steps: [
        { step: "Multiplier", result: "1.125" },
        { step: "Multiply", result: "£27" },
      ],
      answer: "£27",
    },
    {
      problem: "A £12 000 car loses 20% in a year. Its value now?",
      steps: [
        { step: "Multiplier", result: "0.8" },
        { step: "Multiply", result: "£9600" },
      ],
      answer: "£9600",
    },
  ],
  exit: [
    { prompt: "20% of 150", answer: "30" },
    { prompt: "Multiplier for an 8% decrease", answer: "0.92" },
    { prompt: "A £350 rent rises by 4%. The new rent?", answer: "£364" },
  ],
};

export const gfFdpPlans: TeachPlan[] = [decimalsFractions, fractionOf, percentOf];
