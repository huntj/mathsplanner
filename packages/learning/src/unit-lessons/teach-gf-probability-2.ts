// Teacher plans for GCSE Foundation, More probability: Venn diagrams, probability trees, sample
// spaces, independent and dependent events. Each opens with the pupil lesson's real-world problem.
import type { TeachPlan } from "./teach-plan.ts";
import { tn, round, WORDS } from "./vary.ts";
import type { Picture } from "./types.ts";

const SPORTS: Picture = {
  kind: "venn",
  a: "Football",
  b: "Tennis",
  onlyA: ["12"],
  both: ["5"],
  onlyB: ["8"],
  // A thin space keeps this 5 distinct from the 5 in the overlap: Venn values must be unique.
  neither: ["5 "],
};

const PETS: Picture = {
  kind: "venn",
  a: "Cat",
  b: "Dog",
  onlyA: ["6"],
  both: ["4"],
  onlyB: ["7"],
  neither: ["3"],
};

const venn: TeachPlan = {
  lesson: "gf-probability-2/venn",
  preflight: [
    {
      prompt: "How many play only football?",
      picture: SPORTS,
      answer: "12",
      reteach: "The part of the football circle outside the overlap.",
    },
    {
      prompt: "How many play both?",
      picture: SPORTS,
      answer: "5",
      reteach: "Both means the overlap, in the middle.",
    },
    {
      prompt: "Simplify $\\frac{5}{30}$.",
      answer: "$\\frac16$",
      reteach: "Divide top and bottom by 5.",
    },
  ],
  problem: {
    title: "Football and tennis",
    context: "30 pupils say which sports they play. The Venn diagram shows the results.",
    find: "The chance a pupil plays both.",
    picture: SPORTS,
    steps: [
      { step: "∩: the overlap", result: "5" },
      { step: "Total of every region", result: "$12 + 5 + 8 + 5 = 30$" },
      { step: "Count ÷ total", result: "$\\frac{5}{30} = \\frac16$" },
    ],
    answer: "$\\frac16$",
  },
  nonExample: {
    text: "A list of pupils who play football.",
    why: "One group only: no overlap, so no Venn needed.",
  },
  hinge: {
    prompt: "n(Football ∪ Tennis) is…",
    picture: SPORTS,
    options: [
      { text: "30", means: "Counted the 5 in both twice, or added the outside." },
      { text: "25", correct: true, means: "$12 + 5 + 8$." },
      { text: "5", means: "That's the overlap." },
    ],
  },
  faded: [
    {
      problem: "P(Cat ∩ Dog).",
      picture: PETS,
      steps: [
        { step: "Overlap", result: "4" },
        { step: "Total", result: "$\\frac{4}{20}$" },
      ],
      answer: "$\\frac{4}{20}$",
    },
    {
      problem: "P(Cat ∪ Dog).",
      picture: PETS,
      steps: [
        { step: "In either", result: "$6 + 4 + 7 = 17$" },
        { step: "Total", result: "$\\frac{17}{20}$" },
      ],
      answer: "$\\frac{17}{20}$",
    },
    {
      problem: "P(Cat′).",
      picture: PETS,
      steps: [
        { step: "Outside Cat", result: "$7 + 3$" },
        { step: "So", result: "10" },
        { step: "Total", result: "$\\frac{10}{20}$" },
      ],
      answer: "$\\frac{10}{20}$",
    },
  ],
  youDo: {
    problem:
      "40 people: 15 like only tea, 10 like both, 9 like only coffee, the rest neither. P(Tea ∪ Coffee)?",
    steps: [
      { step: "∪: anywhere in either circle", result: "$15 + 10 + 9 = 34$" },
      { step: "Total of every region", result: "40" },
      { step: "Count ÷ total", result: "$\\frac{34}{40} = \\frac{17}{20}$" },
    ],
    answer: "$\\frac{17}{20}$",
  },
  change: [
    { prompt: "P(Cat ∪ Dog)?", answer: "$\\frac{17}{20}$" },
    { prompt: "P(Cat ∩ Dog)?", changed: "∩.", answer: "$\\frac{4}{20}$" },
    { prompt: "P(Cat′)?", changed: "Not cat.", answer: "$\\frac{10}{20}$" },
    { prompt: "P(Dog ∩ Cat′)?", changed: "Dog only.", answer: "$\\frac{7}{20}$" },
    { prompt: "P((Cat ∪ Dog)′)?", changed: "Neither.", answer: "$\\frac{3}{20}$" },
  ],
  unknown: [
    { prompt: "A ∩ B means…", answer: "In A and B" },
    { prompt: "A′ means…", answer: "Not in A" },
    {
      prompt: "n(A) = 10, n(B) = 8, n(A ∩ B) = 3. n(A ∪ B)?",
      answer: "15",
      vary: (r) => {
        const [a, b] = [r.int(5, 20), r.int(5, 20)];
        const c = r.int(1, Math.min(a, b) - 1);
        return {
          prompt: `n(A) = ${a}, n(B) = ${b}, n(A ∩ B) = ${c}. n(A ∪ B)?`,
          answer: `${a + b - c}`,
        };
      },
    },
    {
      prompt: "n(A ∪ B) = 20, n(A) = 12, n(B) = 11. n(A ∩ B)?",
      answer: "3",
      vary: (r) => {
        const [a, b] = [r.int(5, 20), r.int(5, 20)];
        const c = r.int(1, Math.min(a, b) - 1);
        return {
          prompt: `n(A ∪ B) = ${a + b - c}, n(A) = ${a}, n(B) = ${b}. n(A ∩ B)?`,
          answer: `${c}`,
        };
      },
    },
  ],
  contexts: [
    {
      problem: "50 shoppers: 30 bought bread, 25 milk, 12 both. How many bought neither?",
      steps: [
        { step: "Either", result: "$30 + 25 - 12 = 43$" },
        { step: "Neither", result: "7" },
      ],
      answer: "7",
    },
    {
      problem: "A class of 28: 9 in only choir, 6 in both, 8 in only band. P(choir)?",
      steps: [
        { step: "Choir circle", result: "15" },
        { step: "÷ 28", result: "$\\frac{15}{28}$" },
      ],
      answer: "$\\frac{15}{28}$",
    },
  ],
  exit: [
    { prompt: "A ∩ B means…", answer: "In A and B" },
    { prompt: "n(A) = 10, n(B) = 8, n(A ∩ B) = 3. n(A ∪ B)?", answer: "15" },
    { prompt: "60 pupils: 25 swim, 20 cycle, 8 do both. P(neither)?", answer: "$\\frac{23}{60}$" },
  ],
};

const trees: TeachPlan = {
  lesson: "gf-probability-2/trees",
  preflight: [
    {
      prompt: "$0.3 \\times 0.7$",
      answer: "0.21",
      reteach: "$3 \\times 7 = 21$, two decimal places.",
    },
    {
      prompt: "P(not late) if P(late) = 0.3?",
      answer: "0.7",
      reteach: "Late or not late: they add to 1.",
    },
    { prompt: "$0.21 + 0.21$", answer: "0.42", reteach: "Double 0.21: two lots of 21 hundredths." },
  ],
  problem: {
    title: "The late bus",
    context: "The bus is late with probability 0.3 each day.",
    find: "The chance it is late on exactly one of two days.",
    steps: [
      { step: "Branches add to 1", result: "late 0.3, on time 0.7" },
      { step: "Multiply along a path", result: "L, O: 0.21; O, L: 0.21" },
      { step: "Add the paths you want", result: "0.42" },
    ],
    answer: "0.42",
  },
  nonExample: {
    text: "P(late) on one day.",
    why: "One event: just 0.3. No tree needed.",
  },
  hinge: {
    prompt: "P(late on exactly one of two days) is…",
    options: [
      { text: "0.21", means: "Missed the second path." },
      { text: "0.42", correct: true, means: "Two paths added." },
      { text: "0.6", means: "Added 0.3 twice." },
    ],
  },
  faded: [
    {
      problem: "P(A) = 0.4. Two days: P(A both)?",
      steps: [
        { step: "Path", result: "$0.4 \\times 0.4$" },
        { step: "So", result: "0.16" },
      ],
      answer: "0.16",
    },
    {
      problem: "P(rain) = 0.2. P(no rain on both of two days)?",
      steps: [
        { step: "Path", result: "$0.8 \\times 0.8$" },
        { step: "So", result: "0.64" },
      ],
      answer: "0.64",
    },
    {
      problem: "P(rain) = 0.2. P(rain on at least one of two days)?",
      steps: [
        { step: "None", result: "0.64" },
        { step: "1 − none", result: "0.36" },
        { step: "So", result: "0.36" },
      ],
      answer: "0.36",
    },
  ],
  youDo: {
    problem: "A team wins with probability 0.6 each game. P(they win exactly one of two games)?",
    steps: [
      { step: "Branches add to 1", result: "win 0.6, not 0.4" },
      { step: "Multiply along a path", result: "W, N: 0.24; N, W: 0.24" },
      { step: "Add the paths you want", result: "0.48" },
    ],
    answer: "0.48",
  },
  change: [
    {
      prompt: "P(late, then on time)?",
      answer: "0.21",
      vary: (r) => {
        const p = r.int(1, 9) / 10;
        return {
          prompt: `P(late) = ${tn(p)} each day. P(late, then on time)?`,
          answer: tn(round(p * (1 - p), 4)),
        };
      },
    },
    {
      prompt: "P(on time, then late)?",
      changed: "Swapped.",
      answer: "0.21",
      vary: (r) => {
        const p = r.int(1, 9) / 10;
        return {
          prompt: `P(late) = ${tn(p)} each day. P(on time, then late)?`,
          answer: tn(round(p * (1 - p), 4)),
        };
      },
    },
    {
      prompt: "P(late on exactly one day)?",
      changed: "Either order.",
      answer: "0.42",
      vary: (r) => {
        const p = r.int(1, 9) / 10;
        return {
          prompt: `P(late) = ${tn(p)} each day. P(late on exactly one of two days)?`,
          answer: tn(round(2 * p * (1 - p), 4)),
        };
      },
    },
    {
      prompt: "P(late on at least one day)?",
      changed: "At least.",
      answer: "0.51",
      vary: (r) => {
        const p = r.int(1, 9) / 10;
        return {
          prompt: `P(late) = ${tn(p)} each day. P(late on at least one of two days)?`,
          answer: tn(round(1 - (1 - p) ** 2, 4)),
        };
      },
    },
    {
      prompt: "P(late both days)?",
      changed: "Both.",
      answer: "0.09",
      vary: (r) => {
        const p = r.int(1, 9) / 10;
        return {
          prompt: `P(late) = ${tn(p)} each day. P(late both of two days)?`,
          answer: tn(round(p * p, 4)),
        };
      },
    },
  ],
  unknown: [
    { prompt: "Branches from one point add to…", answer: "1" },
    { prompt: "All the end paths add to…", answer: "1" },
    {
      prompt: "P(A) = □; P(A both of two) = 0.25. Find □.",
      answer: "0.5",
      vary: (r) => {
        const p = r.int(1, 9) / 10;
        return {
          prompt: `P(A) = □; P(A both of two) = ${tn(round(p * p, 4))}. Find □.`,
          answer: tn(p),
        };
      },
    },
    { prompt: "Along a path: add or multiply?", answer: "Multiply" },
  ],
  contexts: [
    {
      problem: "A light is green 0.5 of the time. Two lights: P(both green)?",
      steps: [
        { step: "Multiply", result: "$0.5 \\times 0.5$" },
        { step: "So", result: "0.25" },
      ],
      answer: "0.25",
    },
    {
      problem: "P(passing a test) = 0.7. Two tries: P(passing at least once)?",
      steps: [
        { step: "Fail both", result: "$0.3 \\times 0.3 = 0.09$" },
        { step: "1 − that", result: "0.91" },
      ],
      answer: "0.91",
    },
  ],
  exit: [
    { prompt: "P(A) = 0.4. Two days: P(A both)?", answer: "0.16" },
    { prompt: "Branches from one point add to…", answer: "1" },
    { prompt: "P(a train is late) = 0.1. Two trains: P(exactly one late)?", answer: "0.18" },
  ],
};

const sampleSpaces: TeachPlan = {
  lesson: "gf-probability-2/sample-spaces",
  preflight: [
    { prompt: "Outcomes for one dice?", answer: "6", reteach: "A dice has faces 1 to 6." },
    { prompt: "$3 \\times 6$", answer: "18", reteach: "Three sixes: 6, 12, 18." },
    {
      prompt: "Even numbers on a dice?",
      answer: "2, 4, 6",
      reteach: "Every other number, starting from 2.",
    },
  ],
  problem: {
    title: "Spinner and dice",
    context: "A game uses a spinner (A, B or C) and a dice. You win with B and an even number.",
    find: "The chance of winning.",
    steps: [
      { step: "A grid: one across, one down", result: "3 by 6" },
      { step: "Count every outcome", result: "18" },
      { step: "Wanted ÷ all", result: "B2, B4, B6: $\\frac{3}{18} = \\frac16$" },
    ],
    answer: "$\\frac16$",
  },
  nonExample: {
    text: "Just the spinner.",
    why: "One event: list A, B, C. No grid.",
  },
  hinge: {
    prompt: "A coin and a spinner (1, 2, 3). How many outcomes?",
    options: [
      { text: "5", means: "Missed T3." },
      { text: "6", correct: true, means: "$2 \\times 3$." },
      { text: "4", means: "Listed too few." },
    ],
  },
  faded: [
    {
      problem: "A coin and a dice: outcomes?",
      steps: [
        { step: "Grid", result: "2 by 6" },
        { step: "So", result: "12" },
      ],
      answer: "12",
    },
    {
      problem: "Two dice: P(double)?",
      steps: [
        { step: "Doubles", result: "6" },
        { step: "÷ 36", result: "$\\frac16$" },
      ],
      answer: "$\\frac16$",
    },
    {
      problem: "A coin and a dice: P(H or a 6)?",
      steps: [
        { step: "H row", result: "6" },
        { step: "T6", result: "1 more" },
        { step: "÷ 12", result: "$\\frac{7}{12}$" },
      ],
      answer: "$\\frac{7}{12}$",
    },
  ],
  youDo: {
    problem: "Two spinners, 1–4 each, are added. P(total of 5)?",
    steps: [
      { step: "A grid: one across, one down", result: "4 by 4" },
      { step: "Count every outcome", result: "16" },
      { step: "Wanted ÷ all", result: "1+4, 2+3, 3+2, 4+1: $\\frac{4}{16}$" },
    ],
    answer: "$\\frac14$",
  },
  change: [
    {
      prompt: "Coin and dice: P(H and 6)?",
      answer: "$\\frac{1}{12}$",
      vary: (r) => {
        const [c, k] = [r.pick(["H", "T"]), r.int(1, 6)];
        return { prompt: `Coin and dice: P(${c} and ${k})?`, answer: `$\\frac{1}{12}$` };
      },
    },
    {
      prompt: "P(H and even)?",
      changed: "Even.",
      answer: "$\\frac{3}{12}$",
      vary: (r) => {
        const [c, [what, n]] = [
          r.pick(["H", "T"]),
          r.pick([
            ["even", 3],
            ["odd", 3],
            ["over 4", 2],
            ["under 3", 2],
            ["a square", 2],
            ["prime", 3],
            ["a multiple of 3", 2],
          ] as const),
        ];
        return { prompt: `Coin and dice: P(${c} and ${what})?`, answer: `$\\frac{${n}}{12}$` };
      },
    },
    {
      prompt: "P(tails)?",
      changed: "Just tails.",
      answer: "$\\frac{6}{12}$",
      vary: (r) => {
        const c = r.pick(["heads", "tails"]);
        return { prompt: `Coin and dice: P(${c})?`, answer: `$\\frac{6}{12}$` };
      },
    },
    {
      prompt: "P(H or a 6)?",
      changed: "Or.",
      answer: "$\\frac{7}{12}$",
      vary: (r) => {
        const [c, k] = [r.pick(["H", "T"]), r.int(1, 6)];
        return { prompt: `Coin and dice: P(${c} or a ${k})?`, answer: `$\\frac{7}{12}$` };
      },
    },
    {
      prompt: "P(T and over 4)?",
      changed: "Over 4.",
      answer: "$\\frac{2}{12}$",
      vary: (r) => {
        const [c, k] = [r.pick(["H", "T"]), r.int(1, 5)];
        return {
          prompt: `Coin and dice: P(${c} and over ${k})?`,
          answer: `$\\frac{${6 - k}}{12}$`,
        };
      },
    },
  ],
  unknown: [
    {
      prompt: "Coin and dice: outcomes?",
      answer: "12",
      vary: (r) => {
        const k = r.int(3, 10);
        return { prompt: `Coin and a spinner 1–${k}: outcomes?`, answer: `${2 * k}` };
      },
    },
    {
      prompt: "Two dice: P(total 12)?",
      answer: "$\\frac{1}{36}$",
      vary: (r) => {
        const s = r.int(2, 12);
        return {
          prompt: `Two dice: P(total ${s})?`,
          answer: `$\\frac{${6 - Math.abs(7 - s)}}{36}$`,
        };
      },
    },
    {
      prompt: "Three coins: outcomes?",
      answer: "8",
      vary: (r) => {
        const n = r.int(2, 6);
        return { prompt: `${WORDS[n]} coins: outcomes?`, answer: `${2 ** n}` };
      },
    },
    { prompt: "Why a grid?", answer: "So no outcome is missed" },
  ],
  contexts: [
    {
      problem: "A meal deal: 3 sandwiches, 4 drinks, picked at random. P(ham and cola)?",
      steps: [
        { step: "Outcomes", result: "12" },
        { step: "One", result: "$\\frac{1}{12}$" },
      ],
      answer: "$\\frac{1}{12}$",
    },
    {
      problem: "Two dice are multiplied. P(an odd product)?",
      steps: [
        { step: "Both odd", result: "9 squares" },
        { step: "÷ 36", result: "$\\frac14$" },
      ],
      answer: "$\\frac14$",
    },
  ],
  exit: [
    { prompt: "Coin and dice: outcomes?", answer: "12" },
    { prompt: "Two dice: P(double)?", answer: "$\\frac16$" },
    { prompt: "A spinner A–D and a coin. P(A and heads)?", answer: "$\\frac18$" },
  ],
};

const independent: TeachPlan = {
  lesson: "gf-probability-2/independent",
  preflight: [
    {
      prompt: "$0.8 \\times 0.8$",
      answer: "0.64",
      reteach: "$8 \\times 8 = 64$, two decimal places.",
    },
    {
      prompt: "$0.64 \\times 0.8$",
      answer: "0.512",
      reteach: "$64 \\times 8 = 512$, three decimal places.",
    },
    {
      prompt: "Can a probability be 1.6?",
      answer: "No",
      reteach: "Probabilities run from 0 to 1.",
    },
  ],
  problem: {
    title: "Penalties",
    context: "Ana scores 80% of her penalties. Each kick is independent.",
    find: "The chance she scores all three of her next three.",
    steps: [
      { step: "One doesn't affect another", result: "independent" },
      { step: "P(A and B) = P(A) × P(B)", result: "$0.8 \\times 0.8 \\times 0.8$" },
      { step: "Work out", result: "0.512" },
    ],
    answer: "0.512",
  },
  nonExample: {
    text: "Taking two sweets from a bag without putting the first back.",
    why: "The first changes the second: dependent, not independent.",
  },
  hinge: {
    prompt: "P(Ana scores both of two)?",
    options: [
      { text: "1.6", means: "Added: probabilities can't pass 1." },
      { text: "0.64", correct: true, means: "$0.8 \\times 0.8$." },
      { text: "0.8", means: "Just one kick." },
    ],
  },
  faded: [
    {
      problem: "P(A) = 0.3, P(B) = 0.5, independent. P(A and B)?",
      steps: [
        { step: "Multiply", result: "$0.3 \\times 0.5$" },
        { step: "So", result: "0.15" },
      ],
      answer: "0.15",
    },
    {
      problem: "P(red light) = 0.4. Two lights: P(both red)?",
      steps: [
        { step: "Multiply", result: "$0.4 \\times 0.4$" },
        { step: "So", result: "0.16" },
      ],
      answer: "0.16",
    },
    {
      problem: "P(score) = 0.8. Two shots: P(at least one)?",
      steps: [
        { step: "Miss both", result: "$0.2 \\times 0.2 = 0.04$" },
        { step: "1 − none", result: "0.96" },
        { step: "So", result: "0.96" },
      ],
      answer: "0.96",
    },
  ],
  youDo: {
    problem: "A seed grows with probability 0.9. Three seeds: P(all three grow)?",
    steps: [
      { step: "One doesn't affect another", result: "independent" },
      { step: "Multiply", result: "$0.9^3$" },
      { step: "Work out", result: "0.729" },
    ],
    answer: "0.729",
  },
  change: [
    {
      prompt: "P = 0.8, two shots: at least one?",
      answer: "0.96",
      vary: (r) => {
        const p = r.int(1, 9) / 10;
        return {
          prompt: `P = ${tn(p)}, two shots: at least one?`,
          answer: tn(round(1 - (1 - p) ** 2, 4)),
        };
      },
    },
    {
      prompt: "Three shots?",
      changed: "Three.",
      answer: "0.992",
      vary: (r) => {
        const p = r.int(1, 9) / 10;
        return {
          prompt: `P = ${tn(p)}, three shots: at least one?`,
          answer: tn(round(1 - (1 - p) ** 3, 4)),
        };
      },
    },
    {
      prompt: "P = 0.5, two shots?",
      changed: "0.5.",
      answer: "0.75",
      vary: (r) => {
        const p = r.int(1, 9) / 10;
        return {
          prompt: `P = ${tn(p)}, two shots: at least one?`,
          answer: tn(round(1 - (1 - p) ** 2, 4)),
        };
      },
    },
    {
      prompt: "P = 0.5, three shots?",
      changed: "Three.",
      answer: "0.875",
      vary: (r) => {
        const p = r.int(1, 9) / 10;
        return {
          prompt: `P = ${tn(p)}, three shots: at least one?`,
          answer: tn(round(1 - (1 - p) ** 3, 4)),
        };
      },
    },
    {
      prompt: "P = 0.5, three shots: all three?",
      changed: "All.",
      answer: "0.125",
      vary: (r) => {
        const p = r.int(1, 9) / 10;
        return { prompt: `P = ${tn(p)}, three shots: all three?`, answer: tn(round(p ** 3, 4)) };
      },
    },
  ],
  unknown: [
    { prompt: "Independent means…", answer: "One doesn't affect the other" },
    {
      prompt: "P(A) × 0.5 = 0.2. P(A)?",
      answer: "0.4",
      vary: (r) => {
        const [a, b] = [r.int(1, 9) / 10, r.int(1, 9) / 10];
        return { prompt: `P(A) × ${tn(b)} = ${tn(round(a * b, 4))}. P(A)?`, answer: tn(a) };
      },
    },
    {
      prompt: "A coin lands heads 5 times. P(heads next)?",
      answer: "0.5",
      vary: (r) => {
        const k = r.int(3, 12);
        return { prompt: `A coin lands heads ${k} times. P(heads next)?`, answer: "0.5" };
      },
    },
    { prompt: "At least one = 1 − …", answer: "P(none)" },
  ],
  contexts: [
    {
      problem: "A phone battery lasts a day with P = 0.95. Two phones: P(both last)?",
      steps: [
        { step: "Multiply", result: "$0.95^2$" },
        { step: "So", result: "0.9025" },
      ],
      answer: "0.9025",
    },
    {
      problem: "Two dice: P(both show 6)?",
      steps: [
        { step: "Multiply", result: "$\\frac16 \\times \\frac16$" },
        { step: "So", result: "$\\frac{1}{36}$" },
      ],
      answer: "$\\frac{1}{36}$",
    },
  ],
  exit: [
    { prompt: "P(A) = 0.3, P(B) = 0.5, independent. P(A and B)?", answer: "0.15" },
    { prompt: "Independent means…", answer: "One doesn't affect the other" },
    { prompt: "A machine works with P = 0.9 each day. P(it works on 2 days)?", answer: "0.81" },
  ],
};

const dependent: TeachPlan = {
  lesson: "gf-probability-2/dependent",
  preflight: [
    {
      prompt: "3 red and 2 green: P(red first)?",
      answer: "$\\frac35$",
      reteach: "Red count over the total: 3 of 5.",
    },
    {
      prompt: "$\\frac35 \\times \\frac24$, simplified?",
      answer: "$\\frac{3}{10}$",
      reteach: "$\\frac{6}{20}$, then divide by 2.",
    },
    {
      prompt: "After eating one red, how many sweets are left?",
      answer: "4",
      reteach: "One fewer than the 5 there were.",
    },
  ],
  problem: {
    title: "Sweets from a bag",
    context: "A bag has 3 red and 2 green sweets. Tom takes one, eats it, then takes another.",
    find: "The chance both are red.",
    steps: [
      { step: "First pick: count ÷ total", result: "$\\frac35$" },
      { step: "Second: one fewer, and of that colour", result: "$\\frac24$" },
      { step: "Multiply along", result: "$\\frac{6}{20} = \\frac{3}{10}$" },
    ],
    answer: "$\\frac{3}{10}$",
  },
  nonExample: {
    text: "Tom puts the sweet back before taking another.",
    why: "With replacement: the second pick is unchanged, independent.",
  },
  hinge: {
    prompt: "P(green, green) without replacement?",
    options: [
      { text: "$\\frac{4}{20}$", means: "Kept 2 green for the second pick." },
      { text: "$\\frac{2}{20}$", correct: true, means: "$\\frac25 \\times \\frac14$." },
      { text: "$\\frac{4}{25}$", means: "That's with replacement." },
    ],
  },
  faded: [
    {
      problem: "5 red, 5 blue, no replacement. P(red, red)?",
      steps: [
        { step: "Picks", result: "$\\frac{5}{10} \\times \\frac49$" },
        { step: "So", result: "$\\frac{20}{90} = \\frac29$" },
      ],
      answer: "$\\frac29$",
    },
    {
      problem: "2 red, 1 blue, no replacement. P(blue, blue)?",
      steps: [
        { step: "Second blue", result: "none left" },
        { step: "So", result: "0" },
      ],
      answer: "0",
    },
    {
      problem: "3 red, 2 green. P(one of each colour)?",
      steps: [
        { step: "R, G", result: "$\\frac35 \\times \\frac24 = \\frac{6}{20}$" },
        { step: "G, R", result: "$\\frac25 \\times \\frac34 = \\frac{6}{20}$" },
        { step: "Add", result: "$\\frac{12}{20}$" },
      ],
      answer: "$\\frac{12}{20}$",
    },
  ],
  youDo: {
    problem: "A box holds 4 milk and 6 dark chocolates. Two are eaten. P(both milk)?",
    steps: [
      { step: "First pick: count ÷ total", result: "$\\frac{4}{10}$" },
      { step: "Second: one fewer, and of that colour", result: "$\\frac39$" },
      { step: "Multiply along", result: "$\\frac{12}{90} = \\frac{2}{15}$" },
    ],
    answer: "$\\frac{2}{15}$",
  },
  change: [
    {
      prompt: "P(red, red)?",
      answer: "$\\frac{6}{20}$",
      vary: (r) => {
        const [a, b] = [r.int(2, 7), r.int(2, 7)];
        const n = a + b;
        return {
          prompt: `${a} red, ${b} green; take two. P(red, red)?`,
          answer: `$\\frac{${a * (a - 1)}}{${n * (n - 1)}}$`,
        };
      },
    },
    {
      prompt: "P(green, green)?",
      changed: "Green.",
      answer: "$\\frac{2}{20}$",
      vary: (r) => {
        const [a, b] = [r.int(2, 7), r.int(2, 7)];
        const n = a + b;
        return {
          prompt: `${a} red, ${b} green; take two. P(green, green)?`,
          answer: `$\\frac{${b * (b - 1)}}{${n * (n - 1)}}$`,
        };
      },
    },
    {
      prompt: "P(red, green)?",
      changed: "Mixed.",
      answer: "$\\frac{6}{20}$",
      vary: (r) => {
        const [a, b] = [r.int(2, 7), r.int(2, 7)];
        const n = a + b;
        return {
          prompt: `${a} red, ${b} green; take two. P(red, green)?`,
          answer: `$\\frac{${a * b}}{${n * (n - 1)}}$`,
        };
      },
    },
    {
      prompt: "P(one of each colour)?",
      changed: "Either order.",
      answer: "$\\frac{12}{20}$",
      vary: (r) => {
        const [a, b] = [r.int(2, 7), r.int(2, 7)];
        const n = a + b;
        return {
          prompt: `${a} red, ${b} green; take two. P(one of each colour)?`,
          answer: `$\\frac{${2 * a * b}}{${n * (n - 1)}}$`,
        };
      },
    },
    {
      prompt: "P(red, red), with replacement?",
      changed: "Put back.",
      answer: "$\\frac{9}{25}$",
      vary: (r) => {
        const [a, b] = [r.int(2, 7), r.int(2, 7)];
        const n = a + b;
        return {
          prompt: `${a} red, ${b} green. P(red, red), with replacement?`,
          answer: `$\\frac{${a * a}}{${n * n}}$`,
        };
      },
    },
  ],
  unknown: [
    { prompt: "Without replacement, the second total…", answer: "Goes down by 1" },
    { prompt: "All the paths add to…", answer: "1" },
    { prompt: "P(R, R) + P(R, G) + P(G, R) + P(G, G)?", answer: "1" },
    { prompt: "Is picking cards from a deck without replacing dependent?", answer: "Yes" },
  ],
  contexts: [
    {
      problem: "Two pupils are picked from 6 boys and 4 girls. P(both girls)?",
      steps: [
        { step: "Picks", result: "$\\frac{4}{10} \\times \\frac39$" },
        { step: "So", result: "$\\frac{2}{15}$" },
      ],
      answer: "$\\frac{2}{15}$",
    },
    {
      problem: "A drawer: 3 black and 1 white sock. Two taken. P(a black pair)?",
      steps: [
        { step: "Picks", result: "$\\frac34 \\times \\frac23$" },
        { step: "So", result: "$\\frac12$" },
      ],
      answer: "$\\frac12$",
    },
  ],
  exit: [
    { prompt: "5 red, 5 blue, no replacement. P(red, red)?", answer: "$\\frac29$" },
    { prompt: "Without replacement, the second total…", answer: "Goes down by 1" },
    {
      prompt: "A tin: 2 toffees and 3 mints. Two eaten. P(both toffees)?",
      answer: "$\\frac{1}{10}$",
    },
  ],
};

export const gfProbability2Plans: TeachPlan[] = [venn, trees, sampleSpaces, independent, dependent];
