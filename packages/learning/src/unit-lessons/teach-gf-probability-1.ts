// Teacher plans for GCSE Foundation, Probability 1: frequency trees, expected outcomes, relative
// frequency, probabilities summing to 1, sample size and sample space grids. Each opens with the
// pupil lesson's real-world problem.
import type { TeachPlan } from "./teach-plan.ts";
import { tn, ln, round, range, reject, WORDS } from "./vary.ts";

const frequencyTrees: TeachPlan = {
  lesson: "gf-probability-1/frequency-trees",
  preflight: [
    {
      prompt: "Work out $100 - 60$.",
      answer: "40",
      reteach: "Count on from 60 to 100: four tens.",
    },
    {
      prompt: "Work out $60 - 35$.",
      answer: "25",
      reteach: "Count on from 35 to 60: 5 to 40, then 20 more.",
    },
    {
      prompt: "30 of 50 people are adults. How many children?",
      answer: "20",
      reteach: "The two groups make the total: $50 - 30$.",
    },
  ],
  problem: {
    title: "The school trip",
    context:
      "100 pupils choose a trip: zoo or museum. 60 are boys, and 35 of them choose the zoo. 25 girls choose the zoo.",
    find: "How many girls choose the museum.",
    steps: [
      { step: "Start with the total", result: "100" },
      { step: "Split it", result: "60 boys, 40 girls" },
      { step: "Split again; subtract", result: "girls: $40 - 25 = 15$ museum" },
    ],
    answer: "15",
  },
  nonExample: {
    text: "A list of 100 pupils' names.",
    why: "No groups to split: there's nothing to put on branches.",
  },
  hinge: {
    prompt: "40 girls; 25 chose the zoo. The museum branch is…",
    options: [
      { text: "65", means: "Added instead of subtracting." },
      { text: "15", correct: true, means: "$40 - 25$." },
      { text: "25", means: "Copied the zoo branch." },
    ],
  },
  faded: [
    {
      problem: "50 people: 30 adults. How many children?",
      steps: [
        { step: "Split", result: "adults + children = 50" },
        { step: "Subtract", result: "20" },
      ],
      answer: "20",
    },
    {
      problem: "40 girls; 25 like football. How many don't?",
      steps: [
        { step: "Split", result: "like + don't = 40" },
        { step: "Subtract", result: "15" },
      ],
      answer: "15",
    },
    {
      problem: "80 cars: 50 petrol, rest electric. 12 electric are red. Electric, not red?",
      steps: [
        { step: "Electric", result: "$80 - 50 = 30$" },
        { step: "Split again", result: "red + not red = 30" },
        { step: "Subtract", result: "18" },
      ],
      answer: "18",
    },
  ],
  youDo: {
    problem:
      "120 diners: 70 order pizza, the rest pasta. 30 pasta diners have dessert. How many pasta diners don't?",
    steps: [
      { step: "Start with the total", result: "120" },
      { step: "Split it", result: "70 pizza, 50 pasta" },
      { step: "Split again; subtract", result: "$50 - 30 = 20$" },
    ],
    answer: "20",
  },
  change: [
    {
      prompt: "60 boys; 35 zoo. Museum?",
      answer: "25",
      vary: (r) => {
        const n = 10 * r.int(3, 9);
        const z = r.int(5, n - 5);
        return { prompt: `${n} boys; ${z} zoo. Museum?`, answer: `${n - z}` };
      },
    },
    {
      prompt: "60 boys; 50 zoo?",
      changed: "More zoo.",
      answer: "10",
      vary: (r) => {
        const n = 10 * r.int(3, 9);
        const z = r.int(5, n - 5);
        return { prompt: `${n} boys; ${z} zoo. Museum?`, answer: `${n - z}` };
      },
    },
    {
      prompt: "60 boys; 25 zoo?",
      changed: "Fewer.",
      answer: "35",
      vary: (r) => {
        const n = 10 * r.int(3, 9);
        const z = r.int(5, n - 5);
        return { prompt: `${n} boys; ${z} zoo. Museum?`, answer: `${n - z}` };
      },
    },
    {
      prompt: "100 pupils; 40 girls. Boys?",
      changed: "Up a level.",
      answer: "60",
      vary: (r) => {
        const n = 10 * r.int(5, 20);
        const g = r.int(10, n - 10);
        return { prompt: `${n} pupils; ${g} girls. Boys?`, answer: `${n - g}` };
      },
    },
    {
      prompt: "Boys: 25 zoo, 35 museum. Boys in all?",
      changed: "Add up.",
      answer: "60",
      vary: (r) => {
        const [z, m] = [r.int(5, 50), r.int(5, 50)];
        return { prompt: `Boys: ${z} zoo, ${m} museum. Boys in all?`, answer: `${z + m}` };
      },
    },
  ],
  unknown: [
    { prompt: "In a frequency tree, each split…", answer: "Adds up to the number before" },
    {
      prompt: "A branch reads 18 and 22. The number above?",
      answer: "40",
      vary: (r) => {
        const [a, b] = [r.int(5, 50), r.int(5, 50)];
        return { prompt: `A branch reads ${a} and ${b}. The number above?`, answer: `${a + b}` };
      },
    },
    {
      prompt: "15 of 40 girls chose the museum. P(museum) for a girl?",
      answer: "$\\frac{15}{40}$",
      vary: (r) => {
        const n = r.int(20, 60);
        const k = r.int(3, n - 3);
        return {
          prompt: `${k} of ${n} girls chose the museum. P(museum) for a girl?`,
          answer: `$\\frac{${k}}{${n}}$`,
        };
      },
    },
    {
      prompt: "Two-way table or frequency tree: which shows the order of splits?",
      answer: "Frequency tree",
    },
  ],
  contexts: [
    {
      problem:
        "200 pupils: 90 have a dog. 40 dog owners also have a cat. Dog owners without a cat?",
      steps: [
        { step: "Split dog owners", result: "cat + no cat = 90" },
        { step: "Subtract", result: "50" },
      ],
      answer: "50",
    },
    {
      problem: "A test: 60 pass, 15 fail. How many took it?",
      steps: [
        { step: "Branches add up", result: "$60 + 15$" },
        { step: "So", result: "75" },
      ],
      answer: "75",
    },
  ],
  exit: [
    { prompt: "50 people: 30 adults. Children?", answer: "20" },
    { prompt: "40 girls, 25 like football. Don't?", answer: "15" },
    {
      prompt: "90 shoppers: 55 pay by card. 20 cash payers use a bag. Cash, no bag?",
      answer: "15",
    },
  ],
};

const expected: TeachPlan = {
  lesson: "gf-probability-1/expected",
  preflight: [
    {
      prompt: "P(6) on a fair dice?",
      answer: "$\\frac16$",
      reteach: "One six out of six equally likely faces.",
    },
    {
      prompt: "Work out $\\frac16 \\times 300$.",
      answer: "50",
      reteach: "A sixth of 300: $300 \\div 6$.",
    },
    {
      prompt: "Work out $0.15 \\times 200$.",
      answer: "30",
      reteach: "$0.1 \\times 200 = 20$, $0.05 \\times 200 = 10$.",
    },
  ],
  problem: {
    title: "The fair",
    context: "At a fair, a fair dice is rolled 300 times. A six wins a prize.",
    find: "How many prizes the fair should expect to give.",
    steps: [
      { step: "Find the probability of one outcome", result: "$\\frac16$" },
      { step: "Multiply by the number of trials", result: "$\\frac16 \\times 300 = 50$" },
      { step: "It's an average, not a promise", result: "about 50" },
    ],
    answer: "50 prizes",
  },
  nonExample: {
    text: "“The next roll will be a six.”",
    why: "One roll can't be predicted: expected numbers are for many trials.",
  },
  hinge: {
    prompt: "P(red) = 0.15. Expected reds in 200 spins?",
    options: [
      { text: "3", means: "Multiplied by 20, not 200." },
      { text: "30", correct: true, means: "$0.15 \\times 200$." },
      { text: "15", means: "Read 0.15 as 15." },
    ],
  },
  faded: [
    {
      problem: "P = 0.2, 150 trials. Expected?",
      steps: [
        { step: "P × n", result: "$0.2 \\times 150$" },
        { step: "So", result: "30" },
      ],
      answer: "30",
    },
    {
      problem: "A fair dice, 240 rolls. Expected 3s?",
      steps: [
        { step: "P(3)", result: "$\\frac16$" },
        { step: "× 240", result: "40" },
      ],
      answer: "40",
    },
    {
      problem: "A spinner: P(red) = 0.3. 200 spins: expected reds?",
      steps: [
        { step: "P", result: "0.3" },
        { step: "× n", result: "$0.3 \\times 200$" },
        { step: "So", result: "60" },
      ],
      answer: "60",
    },
  ],
  youDo: {
    problem: "A coin is flipped 500 times. Expected heads?",
    steps: [
      { step: "Find the probability of one outcome", result: "$\\frac12$" },
      { step: "Multiply by the number of trials", result: "$\\frac12 \\times 500 = 250$" },
      { step: "It's an average, not a promise", result: "about 250" },
    ],
    answer: "250",
  },
  change: [
    {
      prompt: "P(win) = 0.15, 200 spins?",
      answer: "30",
      vary: (r) => {
        const [p, n] = [r.pick([0.05, 0.1, 0.15, 0.2, 0.25, 0.3, 0.4]), 20 * r.int(1, 30)];
        if (!Number.isInteger(round(p * n, 6))) reject();
        return { prompt: `P(win) = ${tn(p)}, ${n} spins?`, answer: tn(round(p * n, 6)) };
      },
    },
    {
      prompt: "400 spins?",
      changed: "Double.",
      answer: "60",
      vary: (r) => {
        const [p, n] = [r.pick([0.05, 0.1, 0.15, 0.2, 0.25, 0.3, 0.4]), 20 * r.int(1, 30)];
        if (!Number.isInteger(round(p * n, 6))) reject();
        return { prompt: `P(win) = ${tn(p)}, ${n} spins?`, answer: tn(round(p * n, 6)) };
      },
    },
    {
      prompt: "20 spins?",
      changed: "Fewer.",
      answer: "3",
      vary: (r) => {
        const [p, n] = [r.pick([0.05, 0.1, 0.15, 0.2, 0.25, 0.3, 0.4]), 20 * r.int(1, 5)];
        if (!Number.isInteger(round(p * n, 6))) reject();
        return { prompt: `P(win) = ${tn(p)}, ${n} spins?`, answer: tn(round(p * n, 6)) };
      },
    },
    {
      prompt: "P(win) = 0.3, 200 spins?",
      changed: "Higher P.",
      answer: "60",
      vary: (r) => {
        const [p, n] = [r.pick([0.05, 0.1, 0.15, 0.2, 0.25, 0.3, 0.4]), 20 * r.int(1, 30)];
        if (!Number.isInteger(round(p * n, 6))) reject();
        return { prompt: `P(win) = ${tn(p)}, ${n} spins?`, answer: tn(round(p * n, 6)) };
      },
    },
    {
      prompt: "P(win) = 0, 200 spins?",
      changed: "Impossible.",
      answer: "0",
      vary: (r) => {
        const n = 20 * r.int(1, 30);
        return { prompt: `P(win) = 0, ${n} spins?`, answer: "0" };
      },
    },
  ],
  unknown: [
    {
      prompt: "Expected 40 in 200 trials. P?",
      answer: "0.2",
      vary: (r) => {
        const [p, n] = [
          r.pick([0.05, 0.1, 0.15, 0.2, 0.25, 0.3, 0.4, 0.5, 0.6, 0.75]),
          20 * r.int(1, 30),
        ];
        if (!Number.isInteger(round(p * n, 6))) reject();
        return { prompt: `Expected ${tn(round(p * n, 6))} in ${n} trials. P?`, answer: tn(p) };
      },
    },
    {
      prompt: "P = 0.25, expected 30. How many trials?",
      answer: "120",
      vary: (r) => {
        const [p, n] = [r.pick([0.05, 0.1, 0.2, 0.25, 0.4, 0.5]), 20 * r.int(1, 30)];
        if (!Number.isInteger(round(p * n, 6))) reject();
        return {
          prompt: `P = ${tn(p)}, expected ${tn(round(p * n, 6))}. How many trials?`,
          answer: `${n}`,
        };
      },
    },
    { prompt: "A fair game gives each player…", answer: "Equal chances" },
    { prompt: "Expected 50 sixes in 300. Will it be exactly 50?", answer: "Not necessarily" },
  ],
  contexts: [
    {
      problem: "A raffle: P(win) = 0.05. 400 people play. Expected winners?",
      steps: [
        { step: "P × n", result: "$0.05 \\times 400$" },
        { step: "So", result: "20" },
      ],
      answer: "20",
    },
    {
      problem: "A game costs £1. P(win £5) = 0.1. 100 plays: expected profit for the stall?",
      steps: [
        { step: "Takings and prizes", result: "£100 in; 10 wins: £50 out" },
        { step: "Profit", result: "£50" },
      ],
      answer: "£50",
    },
  ],
  exit: [
    { prompt: "P = 0.2, 150 trials: expected?", answer: "30" },
    { prompt: "Fair dice, 240 rolls: expected 3s?", answer: "40" },
    { prompt: "P(a train is late) = 0.1. Expected late trains in 60?", answer: "6" },
  ],
};

const relativeFrequency: TeachPlan = {
  lesson: "gf-probability-1/relative-frequency",
  preflight: [
    {
      prompt: "Write $\\frac{130}{200}$ as a decimal.",
      answer: "0.65",
      reteach: "Halve top and bottom: $\\frac{65}{100}$.",
    },
    {
      prompt: "Work out $0.65 \\times 1000$.",
      answer: "650",
      reteach: "Times 1000 moves each digit three places left.",
    },
    {
      prompt: "18 heads and 22 tails: how many throws?",
      answer: "40",
      reteach: "Every throw is a head or a tail: add them.",
    },
  ],
  problem: {
    title: "The drawing pin",
    context: "A drawing pin is dropped 200 times. It lands point up 130 times.",
    find: "The chance it lands point up.",
    steps: [
      { step: "Count the times it happened", result: "130" },
      { step: "Divide by the total number of trials", result: "$\\frac{130}{200} = 0.65$" },
      { step: "Expected in 1000 drops", result: "$0.65 \\times 1000 = 650$" },
    ],
    answer: "0.65",
  },
  nonExample: {
    text: "A fair coin: P(heads).",
    why: "We know it's 0.5 from equally likely outcomes. No experiment needed.",
  },
  hinge: {
    prompt: "A coin: 18 heads, 22 tails. Estimate P(heads).",
    options: [
      { text: "$\\frac{18}{22}$", means: "Divided by tails, not all trials." },
      { text: "0.45", correct: true, means: "$\\frac{18}{40}$." },
      { text: "0.5", means: "The theory, not the experiment." },
    ],
  },
  faded: [
    {
      problem: "45 successes in 150 trials.",
      steps: [
        { step: "Divide", result: "$\\frac{45}{150}$" },
        { step: "So", result: "0.3" },
      ],
      answer: "0.3",
    },
    {
      problem: "Relative frequency 0.2. Expected in 500 trials?",
      steps: [
        { step: "× n", result: "$0.2 \\times 500$" },
        { step: "So", result: "100" },
      ],
      answer: "100",
    },
    {
      problem: "12 heads and 28 tails. P(heads)?",
      steps: [
        { step: "Total", result: "40" },
        { step: "Divide", result: "$\\frac{12}{40}$" },
        { step: "So", result: "0.3" },
      ],
      answer: "0.3",
    },
  ],
  youDo: {
    problem:
      "A spinner lands on blue 54 times in 120 spins. Estimate P(blue), then the expected blues in 300 spins.",
    steps: [
      { step: "Count the times it happened", result: "54" },
      { step: "Divide by the total number of trials", result: "$\\frac{54}{120} = 0.45$" },
      { step: "Expected: × new trials", result: "$0.45 \\times 300 = 135$" },
    ],
    answer: "0.45; 135",
  },
  change: [
    {
      prompt: "12 heads, 28 tails?",
      answer: "0.3",
      vary: (r) => {
        const [h, t] = [r.int(1, 50), r.int(1, 50)];
        const f = h / (h + t);
        if (!Number.isInteger(round(f * 100, 6)) || h === t) reject();
        return { prompt: `${h} heads, ${t} tails?`, answer: tn(round(f, 2)) };
      },
    },
    {
      prompt: "28 heads, 12 tails?",
      changed: "Swapped.",
      answer: "0.7",
      vary: (r) => {
        const [h, t] = [r.int(1, 50), r.int(1, 50)];
        const f = h / (h + t);
        if (!Number.isInteger(round(f * 100, 6)) || h === t) reject();
        return { prompt: `${h} heads, ${t} tails?`, answer: tn(round(f, 2)) };
      },
    },
    {
      prompt: "12 heads, 48 tails?",
      changed: "More tails.",
      answer: "0.2",
      vary: (r) => {
        const [h, t] = [r.int(1, 50), r.int(1, 50)];
        const f = h / (h + t);
        if (!Number.isInteger(round(f * 100, 6)) || h === t) reject();
        return { prompt: `${h} heads, ${t} tails?`, answer: tn(round(f, 2)) };
      },
    },
    {
      prompt: "12 heads, 12 tails?",
      changed: "Equal.",
      answer: "0.5",
      vary: (r) => {
        const h = r.int(1, 50);
        return { prompt: `${h} heads, ${h} tails?`, answer: "0.5" };
      },
    },
    {
      prompt: "0 heads, 12 tails?",
      changed: "None.",
      answer: "0",
      vary: (r) => {
        const t = r.int(2, 50);
        return { prompt: `0 heads, ${t} tails?`, answer: "0" };
      },
    },
  ],
  unknown: [
    { prompt: "Relative frequency is…", answer: "An estimate" },
    {
      prompt: "Rel. freq. 0.4 in 50 trials. How many successes?",
      answer: "20",
      vary: (r) => {
        const [p, n] = [r.pick([0.1, 0.2, 0.25, 0.3, 0.4, 0.5, 0.6, 0.75, 0.8]), 20 * r.int(1, 10)];
        if (!Number.isInteger(round(p * n, 6))) reject();
        return {
          prompt: `Rel. freq. ${tn(p)} in ${n} trials. How many successes?`,
          answer: tn(round(p * n, 6)),
        };
      },
    },
    {
      prompt: "Rel. freq. 0.25, 30 successes. Trials?",
      answer: "120",
      vary: (r) => {
        const [p, n] = [r.pick([0.1, 0.2, 0.25, 0.4, 0.5]), 20 * r.int(1, 10)];
        if (!Number.isInteger(round(p * n, 6))) reject();
        return {
          prompt: `Rel. freq. ${tn(p)}, ${tn(round(p * n, 6))} successes. Trials?`,
          answer: `${n}`,
        };
      },
    },
    { prompt: "Which is better: 100 or 1000 trials?", answer: "1000" },
  ],
  contexts: [
    {
      problem: "A shop finds 6 of 150 eggs cracked. Estimate P(cracked).",
      steps: [
        { step: "Divide", result: "$\\frac{6}{150}$" },
        { step: "So", result: "0.04" },
      ],
      answer: "0.04",
    },
    {
      problem: "A footballer scores 18 of 24 penalties. How many in the next 40?",
      steps: [
        { step: "Rel. freq.", result: "0.75" },
        { step: "× 40", result: "30" },
      ],
      answer: "About 30",
    },
  ],
  exit: [
    { prompt: "45 successes in 150 trials", answer: "0.3" },
    { prompt: "Rel. freq. 0.2, 500 trials: expected?", answer: "100" },
    { prompt: "A bus is late 9 times in 60 days. Estimate P(late).", answer: "0.15" },
  ],
};

const sumToOne: TeachPlan = {
  lesson: "gf-probability-1/sum-to-one",
  preflight: [
    {
      prompt: "Work out $1 - 0.55$.",
      answer: "0.45",
      reteach: "What adds to 0.55 to make 1.00? Count on: 0.45.",
    },
    {
      prompt: "Solve $2x = 0.45$.",
      answer: "0.225",
      reteach: "Halve 0.45: half of 0.4 is 0.2, half of 0.05 is 0.025.",
    },
    {
      prompt: "P(rain) = 0.3. P(no rain)?",
      answer: "0.7",
      reteach: "It rains or it doesn't: they add to 1.",
    },
  ],
  problem: {
    title: "The biased spinner",
    context:
      "A spinner lands on red with 0.2 and blue with 0.35. Green and yellow are equally likely.",
    find: "P(green).",
    steps: [
      { step: "Add the probabilities you know", result: "$0.2 + 0.35 = 0.55$" },
      { step: "Take them from 1", result: "0.45" },
      { step: "Share between equal outcomes", result: "$0.45 \\div 2 = 0.225$" },
    ],
    answer: "0.225",
  },
  nonExample: {
    text: "P(red) = 0.2 and P(even) = 0.5 on one spinner.",
    why: "They can happen together: not one list of outcomes, so they needn't add to 1.",
  },
  hinge: {
    prompt: "Red 0.3, blue x, green x. x is…",
    options: [
      { text: "1.4", means: "Multiplied by 2, not divided." },
      { text: "0.35", correct: true, means: "$0.7 \\div 2$." },
      { text: "0.7", means: "Forgot to share." },
    ],
  },
  faded: [
    {
      problem: "P(A) = 0.62. P(not A)?",
      steps: [
        { step: "Take from 1", result: "$1 - 0.62$" },
        { step: "So", result: "0.38" },
      ],
      answer: "0.38",
    },
    {
      problem: "0.2, 0.3 and x. Find x.",
      steps: [
        { step: "Add", result: "0.5" },
        { step: "From 1", result: "0.5" },
      ],
      answer: "0.5",
    },
    {
      problem: "0.1, x and 2x. Find x.",
      steps: [
        { step: "Equation", result: "$0.1 + 3x = 1$" },
        { step: "$3x$", result: "0.9" },
        { step: "So", result: "$x = 0.3$" },
      ],
      answer: "0.3",
    },
  ],
  youDo: {
    problem: "A bag: P(red) = 0.15, P(blue) = 0.25. White and black are equally likely. P(white)?",
    steps: [
      { step: "Add the probabilities you know", result: "0.4" },
      { step: "Take them from 1", result: "0.6" },
      { step: "Share between equal outcomes", result: "0.3" },
    ],
    answer: "0.3",
  },
  change: [
    {
      prompt: "Red 0.3, blue x, green x?",
      answer: "0.35",
      vary: (r) => {
        const a = r.int(1, 9) / 10;
        return { prompt: `Red ${tn(a)}, blue x, green x?`, answer: tn(round((1 - a) / 2, 4)) };
      },
    },
    {
      prompt: "Red 0.1, blue x, green 2x?",
      changed: "2x.",
      answer: "0.3",
      vary: (r) => {
        const [x, k] = [r.pick([0.05, 0.1, 0.15, 0.2, 0.25, 0.3]), r.int(2, 3)];
        const a = round(1 - (1 + k) * x, 4);
        if (a <= 0) reject();
        return { prompt: `Red ${tn(a)}, blue x, green ${k}x?`, answer: tn(x) };
      },
    },
    {
      prompt: "Red 0.1; three others all x?",
      changed: "Three.",
      answer: "0.3",
      vary: (r) => {
        const x = r.pick([0.05, 0.1, 0.15, 0.2, 0.25, 0.3]);
        return { prompt: `Red ${tn(round(1 - 3 * x, 4))}; three others all x?`, answer: tn(x) };
      },
    },
    {
      prompt: "Four colours, all x?",
      changed: "All equal.",
      answer: "0.25",
      vary: (r) => {
        const [w, n] = r.pick([
          ["Two", 2],
          ["Four", 4],
          ["Five", 5],
          ["Eight", 8],
          ["Ten", 10],
        ] as const);
        return { prompt: `${w} colours, all x?`, answer: tn(1 / n) };
      },
    },
    {
      prompt: "Red 0.4, blue x, green 3x?",
      changed: "3x.",
      answer: "0.15",
      vary: (r) => {
        const [x, k] = [r.pick([0.05, 0.1, 0.15, 0.2]), r.int(3, 4)];
        const a = round(1 - (1 + k) * x, 4);
        if (a <= 0) reject();
        return { prompt: `Red ${tn(a)}, blue x, green ${k}x?`, answer: tn(x) };
      },
    },
  ],
  unknown: [
    { prompt: "Can probabilities in a list add to 1.2?", answer: "No: they must add to 1" },
    {
      prompt: "P(not A) = 0.07. P(A)?",
      answer: "0.93",
      vary: (r) => {
        const q = r.int(1, 99) / 100;
        return { prompt: `P(not A) = ${tn(q)}. P(A)?`, answer: tn(round(1 - q, 4)) };
      },
    },
    {
      prompt: "0.45, 0.3, x. x?",
      answer: "0.25",
      vary: (r) => {
        const [a, b] = [r.int(5, 60), r.int(5, 60)];
        if (a + b >= 100) reject();
        return { prompt: `${tn(a / 100)}, ${tn(b / 100)}, x. x?`, answer: tn((100 - a - b) / 100) };
      },
    },
    {
      prompt: "x, x, x, x, 0.2. x?",
      answer: "0.2",
      vary: (r) => {
        const x = r.pick([0.05, 0.1, 0.15, 0.2]);
        return { prompt: `x, x, x, x, ${tn(round(1 - 4 * x, 4))}. x?`, answer: tn(x) };
      },
    },
  ],
  contexts: [
    {
      problem: "P(a bus is on time) = 0.85. P(not on time)?",
      steps: [
        { step: "From 1", result: "$1 - 0.85$" },
        { step: "So", result: "0.15" },
      ],
      answer: "0.15",
    },
    {
      problem: "A team wins with 0.5 and draws with 0.2. P(lose)?",
      steps: [
        { step: "Add", result: "0.7" },
        { step: "From 1", result: "0.3" },
      ],
      answer: "0.3",
    },
  ],
  exit: [
    { prompt: "P(A) = 0.62. P(not A)?", answer: "0.38" },
    { prompt: "0.1, x, x. x?", answer: "0.45" },
    { prompt: "P(a seed grows) = 0.92. P(it doesn't)?", answer: "0.08" },
  ],
};

const largeSamples: TeachPlan = {
  lesson: "gf-probability-1/large-samples",
  preflight: [
    {
      prompt: "$\\frac16$ as a decimal, to 2 d.p.?",
      answer: "0.17",
      reteach: "$1 \\div 6 = 0.1666…$, which rounds to 0.17.",
    },
    {
      prompt: "$104 \\div 600$, to 2 d.p.?",
      answer: "0.17",
      reteach: "$104 \\div 600 = 0.173…$, which rounds to 0.17.",
    },
    {
      prompt: "Which is more trials: 12 or 600?",
      answer: "600",
      reteach: "Bigger number of trials, bigger sample.",
    },
  ],
  problem: {
    title: "Is it biased?",
    context: "Amir rolls a dice 12 times and gets three 6s. Bea rolls it 600 times and gets 104.",
    find: "Whose estimate is better, and whether the dice looks fair.",
    steps: [
      { step: "Few trials vary by chance", result: "Amir: $3 \\div 12 = 0.25$" },
      { step: "Many trials settle down", result: "Bea: $104 \\div 600 = 0.17$" },
      { step: "Judge from the large sample", result: "0.17 ≈ $\\frac16$: looks fair" },
    ],
    answer: "Bea's; the dice looks fair",
  },
  nonExample: {
    text: "A fair coin's theoretical P(heads).",
    why: "Known without trials: 0.5. Sample size only matters for estimates.",
  },
  hinge: {
    prompt: "A coin gives 5 heads in 6 flips. Is it biased?",
    options: [
      { text: "Yes: 0.83 is far from 0.5", means: "Judged on too few flips." },
      { text: "Can't tell: too few flips", correct: true, means: "Six flips vary a lot." },
      { text: "No: coins are always fair", means: "A coin can be biased." },
    ],
  },
  faded: [
    {
      problem: "500 heads in 600 flips. Fair?",
      steps: [
        { step: "Rel. freq.", result: "0.83" },
        { step: "Large sample, far from 0.5", result: "biased" },
      ],
      answer: "Biased",
    },
    {
      problem: "305 heads in 600 flips. Fair?",
      steps: [
        { step: "Rel. freq.", result: "0.51" },
        { step: "Close to 0.5", result: "looks fair" },
      ],
      answer: "Looks fair",
    },
    {
      problem: "The best estimate of P(red): 6 of 10, 55 of 100, or 520 of 1000?",
      steps: [
        { step: "Sizes", result: "10, 100, 1000" },
        { step: "Most trials", result: "1000" },
        { step: "So", result: "0.52" },
      ],
      answer: "520 of 1000",
    },
  ],
  youDo: {
    problem:
      "Cal spins a spinner 20 times: 8 reds. Dee spins it 400 times: 98 reds. Whose estimate is better?",
    steps: [
      { step: "Few trials vary by chance", result: "Cal: 0.4" },
      { step: "Many trials settle down", result: "Dee: 0.245" },
      { step: "Judge from the large sample", result: "Dee's" },
    ],
    answer: "Dee's: 0.245",
  },
  change: [
    {
      prompt: "5 heads in 6 flips?",
      answer: "Can't tell: too few",
      vary: (r) => {
        const n = r.int(4, 10);
        const h = r.int(n - 2, n);
        return { prompt: `${h} heads in ${n} flips?`, answer: "Can't tell: too few" };
      },
    },
    {
      prompt: "500 heads in 600?",
      changed: "Many more.",
      answer: "Biased",
      vary: (r) => {
        const n = 100 * r.int(4, 10);
        const h = Math.round(n * r.pick([0.7, 0.75, 0.8, 0.85, 0.9]));
        return { prompt: `${h} heads in ${n}?`, answer: "Biased" };
      },
    },
    {
      prompt: "305 heads in 600?",
      changed: "Near half.",
      answer: "Looks fair",
      vary: (r) => {
        const n = 100 * r.int(4, 10);
        const h = n / 2 + r.int(-8, 8);
        return { prompt: `${h} heads in ${n}?`, answer: "Looks fair" };
      },
    },
    {
      prompt: "After 5 heads, is tails more likely?",
      changed: "Next flip.",
      answer: "No: still 0.5",
      vary: (r) => {
        const k = r.int(3, 12);
        return { prompt: `After ${k} heads, is tails more likely?`, answer: "No: still 0.5" };
      },
    },
    {
      prompt: "3 sixes in 12 rolls?",
      changed: "A dice.",
      answer: "Can't tell: too few",
      vary: (r) => {
        const n = r.int(6, 15);
        const k = r.int(2, 5);
        return { prompt: `${k} sixes in ${n} rolls?`, answer: "Can't tell: too few" };
      },
    },
  ],
  unknown: [
    {
      prompt: "Relative frequency gets closer to the true probability with…",
      answer: "More trials",
    },
    {
      prompt: "8 heads in 10 flips proves bias?",
      answer: "No",
      vary: (r) => {
        const n = r.int(8, 12);
        const h = r.int(n - 3, n - 1);
        return { prompt: `${h} heads in ${n} flips proves bias?`, answer: "No" };
      },
    },
    {
      prompt: "Combine 3 in 12 and 104 in 600: estimate?",
      answer: "$\\frac{107}{612} \\approx 0.17$",
      vary: (r) => {
        const [m, n] = [r.int(10, 20), 100 * r.int(3, 9)];
        const [a, b] = [
          r.int(1, Math.floor(m / 3)),
          Math.round(n * r.pick([0.15, 0.17, 0.2, 0.25])),
        ];
        return {
          prompt: `Combine ${a} in ${m} and ${b} in ${n}: estimate?`,
          answer: `$\\frac{${a + b}}{${m + n}} \\approx ${ln(round((a + b) / (m + n), 2))}$`,
        };
      },
    },
    { prompt: "Two people do the same 10 trials. Same results?", answer: "Not necessarily" },
  ],
  contexts: [
    {
      problem:
        "A factory tests 5 bulbs: 1 fails. Another tests 2000: 60 fail. Better estimate of P(fail)?",
      steps: [
        { step: "Small sample", result: "0.2" },
        { step: "Large sample", result: "0.03: better" },
      ],
      answer: "0.03",
    },
    {
      problem: "A survey of 10 people says 70% like a film. Is that reliable?",
      steps: [
        { step: "Sample size", result: "10: small" },
        { step: "So", result: "not reliable" },
      ],
      answer: "No: too few people",
    },
  ],
  exit: [
    { prompt: "Rel. freq. gets closer to the true probability with…", answer: "More trials" },
    { prompt: "8 heads in 10 flips proves bias?", answer: "No" },
    {
      prompt: "A shop checks 1000 apples and 12 are bruised. Estimate P(bruised).",
      answer: "0.012",
    },
  ],
};

const sampleSpace: TeachPlan = {
  lesson: "gf-probability-1/sample-space",
  preflight: [
    {
      prompt: "How many outcomes for one dice?",
      answer: "6",
      reteach: "Faces 1 to 6: six outcomes.",
    },
    { prompt: "Work out $6 \\times 6$.", answer: "36", reteach: "Six rows of six squares." },
    { prompt: "Outcomes for one coin?", answer: "2", reteach: "Heads or tails: two outcomes." },
  ],
  problem: {
    title: "Two dice",
    context: "In a board game, you roll two dice and add them. You need a total of 8.",
    find: "The chance.",
    steps: [
      { step: "One dice across, one down", result: "a 6 by 6 grid" },
      { step: "Fill every square", result: "36 totals" },
      { step: "Count the 8s, over the total", result: "2+6, 3+5, 4+4, 5+3, 6+2: $\\frac{5}{36}$" },
    ],
    answer: "$\\frac{5}{36}$",
  },
  nonExample: {
    text: "Rolling one dice.",
    why: "Only one event: just list 1 to 6. No grid needed.",
  },
  hinge: {
    prompt: "Two dice. P(total of 4) is…",
    options: [
      { text: "$\\frac{2}{36}$", means: "Missed 3 + 1." },
      { text: "$\\frac{3}{36}$", correct: true, means: "1+3, 2+2, 3+1." },
      { text: "$\\frac{4}{11}$", means: "Used 11 possible totals: they aren't equally likely." },
    ],
  },
  faded: [
    {
      problem: "Two dice: P(total 2).",
      steps: [
        { step: "Squares", result: "1+1 only" },
        { step: "Over 36", result: "$\\frac{1}{36}$" },
      ],
      answer: "$\\frac{1}{36}$",
    },
    {
      problem: "Two dice: P(total 6).",
      steps: [
        { step: "Squares", result: "1+5, 2+4, 3+3, 4+2, 5+1" },
        { step: "Over 36", result: "$\\frac{5}{36}$" },
      ],
      answer: "$\\frac{5}{36}$",
    },
    {
      problem: "A coin and a dice. P(heads and a 6)?",
      steps: [
        { step: "Grid", result: "2 by 6" },
        { step: "Total", result: "12" },
        { step: "Count", result: "$\\frac{1}{12}$" },
      ],
      answer: "$\\frac{1}{12}$",
    },
  ],
  youDo: {
    problem: "Two dice are multiplied. P(product of 12)?",
    steps: [
      { step: "One dice across, one down", result: "a 6 by 6 grid" },
      { step: "Fill every square", result: "36 products" },
      { step: "Count the 12s, over the total", result: "2×6, 3×4, 4×3, 6×2: $\\frac{4}{36}$" },
    ],
    answer: "$\\frac{4}{36} = \\frac19$",
  },
  change: [
    {
      prompt: "P(total of 5)?",
      answer: "$\\frac{4}{36}$",
      vary: (r) => {
        const s = r.int(2, 12);
        const c = 6 - Math.abs(7 - s);
        return { prompt: `Two dice: P(total of ${s})?`, answer: `$\\frac{${c}}{36}$` };
      },
    },
    {
      prompt: "P(total of 3)?",
      changed: "Smaller total.",
      answer: "$\\frac{2}{36}$",
      vary: (r) => {
        const s = r.int(2, 12);
        const c = 6 - Math.abs(7 - s);
        return { prompt: `Two dice: P(total of ${s})?`, answer: `$\\frac{${c}}{36}$` };
      },
    },
    {
      prompt: "P(total under 4)?",
      changed: "A range.",
      answer: "$\\frac{3}{36}$",
      vary: (r) => {
        const k = r.int(3, 8);
        const c = range(2, k - 1).reduce((t, s) => t + 6 - Math.abs(7 - s), 0);
        return { prompt: `Two dice: P(total under ${k})?`, answer: `$\\frac{${c}}{36}$` };
      },
    },
    {
      prompt: "P(both even)?",
      changed: "Both.",
      answer: "$\\frac{9}{36}$",
      vary: (r) => {
        const [what, n] = r.pick([
          ["even", 3],
          ["odd", 3],
          ["over 4", 2],
          ["under 3", 2],
          ["over 2", 4],
          ["under 5", 4],
          ["a 6", 1],
        ] as const);
        return { prompt: `Two dice: P(both ${what})?`, answer: `$\\frac{${n * n}}{36}$` };
      },
    },
    {
      prompt: "P(total of 7)?",
      changed: "Most likely.",
      answer: "$\\frac{6}{36}$",
      vary: (r) => {
        const s = r.int(2, 12);
        const c = 6 - Math.abs(7 - s);
        return { prompt: `Two dice: P(total of ${s})?`, answer: `$\\frac{${c}}{36}$` };
      },
    },
  ],
  unknown: [
    {
      prompt: "Outcomes for two coins?",
      answer: "4",
      vary: (r) => {
        const n = r.int(2, 6);
        return { prompt: `Outcomes for ${WORDS[n]?.toLowerCase()} coins?`, answer: `${2 ** n}` };
      },
    },
    { prompt: "The most likely total with two dice?", answer: "7" },
    {
      prompt: "A spinner 1–4 and a dice: how many outcomes?",
      answer: "24",
      vary: (r) => {
        const k = r.int(3, 10);
        return { prompt: `A spinner 1–${k} and a dice: how many outcomes?`, answer: `${6 * k}` };
      },
    },
    { prompt: "P(a double) with two dice?", answer: "$\\frac{6}{36}$" },
  ],
  contexts: [
    {
      problem: "A menu: 3 starters, 4 mains, picked at random. P(soup and fish)?",
      steps: [
        { step: "Outcomes", result: "12" },
        { step: "One square", result: "$\\frac{1}{12}$" },
      ],
      answer: "$\\frac{1}{12}$",
    },
    {
      problem: "Two coins. P(one head and one tail)?",
      steps: [
        { step: "Outcomes", result: "HH, HT, TH, TT" },
        { step: "Count", result: "$\\frac24$" },
      ],
      answer: "$\\frac12$",
    },
  ],
  exit: [
    { prompt: "Two dice: P(total 2)?", answer: "$\\frac{1}{36}$" },
    { prompt: "Outcomes: two coins?", answer: "4" },
    { prompt: "A game needs a total of 10 on two dice. P?", answer: "$\\frac{3}{36}$" },
  ],
};

export const gfProbability1Plans: TeachPlan[] = [
  frequencyTrees,
  expected,
  relativeFrequency,
  sumToOne,
  largeSamples,
  sampleSpace,
];
