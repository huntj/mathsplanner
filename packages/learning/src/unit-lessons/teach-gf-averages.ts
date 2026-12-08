// Teacher plans for GCSE Foundation, Averages, spread and correlation: mean, median and mode,
// grouped data, range and comparing, populations, correlation and lines of best fit. Each opens
// with the pupil lesson's real-world problem.
import type { TeachPlan } from "./teach-plan.ts";
import { tn, round, range, reject, draw } from "./vary.ts";
import type { Picture, Point } from "./types.ts";

/** A scatter graph from 0 to 9 across and 0 to 10 up, with an optional line. */
const scatter = (points: Point[], line?: { m: number; c: number }): Picture => ({
  kind: "graph",
  range: { xMin: 0, xMax: 9, yMin: 0, yMax: 10 },
  points,
  ...(line ? { lines: [line] } : {}),
});

const REVISION: Point[] = [
  { x: 1, y: 2 },
  { x: 2, y: 2 },
  { x: 2, y: 3 },
  { x: 3, y: 4 },
  { x: 4, y: 4 },
  { x: 5, y: 6 },
  { x: 6, y: 6 },
  { x: 7, y: 8 },
  { x: 8, y: 8 },
];

const FALLING: Point[] = [
  { x: 1, y: 9 },
  { x: 2, y: 8 },
  { x: 3, y: 8 },
  { x: 4, y: 6 },
  { x: 5, y: 5 },
  { x: 6, y: 4 },
  { x: 7, y: 3 },
  { x: 8, y: 1 },
];

const averages: TeachPlan = {
  lesson: "gf-averages/averages",
  preflight: [
    {
      prompt: "$18 + 20 + 21 + 22 + 99$",
      answer: "180",
      reteach: "Add the small ones first: 81, then add 99.",
    },
    { prompt: "$180 \\div 5$", answer: "36", reteach: "Half of 180 is 90; a fifth is 36." },
    {
      prompt: "Median of 3, 1, 2?",
      answer: "2",
      reteach: "Put them in order, 1, 2, 3, and take the middle.",
    },
  ],
  problem: {
    title: "The salaries",
    context:
      "A small firm pays £18k, £20k, £21k, £22k and £99k. The boss says the mean pay is fair.",
    find: "Whether it is.",
    steps: [
      { step: "Mean: add, ÷ how many", result: "$180 \\div 5 = £36$k" },
      { step: "Median: in order, the middle", result: "£21k" },
      { step: "Which is typical?", result: "the median: £99k distorts the mean" },
    ],
    answer: "No: the median, £21k, is fairer",
  },
  nonExample: {
    text: "Pay of £20k, £21k, £21k, £22k, £23k.",
    why: "No outlier: mean and median agree, so either is fine.",
  },
  hinge: {
    prompt: "The mean of 4, 6, 8, 10 is…",
    options: [
      { text: "14", means: "Divided by 2." },
      { text: "7", correct: true, means: "$28 \\div 4$." },
      { text: "28", means: "Forgot to divide." },
    ],
  },
  faded: [
    {
      problem: "The mean of 2, 4, 6, 8.",
      steps: [
        { step: "Add", result: "20" },
        { step: "÷ 4", result: "5" },
      ],
      answer: "5",
    },
    {
      problem: "The median of 5, 1, 9, 3, 7.",
      steps: [
        { step: "Order", result: "1, 3, 5, 7, 9" },
        { step: "Middle", result: "5" },
      ],
      answer: "5",
    },
    {
      problem: "The median of 4, 8, 2, 6.",
      steps: [
        { step: "Order", result: "2, 4, 6, 8" },
        { step: "Two middles", result: "4 and 6" },
        { step: "Halfway", result: "5" },
      ],
      answer: "5",
    },
  ],
  youDo: {
    problem: "House prices: £150k, £160k, £165k, £170k, £600k. The best average, and why?",
    steps: [
      { step: "Mean: add, ÷ how many", result: "$1245 \\div 5 = £249$k" },
      { step: "Median: in order, the middle", result: "£165k" },
      { step: "Which is typical?", result: "the median: £600k is an outlier" },
    ],
    answer: "The median, £165k",
  },
  change: [
    {
      prompt: "Mean of 4, 6, 8, 10?",
      answer: "7",
      vary: (r) => {
        const xs = r.sample(range(1, 20), 4).sort((a, b) => a - b);
        const s = xs.reduce((a, b) => a + b, 0);
        if (s % 4) reject();
        return { prompt: `Mean of ${xs.join(", ")}?`, answer: `${s / 4}` };
      },
    },
    {
      prompt: "4, 6, 8, 10, 12?",
      changed: "One more.",
      answer: "8",
      vary: (r) => {
        const xs = r.sample(range(1, 20), 5).sort((a, b) => a - b);
        const s = xs.reduce((a, b) => a + b, 0);
        if (s % 5) reject();
        return { prompt: `Mean of ${xs.join(", ")}?`, answer: `${s / 5}` };
      },
    },
    {
      prompt: "4, 6, 8, 10, 32?",
      changed: "An outlier.",
      answer: "12",
      vary: (r) => {
        const xs = [...r.sample(range(1, 12), 4).sort((a, b) => a - b), r.int(30, 60)];
        const s = xs.reduce((a, b) => a + b, 0);
        if (s % 5) reject();
        return { prompt: `Mean of ${xs.join(", ")}?`, answer: `${s / 5}` };
      },
    },
    {
      prompt: "−4, 6, 8, 10?",
      changed: "A negative.",
      answer: "5",
      vary: (r) => {
        const xs = [-r.int(1, 9), ...r.sample(range(2, 15), 3).sort((a, b) => a - b)];
        const s = xs.reduce((a, b) => a + b, 0);
        if (s % 4) reject();
        return { prompt: `Mean of ${xs.map(tn).join(", ")}?`, answer: tn(s / 4) };
      },
    },
    {
      prompt: "Median of 4, 6, 8, 10, 32?",
      changed: "Median.",
      answer: "8",
      vary: (r) => {
        const xs = [...r.sample(range(1, 15), 4).sort((a, b) => a - b), r.int(30, 60)];
        return { prompt: `Median of ${xs.join(", ")}?`, answer: `${xs[2] ?? 0}` };
      },
    },
  ],
  unknown: [
    { prompt: "Best average with an outlier?", answer: "Median" },
    {
      prompt: "Mean of 4 numbers is 6. Their total?",
      answer: "24",
      vary: (r) => {
        const [n, m] = [r.int(3, 12), r.int(2, 15)];
        return { prompt: `Mean of ${n} numbers is ${m}. Their total?`, answer: `${n * m}` };
      },
    },
    {
      prompt: "3, 5, □: mean 5. Find □.",
      answer: "7",
      vary: (r) => {
        const [a, b, m] = [r.int(1, 12), r.int(1, 12), r.int(3, 12)];
        const c = 3 * m - a - b;
        if (c <= 0) reject();
        return { prompt: `${a}, ${b}, □: mean ${m}. Find □.`, answer: `${c}` };
      },
    },
    { prompt: "Best average for shoe sizes a shop stocks?", answer: "Mode" },
  ],
  contexts: [
    {
      problem: "Goals in 5 games: 0, 1, 1, 2, 6. Mean and median?",
      steps: [
        { step: "Mean", result: "$10 \\div 5 = 2$" },
        { step: "Median", result: "1" },
      ],
      answer: "Mean 2, median 1",
    },
    {
      problem: "Most popular shoe size sold: 6, 7, 7, 8, 7, 9. Which average?",
      steps: [
        { step: "Most common", result: "7" },
        { step: "So", result: "the mode" },
      ],
      answer: "Mode: 7",
    },
  ],
  exit: [
    { prompt: "Mean of 2, 4, 6, 8", answer: "5" },
    { prompt: "Median of 5, 1, 9, 3, 7", answer: "5" },
    {
      prompt: "Waits: 2, 3, 3, 4, 28 minutes. Best average, and its value?",
      answer: "Median, 3 minutes",
    },
  ],
};

const grouped: TeachPlan = {
  lesson: "gf-averages/grouped",
  preflight: [
    {
      prompt: "Midpoint of $10 \\le t < 20$?",
      answer: "15",
      reteach: "Halfway: add the ends and halve.",
    },
    {
      prompt: "$4 \\times 5 + 10 \\times 15 + 6 \\times 25$",
      answer: "320",
      reteach: "Work out each product, then add: $20 + 150 + 150$.",
    },
    { prompt: "$320 \\div 20$", answer: "16", reteach: "$32 \\div 2$: half of 32." },
  ],
  problem: {
    title: "Homework times",
    context:
      "20 pupils' homework times: $0 \\le t < 10$: 4; $10 \\le t < 20$: 10; $20 \\le t < 30$: 6.",
    find: "About how long a pupil spends, on average.",
    steps: [
      { step: "Each class's midpoint", result: "5, 15, 25" },
      { step: "Midpoint × frequency, add", result: "$20 + 150 + 150 = 320$" },
      { step: "÷ the total frequency", result: "$320 \\div 20 = 16$" },
    ],
    answer: "About 16 minutes",
  },
  nonExample: {
    text: "The exact list of 20 times.",
    why: "Raw data: work out the exact mean. No midpoints needed.",
  },
  hinge: {
    prompt: "Frequencies 4, 10, 6. The mean is…",
    options: [
      { text: "$20 \\div 3$", means: "Averaged the frequencies." },
      { text: "16", correct: true, means: "$320 \\div 20$." },
      { text: "15", means: "Took the middle class's midpoint." },
    ],
  },
  faded: [
    {
      problem: "The midpoint of $20 \\le x < 40$.",
      steps: [
        { step: "Add", result: "60" },
        { step: "Halve", result: "30" },
      ],
      answer: "30",
    },
    {
      problem: "Midpoints 10, 30; frequencies 3, 1. Mean ≈?",
      steps: [
        { step: "Total", result: "$30 + 30 = 60$" },
        { step: "÷ 4", result: "15" },
      ],
      answer: "15",
    },
    {
      problem: "Ages $10 \\le a < 20$: 5; $20 \\le a < 30$: 15. Mean ≈?",
      steps: [
        { step: "Midpoints", result: "15, 25" },
        { step: "Total", result: "$75 + 375 = 450$" },
        { step: "÷ 20", result: "22.5" },
      ],
      answer: "22.5",
    },
  ],
  youDo: {
    problem:
      "Journey times: $0 \\le t < 20$: 6; $20 \\le t < 40$: 10; $40 \\le t < 60$: 4. Estimate the mean.",
    steps: [
      { step: "Each class's midpoint", result: "10, 30, 50" },
      { step: "Midpoint × frequency, add", result: "$60 + 300 + 200 = 560$" },
      { step: "÷ the total frequency", result: "$560 \\div 20 = 28$" },
    ],
    answer: "About 28 minutes",
  },
  change: [
    {
      prompt: "Midpoints 5, 15; frequencies 1, 1?",
      answer: "10",
      vary: (r) => {
        const [a, f, g] = [r.pick([5, 15, 25, 35]), r.int(1, 9), r.int(1, 9)];
        const mean = a + (10 * g) / (f + g);
        if (!Number.isInteger(mean * 100)) reject();
        return { prompt: `Midpoints ${a}, ${a + 10}; frequencies ${f}, ${g}?`, answer: tn(mean) };
      },
    },
    {
      prompt: "Frequencies 1, 3?",
      changed: "More at 15.",
      answer: "12.5",
      vary: (r) => {
        const [a, f, g] = [r.pick([5, 15, 25, 35]), r.int(1, 9), r.int(1, 9)];
        const mean = a + (10 * g) / (f + g);
        if (f >= g || !Number.isInteger(mean * 100)) reject();
        return { prompt: `Midpoints ${a}, ${a + 10}; frequencies ${f}, ${g}?`, answer: tn(mean) };
      },
    },
    {
      prompt: "Frequencies 3, 1?",
      changed: "More at 5.",
      answer: "7.5",
      vary: (r) => {
        const [a, f, g] = [r.pick([5, 15, 25, 35]), r.int(1, 9), r.int(1, 9)];
        const mean = a + (10 * g) / (f + g);
        if (f <= g || !Number.isInteger(mean * 100)) reject();
        return { prompt: `Midpoints ${a}, ${a + 10}; frequencies ${f}, ${g}?`, answer: tn(mean) };
      },
    },
    {
      prompt: "Midpoints 15, 25; frequencies 1, 1?",
      changed: "Higher classes.",
      answer: "20",
      vary: (r) => {
        const [a, f] = [r.pick([5, 15, 25, 35, 45]), r.int(1, 9)];
        return { prompt: `Midpoints ${a}, ${a + 10}; frequencies ${f}, ${f}?`, answer: `${a + 5}` };
      },
    },
    {
      prompt: "Midpoints 5, 15; frequencies 2, 2?",
      changed: "Doubled.",
      answer: "10",
      vary: (r) => {
        const [a, f] = [r.pick([5, 15, 25, 35, 45]), r.int(1, 9)];
        return { prompt: `Midpoints ${a}, ${a + 10}; frequencies ${f}, ${f}?`, answer: `${a + 5}` };
      },
    },
  ],
  unknown: [
    { prompt: "Grouped means are estimates because…", answer: "We use midpoints" },
    {
      prompt: "The modal class of 4, 10, 6?",
      answer: "$10 \\le t < 20$",
      vary: (r) => {
        const fs = r.sample(range(1, 15), 3);
        const i = fs.indexOf(Math.max(...fs));
        return {
          prompt: `The modal class of ${fs.join(", ")}?`,
          answer: `$${10 * i} \\le t < ${10 * i + 10}$`,
        };
      },
    },
    {
      prompt: "Which class holds the median of 20 values: 4, 10, 6?",
      answer: "$10 \\le t < 20$",
      vary: (r) => {
        const fs = [r.int(1, 12), r.int(1, 12), r.int(1, 12)];
        const n = fs.reduce((a, b) => a + b, 0);
        const at = (p: number) =>
          p <= (fs[0] ?? 0) ? 0 : p <= (fs[0] ?? 0) + (fs[1] ?? 0) ? 1 : 2;
        const i = at(Math.ceil(n / 2));
        if (i !== at(Math.floor(n / 2) + 1)) reject();
        return {
          prompt: `Which class holds the median of ${n} values: ${fs.join(", ")}?`,
          answer: `$${10 * i} \\le t < ${10 * i + 10}$`,
        };
      },
    },
    { prompt: "Can the estimated mean be outside every class?", answer: "No" },
  ],
  contexts: [
    {
      problem: "Plant heights: 0–10 cm: 2; 10–20 cm: 8. Estimate the mean.",
      steps: [
        { step: "Total", result: "$10 + 120 = 130$" },
        { step: "÷ 10", result: "13" },
      ],
      answer: "About 13 cm",
    },
    {
      problem: "Spend: £0–£10: 5; £10–£20: 5. Estimate the mean.",
      steps: [
        { step: "Total", result: "$25 + 75 = 100$" },
        { step: "÷ 10", result: "£10" },
      ],
      answer: "About £10",
    },
  ],
  exit: [
    { prompt: "Midpoint of $20 \\le x < 40$", answer: "30" },
    { prompt: "Midpoints 10, 30; frequencies 3, 1. Mean ≈?", answer: "15" },
    { prompt: "Run times: 10–20 s: 4; 20–30 s: 6. Estimate the mean.", answer: "21 s" },
  ],
};

const rangeOutliers: TeachPlan = {
  lesson: "gf-averages/range-outliers",
  preflight: [
    {
      prompt: "Range of 12, 14, 15, 15, 16?",
      answer: "4",
      reteach: "Highest take lowest: $16 - 12$.",
    },
    {
      prompt: "Median of 5, 10, 15, 20, 25?",
      answer: "15",
      reteach: "Already in order: the middle one.",
    },
    {
      prompt: "Which is faster: 12.1 s or 12.4 s?",
      answer: "12.1 s",
      reteach: "Less time means faster.",
    },
  ],
  problem: {
    title: "Two teams",
    context: "Team A scores 12, 14, 15, 15, 16. Team B scores 5, 10, 15, 20, 25.",
    find: "How the teams compare.",
    steps: [
      { step: "Compare an average", result: "both medians 15: the same" },
      { step: "Compare the range", result: "A: 4; B: 20" },
      { step: "In words", result: "A is more consistent" },
    ],
    answer: "Same median; A is more consistent",
  },
  nonExample: {
    text: "Comparing only the top scores.",
    why: "One value each says little: compare an average and a spread.",
  },
  hinge: {
    prompt: "Runner A's median 12.1 s, B's 12.4 s. Who is faster on average?",
    options: [
      { text: "B: higher median", means: "Higher times are slower." },
      { text: "A: lower median", correct: true, means: "Less time: faster." },
      { text: "Can't tell", means: "The medians tell us." },
    ],
  },
  faded: [
    {
      problem: "Range of 3, 8, 2, 11.",
      steps: [
        { step: "Highest, lowest", result: "11, 2" },
        { step: "Subtract", result: "9" },
      ],
      answer: "9",
    },
    {
      problem: "The outlier in 4, 5, 5, 6, 30.",
      steps: [
        { step: "Most", result: "4 to 6" },
        { step: "Far away", result: "30" },
      ],
      answer: "30",
    },
    {
      problem: "Class X: median 60, range 40. Class Y: median 55, range 15. Compare.",
      steps: [
        { step: "Average", result: "X higher" },
        { step: "Spread", result: "Y smaller" },
        { step: "In words", result: "X did better; Y more consistent" },
      ],
      answer: "X better on average; Y more consistent",
    },
  ],
  youDo: {
    problem: "Café A waits: median 4 min, range 10. Café B: median 6 min, range 3. Compare.",
    steps: [
      { step: "Compare an average", result: "A shorter on average" },
      { step: "Compare the range", result: "B smaller" },
      { step: "In words", result: "A quicker; B more consistent" },
    ],
    answer: "A quicker on average; B more consistent",
  },
  change: [
    {
      prompt: "Times: A median 12.1, B 12.4. Faster?",
      answer: "A: lower median",
      vary: (r) => {
        const [a, b] = draw(r, range(110, 135), 2);
        return {
          prompt: `Times: A median ${tn(a / 10)}, B ${tn(b / 10)}. Faster?`,
          answer: `${a < b ? "A" : "B"}: lower median`,
        };
      },
    },
    {
      prompt: "Range A 0.3, B 1.0. More consistent?",
      changed: "Range.",
      answer: "A: smaller range",
      vary: (r) => {
        const [a, b] = draw(r, range(1, 15), 2);
        return {
          prompt: `Range A ${tn(a / 10)}, B ${tn(b / 10)}. More consistent?`,
          answer: `${a < b ? "A" : "B"}: smaller range`,
        };
      },
    },
    {
      prompt: "Scores: A median 50, B 60. More on average?",
      changed: "Scores.",
      answer: "B: higher median",
      vary: (r) => {
        const [a, b] = draw(r, range(30, 90), 2);
        return {
          prompt: `Scores: A median ${a}, B ${b}. More on average?`,
          answer: `${a > b ? "A" : "B"}: higher median`,
        };
      },
    },
    {
      prompt: "Range A 5, B 20. More consistent?",
      changed: "Range.",
      answer: "A: smaller range",
      vary: (r) => {
        const [a, b] = draw(r, range(2, 30), 2);
        return {
          prompt: `Range A ${a}, B ${b}. More consistent?`,
          answer: `${a < b ? "A" : "B"}: smaller range`,
        };
      },
    },
    {
      prompt: "Remove the outlier 30 from 4, 5, 5, 6, 30: range?",
      changed: "No outlier.",
      answer: "2",
      vary: (r) => {
        const lo = r.int(2, 9);
        const xs = [lo, lo + r.int(0, 2), lo + r.int(1, 3), lo + r.int(2, 4)].sort((a, b) => a - b);
        const out = r.int(25, 60);
        return {
          prompt: `Remove the outlier ${out} from ${[...xs, out].join(", ")}: range?`,
          answer: `${(xs[3] ?? 0) - lo}`,
        };
      },
    },
  ],
  unknown: [
    { prompt: "Smaller range means…", answer: "More consistent" },
    {
      prompt: "Range 10, lowest 4. Highest?",
      answer: "14",
      vary: (r) => {
        const [g, lo] = [r.int(3, 40), r.int(1, 30)];
        return { prompt: `Range ${g}, lowest ${lo}. Highest?`, answer: `${g + lo}` };
      },
    },
    { prompt: "Does an outlier affect the range a lot?", answer: "Yes" },
    { prompt: "Why use the median with outliers?", answer: "It isn't pulled by them" },
  ],
  contexts: [
    {
      problem: "Two shops' bread prices: A 90p–£1.10, B 60p–£2.00. Which is more consistent?",
      steps: [
        { step: "Ranges", result: "20p and £1.40" },
        { step: "So", result: "A" },
      ],
      answer: "Shop A",
    },
    {
      problem: "Daily temperatures: 14, 15, 15, 16, 35 °C. Which value is odd?",
      steps: [
        { step: "Most", result: "14 to 16" },
        { step: "Far away", result: "35: an outlier" },
      ],
      answer: "35 °C",
    },
  ],
  exit: [
    { prompt: "Range of 3, 8, 2, 11", answer: "9" },
    { prompt: "Outlier in 4, 5, 5, 6, 30", answer: "30" },
    {
      prompt: "Golfer P: median 72, range 4. Q: median 70, range 12. Compare (low is good).",
      answer: "Q better on average; P more consistent",
    },
  ],
};

const populations: TeachPlan = {
  lesson: "gf-averages/populations",
  preflight: [
    {
      prompt: "The population here is all 1000 pupils. The sample is…",
      answer: "The 50 asked",
      reteach: "The sample is the part of the population you ask.",
    },
    {
      prompt: "$3.2 \\times 1000$",
      answer: "3200",
      reteach: "Times 1000 moves each digit three places left.",
    },
    {
      prompt: "Is a random sample fair?",
      answer: "Yes",
      reteach: "Everyone has an equal chance to be chosen.",
    },
  ],
  problem: {
    title: "The survey report",
    context: "50 pupils from a school of 1000 have a mean screen time of 3.2 hours a day.",
    find: "What we can say about the whole school.",
    steps: [
      { step: "Random and big enough?", result: "if so, it's a fair guide" },
      { step: "Its mean as an estimate", result: "about 3.2 hours each" },
      { step: "Say “about”", result: "total about 3200 hours a day" },
    ],
    answer: "About 3.2 hours a pupil",
  },
  nonExample: {
    text: "A census of all 1000 pupils.",
    why: "Everyone is asked: the mean is exact, not an estimate.",
  },
  hinge: {
    prompt: "40 gym members exercise 5 hours a week on average. So the town does too?",
    options: [
      { text: "Yes: 40 is plenty", means: "Size isn't the problem." },
      { text: "No: the sample is biased", correct: true, means: "Gym members aren't typical." },
      { text: "Yes, if we round", means: "Rounding doesn't fix bias." },
    ],
  },
  faded: [
    {
      problem: "Mean 3 books each; 200 pupils. Total?",
      steps: [
        { step: "× 200", result: "600" },
        { step: "Say", result: "about 600" },
      ],
      answer: "About 600",
    },
    {
      problem: "Mean 2.5 per person, 400 people. Total ≈?",
      steps: [
        { step: "× 400", result: "1000" },
        { step: "Say", result: "about 1000" },
      ],
      answer: "About 1000",
    },
    {
      problem: "A random 100 of 5000 voters: 40 back a plan. Estimate for all.",
      steps: [
        { step: "Fraction", result: "0.4" },
        { step: "× 5000", result: "2000" },
        { step: "Say", result: "about 2000" },
      ],
      answer: "About 2000",
    },
  ],
  youDo: {
    problem: "A random 80 of 2000 workers travel a mean of 12 km. Estimate the total distance.",
    steps: [
      { step: "Random and big enough?", result: "yes" },
      { step: "Its mean as an estimate", result: "about 12 km each" },
      { step: "Say “about”", result: "about 24 000 km" },
    ],
    answer: "About 24 000 km",
  },
  change: [
    {
      prompt: "Mean 3 books; 200 pupils?",
      answer: "About 600",
      vary: (r) => {
        const [m, n] = [r.int(2, 6), 100 * r.int(1, 9)];
        return { prompt: `Mean ${m} books; ${n} pupils?`, answer: `About ${tn(m * n)}` };
      },
    },
    {
      prompt: "400 pupils?",
      changed: "Double.",
      answer: "About 1200",
      vary: (r) => {
        const [m, n] = [r.int(2, 6), 100 * r.int(1, 9)];
        return { prompt: `Mean ${m} books; ${n} pupils?`, answer: `About ${tn(m * n)}` };
      },
    },
    {
      prompt: "Mean 1.5; 400 pupils?",
      changed: "Half mean.",
      answer: "About 600",
      vary: (r) => {
        const [m, n] = [r.pick([1.5, 2.5, 3.5, 1.2, 0.8]), 100 * r.int(1, 9)];
        return { prompt: `Mean ${tn(m)} books; ${n} pupils?`, answer: `About ${tn(round(m * n))}` };
      },
    },
    {
      prompt: "Mean 0.5; 400 pupils?",
      changed: "Smaller mean.",
      answer: "About 200",
      vary: (r) => {
        const [m, n] = [r.pick([0.5, 0.2, 0.25, 0.1, 0.4]), 100 * r.int(1, 9)];
        return { prompt: `Mean ${tn(m)} books; ${n} pupils?`, answer: `About ${tn(round(m * n))}` };
      },
    },
    {
      prompt: "Mean 0; 400 pupils?",
      changed: "None.",
      answer: "About 0",
      vary: (r) => {
        const n = 100 * r.int(1, 9);
        return { prompt: `Mean 0 books; ${n} pupils?`, answer: "About 0" };
      },
    },
  ],
  unknown: [
    { prompt: "Sample results give…", answer: "Estimates" },
    { prompt: "An average describes…", answer: "A typical value" },
    { prompt: "How to make an estimate more reliable?", answer: "A bigger random sample" },
    {
      prompt: "A total of 900 from 300 people. The mean?",
      answer: "3",
      vary: (r) => {
        const [m, n] = [r.int(2, 9), 100 * r.int(1, 9)];
        return { prompt: `A total of ${tn(m * n)} from ${n} people. The mean?`, answer: `${m}` };
      },
    },
  ],
  contexts: [
    {
      problem: "A random 50 bags weigh a mean of 1.02 kg. Is “1 kg” a fair label?",
      steps: [
        { step: "Estimate", result: "about 1.02 kg" },
        { step: "So", result: "yes, roughly" },
      ],
      answer: "Yes: about right",
    },
    {
      problem: "A phone poll of 30 people at noon says 80% watch daytime TV. Reliable?",
      steps: [
        { step: "Who's at home at noon?", result: "not workers" },
        { step: "So", result: "biased and small" },
      ],
      answer: "No",
    },
  ],
  exit: [
    { prompt: "Sample results give…", answer: "Estimates" },
    { prompt: "Mean 2.5 per person, 400 people: total ≈?", answer: "1000" },
    { prompt: "A random 60 of 3000 fans spend £15 each on average. Total ≈?", answer: "£45 000" },
  ],
};

const correlation: TeachPlan = {
  lesson: "gf-averages/correlation",
  preflight: [
    {
      prompt: "These points go up from left to right. So…",
      answer: "As x grows, y grows",
      reteach: "Read across: higher x, higher y.",
    },
    {
      prompt: "A scatter graph shows…",
      answer: "Two variables",
      reteach: "Each point is one thing measured two ways.",
    },
    {
      prompt: "Ice cream sales and sunburn both rise in summer. Does one cause the other?",
      answer: "No",
      reteach: "A third thing, hot weather, drives both.",
    },
  ],
  problem: {
    title: "Revision and results",
    context: "A scatter graph shows pupils' hours of revision against their test scores.",
    find: "Whether revising causes higher scores.",
    picture: scatter(REVISION),
    steps: [
      { step: "Read the points left to right", result: "going up" },
      { step: "Up: positive", result: "positive correlation" },
      {
        step: "In context, no cause claimed",
        result: "more revision tends to go with higher scores",
      },
    ],
    answer: "Positive correlation: a link, not proof of cause",
  },
  nonExample: {
    text: "Pupils' shoe sizes and test scores.",
    why: "Scattered with no pattern: no correlation.",
  },
  hinge: {
    prompt: "Points fall from left to right. The correlation is…",
    picture: scatter(FALLING),
    options: [
      { text: "None: there's a pattern", means: "A falling pattern is still a correlation." },
      { text: "Negative", correct: true, means: "As x grows, y falls." },
      { text: "Positive", means: "That would rise." },
    ],
  },
  faded: [
    {
      problem: "Both increase together.",
      steps: [
        { step: "Direction", result: "up" },
        { step: "So", result: "positive" },
      ],
      answer: "Positive",
    },
    {
      problem: "Car age and value.",
      steps: [
        { step: "Older", result: "worth less" },
        { step: "So", result: "negative" },
      ],
      answer: "Negative",
    },
    {
      problem: "Height and number of siblings.",
      steps: [
        { step: "Pattern?", result: "none expected" },
        { step: "Points", result: "scattered" },
        { step: "So", result: "no correlation" },
      ],
      answer: "None",
    },
  ],
  youDo: {
    problem: "Outside temperature against hot drinks sold. Describe the likely correlation.",
    steps: [
      { step: "Read the points left to right", result: "warmer: fewer hot drinks" },
      { step: "Down: negative", result: "negative correlation" },
      { step: "In context", result: "as it gets warmer, fewer hot drinks are sold" },
    ],
    answer: "Negative",
  },
  change: [
    {
      prompt: "Temperature and ice creams sold?",
      answer: "Positive",
      vary: (r) => {
        const [a, b] = r.pick([
          ["Temperature", "ice creams sold"],
          ["Height", "arm span"],
          ["Revision time", "test score"],
          ["Hours worked", "pay"],
          ["Age of a tree", "its height"],
        ] as const);
        return { prompt: `${a} and ${b}?`, answer: "Positive" };
      },
    },
    {
      prompt: "Temperature and coats sold?",
      changed: "Coats.",
      answer: "Negative",
      vary: (r) => {
        const [a, b] = r.pick([
          ["Temperature", "coats sold"],
          ["Speed", "journey time"],
          ["Age of a car", "its value"],
          ["Hours of TV", "revision time"],
          ["Temperature", "heating bills"],
        ] as const);
        return { prompt: `${a} and ${b}?`, answer: "Negative" };
      },
    },
    {
      prompt: "Temperature and shoe size?",
      changed: "Unrelated.",
      answer: "None",
      vary: (r) => {
        const [a, b] = r.pick([
          ["Temperature", "shoe size"],
          ["House number", "height"],
          ["Shoe size", "test score"],
          ["Birthday month", "height"],
          ["Phone number", "age"],
        ] as const);
        return { prompt: `${a} and ${b}?`, answer: "None" };
      },
    },
    {
      prompt: "Speed and journey time?",
      changed: "Travel.",
      answer: "Negative",
      vary: (r) => {
        const [a, b] = r.pick([
          ["Temperature", "coats sold"],
          ["Speed", "journey time"],
          ["Age of a car", "its value"],
          ["Hours of TV", "revision time"],
          ["Temperature", "heating bills"],
        ] as const);
        return { prompt: `${a} and ${b}?`, answer: "Negative" };
      },
    },
    {
      prompt: "Height and arm span?",
      changed: "Body.",
      answer: "Positive",
      vary: (r) => {
        const [a, b] = r.pick([
          ["Temperature", "ice creams sold"],
          ["Height", "arm span"],
          ["Revision time", "test score"],
          ["Hours worked", "pay"],
          ["Age of a tree", "its height"],
        ] as const);
        return { prompt: `${a} and ${b}?`, answer: "Positive" };
      },
    },
  ],
  unknown: [
    { prompt: "Correlation proves cause:", answer: "False" },
    { prompt: "Points close to a line show…", answer: "Strong correlation" },
    { prompt: "An odd point far from the rest is…", answer: "An outlier" },
    { prompt: "Name a positive correlation from life.", answer: "Such as height and weight" },
  ],
  contexts: [
    {
      problem: "Towns with more doctors have more illness. Do doctors cause illness?",
      steps: [
        { step: "Correlation", result: "positive" },
        { step: "Cause?", result: "bigger towns have more of both" },
      ],
      answer: "No: a third factor, population",
    },
    {
      problem: "Hours on a phone and hours of sleep. Likely correlation?",
      steps: [
        { step: "More phone", result: "less sleep" },
        { step: "So", result: "negative" },
      ],
      answer: "Negative",
    },
  ],
  exit: [
    { prompt: "Both increase together:", answer: "Positive" },
    { prompt: "Correlation proves cause:", answer: "False" },
    { prompt: "A car's age against its value. Correlation?", answer: "Negative" },
  ],
};

const bestFit: TeachPlan = {
  lesson: "gf-averages/best-fit",
  preflight: [
    {
      prompt: "The correlation in the revision graph?",
      answer: "Positive",
      reteach: "The points go up from left to right.",
    },
    {
      prompt: "$y = x + 0.5$ when $x = 4.5$",
      answer: "5",
      reteach: "Swap x for 4.5: $4.5 + 0.5$.",
    },
    {
      prompt: "Is 20 inside the data from 1 to 8?",
      answer: "No",
      reteach: "1 to 8 is the range covered: 20 is beyond it.",
    },
  ],
  problem: {
    title: "Predict a score",
    context: "A line of best fit links hours of revision to test scores, for 1 to 8 hours.",
    find: "Whether it can predict the score for 20 hours.",
    picture: scatter(REVISION, { m: 1, c: 0.5 }),
    steps: [
      { step: "A line through the middle", result: "$y \\approx x + 0.5$" },
      { step: "From the value to the line", result: "inside 1 to 8: fine" },
      { step: "20 hours is outside", result: "risky: the trend may not continue" },
    ],
    answer: "No: 20 hours is outside the data",
  },
  nonExample: {
    text: "Points with no correlation.",
    why: "No trend to follow: a line of best fit means nothing.",
  },
  hinge: {
    prompt: "Data from 1 to 8 hours. Using the line for 20 hours is…",
    options: [
      { text: "Reliable: the line goes on", means: "The trend may stop." },
      { text: "Unreliable: extrapolation", correct: true, means: "Outside the data." },
      { text: "Interpolation", means: "That's inside the data." },
    ],
  },
  faded: [
    {
      problem: "At $x = 6.5$, y is about?",
      picture: scatter(REVISION, { m: 1, c: 0.5 }),
      steps: [
        { step: "Up to the line", result: "at 6.5" },
        { step: "Across", result: "7" },
      ],
      answer: "7",
    },
    {
      problem: "At $y = 3$, x is about?",
      picture: scatter(REVISION, { m: 1, c: 0.5 }),
      steps: [
        { step: "Across to the line", result: "at 3" },
        { step: "Down", result: "2.5" },
      ],
      answer: "2.5",
    },
    {
      problem: "Estimating inside the data is called…",
      steps: [
        { step: "Inside", result: "between known values" },
        { step: "Name", result: "interpolation" },
        { step: "Reliable?", result: "yes" },
      ],
      answer: "Interpolation",
    },
  ],
  youDo: {
    problem: "The line gives a score for 4.5 hours. Read it and say whether it's reliable.",
    picture: scatter(REVISION, { m: 1, c: 0.5 }),
    steps: [
      { step: "Up from 4.5", result: "meet the line" },
      { step: "Across to the score", result: "about 5" },
      { step: "Inside the data?", result: "yes: reliable" },
    ],
    answer: "About 5; reliable",
  },
  change: [
    { prompt: "At $x = 4.5$, y about?", answer: "5" },
    { prompt: "At $x = 6.5$?", changed: "Further.", answer: "7" },
    { prompt: "At $y = 3$, x?", changed: "Backwards.", answer: "2.5" },
    { prompt: "At $x = 20$?", changed: "Outside.", answer: "Unreliable" },
    { prompt: "At $x = 0$?", changed: "No revision.", answer: "About 0.5, but outside" },
  ],
  unknown: [
    { prompt: "A line of best fit should…", answer: "Follow the trend" },
    { prompt: "More reliable: interpolation or extrapolation?", answer: "Interpolation" },
    { prompt: "Must it pass through (0, 0)?", answer: "No" },
    { prompt: "Should it join the dots?", answer: "No: one straight line" },
  ],
  contexts: [
    {
      problem: "Height and shoe size for 10 to 16-year-olds. Use it for a 40-year-old?",
      steps: [
        { step: "Inside the data?", result: "no" },
        { step: "So", result: "unreliable" },
      ],
      answer: "No: outside the data",
    },
    {
      problem: "Temperature and ice cream sales, 10–25 °C. Predict for 18 °C?",
      steps: [
        { step: "Inside", result: "yes" },
        { step: "So", result: "reasonable" },
      ],
      answer: "Yes: interpolation",
    },
  ],
  exit: [
    { prompt: "A line of best fit should…", answer: "Follow the trend" },
    { prompt: "More reliable: interpolation or extrapolation?", answer: "Interpolation" },
    {
      prompt: "Car data for 1–10 years. Predict a 25-year-old car's value?",
      answer: "Unreliable: outside the data",
    },
  ],
};

export const gfAveragesPlans: TeachPlan[] = [
  averages,
  grouped,
  rangeOutliers,
  populations,
  correlation,
  bestFit,
];
