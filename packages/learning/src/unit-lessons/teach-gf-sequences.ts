// Teacher plans for GCSE Foundation, Sequences: term-to-term and position-to-term rules, special
// numbers, arithmetic and geometric, Fibonacci-type, quadratic sequences and the nth term. Each
// opens with the pupil lesson's real-world problem.
import type { TeachPlan } from "./teach-plan.ts";
import { tn, fr, round, range, reject, draw, poly, ordinal } from "./vary.ts";

const termToTerm: TeachPlan = {
  lesson: "gf-sequences/term-to-term",
  preflight: [
    {
      prompt: "Next: 5, 8, 11, 14, …",
      answer: "17",
      reteach: "Each term is 3 more than the last.",
    },
    { prompt: "Double 5, then add 1.", answer: "11", reteach: "Double first: 10. Then add 1." },
    {
      prompt: "Work out $5 - 10$.",
      answer: "−5",
      reteach: "Start at 5, go down 10: past zero to −5.",
    },
  ],
  problem: {
    title: "The savings jar",
    context: "Mia has £5 in a jar and adds £3 every week.",
    find: "How much is there after 6 weeks.",
    steps: [
      { step: "What turns each term into the next?", result: "+ 3" },
      { step: "Check it works all along", result: "5, 8, 11, …" },
      { step: "Go on from the first term", result: "8, 11, 14, 17, 20, 23" },
    ],
    answer: "£23",
  },
  nonExample: {
    text: "1, 4, 2, 8, 5, 7, …",
    why: "No rule turns each term into the next: not a sequence we can continue.",
  },
  hinge: {
    prompt: "Continue 15, 10, 5, 0, …",
    options: [
      { text: "5", means: "Bounced back at zero." },
      { text: "−5", correct: true, means: "Keep subtracting 5." },
      { text: "0", means: "Stopped at zero." },
    ],
  },
  faded: [
    {
      problem: "Next: 7, 11, 15, 19, …",
      steps: [
        { step: "Rule", result: "+ 4" },
        { step: "Next", result: "23" },
      ],
      answer: "23",
    },
    {
      problem: "The rule for 5, 15, 45, 135.",
      steps: [
        { step: "Not adding the same", result: "10, 30, 90" },
        { step: "Multiply", result: "× 3" },
      ],
      answer: "× 3",
    },
    {
      problem: "First term 2; rule: double and add 1. First four terms?",
      steps: [
        { step: "2nd", result: "5" },
        { step: "3rd", result: "11" },
        { step: "4th", result: "23" },
      ],
      answer: "2, 5, 11, 23",
    },
  ],
  youDo: {
    problem: "A plant is 12 cm and grows 2.5 cm a week. Its height after 4 weeks?",
    steps: [
      { step: "What turns each term into the next?", result: "+ 2.5" },
      { step: "Check it works all along", result: "12, 14.5, …" },
      { step: "Go on from the first term", result: "14.5, 17, 19.5, 22" },
    ],
    answer: "22 cm",
  },
  change: [
    {
      prompt: "15, 10, 5, … next?",
      answer: "0",
      vary: (r) => {
        const d = r.int(2, 9);
        const a = r.int(3 * d, 3 * d + 20);
        return { prompt: `${a}, ${a - d}, ${a - 2 * d}, … next?`, answer: tn(a - 3 * d) };
      },
    },
    {
      prompt: "15, 10, 5, 0, … next?",
      changed: "Past zero.",
      answer: "−5",
      vary: (r) => {
        const d = r.int(2, 9);
        const a = r.int(3 * d, 4 * d - 1);
        return {
          prompt: `${a}, ${a - d}, ${a - 2 * d}, ${a - 3 * d}, … next?`,
          answer: tn(a - 4 * d),
        };
      },
    },
    {
      prompt: "3, 1, −1, … next?",
      changed: "Negatives.",
      answer: "−3",
      vary: (r) => {
        const d = r.int(2, 5);
        const a = r.int(d + 1, 2 * d - 1);
        return { prompt: `${a}, ${a - d}, ${tn(a - 2 * d)}, … next?`, answer: tn(a - 3 * d) };
      },
    },
    {
      prompt: "−8, −4, 0, … next?",
      changed: "Going up.",
      answer: "4",
      vary: (r) => {
        const d = r.int(2, 6);
        const a = r.int(-3 * d, -d - 1);
        return {
          prompt: `${tn(a)}, ${tn(a + d)}, ${tn(a + 2 * d)}, … next?`,
          answer: tn(a + 3 * d),
        };
      },
    },
    {
      prompt: "−8, 4, −2, … next?",
      changed: "× −½.",
      answer: "1",
      vary: (r) => {
        const a = 8 * r.int(1, 6) * (r.bool() ? 1 : -1);
        return { prompt: `${tn(a)}, ${tn(-a / 2)}, ${tn(a / 4)}, … next?`, answer: tn(-a / 8) };
      },
    },
  ],
  unknown: [
    {
      prompt: "First 3, rule × 2 + 1. 3rd term?",
      answer: "15",
      vary: (r) => {
        const [f, m, c] = [r.int(1, 9), r.int(2, 4), r.int(1, 9)];
        return {
          prompt: `First ${f}, rule × ${m} + ${c}. 3rd term?`,
          answer: `${(f * m + c) * m + c}`,
        };
      },
    },
    {
      prompt: "□, 9, 13, 17. Find □.",
      answer: "5",
      vary: (r) => {
        const [a, d] = [r.int(1, 20), r.int(2, 9)];
        return { prompt: `□, ${a + d}, ${a + 2 * d}, ${a + 3 * d}. Find □.`, answer: `${a}` };
      },
    },
    {
      prompt: "2, 6, □, 54. Find □.",
      answer: "18",
      vary: (r) => {
        const [a, m] = [r.int(1, 5), r.int(2, 5)];
        return { prompt: `${a}, ${a * m}, □, ${a * m ** 3}. Find □.`, answer: `${a * m * m}` };
      },
    },
    {
      prompt: "Can a term-to-term rule find the 100th term quickly?",
      answer: "No: you'd need all 99 before",
    },
  ],
  contexts: [
    {
      problem: "A taxi meter starts at £3 and goes up £1.50 a mile. After 4 miles?",
      steps: [
        { step: "Rule", result: "+ 1.50" },
        { step: "Go on", result: "4.50, 6, 7.50, 9" },
      ],
      answer: "£9",
    },
    {
      problem: "A ball bounces to half its height each time from 8 m. Third bounce?",
      steps: [
        { step: "Rule", result: "÷ 2" },
        { step: "Go on", result: "4, 2, 1" },
      ],
      answer: "1 m",
    },
  ],
  exit: [
    { prompt: "Next: 7, 11, 15, 19", answer: "23" },
    { prompt: "Rule for 5, 15, 45, 135", answer: "× 3" },
    { prompt: "Tickets: 40 sold on day 1, 6 more each day. Day 5?", answer: "64" },
  ],
};

const positionToTerm: TeachPlan = {
  lesson: "gf-sequences/position-to-term",
  preflight: [
    {
      prompt: "Work out $4 \\times 100 - 1$.",
      answer: "399",
      reteach: "× before −: 400, then take 1.",
    },
    { prompt: "Solve $4n - 1 = 51$.", answer: "13", reteach: "Add 1: $4n = 52$. Divide by 4." },
    {
      prompt: "Work out $2 \\times 10^2$.",
      answer: "200",
      reteach: "Power first: $10^2 = 100$, then × 2.",
    },
  ],
  problem: {
    title: "The seats",
    context: "In a theatre, row n has $4n - 1$ seats.",
    find: "How many seats are in row 100.",
    steps: [
      { step: "Put the position in for n", result: "$n = 100$" },
      { step: "× before −", result: "$4 \\times 100 - 1$" },
      { step: "Work it out", result: "399" },
    ],
    answer: "399",
  },
  nonExample: {
    text: "Next term of 3, 7, 11, …",
    why: "Just the next one: add 4. No need for the nth term.",
  },
  hinge: {
    prompt: "The 10th term of $2n^2$ is…",
    options: [
      { text: "400", means: "Squared $2n$, not just n." },
      { text: "200", correct: true, means: "$2 \\times 10^2$." },
      { text: "40", means: "Doubled twice." },
    ],
  },
  faded: [
    {
      problem: "$2n + 5$: the 10th term.",
      steps: [
        { step: "n = 10", result: "$20 + 5$" },
        { step: "So", result: "25" },
      ],
      answer: "25",
    },
    {
      problem: "$7n - 2$: the first term.",
      steps: [
        { step: "n = 1", result: "$7 - 2$" },
        { step: "So", result: "5" },
      ],
      answer: "5",
    },
    {
      problem: "Is 40 a term of $3n + 1$?",
      steps: [
        { step: "Solve", result: "$3n + 1 = 40$" },
        { step: "n", result: "13" },
        { step: "Whole?", result: "yes: the 13th" },
      ],
      answer: "Yes, the 13th",
    },
  ],
  youDo: {
    problem: "Is 75 a term of $4n - 1$?",
    steps: [
      { step: "Set it equal", result: "$4n - 1 = 75$" },
      { step: "Solve for n", result: "$4n = 76$, $n = 19$" },
      { step: "Whole?", result: "yes: the 19th" },
    ],
    answer: "Yes, the 19th",
  },
  change: [
    {
      prompt: "$2n^2$: 10th term?",
      answer: "200",
      vary: (r) => {
        const [k, m] = [r.int(2, 5), r.int(2, 12)];
        return { prompt: `$${k}n^2$: ${ordinal(m)} term?`, answer: `${k * m * m}` };
      },
    },
    {
      prompt: "$(2n)^2$?",
      changed: "Brackets.",
      answer: "400",
      vary: (r) => {
        const [k, m] = [r.int(2, 5), r.int(2, 12)];
        return { prompt: `$(${k}n)^2$: ${ordinal(m)} term?`, answer: `${(k * m) ** 2}` };
      },
    },
    {
      prompt: "$n^2 + 2$?",
      changed: "Add 2.",
      answer: "102",
      vary: (r) => {
        const [c, m] = [r.int(1, 9), r.int(2, 12)];
        return { prompt: `$n^2 + ${c}$: ${ordinal(m)} term?`, answer: `${m * m + c}` };
      },
    },
    {
      prompt: "$2n^2 - 1$?",
      changed: "Minus 1.",
      answer: "199",
      vary: (r) => {
        const [k, c, m] = [r.int(2, 5), r.int(1, 9), r.int(2, 12)];
        return { prompt: `$${k}n^2 - ${c}$: ${ordinal(m)} term?`, answer: `${k * m * m - c}` };
      },
    },
    {
      prompt: "$2n - 1$?",
      changed: "No square.",
      answer: "19",
      vary: (r) => {
        const [k, c, m] = [r.int(2, 9), r.int(1, 9), r.int(5, 20)];
        return { prompt: `$${k}n - ${c}$: ${ordinal(m)} term?`, answer: `${k * m - c}` };
      },
    },
  ],
  unknown: [
    {
      prompt: "Is 50 a term of $3n + 1$?",
      answer: "No: n = 16.33",
      vary: (r) => {
        const [a, b, v] = [r.int(3, 9), r.int(1, 9), r.int(20, 99)];
        if ((v - b) % a === 0) reject();
        return {
          prompt: `Is ${v} a term of $${a}n + ${b}$?`,
          answer: `No: n = ${tn(round((v - b) / a, 2))}`,
        };
      },
    },
    {
      prompt: "$5n + \\square$ has first term 8. Find □.",
      answer: "3",
      vary: (r) => {
        const [a, b] = [r.int(2, 9), r.int(1, 9)];
        return { prompt: `$${a}n + \\square$ has first term ${a + b}. Find □.`, answer: `${b}` };
      },
    },
    {
      prompt: "Which term of $2n + 3$ is 43?",
      answer: "20th",
      vary: (r) => {
        const [a, b, m] = [r.int(2, 9), r.int(1, 9), r.int(5, 30)];
        return { prompt: `Which term of $${a}n + ${b}$ is ${a * m + b}?`, answer: ordinal(m) };
      },
    },
    {
      prompt: "$10 - n$: the 15th term?",
      answer: "−5",
      vary: (r) => {
        const c = r.int(5, 20);
        const m = r.int(c + 1, c + 15);
        return { prompt: `$${c} - n$: the ${ordinal(m)} term?`, answer: tn(c - m) };
      },
    },
  ],
  contexts: [
    {
      problem: "Fence panels: n panels need $3n + 1$ posts. How many posts for 20 panels?",
      steps: [
        { step: "n = 20", result: "$60 + 1$" },
        { step: "So", result: "61" },
      ],
      answer: "61",
    },
    {
      problem: "A gym charges $10m + 25$ pounds for m months. Can a bill be £100?",
      steps: [
        { step: "Solve", result: "$10m = 75$" },
        { step: "Whole?", result: "7.5: no" },
      ],
      answer: "No",
    },
  ],
  exit: [
    { prompt: "$2n + 5$: 10th term", answer: "25" },
    { prompt: "Is 40 a term of $3n + 1$?", answer: "Yes, the 13th" },
    { prompt: "A stack of n cups is $2n + 8$ cm tall. 15 cups?", answer: "38 cm" },
  ],
};

const specialNumbers: TeachPlan = {
  lesson: "gf-sequences/special-numbers",
  preflight: [
    {
      prompt: "Work out $6^2$.",
      answer: "36",
      reteach: "Squared means times by itself: $6 \\times 6$.",
    },
    {
      prompt: "Work out $4^3$.",
      answer: "64",
      reteach: "Cubed: $4 \\times 4 = 16$, then $16 \\times 4$.",
    },
    { prompt: "Work out $1 + 2 + 3 + 4$.", answer: "10", reteach: "Add in order: 3, 6, 10." },
  ],
  problem: {
    title: "Patterns of dots",
    context: "Dots make triangles: 1, 3, 6, 10, … and squares: 1, 4, 9, 16, …",
    find: "A number of dots (over 1) that makes both.",
    steps: [
      { step: "Triangular: add 1, 2, 3, …", result: "1, 3, 6, 10, 15, 21, 28, 36" },
      { step: "Square: n × n", result: "1, 4, 9, 16, 25, 36" },
      { step: "In both lists", result: "36" },
    ],
    answer: "36",
  },
  nonExample: {
    text: "Even numbers: 2, 4, 6, 8, …",
    why: "Add 2 each time: a linear sequence, not square, cube or triangular.",
  },
  hinge: {
    prompt: "$2^3$ is…",
    options: [
      { text: "6", means: "Did $2 \\times 3$." },
      { text: "8", correct: true, means: "$2 \\times 2 \\times 2$." },
      { text: "9", means: "Did $3^2$." },
    ],
  },
  faded: [
    {
      problem: "The next triangular number after 15.",
      steps: [
        { step: "Last added", result: "5" },
        { step: "Add 6", result: "21" },
      ],
      answer: "21",
    },
    {
      problem: "Which is square: 50, 64, 72?",
      steps: [
        { step: "Squares near", result: "49, 64, 81" },
        { step: "So", result: "64" },
      ],
      answer: "64",
    },
    {
      problem: "Which of 36, 45, 64 are square, triangular or cube?",
      steps: [
        { step: "36", result: "square and triangular" },
        { step: "45", result: "triangular" },
        { step: "64", result: "square and cube" },
      ],
      answer: "36: S, T; 45: T; 64: S, C",
    },
  ],
  youDo: {
    problem: "Stacking cans: rows of 1, 2, 3, … How many cans in a stack 8 rows high?",
    steps: [
      { step: "Triangular: add 1, then 2, then 3…", result: "1, 3, 6, 10, 15, 21, 28" },
      { step: "The 8th", result: "$28 + 8$" },
      { step: "So", result: "36" },
    ],
    answer: "36",
  },
  change: [
    {
      prompt: "$2^3$",
      answer: "8",
      vary: (r) => {
        const n = r.int(2, 10);
        return { prompt: `$${n}^3$`, answer: tn(n ** 3) };
      },
    },
    {
      prompt: "$3^3$",
      changed: "3.",
      answer: "27",
      vary: (r) => {
        const n = r.int(2, 10);
        return { prompt: `$${n}^3$`, answer: tn(n ** 3) };
      },
    },
    {
      prompt: "$4^3$",
      changed: "4.",
      answer: "64",
      vary: (r) => {
        const n = r.int(2, 10);
        return { prompt: `$${n}^3$`, answer: tn(n ** 3) };
      },
    },
    {
      prompt: "$10^3$",
      changed: "10.",
      answer: "1000",
      vary: (r) => {
        const n = r.int(2, 10);
        return { prompt: `$${n}^3$`, answer: tn(n ** 3) };
      },
    },
    {
      prompt: "$5^3$",
      changed: "5.",
      answer: "125",
      vary: (r) => {
        const n = r.int(2, 10);
        return { prompt: `$${n}^3$`, answer: tn(n ** 3) };
      },
    },
  ],
  unknown: [
    {
      prompt: "Which is a cube: 100 or 1000?",
      answer: "1000",
      vary: (r) => {
        const c = r.int(2, 10) ** 3;
        const other = r.pick([c + 1, c - 1, c + 10, c * 2]);
        const [a, b] = r.bool() ? [c, other] : [other, c];
        return { prompt: `Which is a cube: ${tn(a)} or ${tn(b)}?`, answer: tn(c) };
      },
    },
    { prompt: "A number that's square and cube, over 1?", answer: "64" },
    {
      prompt: "The 10th triangular number?",
      answer: "55",
      vary: (r) => {
        const n = r.int(3, 20);
        return { prompt: `The ${ordinal(n)} triangular number?`, answer: `${(n * (n + 1)) / 2}` };
      },
    },
    {
      prompt: "Two square numbers that add to 25?",
      answer: "9 and 16",
      vary: (r) => {
        const [a, b] = draw(r, range(1, 10), 2, (p, q) => p < q);
        const s = a * a + b * b;
        const ways = range(1, 10).filter((p) => range(p, 10).some((q) => p * p + q * q === s));
        if (ways.length > 1) reject();
        return { prompt: `Two square numbers that add to ${s}?`, answer: `${a * a} and ${b * b}` };
      },
    },
  ],
  contexts: [
    {
      problem: "A square tiled floor uses 81 tiles. How many along a side?",
      steps: [
        { step: "Square", result: "$9 \\times 9$" },
        { step: "So", result: "9" },
      ],
      answer: "9",
    },
    {
      problem: "Bowling pins stand in 4 rows: 1, 2, 3, 4. How many pins?",
      steps: [
        { step: "Triangular", result: "1 + 2 + 3 + 4" },
        { step: "So", result: "10" },
      ],
      answer: "10",
    },
  ],
  exit: [
    { prompt: "Next triangular after 15", answer: "21" },
    { prompt: "Which is a cube: 100 or 1000?", answer: "1000" },
    { prompt: "A cube of sugar lumps is 5 lumps each way. How many lumps?", answer: "125" },
  ],
};

const arithmeticGeometric: TeachPlan = {
  lesson: "gf-sequences/arithmetic-geometric",
  preflight: [
    { prompt: "Next: 100, 110, 120, …", answer: "130", reteach: "Each term is 10 more." },
    {
      prompt: "Work out $121 \\times 1.1$.",
      answer: "133.1",
      reteach: "$121 + 12.1$: add a tenth.",
    },
    {
      prompt: "Work out $110 \\div 100$.",
      answer: "1.1",
      reteach: "Divide by 100: move each digit two places right.",
    },
  ],
  problem: {
    title: "Bea's savings",
    context: "Bea's savings go £100, £110, £121, £133.10, …",
    find: "What kind of sequence it is, and the next term.",
    steps: [
      { step: "The same gap?", result: "10, 11, 12.1: no" },
      { step: "The same ratio?", result: "1.1 each time: geometric" },
      { step: "Use the ratio", result: "$133.10 \\times 1.1 = 146.41$" },
    ],
    answer: "Geometric; £146.41",
  },
  nonExample: {
    text: "1, 4, 9, 16, …",
    why: "Neither: the gaps grow, but there's no common ratio.",
  },
  hinge: {
    prompt: "Continue 3, 12, 48, …",
    options: [
      { text: "57", means: "Assumed + 9 from the first gap." },
      { text: "192", correct: true, means: "× 4 each time." },
      { text: "84", means: "Added the gap of 36." },
    ],
  },
  faded: [
    {
      problem: "Type: 7, 12, 17, 22.",
      steps: [
        { step: "Gaps", result: "5, 5, 5" },
        { step: "So", result: "arithmetic" },
      ],
      answer: "Arithmetic",
    },
    {
      problem: "Next: 1, 5, 25, …",
      steps: [
        { step: "Ratio", result: "5" },
        { step: "Next", result: "125" },
      ],
      answer: "125",
    },
    {
      problem: "The common difference of 20, 17, 14.",
      steps: [
        { step: "Gap", result: "$17 - 20$" },
        { step: "Check", result: "$14 - 17$" },
        { step: "So", result: "−3" },
      ],
      answer: "−3",
    },
  ],
  youDo: {
    problem: "A car's value: £16 000, £12 800, £10 240, … Type and next term?",
    steps: [
      { step: "The same gap?", result: "3200, 2560: no" },
      { step: "The same ratio?", result: "0.8: geometric" },
      { step: "Use the ratio", result: "£8192" },
    ],
    answer: "Geometric; £8192",
  },
  change: [
    {
      prompt: "2, 8, 32, … next?",
      answer: "128",
      vary: (r) => {
        const [a, m] = [r.int(1, 5), r.int(2, 5)];
        return { prompt: `${a}, ${a * m}, ${a * m * m}, … next?`, answer: tn(a * m ** 3) };
      },
    },
    {
      prompt: "2, 8, 14, … next?",
      changed: "Adding.",
      answer: "20",
      vary: (r) => {
        const [a, d] = [r.int(1, 20), r.int(2, 12)];
        return { prompt: `${a}, ${a + d}, ${a + 2 * d}, … next?`, answer: `${a + 3 * d}` };
      },
    },
    {
      prompt: "2, −4, 8, … next?",
      changed: "× −2.",
      answer: "−16",
      vary: (r) => {
        const [a, m] = [r.int(1, 5), r.int(2, 4)];
        return { prompt: `${a}, ${tn(-a * m)}, ${a * m * m}, … next?`, answer: tn(-a * m ** 3) };
      },
    },
    {
      prompt: "2, 3, 4.5, … next?",
      changed: "× 1.5.",
      answer: "6.75",
      vary: (r) => {
        const a = 2 * r.int(1, 10);
        return { prompt: `${a}, ${tn(1.5 * a)}, ${tn(2.25 * a)}, … next?`, answer: tn(3.375 * a) };
      },
    },
    {
      prompt: "2, 1, 0.5, … next?",
      changed: "Halving.",
      answer: "0.25",
      vary: (r) => {
        const a = r.int(2, 20);
        return { prompt: `${a}, ${tn(a / 2)}, ${tn(a / 4)}, … next?`, answer: tn(a / 8) };
      },
    },
  ],
  unknown: [
    {
      prompt: "Geometric: 4, □, 36. Find □ (positive).",
      answer: "12",
      vary: (r) => {
        const [a, m] = [r.int(1, 6), r.int(2, 5)];
        return {
          prompt: `Geometric: ${a}, □, ${a * m * m}. Find □ (positive).`,
          answer: `${a * m}`,
        };
      },
    },
    {
      prompt: "Arithmetic: 4, □, 36. Find □.",
      answer: "20",
      vary: (r) => {
        const [a, d] = [r.int(1, 20), r.int(2, 20)];
        return { prompt: `Arithmetic: ${a}, □, ${a + 2 * d}. Find □.`, answer: `${a + d}` };
      },
    },
    {
      prompt: "Ratio of 81, 27, 9, …?",
      answer: "$\\frac13$",
      vary: (r) => {
        const [c, m] = [r.int(1, 5), r.int(2, 5)];
        return {
          prompt: `Ratio of ${c * m ** 3}, ${c * m * m}, ${c * m}, …?`,
          answer: `$${fr(1, m)}$`,
        };
      },
    },
    { prompt: "Can a sequence be both?", answer: "Yes: 5, 5, 5, …" },
  ],
  contexts: [
    {
      problem: "Bacteria: 50, 100, 200, … Type? Next?",
      steps: [
        { step: "Ratio", result: "2" },
        { step: "Next", result: "400" },
      ],
      answer: "Geometric; 400",
    },
    {
      problem: "Rent: £600, £625, £650, … Type? Next?",
      steps: [
        { step: "Gap", result: "25" },
        { step: "Next", result: "£675" },
      ],
      answer: "Arithmetic; £675",
    },
  ],
  exit: [
    { prompt: "Type: 7, 12, 17, 22", answer: "Arithmetic" },
    { prompt: "Next: 1, 5, 25, …", answer: "125" },
    { prompt: "A rumour reaches 3, 9, 27 people. Day 4?", answer: "81" },
  ],
};

const fibonacci: TeachPlan = {
  lesson: "gf-sequences/fibonacci",
  preflight: [
    { prompt: "Next: 1, 1, 2, 3, 5, 8, …", answer: "13", reteach: "Add the last two: $5 + 8$." },
    { prompt: "Work out $8 + 13$.", answer: "21", reteach: "8 + 10 = 18, then 3 more." },
    {
      prompt: "Simplify $b + a + b$.",
      answer: "$a + 2b$",
      reteach: "Collect like terms: two bs and one a.",
    },
  ],
  problem: {
    title: "Rabbits",
    context:
      "Rabbit pairs grow like Fibonacci: each month is the last two months added. Start with a, then b.",
    find: "The number in month 4.",
    steps: [
      { step: "Take the last two terms", result: "a, b" },
      { step: "Add them: month 3", result: "$a + b$" },
      { step: "Month 4: collect like terms", result: "$b + (a + b) = a + 2b$" },
    ],
    answer: "$a + 2b$",
  },
  nonExample: {
    text: "2, 4, 6, 8, …",
    why: "Each term is + 2, not the sum of the two before: arithmetic.",
  },
  hinge: {
    prompt: "The 5th term of 1, 4, 5, 9, …",
    options: [
      { text: "13", means: "Added the 2nd and 4th." },
      { text: "14", correct: true, means: "$5 + 9$." },
      { text: "18", means: "Doubled the last." },
    ],
  },
  faded: [
    {
      problem: "Next: 3, 3, 6, 9, 15, …",
      steps: [
        { step: "Last two", result: "9, 15" },
        { step: "Add", result: "24" },
      ],
      answer: "24",
    },
    {
      problem: "Terms a, b. The 3rd?",
      steps: [
        { step: "Last two", result: "a, b" },
        { step: "Add", result: "$a + b$" },
      ],
      answer: "$a + b$",
    },
    {
      problem: "5, x, ?, 21. Find x.",
      steps: [
        { step: "3rd", result: "$5 + x$" },
        { step: "4th", result: "$x + 5 + x = 21$" },
        { step: "Solve", result: "$2x = 16$, $x = 8$" },
      ],
      answer: "8",
    },
  ],
  youDo: {
    problem: "Terms 2, x, … The 4th term is 17. Find x.",
    steps: [
      { step: "Take the last two terms", result: "3rd: $2 + x$" },
      { step: "Add them", result: "4th: $x + 2 + x = 2x + 2$" },
      { step: "Solve", result: "$2x + 2 = 17$, $x = 7.5$" },
    ],
    answer: "7.5",
  },
  change: [
    {
      prompt: "2, 3, 5, 8, … next?",
      answer: "13",
      vary: (r) => {
        const [a, b] = draw(r, range(1, 9), 2, (p, q) => p < q);
        return {
          prompt: `${a}, ${b}, ${a + b}, ${a + 2 * b}, … next?`,
          answer: `${2 * a + 3 * b}`,
        };
      },
    },
    {
      prompt: "The 6th?",
      changed: "One more.",
      answer: "21",
      vary: (r) => {
        const [a, b] = draw(r, range(1, 9), 2, (p, q) => p < q);
        return {
          prompt: `${a}, ${b}, ${a + b}, ${a + 2 * b}, … The 6th?`,
          answer: `${3 * a + 5 * b}`,
        };
      },
    },
    {
      prompt: "1, 4, 5, 9, … next?",
      changed: "New start.",
      answer: "14",
      vary: (r) => {
        const [a, b] = draw(r, range(1, 9), 2, (p, q) => p < q);
        return {
          prompt: `${a}, ${b}, ${a + b}, ${a + 2 * b}, … next?`,
          answer: `${2 * a + 3 * b}`,
        };
      },
    },
    {
      prompt: "0, 2, 2, 4, … next?",
      changed: "Zero start.",
      answer: "6",
      vary: (r) => {
        const b = r.int(1, 9);
        return { prompt: `0, ${b}, ${b}, ${2 * b}, … next?`, answer: `${3 * b}` };
      },
    },
    {
      prompt: "−1, 3, 2, 5, … next?",
      changed: "Negative.",
      answer: "7",
      vary: (r) => {
        const [a, b] = [r.int(-5, -1), r.int(2, 9)];
        return {
          prompt: `${tn(a)}, ${b}, ${tn(a + b)}, ${tn(a + 2 * b)}, … next?`,
          answer: tn(2 * a + 3 * b),
        };
      },
    },
  ],
  unknown: [
    {
      prompt: "□, 5, 8, 13. Find □.",
      answer: "3",
      vary: (r) => {
        const [a, b] = [r.int(1, 9), r.int(1, 9)];
        return { prompt: `□, ${b}, ${a + b}, ${a + 2 * b}. Find □.`, answer: `${a}` };
      },
    },
    {
      prompt: "a, b, … the 5th term?",
      answer: "$2a + 3b$",
      vary: (r) => {
        const m = r.int(3, 7);
        const fib = [0, 1, 1, 2, 3, 5, 8];
        return {
          prompt: `a, b, … the ${ordinal(m)} term?`,
          answer: `$${poly([fib[m - 2] ?? 0, "a"], [fib[m - 1] ?? 0, "b"])}$`,
        };
      },
    },
    {
      prompt: "4, □, 10. Find □.",
      answer: "6",
      vary: (r) => {
        const [a, b] = [r.int(1, 12), r.int(1, 12)];
        return { prompt: `${a}, □, ${a + b}. Find □.`, answer: `${b}` };
      },
    },
    { prompt: "Is 1, 2, 4, 8 Fibonacci-type?", answer: "No: it doubles" },
  ],
  contexts: [
    {
      problem: "A plant grows 1, 1, 2, 3, 5 leaves in its first weeks. Week 7?",
      steps: [
        { step: "Week 6", result: "8" },
        { step: "Week 7", result: "13" },
      ],
      answer: "13",
    },
    {
      problem: "Stairs: 1 way for 1 step, 2 ways for 2, then Fibonacci. Ways for 5 steps?",
      steps: [
        { step: "3, then 5", result: "steps 3 and 4" },
        { step: "Step 5", result: "8" },
      ],
      answer: "8",
    },
  ],
  exit: [
    { prompt: "Next: 3, 3, 6, 9, 15, …", answer: "24" },
    { prompt: "5, x, ?, 21. x?", answer: "8" },
    { prompt: "A pattern: 2, 2, 4, 6, 10 tiles. The next?", answer: "16" },
  ],
};

const quadraticSequences: TeachPlan = {
  lesson: "gf-sequences/quadratic-sequences",
  preflight: [
    { prompt: "$9 - 4$", answer: "5", reteach: "Count on from 4 to 9." },
    { prompt: "$16 - 9$", answer: "7", reteach: "Count on from 9 to 16." },
    {
      prompt: "Differences of 3, 7, 11, 15?",
      answer: "4, 4, 4",
      reteach: "Take each term from the next.",
    },
  ],
  problem: {
    title: "Growing squares",
    context: "Square patios use 4, 9, 16, 25, … tiles.",
    find: "Whether the sequence is linear or quadratic.",
    steps: [
      { step: "Find the first differences", result: "5, 7, 9" },
      { step: "Not equal: second differences", result: "2, 2" },
      { step: "Constant second differences", result: "quadratic" },
    ],
    answer: "Quadratic",
  },
  nonExample: {
    text: "10, 20, 30, 40",
    why: "First differences are all 10: linear.",
  },
  hinge: {
    prompt: "Continue 6, 9, 14, 21, …",
    options: [
      { text: "28", means: "Kept the last difference, 7." },
      { text: "30", correct: true, means: "Differences grow by 2: next 9." },
      { text: "35", means: "Added 14." },
    ],
  },
  faded: [
    {
      problem: "Next: 1, 4, 9, 16, …",
      steps: [
        { step: "Differences", result: "3, 5, 7; next 9" },
        { step: "Add", result: "25" },
      ],
      answer: "25",
    },
    {
      problem: "Second differences of 2, 8, 18, 32.",
      steps: [
        { step: "First", result: "6, 10, 14" },
        { step: "Second", result: "4, 4" },
      ],
      answer: "4",
    },
    {
      problem: "Next term of 4, 9, 16, 25.",
      steps: [
        { step: "First", result: "5, 7, 9" },
        { step: "Next difference", result: "11" },
        { step: "Add", result: "36" },
      ],
      answer: "36",
    },
  ],
  youDo: {
    problem: "Is 3, 6, 11, 18, … linear or quadratic? Find the next term.",
    steps: [
      { step: "Find the first differences", result: "3, 5, 7" },
      { step: "Second differences", result: "2, 2: quadratic" },
      { step: "Extend", result: "next difference 9: 27" },
    ],
    answer: "Quadratic; 27",
  },
  change: [
    {
      prompt: "6, 9, 14, 21, …",
      answer: "30",
      vary: (r) => {
        const [b, c] = [r.int(-2, 3), r.int(1, 9)];
        const t = (n: number) => n * n + b * n + c;
        return { prompt: `${t(1)}, ${t(2)}, ${t(3)}, ${t(4)}, …`, answer: `${t(5)}` };
      },
    },
    {
      prompt: "6, 9, 14, 21, 30, …",
      changed: "One more.",
      answer: "41",
      vary: (r) => {
        const [b, c] = [r.int(-2, 3), r.int(1, 9)];
        const t = (n: number) => n * n + b * n + c;
        return { prompt: `${t(1)}, ${t(2)}, ${t(3)}, ${t(4)}, ${t(5)}, …`, answer: `${t(6)}` };
      },
    },
    {
      prompt: "6, 8, 12, 18, …",
      changed: "Gaps 2, 4, 6.",
      answer: "26",
      vary: (r) => {
        const [b, c] = [r.int(-2, 3), r.int(1, 9)];
        const t = (n: number) => n * n + b * n + c;
        return { prompt: `${t(1)}, ${t(2)}, ${t(3)}, ${t(4)}, …`, answer: `${t(5)}` };
      },
    },
    {
      prompt: "30, 21, 14, 9, …",
      changed: "Going down.",
      answer: "6",
      vary: (r) => {
        const [b, c] = [r.int(-2, 3), r.int(1, 9)];
        const t = (n: number) => n * n + b * n + c;
        return { prompt: `${t(5)}, ${t(4)}, ${t(3)}, ${t(2)}, …`, answer: `${t(1)}` };
      },
    },
    {
      prompt: "6, 9, 12, 15, …",
      changed: "Equal gaps.",
      answer: "18: linear",
      vary: (r) => {
        const [a, d] = [r.int(1, 12), r.int(2, 9)];
        return {
          prompt: `${a}, ${a + d}, ${a + 2 * d}, ${a + 3 * d}, …`,
          answer: `${a + 4 * d}: linear`,
        };
      },
    },
  ],
  unknown: [
    {
      prompt: "Linear or quadratic: 10, 20, 30?",
      answer: "Linear",
      vary: (r) => {
        const [a, d, b, c, lin] = [r.int(1, 12), r.int(2, 10), r.int(-2, 3), r.int(1, 9), r.bool()];
        const t = lin ? [a, a + d, a + 2 * d] : [1, 2, 3].map((n) => n * n + b * n + c);
        return {
          prompt: `Linear or quadratic: ${t.join(", ")}?`,
          answer: lin ? "Linear" : "Quadratic",
        };
      },
    },
    {
      prompt: "2, 5, 10, □, 26. Find □.",
      answer: "17",
      vary: (r) => {
        const [b, c] = [r.int(-2, 3), r.int(1, 9)];
        const t = (n: number) => n * n + b * n + c;
        return { prompt: `${t(1)}, ${t(2)}, ${t(3)}, □, ${t(5)}. Find □.`, answer: `${t(4)}` };
      },
    },
    {
      prompt: "Second differences of $n^2$?",
      answer: "2",
      vary: (r) => {
        const b = r.int(-5, 5);
        return { prompt: `Second differences of $${poly([1, "n^2"], [b, "n"])}$?`, answer: "2" };
      },
    },
    {
      prompt: "Second differences of $3n^2$?",
      answer: "6",
      vary: (r) => {
        const a = r.int(2, 9);
        return { prompt: `Second differences of $${a}n^2$?`, answer: `${2 * a}` };
      },
    },
  ],
  contexts: [
    {
      problem: "A ball's drop after 1, 2, 3 s: 5, 20, 45 m. Next?",
      steps: [
        { step: "Differences", result: "15, 25; next 35" },
        { step: "Add", result: "80" },
      ],
      answer: "80 m",
    },
    {
      problem: "Handshakes in groups of 2, 3, 4, 5: 1, 3, 6, 10. Group of 6?",
      steps: [
        { step: "Differences", result: "2, 3, 4; next 5" },
        { step: "Add", result: "15" },
      ],
      answer: "15",
    },
  ],
  exit: [
    { prompt: "Next: 1, 4, 9, 16, …", answer: "25" },
    { prompt: "Linear or quadratic: 10, 20, 30?", answer: "Linear" },
    { prompt: "Stacks of 2, 6, 12, 20 boxes. The next?", answer: "30" },
  ],
};

const nthTerm: TeachPlan = {
  lesson: "gf-sequences/nth-term",
  preflight: [
    {
      prompt: "The difference in 5, 8, 11, 14?",
      answer: "3",
      reteach: "Take each term from the next: 3 each time.",
    },
    {
      prompt: "$3 \\times 1$, then add what to get 5?",
      answer: "2",
      reteach: "Take 3 from 5: $5 - 3 = 2$.",
    },
    {
      prompt: "The 3 times table, first four?",
      answer: "3, 6, 9, 12",
      reteach: "Count in threes from 3.",
    },
  ],
  problem: {
    title: "Table seats",
    context: "Tables in a row seat 5, 8, 11, 14, … people.",
    find: "The rule for n tables.",
    steps: [
      { step: "The difference: that times n", result: "$3n$" },
      { step: "Compare with the times table", result: "3, 6, 9, 12: 2 less" },
      { step: "Add to fit", result: "$3n + 2$" },
    ],
    answer: "$3n + 2$",
  },
  nonExample: {
    text: "1, 4, 9, 16, …",
    why: "The differences change: not linear. A different method.",
  },
  hinge: {
    prompt: "The nth term of 6, 8, 10, 12 is…",
    options: [
      { text: "$4n + 2$", means: "Swapped the difference and the adjustment." },
      { text: "$2n + 4$", correct: true, means: "Difference 2; 4 more than 2n." },
      { text: "$n + 2$", means: "Used the term-to-term rule." },
    ],
  },
  faded: [
    {
      problem: "4, 7, 10, 13.",
      steps: [
        { step: "Difference", result: "$3n$" },
        { step: "Fit", result: "$3n + 1$" },
      ],
      answer: "$3n + 1$",
    },
    {
      problem: "3, 8, 13, 18.",
      steps: [
        { step: "Difference", result: "$5n$" },
        { step: "Fit", result: "$5n - 2$" },
      ],
      answer: "$5n - 2$",
    },
    {
      problem: "30, 26, 22, 18.",
      steps: [
        { step: "Difference", result: "−4: $-4n$" },
        { step: "Compare", result: "−4, −8, … : 34 more" },
        { step: "Fit", result: "$34 - 4n$" },
      ],
      answer: "$34 - 4n$",
    },
  ],
  youDo: {
    problem: "Matchstick squares in a row use 4, 7, 10, 13, … matches. The nth term?",
    steps: [
      { step: "The difference: that times n", result: "$3n$" },
      { step: "Compare with the times table", result: "3, 6, 9: 1 less" },
      { step: "Add to fit", result: "$3n + 1$" },
    ],
    answer: "$3n + 1$",
  },
  change: [
    {
      prompt: "6, 8, 10, 12",
      answer: "$2n + 4$",
      vary: (r) => {
        const [d, c] = [r.int(2, 9), r.int(1, 9)];
        return { prompt: [1, 2, 3, 4].map((n) => d * n + c).join(", "), answer: `$${d}n + ${c}$` };
      },
    },
    {
      prompt: "7, 10, 13, 16",
      changed: "Gap 3.",
      answer: "$3n + 4$",
      vary: (r) => {
        const [d, c] = [r.int(2, 9), r.int(1, 9)];
        return { prompt: [1, 2, 3, 4].map((n) => d * n + c).join(", "), answer: `$${d}n + ${c}$` };
      },
    },
    {
      prompt: "1, 3, 5, 7",
      changed: "Odd numbers.",
      answer: "$2n - 1$",
      vary: (r) => {
        const d = r.int(2, 9);
        const c = r.int(1, d - 1);
        return { prompt: [1, 2, 3, 4].map((n) => d * n - c).join(", "), answer: `$${d}n - ${c}$` };
      },
    },
    {
      prompt: "12, 10, 8, 6",
      changed: "Going down.",
      answer: "$14 - 2n$",
      vary: (r) => {
        const d = r.int(2, 6);
        const c = r.int(4 * d + 1, 4 * d + 10);
        return { prompt: [1, 2, 3, 4].map((n) => c - d * n).join(", "), answer: `$${c} - ${d}n$` };
      },
    },
    {
      prompt: "5, 10, 15, 20",
      changed: "A times table.",
      answer: "$5n$",
      vary: (r) => {
        const d = r.int(2, 12);
        return { prompt: [1, 2, 3, 4].map((n) => d * n).join(", "), answer: `$${d}n$` };
      },
    },
  ],
  unknown: [
    {
      prompt: "$\\square n + 3$ gives 7, 11, 15. Find □.",
      answer: "4",
      vary: (r) => {
        const [d, c] = [r.int(2, 9), r.int(1, 9)];
        return {
          prompt: `$\\square n + ${c}$ gives ${d + c}, ${2 * d + c}, ${3 * d + c}. Find □.`,
          answer: `${d}`,
        };
      },
    },
    {
      prompt: "$6n - \\square$ gives 1, 7, 13. Find □.",
      answer: "5",
      vary: (r) => {
        const d = r.int(3, 9);
        const c = r.int(1, d - 1);
        return {
          prompt: `$${d}n - \\square$ gives ${d - c}, ${2 * d - c}, ${3 * d - c}. Find □.`,
          answer: `${c}`,
        };
      },
    },
    {
      prompt: "nth term $3n + 2$: the 50th?",
      answer: "152",
      vary: (r) => {
        const [d, c, m] = [r.int(2, 9), r.int(1, 9), 10 * r.int(2, 10)];
        return { prompt: `nth term $${d}n + ${c}$: the ${ordinal(m)}?`, answer: `${d * m + c}` };
      },
    },
    {
      prompt: "Check $3n + 2$ for n = 1.",
      answer: "5 ✓",
      vary: (r) => {
        const [d, c] = [r.int(2, 9), r.int(1, 9)];
        return { prompt: `Check $${d}n + ${c}$ for n = 1.`, answer: `${d + c} ✓` };
      },
    },
  ],
  contexts: [
    {
      problem: "A taxi costs £5, £7, £9, … for 1, 2, 3 miles. The rule?",
      steps: [
        { step: "Difference", result: "$2n$" },
        { step: "Fit", result: "$2n + 3$" },
      ],
      answer: "$2n + 3$",
    },
    {
      problem: "A candle is 40, 37, 34, … cm after 1, 2, 3 hours. The rule?",
      steps: [
        { step: "Difference", result: "$-3n$" },
        { step: "Fit", result: "$43 - 3n$" },
      ],
      answer: "$43 - 3n$",
    },
  ],
  exit: [
    { prompt: "nth term: 4, 7, 10, 13", answer: "$3n + 1$" },
    { prompt: "nth term: 30, 26, 22, 18", answer: "$34 - 4n$" },
    { prompt: "Fence posts: 5, 9, 13, 17 for 1, 2, 3, 4 panels. The rule?", answer: "$4n + 1$" },
  ],
};

export const gfSequencesPlans: TeachPlan[] = [
  termToTerm,
  positionToTerm,
  specialNumbers,
  arithmeticGeometric,
  fibonacci,
  quadraticSequences,
  nthTerm,
];
