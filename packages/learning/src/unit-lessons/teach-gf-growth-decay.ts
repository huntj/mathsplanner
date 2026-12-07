// Teacher plans for GCSE Foundation, Growth, decay and interest: repeated percentage growth and
// decay, and compound interest. Each opens with the pupil lesson's real-world problem.
import type { TeachPlan } from "./teach-plan.ts";
import { tn, ln, gbp } from "./vary.ts";

const growth: TeachPlan = {
  lesson: "gf-growth-decay/growth",
  preflight: [
    {
      prompt: "The multiplier for a 20% increase?",
      answer: "1.2",
      reteach: "100% + 20% = 120%, which is 1.2.",
    },
    { prompt: "$200 \\times 1.2$", answer: "240", reteach: "200 plus a fifth of 200: 200 + 40." },
    {
      prompt: "$1.2^2$",
      answer: "1.44",
      reteach: "$1.2 \\times 1.2$: $12 \\times 12 = 144$, two decimal places.",
    },
  ],
  problem: {
    title: "The rabbit warren",
    context: "A warren has 200 rabbits. The number grows by 20% each year.",
    find: "How many rabbits there will be after 3 years.",
    steps: [
      { step: "Multiplier: 1 + the rate", result: "1.2" },
      { step: "The power is the years", result: "$1.2^3$" },
      { step: "Start × multiplierⁿ", result: "$200 \\times 1.2^3 = 345.6$" },
    ],
    answer: "About 346",
  },
  nonExample: {
    text: "200 rabbits plus 40 each year.",
    why: "The same amount added each year: that's simple, not repeated %.",
  },
  hinge: {
    prompt: "500 grows by 10% a year for 3 years. The answer is…",
    options: [
      { text: "1650", means: "Multiplied by 3, not cubed." },
      { text: "665.5", correct: true, means: "$500 \\times 1.1^3$." },
      { text: "650", means: "Added 10% of 500 three times." },
    ],
  },
  faded: [
    {
      problem: "The multiplier for 15% growth.",
      steps: [
        { step: "1 + 0.15", result: "1.15" },
        { step: "So", result: "1.15" },
      ],
      answer: "1.15",
    },
    {
      problem: "£1000 grows 10% a year. After 2 years?",
      steps: [
        { step: "Multiplier", result: "1.1" },
        { step: "$1000 \\times 1.1^2$", result: "£1210" },
      ],
      answer: "£1210",
    },
    {
      problem: "$N \\times 1.3^4$: the growth per year?",
      steps: [
        { step: "Multiplier", result: "1.3" },
        { step: "Minus 1", result: "0.3" },
        { step: "As a percentage", result: "30%" },
      ],
      answer: "30%",
    },
  ],
  youDo: {
    problem:
      "A town of 5000 grows by 4% a year. Its population after 3 years, to the nearest whole?",
    steps: [
      { step: "Multiplier: 1 + the rate", result: "1.04" },
      { step: "The power is the years", result: "$1.04^3$" },
      { step: "Start × multiplierⁿ", result: "$5000 \\times 1.04^3 = 5624.32$" },
    ],
    answer: "5624",
  },
  change: [
    {
      prompt: "£500 at 10%: after 1 year?",
      answer: "£550",
      vary: (r) => {
        const [p, k] = [100 * r.int(1, 20), r.pick([2, 5, 10, 20])];
        return { prompt: `£${tn(p)} at ${k}%: after 1 year?`, answer: gbp(p * (100 + k)) };
      },
    },
    {
      prompt: "After 2 years?",
      changed: "Two.",
      answer: "£605",
      vary: (r) => {
        const [p, k] = [100 * r.int(1, 20), r.pick([5, 10, 20])];
        return {
          prompt: `£${tn(p)} at ${k}%: after 2 years?`,
          answer: gbp(p * 100 * (1 + k / 100) ** 2),
        };
      },
    },
    {
      prompt: "After 3 years?",
      changed: "Three.",
      answer: "£665.50",
      vary: (r) => {
        const [p, k] = [100 * r.int(1, 20), r.pick([5, 10, 20])];
        return {
          prompt: `£${tn(p)} at ${k}%: after 3 years?`,
          answer: gbp(p * 100 * (1 + k / 100) ** 3),
        };
      },
    },
    {
      prompt: "At 20%, after 2 years?",
      changed: "20%.",
      answer: "£720",
      vary: (r) => {
        const [p, k] = [100 * r.int(1, 20), r.pick([20, 25, 30, 50])];
        return {
          prompt: `£${tn(p)} at ${k}%: after 2 years?`,
          answer: gbp(p * 100 * (1 + k / 100) ** 2),
        };
      },
    },
    {
      prompt: "At 0%, after 3 years?",
      changed: "No growth.",
      answer: "£500",
      vary: (r) => {
        const [p, n] = [100 * r.int(1, 20), r.int(2, 10)];
        return { prompt: `£${tn(p)} at 0%: after ${n} years?`, answer: `£${tn(p)}` };
      },
    },
  ],
  unknown: [
    {
      prompt: "Doubles each year: the multiplier?",
      answer: "2",
      vary: (r) => {
        const [what, m] = r.pick([
          ["Doubles", "2"],
          ["Trebles", "3"],
          ["Grows by 10%", "1.1"],
          ["Grows by 50%", "1.5"],
          ["Grows by 4%", "1.04"],
          ["Grows by a quarter", "1.25"],
        ] as const);
        return { prompt: `${what} each year: the multiplier?`, answer: m };
      },
    },
    {
      prompt: "$250 \\times 1.5^\\square$ after 4 years. Find □.",
      answer: "4",
      vary: (r) => {
        const [p, m, n] = [50 * r.int(2, 20), r.pick([1.02, 1.05, 1.1, 1.5, 2]), r.int(2, 12)];
        return {
          prompt: `$${p} \\times ${ln(m)}^\\square$ after ${n} years. Find □.`,
          answer: `${n}`,
        };
      },
    },
    {
      prompt: "Which grows more: 10% for 2 years, or 20% once?",
      answer: "10% twice (21%)",
      vary: (r) => {
        const p = r.pick([5, 10, 20, 30, 50]);
        return {
          prompt: `Which grows more: ${p}% for 2 years, or ${2 * p}% once?`,
          answer: `${p}% twice (${tn(2 * p + (p * p) / 100)}%)`,
        };
      },
    },
    {
      prompt: "Multiplier 1.07 means a yearly…",
      answer: "7% increase",
      vary: (r) => {
        const k = r.int(1, 30);
        return {
          prompt: `Multiplier ${tn(1 + k / 100)} means a yearly…`,
          answer: `${k}% increase`,
        };
      },
    },
  ],
  contexts: [
    {
      problem: "Bacteria: 250 cells grow 50% an hour. After 4 hours, to the nearest whole?",
      steps: [
        { step: "$250 \\times 1.5^4$", result: "1265.6" },
        { step: "Round", result: "1266" },
      ],
      answer: "1266",
    },
    {
      problem: "A house worth £200 000 rises 5% a year. After 2 years?",
      steps: [
        { step: "$200\\,000 \\times 1.05^2$", result: "220 500" },
        { step: "So", result: "£220 500" },
      ],
      answer: "£220 500",
    },
  ],
  exit: [
    { prompt: "Multiplier for 15% growth", answer: "1.15" },
    { prompt: "£1000 grows 10% a year. After 2 years?", answer: "£1210" },
    {
      prompt: "600 followers grow by 3% a month. After 2 months, to the nearest whole?",
      answer: "637",
    },
  ],
};

const decay: TeachPlan = {
  lesson: "gf-growth-decay/decay",
  preflight: [
    {
      prompt: "The multiplier for a 15% decrease?",
      answer: "0.85",
      reteach: "100% − 15% = 85%, which is 0.85.",
    },
    {
      prompt: "$12\\,000 \\times 0.85$",
      answer: "10 200",
      reteach: "$12\\,000 - 1800$: 15% of 12 000 is 1800.",
    },
    { prompt: "$0.9^2$", answer: "0.81", reteach: "$9 \\times 9 = 81$, two decimal places." },
  ],
  problem: {
    title: "The car",
    context: "A car costs £12 000. Its value falls by 15% each year.",
    find: "What it's worth after 4 years.",
    steps: [
      { step: "Multiplier: 1 − the rate", result: "0.85" },
      { step: "The power is the years", result: "$0.85^4$" },
      { step: "Start × multiplierⁿ", result: "$12\\,000 \\times 0.85^4 = 6264.08$" },
    ],
    answer: "£6264.08",
  },
  nonExample: {
    text: "A car losing £1800 every year.",
    why: "The same amount each year: straight-line, not percentage decay.",
  },
  hinge: {
    prompt: "£12 000 falling 15% a year for 4 years. The value is…",
    options: [
      { text: "£4800", means: "Took 60% off at once." },
      { text: "£6264.08", correct: true, means: "$12\\,000 \\times 0.85^4$." },
      { text: "£10 200", means: "Only one year." },
    ],
  },
  faded: [
    {
      problem: "The multiplier for a 10% decrease.",
      steps: [
        { step: "1 − 0.1", result: "0.9" },
        { step: "So", result: "0.9" },
      ],
      answer: "0.9",
    },
    {
      problem: "£1000 loses 10% a year. After 2 years?",
      steps: [
        { step: "Multiplier", result: "0.9" },
        { step: "$1000 \\times 0.9^2$", result: "£810" },
      ],
      answer: "£810",
    },
    {
      problem: "$V \\times 0.96^5$ means a yearly…",
      steps: [
        { step: "Multiplier", result: "0.96" },
        { step: "1 − it", result: "0.04" },
        { step: "So", result: "4% decrease" },
      ],
      answer: "4% decrease",
    },
  ],
  youDo: {
    problem: "A £15 000 van loses 20% a year. Its value after 3 years?",
    steps: [
      { step: "Multiplier: 1 − the rate", result: "0.8" },
      { step: "The power is the years", result: "$0.8^3$" },
      { step: "Start × multiplierⁿ", result: "$15\\,000 \\times 0.512 = 7680$" },
    ],
    answer: "£7680",
  },
  change: [
    {
      prompt: "£1000 at 10% decay: 1 year?",
      answer: "£900",
      vary: (r) => {
        const [p, k] = [1000 * r.int(1, 9), r.pick([5, 10, 20, 25, 50])];
        return { prompt: `£${tn(p)} at ${k}% decay: 1 year?`, answer: gbp(p * (100 - k)) };
      },
    },
    {
      prompt: "2 years?",
      changed: "Two.",
      answer: "£810",
      vary: (r) => {
        const [p, k] = [1000 * r.int(1, 9), r.pick([5, 10, 20, 25])];
        return {
          prompt: `£${tn(p)} at ${k}% decay: 2 years?`,
          answer: gbp(p * 100 * (1 - k / 100) ** 2),
        };
      },
    },
    {
      prompt: "3 years?",
      changed: "Three.",
      answer: "£729",
      vary: (r) => {
        const [p, k] = [1000 * r.int(1, 9), r.pick([10, 20, 50])];
        return {
          prompt: `£${tn(p)} at ${k}% decay: 3 years?`,
          answer: gbp(p * 100 * (1 - k / 100) ** 3),
        };
      },
    },
    {
      prompt: "At 20%, 2 years?",
      changed: "20%.",
      answer: "£640",
      vary: (r) => {
        const [p, k] = [1000 * r.int(1, 9), r.pick([20, 30, 40])];
        return {
          prompt: `£${tn(p)} at ${k}% decay: 2 years?`,
          answer: gbp(p * 100 * (1 - k / 100) ** 2),
        };
      },
    },
    {
      prompt: "At 50%, 2 years?",
      changed: "Halving.",
      answer: "£250",
      vary: (r) => {
        const [p, n] = [1000 * r.int(1, 9), r.int(2, 4)];
        return { prompt: `£${tn(p)} at 50% decay: ${n} years?`, answer: gbp(p * 100 * 0.5 ** n) };
      },
    },
  ],
  unknown: [
    {
      prompt: "Halves each year: the multiplier?",
      answer: "0.5",
      vary: (r) => {
        const [what, m] = r.pick([
          ["Halves", "0.5"],
          ["Loses 10%", "0.9"],
          ["Loses a quarter", "0.75"],
          ["Loses 30%", "0.7"],
          ["Loses 2%", "0.98"],
        ] as const);
        return { prompt: `${what} each year: the multiplier?`, answer: m };
      },
    },
    { prompt: "Will it ever reach 0?", answer: "No: it keeps shrinking" },
    {
      prompt: "Multiplier 0.75 means a yearly…",
      answer: "25% decrease",
      vary: (r) => {
        const k = r.int(1, 50);
        return {
          prompt: `Multiplier ${tn(1 - k / 100)} means a yearly…`,
          answer: `${k}% decrease`,
        };
      },
    },
    {
      prompt: "£800 × 0.9³?",
      answer: "£583.20",
      vary: (r) => {
        const [p, m, n] = [100 * r.int(2, 20), r.pick([0.9, 0.8, 0.5, 0.95]), r.int(2, 3)];
        return {
          prompt: `£${tn(p)} × ${tn(m)}${n === 2 ? "²" : "³"}?`,
          answer: gbp(p * 100 * m ** n),
        };
      },
    },
  ],
  contexts: [
    {
      problem: "A phone worth £1500 loses 25% a year. After 2 years?",
      steps: [
        { step: "$1500 \\times 0.75^2$", result: "843.75" },
        { step: "So", result: "£843.75" },
      ],
      answer: "£843.75",
    },
    {
      problem: "A town of 20 000 shrinks 5% a year. After 3 years, nearest whole?",
      steps: [
        { step: "$20\\,000 \\times 0.95^3$", result: "17 147.5" },
        { step: "Round", result: "17 148" },
      ],
      answer: "17 148",
    },
  ],
  exit: [
    { prompt: "Multiplier for 10% decrease", answer: "0.9" },
    { prompt: "£1000 loses 10% a year. After 2 years?", answer: "£810" },
    { prompt: "A £400 bike loses 20% a year. After 2 years?", answer: "£256" },
  ],
};

const compoundInterest: TeachPlan = {
  lesson: "gf-growth-decay/compound-interest",
  preflight: [
    { prompt: "3% of £2000?", answer: "£60", reteach: "1% is £20; three of them make £60." },
    {
      prompt: "The multiplier for 2.8% growth?",
      answer: "1.028",
      reteach: "100% + 2.8% = 102.8%: 1.028.",
    },
    {
      prompt: "Simple interest pays on…",
      answer: "The original only",
      reteach: "The same amount every year, from the start sum.",
    },
  ],
  problem: {
    title: "Two savings accounts",
    context:
      "You save £2000 for 5 years. Account A pays 3% simple interest. Account B pays 2.8% compound.",
    find: "Which pays more.",
    steps: [
      { step: "A: simple", result: "$60 \\times 5 = 300$: £2300" },
      { step: "B: start × multiplierⁿ", result: "$2000 \\times 1.028^5 = 2296.13$" },
      { step: "Compare", result: "A by £3.87" },
    ],
    answer: "Account A: £2300 vs £2296.13",
  },
  nonExample: {
    text: "Interest paid out each year and spent.",
    why: "It never earns interest itself: that's simple interest.",
  },
  hinge: {
    prompt: "£2000 at 4% compound for 2 years. The total is…",
    options: [
      { text: "£2160", means: "That's simple interest." },
      { text: "£2163.20", correct: true, means: "Year 2 earns on £2080." },
      { text: "£2080", means: "Only one year." },
    ],
  },
  faded: [
    {
      problem: "£1000 at 10% compound, 2 years. Total?",
      steps: [
        { step: "$1000 \\times 1.1^2$", result: "1210" },
        { step: "So", result: "£1210" },
      ],
      answer: "£1210",
    },
    {
      problem: "£400 at 5% compound, 2 years. Interest?",
      steps: [
        { step: "Total", result: "$400 \\times 1.05^2 = 441$" },
        { step: "Minus start", result: "£41" },
      ],
      answer: "£41",
    },
    {
      problem: "£3000 at 2% compound, 3 years. Total, nearest penny?",
      steps: [
        { step: "Multiplier", result: "1.02" },
        { step: "$3000 \\times 1.02^3$", result: "3183.624" },
        { step: "Round", result: "£3183.62" },
      ],
      answer: "£3183.62",
    },
  ],
  youDo: {
    problem: "£5000 at 4% compound for 3 years. The interest earned?",
    steps: [
      { step: "Multiplier: 1 + the rate", result: "1.04" },
      { step: "Total = start × multiplierⁿ", result: "$5000 \\times 1.04^3 = 5624.32$" },
      { step: "Interest = total − start", result: "£624.32" },
    ],
    answer: "£624.32",
  },
  change: [
    {
      prompt: "£2000 at 4% compound, 2 years: interest?",
      answer: "£163.20",
      vary: (r) => {
        const [p, k, n] = [1000 * r.int(1, 9), r.pick([2, 3, 4, 5, 10]), r.int(2, 3)];
        return {
          prompt: `£${tn(p)} at ${k}% compound, ${n} years: interest?`,
          answer: gbp(p * 100 * ((1 + k / 100) ** n - 1)),
        };
      },
    },
    {
      prompt: "Simple?",
      changed: "Simple.",
      answer: "£160",
      vary: (r) => {
        const [p, k, n] = [1000 * r.int(1, 9), r.pick([2, 3, 4, 5, 10]), r.int(2, 3)];
        return {
          prompt: `£${tn(p)} at ${k}% simple, ${n} years: interest?`,
          answer: gbp(p * k * n),
        };
      },
    },
    {
      prompt: "£4000 compound?",
      changed: "Double.",
      answer: "£326.40",
      vary: (r) => {
        const [p, k, n] = [1000 * r.int(1, 9), r.pick([2, 3, 4, 5, 10]), r.int(2, 3)];
        return {
          prompt: `£${tn(p)} at ${k}% compound, ${n} years: interest?`,
          answer: gbp(p * 100 * ((1 + k / 100) ** n - 1)),
        };
      },
    },
    {
      prompt: "£2000 at 8% compound?",
      changed: "8%.",
      answer: "£332.80",
      vary: (r) => {
        const [p, k] = [1000 * r.int(1, 9), r.pick([6, 8, 12, 15])];
        return {
          prompt: `£${tn(p)} at ${k}% compound, 2 years: interest?`,
          answer: gbp(p * 100 * ((1 + k / 100) ** 2 - 1)),
        };
      },
    },
    {
      prompt: "£2000 at 4% compound, 1 year?",
      changed: "One year.",
      answer: "£80",
      vary: (r) => {
        const [p, k] = [1000 * r.int(1, 9), r.int(1, 10)];
        return { prompt: `£${tn(p)} at ${k}% compound, 1 year: interest?`, answer: gbp(p * k) };
      },
    },
  ],
  unknown: [
    { prompt: "Compound interest is paid on…", answer: "The original and earlier interest" },
    { prompt: "After 1 year, simple and compound are…", answer: "The same" },
    { prompt: "Which grows faster over many years?", answer: "Compound" },
    {
      prompt: "£1000 × 1.05ⁿ: the rate?",
      answer: "5%",
      vary: (r) => {
        const [p, k] = [1000 * r.int(1, 9), r.int(1, 15)];
        return { prompt: `£${tn(p)} × ${tn(1 + k / 100)}ⁿ: the rate?`, answer: `${k}%` };
      },
    },
  ],
  contexts: [
    {
      problem: "A loan of £600 grows at 3% compound a year. Owed after 2 years?",
      steps: [
        { step: "$600 \\times 1.03^2$", result: "636.54" },
        { step: "So", result: "£636.54" },
      ],
      answer: "£636.54",
    },
    {
      problem: "Grandad invests £1000 at 10% compound. After 3 years?",
      steps: [
        { step: "$1000 \\times 1.1^3$", result: "1331" },
        { step: "So", result: "£1331" },
      ],
      answer: "£1331",
    },
  ],
  exit: [
    { prompt: "£1000 at 10% compound, 2 years: total?", answer: "£1210" },
    { prompt: "£400 at 5% compound, 2 years: interest?", answer: "£41" },
    { prompt: "£2500 at 2% compound for 2 years. Total?", answer: "£2601" },
  ],
};

export const gfGrowthDecayPlans: TeachPlan[] = [growth, decay, compoundInterest];
