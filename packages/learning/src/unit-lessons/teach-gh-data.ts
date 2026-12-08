// Teacher plans for GCSE Higher, Histograms and box plots: unequal-width histograms, cumulative
// frequency, quartiles and box plots. Each opens with the pupil lesson's real-world problem.
import type { TeachPlan } from "./teach-plan.ts";
import { tn, round, fixed, range, draw } from "./vary.ts";
import type { Picture } from "./types.ts";

const HOMEWORK: Picture = {
  kind: "table",
  head: ["Time (min)", "Frequency", "Width", "Density"],
  rows: [
    ["$0 < t \\le 10$", "20", "10", "2"],
    ["$10 < t \\le 15$", "30", "5", "6"],
    ["$15 < t \\le 30$", "45", "15", "3"],
  ],
};

const histograms: TeachPlan = {
  lesson: "gh-data/histograms",
  preflight: [
    { prompt: "$45 \\div 15$", answer: "3", reteach: "How many 15s make 45? Three." },
    { prompt: "Width of $10 < t \\le 15$?", answer: "5", reteach: "Upper take lower: $15 - 10$." },
    {
      prompt: "Area of a bar 5 wide and 6 high?",
      answer: "30",
      reteach: "Area is width times height.",
    },
  ],
  problem: {
    title: "Homework times",
    context: "A histogram shows pupils' homework times in classes of different widths.",
    find: "About how many took over 20 minutes.",
    picture: HOMEWORK,
    steps: [
      { step: "Frequency = width × density", result: "the last bar, from 15 to 30" },
      { step: "Over 20: part of that bar", result: "width 10, density 3" },
      { step: "Area", result: "$10 \\times 3 = 30$" },
    ],
    answer: "About 30",
  },
  nonExample: {
    text: "A histogram with equal class widths.",
    why: "Height already shows frequency: no density needed.",
  },
  hinge: {
    prompt: "Frequency 20, class width 10. The frequency density is…",
    options: [
      { text: "0.5", means: "Divided width by frequency." },
      { text: "2", correct: true, means: "$20 \\div 10$." },
      { text: "200", means: "Multiplied." },
    ],
  },
  faded: [
    {
      problem: "Frequency 12, width 4. Density?",
      steps: [
        { step: "÷", result: "$12 \\div 4$" },
        { step: "So", result: "3" },
      ],
      answer: "3",
    },
    {
      problem: "Density 2, width 15. Frequency?",
      steps: [
        { step: "×", result: "$2 \\times 15$" },
        { step: "So", result: "30" },
      ],
      answer: "30",
    },
    {
      problem: "How many took between 12 and 15 minutes?",
      picture: HOMEWORK,
      steps: [
        { step: "Bar 10–15", result: "density 6" },
        { step: "Part: 12 to 15", result: "width 3" },
        { step: "Area", result: "18" },
      ],
      answer: "About 18",
    },
  ],
  youDo: {
    problem:
      "Ages: $0 < a \\le 20$: 40; $20 < a \\le 30$: 50; $30 < a \\le 60$: 60. Find each frequency density.",
    steps: [
      { step: "Class widths", result: "20, 10, 30" },
      { step: "Density = frequency ÷ width", result: "2, 5, 2" },
      { step: "Bars", result: "those heights, no gaps" },
    ],
    answer: "2, 5, 2",
  },
  change: [
    { prompt: "Frequency of the widest bar (15–30)?", answer: "45" },
    { prompt: "Of the tallest (10–15)?", changed: "Tallest.", answer: "30" },
    { prompt: "Of the first (0–10)?", changed: "First.", answer: "20" },
    { prompt: "Pupils over 20 minutes?", changed: "Part of a bar.", answer: "30" },
    { prompt: "Pupils in all?", changed: "Everyone.", answer: "95" },
  ],
  unknown: [
    { prompt: "On a histogram, frequency is shown by…", answer: "Area" },
    { prompt: "Frequency density means…", answer: "Frequency per unit of width" },
    { prompt: "Why use density for unequal widths?", answer: "Wide bars would look too big" },
    { prompt: "The tallest bar always has the most people?", answer: "No: area counts" },
  ],
  contexts: [
    {
      problem: "Weights: a bar 0.5 kg wide at density 40. How many parcels?",
      steps: [
        { step: "×", result: "$0.5 \\times 40$" },
        { step: "So", result: "20" },
      ],
      answer: "20",
    },
    {
      problem: "Journey times: a bar 20–40 min at density 1.5. How many journeys?",
      steps: [
        { step: "Width", result: "20" },
        { step: "×", result: "30" },
      ],
      answer: "30",
    },
  ],
  exit: [
    { prompt: "Frequency 12, width 4: density?", answer: "3" },
    { prompt: "Density 2, width 15: frequency?", answer: "30" },
    { prompt: "A bar from 50 to 80 has density 4. Its frequency?", answer: "120" },
  ],
};

const cumulativeFrequency: TeachPlan = {
  lesson: "gh-data/cumulative-frequency",
  preflight: [
    {
      prompt: "Running totals of 8, 22, 36?",
      answer: "8, 30, 66",
      reteach: "Add each to the total so far.",
    },
    { prompt: "$80 - 48$", answer: "32", reteach: "Count on from 48 to 80." },
    {
      prompt: "Plot at the upper end of $150 < h \\le 160$?",
      answer: "160",
      reteach: "Everything up to 160 is counted by then.",
    },
  ],
  problem: {
    title: "Pupils' heights",
    context: "A cumulative frequency graph shows the heights of 80 pupils.",
    find: "About how many are over 165 cm.",
    steps: [
      { step: "Read up from 165", result: "cumulative ≈ 48" },
      { step: "That's at or below", result: "48" },
      { step: "Over: total minus", result: "$80 - 48 = 32$" },
    ],
    answer: "About 32",
  },
  nonExample: {
    text: "A bar chart of shoe sizes.",
    why: "Discrete and not running totals: no cumulative curve.",
  },
  hinge: {
    prompt: "At 165 cm the graph reads 48. Pupils taller than 165 cm…",
    options: [
      { text: "48", means: "That's at or below." },
      { text: "32", correct: true, means: "$80 - 48$." },
      { text: "165", means: "That's the height." },
    ],
  },
  faded: [
    {
      problem: "Cumulative frequency is…",
      steps: [
        { step: "Add up", result: "as you go" },
        { step: "So", result: "a running total" },
      ],
      answer: "A running total",
    },
    {
      problem: "Total 60; 45 below a value. Above it?",
      steps: [
        { step: "Subtract", result: "$60 - 45$" },
        { step: "So", result: "15" },
      ],
      answer: "15",
    },
    {
      problem: "30 at or below 160, 66 at or below 170. Between?",
      steps: [
        { step: "Up to 170", result: "66" },
        { step: "Minus up to 160", result: "30" },
        { step: "So", result: "36" },
      ],
      answer: "36",
    },
  ],
  youDo: {
    problem:
      "Frequencies 5, 15, 25, 10, 5 for classes ending 10, 20, 30, 40, 50. Write the points to plot.",
    steps: [
      { step: "Running totals", result: "5, 20, 45, 55, 60" },
      { step: "At upper ends", result: "(10, 5), (20, 20), (30, 45)" },
      { step: "And", result: "(40, 55), (50, 60)" },
    ],
    answer: "(10, 5), (20, 20), (30, 45), (40, 55), (50, 60)",
  },
  change: [
    { prompt: "48 at or below 165. Taller?", answer: "32" },
    { prompt: "At or below?", changed: "Below.", answer: "48" },
    { prompt: "30 at or below 160. Taller?", changed: "160.", answer: "50" },
    {
      prompt: "Between 160 and 170 (30 and 66)?",
      changed: "Between.",
      answer: "36",
      vary: (r) => {
        const [h, w, a, d] = [5 * r.int(30, 34), r.pick([5, 10, 20]), r.int(5, 40), r.int(5, 40)];
        return { prompt: `Between ${h} and ${h + w} (${a} and ${a + d})?`, answer: `${d}` };
      },
    },
    { prompt: "Taller than the tallest class?", changed: "End.", answer: "0" },
  ],
  unknown: [
    { prompt: "The graph is always…", answer: "Rising or flat" },
    { prompt: "The last point's height is…", answer: "The total" },
    { prompt: "Why plot at the upper end?", answer: "All in the class are counted by then" },
    { prompt: "A steep part means…", answer: "Many values there" },
  ],
  contexts: [
    {
      problem: "120 runners: the graph reads 90 at 40 minutes. Slower than 40?",
      steps: [
        { step: "At or below", result: "90" },
        { step: "Slower", result: "30" },
      ],
      answer: "30",
    },
    {
      problem: "A pass mark is 50. The graph reads 18 at 50 out of 75. How many passed?",
      steps: [
        { step: "Below", result: "18" },
        { step: "Passed", result: "57" },
      ],
      answer: "57",
    },
  ],
  exit: [
    { prompt: "Cumulative frequency is…", answer: "A running total" },
    { prompt: "Total 60; 45 below a value. Above?", answer: "15" },
    { prompt: "200 phones; 150 last at most 10 hours. How many last longer?", answer: "50" },
  ],
};

const quartiles: TeachPlan = {
  lesson: "gh-data/quartiles",
  preflight: [
    { prompt: "A quarter of 80?", answer: "20", reteach: "Halve twice: 40, then 20." },
    {
      prompt: "Three quarters of 80?",
      answer: "60",
      reteach: "A quarter is 20; three of them is 60.",
    },
    { prompt: "$168.3 - 155.5$", answer: "12.8", reteach: "Take away: 168.3 − 155.5." },
  ],
  problem: {
    title: "The middle half",
    context: "The same graph shows the heights of 80 pupils.",
    find: "The median height, and the spread of the middle half.",
    steps: [
      { step: "Q1 at 20, median at 40, Q3 at 60", result: "on the cumulative axis" },
      { step: "Across, then down", result: "155.5, 163, 168.3" },
      { step: "IQR = Q3 − Q1", result: "≈ 13 cm" },
    ],
    answer: "Median ≈ 163 cm; IQR ≈ 13 cm",
  },
  nonExample: {
    text: "The range: tallest minus shortest.",
    why: "It uses the extremes, which an outlier can stretch.",
  },
  hinge: {
    prompt: "Q1 at 20 reads 155.5 cm; Q3 at 60 reads 168.3 cm. The IQR is…",
    options: [
      { text: "40", means: "Subtracted the frequencies." },
      { text: "12.8 cm", correct: true, means: "Subtract the heights." },
      { text: "163 cm", means: "That's the median." },
    ],
  },
  faded: [
    {
      problem: "Q1 = 12, Q3 = 20. IQR?",
      steps: [
        { step: "Subtract", result: "$20 - 12$" },
        { step: "So", result: "8" },
      ],
      answer: "8",
    },
    {
      problem: "200 values: median read at…",
      steps: [
        { step: "Half of 200", result: "100" },
        { step: "So", result: "100" },
      ],
      answer: "100",
    },
    {
      problem: "120 values: where do you read Q1 and Q3?",
      steps: [
        { step: "Quarter", result: "30" },
        { step: "Three quarters", result: "90" },
        { step: "So", result: "30 and 90" },
      ],
      answer: "30 and 90",
    },
  ],
  youDo: {
    problem:
      "60 batteries: the graph gives Q1 = 24 h at 15, median 31 h at 30, Q3 = 39 h at 45. The IQR?",
    steps: [
      { step: "Q1, median, Q3", result: "24, 31, 39" },
      { step: "Across, then down", result: "read" },
      { step: "IQR = Q3 − Q1", result: "15 hours" },
    ],
    answer: "15 hours",
  },
  change: [
    {
      prompt: "Q1 = 155.5, Q3 = 168.3: IQR?",
      answer: "12.8 cm",
      vary: (r) => {
        const [q1, d] = [r.int(1400, 1650) / 10, r.int(50, 200) / 10];
        return {
          prompt: `Q1 = ${tn(q1)}, Q3 = ${tn(round(q1 + d, 1))}: IQR?`,
          answer: `${fixed(d, 1)} cm`,
        };
      },
    },
    {
      prompt: "Q1 = 24, Q3 = 39?",
      changed: "Hours.",
      answer: "15",
      vary: (r) => {
        const [q1, d] = [r.int(10, 60), r.int(5, 30)];
        return { prompt: `Q1 = ${q1}, Q3 = ${q1 + d}: IQR?`, answer: `${d}` };
      },
    },
    {
      prompt: "Q1 = 24, Q3 = 39, max 80?",
      changed: "A max.",
      answer: "15",
      vary: (r) => {
        const [q1, d, m] = [r.int(10, 60), r.int(5, 30), r.int(20, 60)];
        return { prompt: `Q1 = ${q1}, Q3 = ${q1 + d}, max ${q1 + d + m}: IQR?`, answer: `${d}` };
      },
    },
    {
      prompt: "Q1 = 2.5, Q3 = 4.1?",
      changed: "Decimals.",
      answer: "1.6",
      vary: (r) => {
        const [q1, d] = [r.int(10, 60) / 10, r.int(5, 30) / 10];
        return {
          prompt: `Q1 = ${tn(q1)}, Q3 = ${tn(round(q1 + d, 1))}: IQR?`,
          answer: fixed(d, 1),
        };
      },
    },
    {
      prompt: "Q1 = 30, Q3 = 30?",
      changed: "Equal.",
      answer: "0",
      vary: (r) => {
        const q = r.int(5, 90);
        return { prompt: `Q1 = ${q}, Q3 = ${q}: IQR?`, answer: "0" };
      },
    },
  ],
  unknown: [
    { prompt: "IQR measures…", answer: "The spread of the middle half" },
    { prompt: "Why is IQR better than range with outliers?", answer: "It ignores the extremes" },
    {
      prompt: "Median 50, IQR 10, Q1 = 44. Q3?",
      answer: "54",
      vary: (r) => {
        const [q1, d] = [r.int(10, 80), r.int(4, 30)];
        const m = q1 + r.int(1, d - 1);
        return { prompt: `Median ${m}, IQR ${d}, Q1 = ${q1}. Q3?`, answer: `${q1 + d}` };
      },
    },
    { prompt: "Q3 read at what fraction of the total?", answer: "$\\frac34$" },
  ],
  contexts: [
    {
      problem: "Test marks, 40 pupils: Q1 at 10 reads 42, Q3 at 30 reads 66. IQR?",
      steps: [
        { step: "Subtract", result: "$66 - 42$" },
        { step: "So", result: "24" },
      ],
      answer: "24 marks",
    },
    {
      problem: "Two shops' waits: IQR 4 min and IQR 9 min. Which is more consistent?",
      steps: [
        { step: "Smaller IQR", result: "4" },
        { step: "So", result: "the first" },
      ],
      answer: "The first shop",
    },
  ],
  exit: [
    { prompt: "Q1 = 12, Q3 = 20: IQR?", answer: "8" },
    { prompt: "200 values: median read at…", answer: "100" },
    {
      prompt: "100 commuters: Q1 at 25 reads 18 min, Q3 at 75 reads 35 min. IQR?",
      answer: "17 minutes",
    },
  ],
};

const boxPlots: TeachPlan = {
  lesson: "gh-data/box-plots",
  preflight: [
    {
      prompt: "Q3 − Q1 for Q1 = 30, Q3 = 45?",
      answer: "15",
      reteach: "Subtract: the width of the box.",
    },
    {
      prompt: "Which shows a typical value?",
      answer: "The median",
      reteach: "The middle value, unaffected by extremes.",
    },
    {
      prompt: "The line inside the box is…",
      answer: "The median",
      reteach: "Half the data either side of it.",
    },
  ],
  problem: {
    title: "Two classes",
    context: "Box plots show test scores. 10A: median 38, IQR 15. 10B: median 35, IQR 15.",
    find: "Which class did better, and which was more consistent.",
    steps: [
      { step: "Read the five values", result: "medians and quartiles" },
      { step: "Compare medians", result: "10A higher: 38 v 35" },
      { step: "Compare IQRs", result: "both 15: similar consistency" },
    ],
    answer: "10A higher on average; equally consistent",
  },
  nonExample: {
    text: "Comparing only the highest scores.",
    why: "One extreme value: compare a median and a spread instead.",
  },
  hinge: {
    prompt: "10A's box is further right than 10B's, same width. So 10A is…",
    options: [
      { text: "More consistent", means: "Position isn't spread." },
      { text: "Higher on average", correct: true, means: "Higher median." },
      { text: "Less consistent", means: "The widths match." },
    ],
  },
  faded: [
    {
      problem: "Box from 20 to 34: IQR?",
      steps: [
        { step: "Subtract", result: "$34 - 20$" },
        { step: "So", result: "14" },
      ],
      answer: "14",
    },
    {
      problem: "To compare averages, use…",
      steps: [
        { step: "Typical value", result: "the median" },
        { step: "So", result: "medians" },
      ],
      answer: "Medians",
    },
    {
      problem: "A: median 50, IQR 20. B: median 55, IQR 8. Compare.",
      steps: [
        { step: "Medians", result: "B higher" },
        { step: "IQRs", result: "B smaller" },
        { step: "So", result: "B better and more consistent" },
      ],
      answer: "B higher on average and more consistent",
    },
  ],
  youDo: {
    problem: "Café X waits: median 6, IQR 5. Café Y: median 8, IQR 2. Compare (shorter is better).",
    steps: [
      { step: "Read the values", result: "medians 6, 8; IQRs 5, 2" },
      { step: "Compare medians", result: "X shorter on average" },
      { step: "Compare IQRs", result: "Y more consistent" },
    ],
    answer: "X quicker on average; Y more consistent",
  },
  change: [
    {
      prompt: "Medians 38 v 35: higher on average?",
      answer: "A: higher median",
      vary: (r) => {
        const [a, b] = draw(r, range(10, 60), 2);
        return {
          prompt: `Medians ${a} v ${b}: higher on average?`,
          answer: `${a > b ? "A" : "B"}: higher median`,
        };
      },
    },
    {
      prompt: "IQRs 15 v 15: more consistent?",
      changed: "Spread.",
      answer: "The same: equal IQRs",
      vary: (r) => {
        const a = r.int(4, 30);
        return { prompt: `IQRs ${a} v ${a}: more consistent?`, answer: "The same: equal IQRs" };
      },
    },
    {
      prompt: "IQRs 10 v 15?",
      changed: "A smaller.",
      answer: "A: smaller IQR",
      vary: (r) => {
        const [a, b] = draw(r, range(4, 30), 2);
        return {
          prompt: `IQRs ${a} v ${b}: more consistent?`,
          answer: `${a < b ? "A" : "B"}: smaller IQR`,
        };
      },
    },
    {
      prompt: "Medians 35 v 38?",
      changed: "Swapped.",
      answer: "B: higher median",
      vary: (r) => {
        const [a, d] = [r.int(10, 60), r.int(1, 5)];
        return {
          prompt: `Medians ${a} v ${a + d}: higher on average?`,
          answer: "B: higher median",
        };
      },
    },
    {
      prompt: "Times: medians 12 v 14 (lower better)?",
      changed: "Times.",
      answer: "A: lower is better",
      vary: (r) => {
        const [a, b] = draw(r, range(8, 40), 2);
        return {
          prompt: `Times: medians ${a} v ${b} (lower better)?`,
          answer: `${a < b ? "A" : "B"}: lower is better`,
        };
      },
    },
  ],
  unknown: [
    { prompt: "The whiskers end at…", answer: "Min and max" },
    { prompt: "A box plot shows how many values?", answer: "Five" },
    { prompt: "Half the data lies…", answer: "Inside the box" },
    { prompt: "Why compare in context?", answer: "To say what it means" },
  ],
  contexts: [
    {
      problem: "Boys' heights: median 162, IQR 12. Girls': median 158, IQR 8. Compare.",
      steps: [
        { step: "Median", result: "boys taller on average" },
        { step: "IQR", result: "girls more consistent" },
      ],
      answer: "Boys taller on average; girls' heights less varied",
    },
    {
      problem: "Battery A: median 30 h, IQR 4. B: median 30 h, IQR 10. Which to buy?",
      steps: [
        { step: "Medians", result: "equal" },
        { step: "IQR", result: "A more reliable" },
      ],
      answer: "A: more consistent",
    },
  ],
  exit: [
    { prompt: "The line inside a box plot's box is…", answer: "The median" },
    { prompt: "Box from 20 to 34: IQR?", answer: "14" },
    {
      prompt: "Bus A: median 12 min, IQR 3. Bus B: median 10, IQR 9. Compare (lower is better).",
      answer: "B quicker on average; A more consistent",
    },
  ],
};

export const ghDataPlans: TeachPlan[] = [histograms, cumulativeFrequency, quartiles, boxPlots];
