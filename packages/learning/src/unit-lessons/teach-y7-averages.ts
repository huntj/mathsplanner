// Teacher plans for Year 7, Averages and range: the mean, the median and mode, the range, and
// comparing two sets of data. See teach-plan.ts for the stages.
import type { TeachPlan } from "./teach-plan.ts";
import { tn, ln, range as rangeV, reject, draw, list } from "./vary.ts";

const mean: TeachPlan = {
  lesson: "y7-averages/mean",
  preflight: [
    {
      prompt: "What is $4 + 7 + 5 + 8$?",
      answer: "$24$",
      reteach: "Pair them to make it easier: $4 + 8 = 12$, $7 + 5 = 12$, so 24.",
    },
    {
      prompt: "What is $24 \\div 4$?",
      answer: "$6$",
      reteach: "Share 24 into 4 equal groups: 6 in each.",
    },
    {
      prompt: "What is $60 \\div 5$?",
      answer: "$12$",
      reteach: "How many 5s in 60? $12 \\times 5 = 60$.",
    },
  ],
  problem: {
    title: "Pocket money",
    context: "Four friends get £4, £7, £5 and £8 a week. Ella says their average is £6.",
    find: "Whether Ella is right.",
    steps: [
      { step: "Add them all up: the total", result: "$4 + 7 + 5 + 8 = 24$" },
      { step: "Count how many there are", result: "4" },
      { step: "Mean = total ÷ how many", result: "$24 \\div 4 = 6$" },
    ],
    answer: "Yes: if they pooled it and shared it out, each would get £6.",
  },
  nonExample: {
    text: "Which shoe size does a shop sell most of?",
    why: "That's the mode. A mean shoe size, like 6.3, isn't a size anyone can buy.",
  },
  hinge: {
    prompt: "What is the mean of 2, 4, 4 and 10?",
    options: [
      { text: "$4$", means: "Gave the mode or median, not the mean." },
      { text: "$20$", means: "Found the total, and stopped." },
      { text: "$5$", correct: true, means: "$20 \\div 4$." },
      { text: "$8$", means: "Found the range." },
    ],
  },
  faded: [
    {
      problem: "Find the mean of 3, 5 and 7.",
      steps: [
        { step: "The total", result: "15" },
        { step: "How many", result: "3" },
        { step: "Total ÷ how many", result: "5" },
      ],
      answer: "$5$",
    },
    {
      problem: "Find the mean of 6, 8, 10 and 12.",
      steps: [
        { step: "The total", result: "36" },
        { step: "How many", result: "4" },
        { step: "Total ÷ how many", result: "9" },
      ],
      answer: "$9$",
    },
    {
      problem: "Find the mean of 2.5, 3.5, 4 and 6.",
      steps: [
        { step: "The total", result: "16" },
        { step: "How many", result: "4" },
        { step: "Total ÷ how many", result: "4" },
      ],
      answer: "$4$",
    },
  ],
  youDo: {
    problem: "Find the mean of 11, 14, 8, 15 and 12.",
    steps: [
      { step: "The total", result: "$11 + 14 + 8 + 15 + 12 = 60$" },
      { step: "How many", result: "5" },
      { step: "Total ÷ how many", result: "$60 \\div 5 = 12$" },
    ],
    answer: "$12$",
  },
  change: [
    {
      prompt: "Find the mean of 2, 4 and 6.",
      answer: "$4$",
      vary: (r) => {
        const [a, b] = [r.int(1, 15), r.int(1, 15)];
        const c = r.int(1, 15) * 3 - ((a + b) % 3) + 3;
        const xs = [a, b, c].sort((x, y) => x - y);
        return { prompt: `Find the mean of ${list(xs, "and")}.`, answer: `$${(a + b + c) / 3}$` };
      },
    },
    {
      prompt: "Find the mean of 2, 4, 6 and 8.",
      changed: "One more number.",
      answer: "$5$",
      vary: (r) => {
        const xs = [r.int(1, 12), r.int(1, 12), r.int(1, 12), r.int(1, 12)].sort((x, y) => x - y);
        const sum = xs.reduce((s, x) => s + x, 0);
        if (sum % 2) reject();
        return { prompt: `Find the mean of ${list(xs, "and")}.`, answer: `$${ln(sum / 4)}$` };
      },
    },
    {
      prompt: "Find the mean of 12, 14, 16 and 18.",
      changed: "10 added to each.",
      answer: "$15$",
      vary: (r) => {
        const [a, d] = [r.int(10, 40), r.int(1, 5)];
        const xs = [a, a + d, a + 2 * d, a + 3 * d];
        return { prompt: `Find the mean of ${list(xs, "and")}.`, answer: `$${ln(a + 1.5 * d)}$` };
      },
    },
    {
      prompt: "Find the mean of 4, 8, 12 and 16.",
      changed: "Each one doubled.",
      answer: "$10$",
      vary: (r) => {
        const xs = [r.int(2, 20), r.int(2, 20), r.int(2, 20), r.int(2, 20)].sort((x, y) => x - y);
        const sum = xs.reduce((s, x) => s + x, 0);
        if (sum % 4) reject();
        return { prompt: `Find the mean of ${list(xs, "and")}.`, answer: `$${sum / 4}$` };
      },
    },
    {
      prompt: "Find the mean of 2, 4, 6, 8 and 100.",
      changed: "One very big value.",
      answer: "$24$",
      vary: (r) => {
        const xs = [r.int(1, 9), r.int(1, 9), r.int(1, 9), r.int(1, 9)].sort((x, y) => x - y);
        const big = r.int(5, 20) * 10;
        const sum = xs.reduce((s, x) => s + x, 0) + big;
        if (sum % 5) reject();
        return { prompt: `Find the mean of ${list([...xs, big], "and")}.`, answer: `$${sum / 5}$` };
      },
    },
  ],
  unknown: [
    {
      prompt: "The mean of three numbers is 7. What is their total?",
      answer: "21",
      vary: (r) => {
        const [n, m] = [r.int(3, 8), r.int(4, 20)];
        const words = ["", "", "", "three", "four", "five", "six", "seven", "eight"][n] ?? `${n}`;
        return {
          prompt: `The mean of ${words} numbers is ${m}. What is their total?`,
          answer: `${n * m}`,
        };
      },
    },
    {
      prompt: "The mean of 4, 6 and x is 6. Find x.",
      answer: "8",
      vary: (r) => {
        const [a, b, m] = [r.int(1, 15), r.int(1, 15), r.int(4, 15)];
        const x = 3 * m - a - b;
        if (x < 1) reject();
        return { prompt: `The mean of ${a}, ${b} and x is ${m}. Find x.`, answer: `${x}` };
      },
    },
    {
      prompt: "Five scores have a mean of 8. Four are 6, 7, 9 and 10. Find the fifth.",
      answer: "8",
      vary: (r) => {
        const m = r.int(5, 15);
        const xs = [
          r.int(m - 4, m + 4),
          r.int(m - 4, m + 4),
          r.int(m - 4, m + 4),
          r.int(m - 4, m + 4),
        ].sort((x, y) => x - y);
        const fifth = 5 * m - xs.reduce((s, x) => s + x, 0);
        if (fifth < 0) reject();
        return {
          prompt: `Five scores have a mean of ${m}. Four are ${list(xs, "and")}. Find the fifth.`,
          answer: `${fifth}`,
        };
      },
    },
    {
      prompt: "Add a number to 3, 5 and 7 so the mean stays 5.",
      answer: "5",
      vary: (r) => {
        const [m, d] = [r.int(3, 20), r.int(1, 3)];
        return {
          prompt: `Add a number to ${m - d}, ${m} and ${m + d} so the mean stays ${m}.`,
          answer: `${m}`,
        };
      },
    },
  ],
  contexts: [
    {
      problem: "A cricketer scores 24, 36, 12 and 48 runs. What is her mean score?",
      steps: [
        { step: "The total", result: "120" },
        { step: "Total ÷ how many", result: "$120 \\div 4 = 30$" },
      ],
      answer: "30 runs",
    },
    {
      problem: "One week's midday temperatures: 18, 21, 19, 22 and 20 °C. What is the mean?",
      steps: [
        { step: "The total", result: "100" },
        { step: "Total ÷ how many", result: "$100 \\div 5 = 20$" },
      ],
      answer: "20 °C",
    },
  ],
  exit: [
    { prompt: "Find the mean of 5, 9, 10 and 8.", answer: "$8$" },
    { prompt: "The mean of 6, 10 and x is 9. Find x.", answer: "11" },
    { prompt: "Four parcels weigh 2 kg, 3 kg, 3 kg and 4 kg. What is the mean?", answer: "3 kg" },
  ],
};

const medianMode: TeachPlan = {
  lesson: "y7-averages/median-mode",
  preflight: [
    {
      prompt: "Put 7, 2, 9, 4 and 5 in order. Which is in the middle?",
      answer: "$5$",
      reteach: "In order: 2, 4, 5, 7, 9. Cross off from each end until one is left.",
    },
    {
      prompt: "Which number appears most: 3, 6, 6, 1, 6, 3?",
      answer: "$6$",
      reteach: "Tally each: 3 twice, 6 three times, 1 once. 6 wins.",
    },
    {
      prompt: "What is halfway between 5 and 7?",
      answer: "$6$",
      reteach: "Add them and halve: $12 \\div 2 = 6$.",
    },
  ],
  problem: {
    title: "A fair salary?",
    context:
      "Five people at a firm earn £20k, £22k, £22k, £25k and £161k. The boss says the 'average' pay is £50k.",
    find: "An average that describes a typical worker.",
    steps: [
      { step: "Put them in order", result: "20, 22, 22, 25, 161" },
      { step: "Median: the middle one", result: "22" },
      { step: "Mode: the one that appears most", result: "22" },
    ],
    answer: "£22k is typical. The £161k pulls the mean up to £50k.",
  },
  nonExample: {
    text: "Favourite colours: red, blue, red, green.",
    why: "Colours can't be put in order or added: only the mode makes sense.",
  },
  hinge: {
    prompt: "What is the median of 9, 2, 10, 4 and 7?",
    options: [
      { text: "$10$", means: "Took the middle without ordering first." },
      { text: "$7$", correct: true, means: "In order: 2, 4, 7, 9, 10." },
      { text: "$6.4$", means: "Found the mean." },
      { text: "$8$", means: "Found the range." },
    ],
  },
  faded: [
    {
      problem: "Find the median of 3, 8, 1, 6 and 4.",
      steps: [
        { step: "Put them in order", result: "1, 3, 4, 6, 8" },
        { step: "The middle one", result: "4" },
      ],
      answer: "$4$",
    },
    {
      problem: "Find the median of 5, 9, 2 and 8.",
      steps: [
        { step: "Put them in order", result: "2, 5, 8, 9" },
        { step: "Halfway between the middle two", result: "6.5" },
      ],
      answer: "$6.5$",
    },
    {
      problem: "Find the mode of 4, 7, 4, 2, 7, 4.",
      steps: [
        { step: "Count each one", result: "4 three times, 7 twice" },
        { step: "The one that appears most", result: "4" },
      ],
      answer: "$4$",
    },
  ],
  youDo: {
    problem: "Find the median of 12, 7, 3, 10, 5 and 8.",
    steps: [
      { step: "Put them in order", result: "3, 5, 7, 8, 10, 12" },
      { step: "The middle two", result: "7 and 8" },
      { step: "Halfway between", result: "7.5" },
    ],
    answer: "$7.5$",
  },
  change: [
    {
      prompt: "Find the median of 1, 2 and 3.",
      answer: "$2$",
      vary: (r) => {
        const xs = draw(r, rangeV(1, 30), 3).sort((x, y) => x - y);
        return { prompt: `Find the median of ${list(xs, "and")}.`, answer: `$${xs[1] ?? 0}$` };
      },
    },
    {
      prompt: "Find the median of 1, 2, 3 and 4.",
      changed: "An even count.",
      answer: "$2.5$",
      vary: (r) => {
        const xs = draw(r, rangeV(1, 20), 4).sort((x, y) => x - y);
        return {
          prompt: `Find the median of ${list(xs, "and")}.`,
          answer: `$${ln(((xs[1] ?? 0) + (xs[2] ?? 0)) / 2)}$`,
        };
      },
    },
    {
      prompt: "Find the median of 1, 2, 3 and 100.",
      changed: "A huge value.",
      answer: "$2.5$",
      vary: (r) => {
        const xs = draw(r, rangeV(1, 9), 3).sort((x, y) => x - y);
        const big = r.int(5, 20) * 10;
        return {
          prompt: `Find the median of ${list([...xs, big], "and")}.`,
          answer: `$${ln(((xs[1] ?? 0) + (xs[2] ?? 0)) / 2)}$`,
        };
      },
    },
    {
      prompt: "Find the mode of 1, 2, 2 and 3.",
      changed: "Now the mode.",
      answer: "$2$",
      vary: (r) => {
        const [a, b, c] = draw(r, rangeV(1, 15), 3, (x, y, z) => x < y && y < z);
        const twice = r.pick([a, b, c]);
        const xs = [a, b, c, twice].sort((x, y) => x - y);
        return { prompt: `Find the mode of ${list(xs, "and")}.`, answer: `$${twice}$` };
      },
    },
    {
      prompt: "Find the mode of 1, 2 and 3.",
      changed: "No repeats.",
      answer: "There is no mode",
      vary: (r) => {
        const xs = draw(r, rangeV(1, 20), r.int(3, 4)).sort((x, y) => x - y);
        return { prompt: `Find the mode of ${list(xs, "and")}.`, answer: "There is no mode" };
      },
    },
  ],
  unknown: [
    {
      prompt: "Four numbers have mode 3, median 4 and largest 9. Find them.",
      answer: "3, 3, 5, 9",
      vary: (r) => {
        const [a, m] = [r.int(1, 8), r.int(2, 10)];
        const b = 2 * m - a;
        const c = b + r.int(1, 8);
        if (b <= a) reject();
        return {
          prompt: `Four numbers have mode ${a}, median ${m} and largest ${c}. Find them.`,
          answer: `${a}, ${a}, ${b}, ${c}`,
        };
      },
    },
    {
      prompt: "Add a number to 2, 4 and 6 so the median is 5.",
      answer: "Any number 6 or more",
      vary: (r) => {
        const [a, b] = [r.int(1, 10), r.int(1, 4) * 2];
        const c = a + b;
        const lowest = r.int(1, a - 1 > 0 ? a - 1 : 1);
        if (lowest >= a) reject();
        return {
          prompt: `Add a number to ${lowest}, ${a} and ${c} so the median is ${a + b / 2}.`,
          answer: `Any number ${c} or more`,
        };
      },
    },
    {
      prompt: "What is the mode of 5, 5, 6, 6, 7?",
      answer: "5 and 6: two modes",
      vary: (r) => {
        const [a, b, c] = draw(r, rangeV(1, 20), 3, (x, y, z) => x < y && y < z);
        return {
          prompt: `What is the mode of ${a}, ${a}, ${b}, ${b}, ${c}?`,
          answer: `${a} and ${b}: two modes`,
        };
      },
    },
    {
      prompt: "What is the median of the numbers 1 to 9?",
      answer: "5",
      vary: (r) => {
        const n = r.int(5, 30);
        return { prompt: `What is the median of the numbers 1 to ${n}?`, answer: tn((n + 1) / 2) };
      },
    },
  ],
  contexts: [
    {
      problem:
        "A shop sold shoes in sizes 5, 6, 6, 7, 6, 8 and 5. Which size should it stock most of?",
      steps: [
        { step: "Count each one", result: "6 three times" },
        { step: "The mode", result: "size 6" },
      ],
      answer: "Size 6",
    },
    {
      problem: "Four houses sold for £180k, £200k, £210k and £1.2m. Give a typical price.",
      steps: [
        { step: "Put them in order", result: "180, 200, 210, 1200 (thousands)" },
        { step: "Halfway between the middle two", result: "205" },
      ],
      answer: "The median, £205k",
    },
  ],
  exit: [
    { prompt: "Find the median of 4, 9, 1, 7 and 3.", answer: "$4$" },
    { prompt: "Find the mode of 2, 5, 5, 8, 2, 5.", answer: "$5$" },
    { prompt: "Four pupils are 11, 12, 12 and 13. What is the median age?", answer: "12" },
  ],
};

const range: TeachPlan = {
  lesson: "y7-averages/range",
  preflight: [
    { prompt: "What is $10 - 3$?", answer: "$7$", reteach: "Count back 3 from 10: 9, 8, 7." },
    {
      prompt: "Which is the biggest of 4, 12, 7 and 9?",
      answer: "$12$",
      reteach: "Compare the tens first: only 12 has a ten.",
    },
    {
      prompt: "What is $7 - (-3)$?",
      answer: "$10$",
      reteach: "Taking away a negative is adding: $7 + 3$.",
    },
  ],
  problem: {
    title: "Two archers",
    context: "In five shots, Amy scores 8, 9, 8, 9, 8. Ben scores 10, 3, 10, 9, 10.",
    find: "Who is the more consistent archer.",
    steps: [
      { step: "Find the biggest and smallest: Amy", result: "9 and 8" },
      { step: "Range = biggest − smallest", result: "Amy: $9 - 8 = 1$" },
      { step: "The same for Ben", result: "Ben: $10 - 3 = 7$" },
    ],
    answer: "Amy: her range is 1, Ben's is 7.",
  },
  nonExample: {
    text: "'The range is 3 to 10.'",
    why: "A range is one number, the difference: 7, not the two ends.",
  },
  hinge: {
    prompt: "What is the range of 4, 12, 7 and 9?",
    options: [
      { text: "4 to 12", means: "Gave the two ends, not the difference." },
      { text: "$12$", means: "Gave the biggest value." },
      { text: "$8$", correct: true, means: "$12 - 4$." },
      { text: "$5$", means: "Took the first from the last: $9 - 4$." },
    ],
  },
  faded: [
    {
      problem: "Find the range of 3, 9, 5 and 1.",
      steps: [
        { step: "Biggest and smallest", result: "9 and 1" },
        { step: "Biggest − smallest", result: "8" },
      ],
      answer: "$8$",
    },
    {
      problem: "Find the range of 15, 22, 18 and 30.",
      steps: [
        { step: "Biggest and smallest", result: "30 and 15" },
        { step: "Biggest − smallest", result: "15" },
      ],
      answer: "$15$",
    },
    {
      problem: "Find the range of −2, 4, 1 and −5 °C.",
      steps: [
        { step: "Biggest and smallest", result: "4 and −5" },
        { step: "Biggest − smallest", result: "$4 - (-5) = 9$" },
      ],
      answer: "9 °C",
    },
  ],
  youDo: {
    problem: "Find the range of −4, 6, 1, −2 and 3 °C.",
    steps: [
      { step: "Find the biggest", result: "6" },
      { step: "Find the smallest: below zero is smallest", result: "−4" },
      { step: "Biggest − smallest", result: "$6 - (-4) = 10$" },
    ],
    answer: "10 °C",
  },
  change: [
    {
      prompt: "Find the range of 2, 5 and 9.",
      answer: "$7$",
      vary: (r) => {
        const xs = draw(r, rangeV(1, 20), 3).sort((x, y) => x - y);
        return {
          prompt: `Find the range of ${list(xs, "and")}.`,
          answer: `$${(xs[2] ?? 0) - (xs[0] ?? 0)}$`,
        };
      },
    },
    {
      prompt: "Find the range of 2, 5 and 19.",
      changed: "A bigger top value.",
      answer: "$17$",
      vary: (r) => {
        const xs = [...draw(r, rangeV(1, 9), 2), r.int(15, 40)].sort((x, y) => x - y);
        return {
          prompt: `Find the range of ${list(xs, "and")}.`,
          answer: `$${(xs[2] ?? 0) - (xs[0] ?? 0)}$`,
        };
      },
    },
    {
      prompt: "Find the range of 12, 15 and 19.",
      changed: "10 added to each of the first.",
      answer: "$7$",
      vary: (r) => {
        const xs = draw(r, rangeV(10, 40), 3).sort((x, y) => x - y);
        return {
          prompt: `Find the range of ${list(xs, "and")}.`,
          answer: `$${(xs[2] ?? 0) - (xs[0] ?? 0)}$`,
        };
      },
    },
    {
      prompt: "Find the range of 4, 10 and 18.",
      changed: "Each of the first doubled.",
      answer: "$14$",
      vary: (r) => {
        const xs = draw(r, rangeV(1, 30), 3).sort((x, y) => x - y);
        return {
          prompt: `Find the range of ${list(xs, "and")}.`,
          answer: `$${(xs[2] ?? 0) - (xs[0] ?? 0)}$`,
        };
      },
    },
    {
      prompt: "Find the range of −2, 5 and 9.",
      changed: "A negative value.",
      answer: "$11$",
      vary: (r) => {
        const low = -r.int(1, 9);
        const xs = [low, ...draw(r, rangeV(1, 15), 2).sort((x, y) => x - y)];
        return {
          prompt: `Find the range of ${list(xs.map(tn), "and")}.`,
          answer: `$${(xs[2] ?? 0) - low}$`,
        };
      },
    },
  ],
  unknown: [
    {
      prompt: "The range is 10 and the smallest is 3. What is the biggest?",
      answer: "13",
      vary: (r) => {
        const [rg, s] = [r.int(3, 30), r.int(1, 20)];
        return {
          prompt: `The range is ${rg} and the smallest is ${s}. What is the biggest?`,
          answer: `${s + rg}`,
        };
      },
    },
    {
      prompt: "The range is 6 and the biggest is 20. What is the smallest?",
      answer: "14",
      vary: (r) => {
        const [rg, b] = [r.int(3, 20), r.int(21, 50)];
        return {
          prompt: `The range is ${rg} and the biggest is ${b}. What is the smallest?`,
          answer: `${b - rg}`,
        };
      },
    },
    {
      prompt: "Add a number to 5, 8 and 11 so the range becomes 10.",
      answer: "1 or 15",
      vary: (r) => {
        const [a, d] = [r.int(4, 20), r.int(1, 4)];
        const rg = 2 * d + r.int(2, 6);
        const xs = [a, a + d, a + 2 * d];
        return {
          prompt: `Add a number to ${list(xs, "and")} so the range becomes ${rg}.`,
          answer: `${a + 2 * d - rg} or ${a + rg}`,
        };
      },
    },
    { prompt: "Can a range be negative?", answer: "No: it's biggest take smallest" },
  ],
  contexts: [
    {
      problem: "Five days' temperatures: −3, 2, 5, −1 and 4 °C. What is the range?",
      steps: [
        { step: "Biggest and smallest", result: "5 and −3" },
        { step: "Biggest − smallest", result: "8" },
      ],
      answer: "8 °C",
    },
    {
      problem:
        "Bus A took 8, 12 and 9 minutes. Bus B took 10, 10 and 11 minutes. Which is more reliable?",
      steps: [
        { step: "Bus A's range", result: "$12 - 8 = 4$" },
        { step: "Bus B's range", result: "$11 - 10 = 1$" },
      ],
      answer: "Bus B: its times vary less.",
    },
  ],
  exit: [
    { prompt: "Find the range of 6, 15, 9 and 2.", answer: "$13$" },
    { prompt: "The range is 12 and the smallest is 5. What is the biggest?", answer: "17" },
    { prompt: "Test scores: 45, 60 and 52. What is the range?", answer: "15" },
  ],
};

const compare: TeachPlan = {
  lesson: "y7-averages/compare",
  preflight: [
    {
      prompt: "Find the mean of 12, 15, 14, 13 and 16.",
      answer: "$14$",
      reteach: "Total 70, five numbers: $70 \\div 5 = 14$.",
    },
    {
      prompt: "Find the range of 12, 15, 14, 13 and 16.",
      answer: "$4$",
      reteach: "Biggest take smallest: $16 - 12 = 4$.",
    },
    {
      prompt: "Which is bigger: 62 or 68?",
      answer: "$68$",
      reteach: "Same tens; compare the ones: 8 beats 2.",
    },
  ],
  problem: {
    title: "Which team?",
    context:
      "The Reds scored a mean of 14 goals a season, with a range of 4. The Blues scored 20, 4, 18, 6 and 22.",
    find: "How the two teams compare.",
    steps: [
      { step: "Blues' mean", result: "$70 \\div 5 = 14$" },
      { step: "Compare the averages", result: "both 14" },
      {
        step: "Compare the ranges: smaller is more consistent",
        result: "Blues $22 - 4 = 18$; Reds 4",
      },
      {
        step: "Say what it means, in context",
        result: "same scoring on average; the Reds are steadier",
      },
    ],
    answer: "They score the same on average, but the Reds are far more consistent.",
  },
  nonExample: {
    text: "Compare the Reds' mean with the Blues' range.",
    why: "Compare like with like: average with average, and range with range.",
  },
  hinge: {
    prompt: "Shop A: mean £200 a day, range £30. Shop B: mean £180, range £90. Which is true?",
    options: [
      {
        text: "B is more consistent: its range is bigger",
        means: "Thinks a bigger range means more consistent.",
      },
      {
        text: "B sells more: 90 is more than 30",
        means: "Compared the ranges to judge the amount.",
      },
      {
        text: "A sells more on average, and more consistently",
        correct: true,
        means: "A's mean is bigger and its range smaller.",
      },
    ],
  },
  faded: [
    {
      problem: "Class A: mean 62, range 20. Class B: mean 68, range 35. Compare them.",
      steps: [
        { step: "Compare the averages", result: "B scored higher on average" },
        { step: "Compare the ranges", result: "A was more consistent" },
      ],
      answer: "B higher on average; A more consistent",
    },
    {
      problem:
        "Runner X: median 12.1 s, range 0.4 s. Runner Y: median 11.9 s, range 1.2 s. Compare them.",
      steps: [
        { step: "Compare the averages: lower is faster", result: "Y is faster on average" },
        { step: "Compare the ranges", result: "X is more consistent" },
      ],
      answer: "Y faster on average; X more consistent",
    },
    {
      problem: "Car 1: mean 45 mpg, range 5. Car 2: mean 45 mpg, range 15. Compare them.",
      steps: [
        { step: "Compare the averages", result: "the same" },
        { step: "Compare the ranges", result: "Car 1 is more consistent" },
      ],
      answer: "Same on average; Car 1 more consistent",
    },
  ],
  youDo: {
    problem:
      "Shop X: mean £200 a day, range £40. Shop Y: mean £180, range £100. Compare their sales.",
    steps: [
      { step: "Compare the averages", result: "X sells more on average" },
      { step: "Compare the ranges", result: "X is more consistent" },
      { step: "Say what it means", result: "X sells more, and its sales vary less" },
    ],
    answer: "X sells more on average, and more consistently.",
  },
  change: [
    {
      prompt: "A: mean 50, range 10. B: mean 60, range 10. Which is higher on average?",
      answer: "B",
      vary: (r) => {
        const [m, d, rg] = [r.int(3, 9) * 10, r.int(1, 3) * 5, r.int(1, 4) * 5];
        const bHigher = r.bool();
        const [ma, mb] = bHigher ? [m, m + d] : [m + d, m];
        return {
          prompt: `A: mean ${ma}, range ${rg}. B: mean ${mb}, range ${rg}. Which is higher on average?`,
          answer: bHigher ? "B" : "A",
        };
      },
    },
    {
      prompt: "A: mean 50, range 10. B: mean 50, range 30. Which is more consistent?",
      changed: "Same mean, different ranges.",
      answer: "A",
      vary: (r) => {
        const [m, a, b] = [r.int(3, 9) * 10, r.int(1, 3) * 5, r.int(4, 8) * 5];
        const aSteady = r.bool();
        const [ra, rb] = aSteady ? [a, b] : [b, a];
        return {
          prompt: `A: mean ${m}, range ${ra}. B: mean ${m}, range ${rb}. Which is more consistent?`,
          answer: aSteady ? "A" : "B",
        };
      },
    },
    {
      prompt: "Race times. A: mean 12 s. B: mean 11 s. Which is faster on average?",
      changed: "Lower is better now.",
      answer: "B",
      vary: (r) => {
        const [a, b] = draw(r, rangeV(10, 20), 2);
        return {
          prompt: `Race times. A: mean ${a} s. B: mean ${b} s. Which is faster on average?`,
          answer: a < b ? "A" : "B",
        };
      },
    },
    {
      prompt: "A: median 7, range 2. B: median 7, range 2. Compare them.",
      changed: "Identical results.",
      answer: "The same on both",
      vary: (r) => {
        const [m, rg] = [r.int(3, 30), r.int(1, 10)];
        return {
          prompt: `A: median ${m}, range ${rg}. B: median ${m}, range ${rg}. Compare them.`,
          answer: "The same on both",
        };
      },
    },
    {
      prompt: "A: mean 50, range 10. B: mean 52, range 40. Which gives a steadier result?",
      changed: "A trade-off.",
      answer: "A",
      vary: (r) => {
        const [m, d, a, b] = [r.int(3, 9) * 10, r.int(1, 4), r.int(1, 3) * 5, r.int(6, 10) * 5];
        return {
          prompt: `A: mean ${m}, range ${a}. B: mean ${m + d}, range ${b}. Which gives a steadier result?`,
          answer: "A",
        };
      },
    },
  ],
  unknown: [
    {
      prompt: "A has a range of 12. B is more consistent. Give a possible range for B.",
      answer: "Anything less than 12",
      vary: (r) => {
        const rg = r.int(3, 30);
        return {
          prompt: `A has a range of ${rg}. B is more consistent. Give a possible range for B.`,
          answer: `Anything less than ${rg}`,
        };
      },
    },
    {
      prompt: "Two sets have mean 20. A is 18, 20, 22. Write a set B with a bigger range.",
      answer: "Such as 10, 20, 30",
      vary: (r) => {
        const [m, d] = [r.int(10, 50), r.int(1, 4)];
        const big = d + r.int(3, 9);
        return {
          prompt: `Two sets have mean ${m}. A is ${m - d}, ${m}, ${m + d}. Write a set B with a bigger range.`,
          answer: `Such as ${m - big}, ${m}, ${m + big}`,
        };
      },
    },
    {
      prompt: "A set has mean 15 and range 0. What are its values?",
      answer: "All 15",
      vary: (r) => {
        const m = r.int(2, 50);
        return {
          prompt: `A set has mean ${m} and range 0. What are its values?`,
          answer: `All ${m}`,
        };
      },
    },
    { prompt: "Which tells you about spread: the mean or the range?", answer: "The range" },
  ],
  contexts: [
    {
      problem:
        "Hedge A grows a mean of 5 cm a month, range 1 cm. Hedge B: mean 7 cm, range 6 cm. Which suits a neat garden?",
      steps: [
        { step: "Compare the averages", result: "B grows more on average" },
        { step: "Compare the ranges", result: "A is far more even" },
      ],
      answer: "A, for even growth, although B grows faster on average.",
    },
    {
      problem:
        "Pizza P delivers in a mean of 30 min, range 10 min. Pizza Q: mean 25 min, range 30 min. Compare them.",
      steps: [
        { step: "Compare the averages: lower is quicker", result: "Q is quicker on average" },
        { step: "Compare the ranges", result: "P is more reliable" },
      ],
      answer: "Q is quicker on average; P is more reliable.",
    },
  ],
  exit: [
    {
      prompt: "A: mean 70, range 8. B: mean 65, range 20. Which is higher on average?",
      answer: "A",
    },
    {
      prompt: "A has a range of 8. Give a range for a set less consistent than A.",
      answer: "Anything more than 8",
    },
    {
      prompt: "Class C: mean 58, range 30. Class D: mean 58, range 12. Compare them.",
      answer: "Same average; D more consistent",
    },
  ],
};

export const y7AveragesPlans: TeachPlan[] = [mean, medianMode, range, compare];
