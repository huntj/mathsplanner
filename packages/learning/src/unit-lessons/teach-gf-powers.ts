// Teacher plans for GCSE Foundation, Powers and roots: positive powers, roots, powers to know,
// calculating with roots, zero and negative indices, and exact answers. Each opens with the pupil
// lesson's real-world problem.
import type { TeachPlan } from "./teach-plan.ts";
import { tn, ln, fr, hcfOf, range, reject, draw, VARS } from "./vary.ts";

const powers: TeachPlan = {
  lesson: "gf-powers/powers",
  preflight: [
    { prompt: "Work out $3 \\times 3$.", answer: "9", reteach: "Three threes: 3, 6, 9." },
    { prompt: "Work out $9 \\times 3$.", answer: "27", reteach: "Three nines: 9, 18, 27." },
    {
      prompt: "$2^3$ means…",
      answer: "$2 \\times 2 \\times 2$",
      reteach: "The index says how many 2s to multiply, not 2 × 3.",
    },
  ],
  problem: {
    title: "The chain message",
    context: "A message goes to 3 people. Each sends it to 3 more, and so on, for 5 rounds.",
    find: "How many get it in round 5.",
    steps: [
      { step: "Read the base and the index", result: "$3^5$" },
      { step: "Write it out", result: "$3 \\times 3 \\times 3 \\times 3 \\times 3$" },
      { step: "Multiply", result: "9, 27, 81, 243" },
    ],
    answer: "243",
  },
  nonExample: {
    text: "$3 \\times 5$",
    why: "That's five 3s added: 15. $3^5$ is five 3s multiplied.",
  },
  hinge: {
    prompt: "$2^3 + 3^2$ is…",
    options: [
      { text: "15", means: "Did $2^3$ as $2 \\times 3$." },
      { text: "17", correct: true, means: "$8 + 9$." },
      { text: "12", means: "Did both as multiplying." },
    ],
  },
  faded: [
    {
      problem: "Work out $5^3$.",
      steps: [
        { step: "Write out", result: "$5 \\times 5 \\times 5$" },
        { step: "Multiply", result: "125" },
      ],
      answer: "125",
    },
    {
      problem: "Work out $(-3)^2$.",
      steps: [
        { step: "Write out", result: "$(-3) \\times (-3)$" },
        { step: "Two negatives", result: "9" },
      ],
      answer: "9",
    },
    {
      problem: "Which is bigger: $3^4$ or $4^3$?",
      steps: [
        { step: "$3^4$", result: "81" },
        { step: "$4^3$", result: "64" },
        { step: "Compare", result: "$3^4$" },
      ],
      answer: "$3^4$",
    },
  ],
  youDo: {
    problem: "Bacteria double every hour, starting from 1. How many after 6 hours?",
    steps: [
      { step: "Read the base and the index", result: "$2^6$" },
      { step: "Write it out", result: "six 2s multiplied" },
      { step: "Multiply", result: "64" },
    ],
    answer: "64",
  },
  change: [
    {
      prompt: "Bigger: $2^6$ or $6^2$?",
      answer: "$2^6$",
      vary: (r) => {
        const [a, b] = draw(r, range(2, 7), 2, (x, y) => x ** y !== y ** x);
        const [one, two] = [`$${a}^{${b}}$`, `$${b}^{${a}}$`];
        return { prompt: `Bigger: ${one} or ${two}?`, answer: a ** b > b ** a ? one : two };
      },
    },
    {
      prompt: "$2^4$ or $4^2$?",
      changed: "4.",
      answer: "Equal",
      vary: (r) => {
        const [p, q, s, t] = r.pick([
          [2, 6, 4, 3],
          [2, 6, 8, 2],
          [4, 3, 8, 2],
          [3, 4, 9, 2],
          [2, 8, 4, 4],
          [2, 8, 16, 2],
          [2, 9, 8, 3],
          [5, 2, 25, 1],
        ] as const);
        const [a, b, c, d] = r.bool() ? [p, q, s, t] : [s, t, p, q];
        return { prompt: `Bigger: $${a}^{${b}}$ or $${c}^{${d}}$?`, answer: "Equal" };
      },
    },
    {
      prompt: "$2^3$ or $3^2$?",
      changed: "3.",
      answer: "$3^2$",
      vary: (r) => {
        const [a, b] = draw(r, range(2, 7), 2, (x, y) => x ** y !== y ** x);
        const [one, two] = [`$${a}^{${b}}$`, `$${b}^{${a}}$`];
        return { prompt: `Bigger: ${one} or ${two}?`, answer: a ** b > b ** a ? one : two };
      },
    },
    {
      prompt: "$10^2$ or $2^{10}$?",
      changed: "10.",
      answer: "$2^{10}$",
      vary: (r) => {
        const [a, b] = [r.int(2, 3), r.int(8, 12)];
        const [one, two] = r.shuffle([`$${a}^{${b}}$`, `$${b}^{${a}}$`]);
        return { prompt: `Bigger: ${one} or ${two}?`, answer: `$${a}^{${b}}$` };
      },
    },
    {
      prompt: "$(-2)^3$ or $2^3$?",
      changed: "Negative.",
      answer: "$2^3$",
      vary: (r) => {
        const [a, b] = [r.int(2, 5), r.int(2, 5)];
        return {
          prompt: `Bigger: $(-${a})^{${b}}$ or $${a}^{${b}}$?`,
          answer: b % 2 === 0 ? "Equal" : `$${a}^{${b}}$`,
        };
      },
    },
  ],
  unknown: [
    {
      prompt: "$\\square^3 = 64$. Find □.",
      answer: "4",
      vary: (r) => {
        const k = r.int(2, 10);
        return { prompt: `$\\square^3 = ${ln(k ** 3)}$. Find □.`, answer: `${k}` };
      },
    },
    {
      prompt: "$2^\\square = 32$. Find □.",
      answer: "5",
      vary: (r) => {
        const b = r.int(2, 5);
        const k = r.pick(range(2, 10).filter((n) => b ** n <= 1024));
        return { prompt: `$${b}^\\square = ${ln(b ** k)}$. Find □.`, answer: `${k}` };
      },
    },
    {
      prompt: "$(-1)^{100}$?",
      answer: "1",
      vary: (r) => {
        const n = r.int(10, 200);
        return { prompt: `$(-1)^{${n}}$?`, answer: n % 2 === 0 ? "1" : "−1" };
      },
    },
    {
      prompt: "$10^6$ in figures?",
      answer: "1 000 000",
      vary: (r) => {
        const k = r.int(2, 9);
        return { prompt: `$10^{${k}}$ in figures?`, answer: tn(10 ** k) };
      },
    },
  ],
  contexts: [
    {
      problem: "A cube box has sides of 4 cm. Its volume?",
      steps: [
        { step: "Power", result: "$4^3$" },
        { step: "Multiply", result: "64" },
      ],
      answer: "64 cm³",
    },
    {
      problem: "A square room is 7 m wide. Its floor area?",
      steps: [
        { step: "Power", result: "$7^2$" },
        { step: "So", result: "49" },
      ],
      answer: "49 m²",
    },
  ],
  exit: [
    { prompt: "$5^3$", answer: "125" },
    { prompt: "$(-3)^2$", answer: "9" },
    {
      prompt: "A rumour is told to 2, who each tell 2, for 4 rounds. How many in round 4?",
      answer: "16",
    },
  ],
};

const roots: TeachPlan = {
  lesson: "gf-powers/roots",
  preflight: [
    { prompt: "Work out $14^2$.", answer: "196", reteach: "$14 \\times 14 = 140 + 56$." },
    {
      prompt: "Work out $5^3$.",
      answer: "125",
      reteach: "$5 \\times 5 = 25$, then $25 \\times 5$.",
    },
    {
      prompt: "Name the square numbers up to 100.",
      answer: "1, 4, 9, …, 100",
      reteach: "Square each of 1 to 10: 1, 4, 9, 16, …",
    },
  ],
  problem: {
    title: "The square garden",
    context: "A square garden has an area of 196 m².",
    find: "How long each side is.",
    steps: [
      { step: "Square root: what squares to it?", result: "$\\sqrt{196}$" },
      { step: "Try", result: "$14^2 = 196$" },
    ],
    answer: "14 m",
  },
  nonExample: {
    text: "Half of 196.",
    why: "Halving isn't a square root: 98 × 98 is far bigger than 196.",
  },
  hinge: {
    prompt: "$\\sqrt{90}$ is about…",
    options: [
      { text: "45", means: "Halved it." },
      { text: "9.5", correct: true, means: "Between 9 and 10." },
      { text: "30", means: "Divided by 3." },
    ],
  },
  faded: [
    {
      problem: "$\\sqrt{81}$",
      steps: [
        { step: "What squares to 81?", result: "$9^2 = 81$" },
        { step: "So", result: "9" },
      ],
      answer: "9",
    },
    {
      problem: "$\\sqrt[3]{8}$",
      steps: [
        { step: "What cubes to 8?", result: "$2^3 = 8$" },
        { step: "So", result: "2" },
      ],
      answer: "2",
    },
    {
      problem: "$\\sqrt{30}$ lies between which two whole numbers?",
      steps: [
        { step: "Squares either side", result: "25 and 36" },
        { step: "Roots", result: "5 and 6" },
        { step: "So", result: "between 5 and 6" },
      ],
      answer: "5 and 6",
    },
  ],
  youDo: {
    problem: "A cube tank holds 125 m³. How long is each edge?",
    steps: [
      { step: "Cube root: what cubes to it?", result: "$\\sqrt[3]{125}$" },
      { step: "Try", result: "$5^3 = 125$" },
    ],
    answer: "5 m",
  },
  change: [
    {
      prompt: "$\\sqrt{70}$ is between…",
      answer: "8 and 9",
      vary: (r) => {
        const n = r.int(2, 150);
        const k = Math.floor(Math.sqrt(n));
        if (k * k === n) reject();
        return { prompt: `$\\sqrt{${n}}$ is between…`, answer: `${k} and ${k + 1}` };
      },
    },
    {
      prompt: "$\\sqrt{20}$?",
      changed: "Smaller.",
      answer: "4 and 5",
      vary: (r) => {
        const n = r.int(2, 150);
        const k = Math.floor(Math.sqrt(n));
        if (k * k === n) reject();
        return { prompt: `$\\sqrt{${n}}$ is between…`, answer: `${k} and ${k + 1}` };
      },
    },
    {
      prompt: "$\\sqrt{110}$?",
      changed: "Bigger.",
      answer: "10 and 11",
      vary: (r) => {
        const n = r.int(101, 400);
        const k = Math.floor(Math.sqrt(n));
        if (k * k === n) reject();
        return { prompt: `$\\sqrt{${n}}$ is between…`, answer: `${k} and ${k + 1}` };
      },
    },
    {
      prompt: "$\\sqrt[3]{20}$?",
      changed: "Cube root.",
      answer: "2 and 3",
      vary: (r) => {
        const n = r.int(2, 200);
        const k = range(1, 6).filter((x) => x ** 3 <= n).length;
        if (k ** 3 === n) reject();
        return { prompt: `$\\sqrt[3]{${n}}$ is between…`, answer: `${k} and ${k + 1}` };
      },
    },
    {
      prompt: "$\\sqrt[3]{100}$?",
      changed: "Bigger.",
      answer: "4 and 5",
      vary: (r) => {
        const n = r.int(2, 999);
        const k = range(1, 10).filter((x) => x ** 3 <= n).length;
        if (k ** 3 === n) reject();
        return { prompt: `$\\sqrt[3]{${n}}$ is between…`, answer: `${k} and ${k + 1}` };
      },
    },
  ],
  unknown: [
    {
      prompt: "$\\sqrt{\\square} = 12$. Find □.",
      answer: "144",
      vary: (r) => {
        const k = r.int(2, 15);
        return { prompt: `$\\sqrt{\\square} = ${k}$. Find □.`, answer: `${k * k}` };
      },
    },
    {
      prompt: "$\\sqrt[3]{\\square} = 4$. Find □.",
      answer: "64",
      vary: (r) => {
        const k = r.int(2, 10);
        return { prompt: `$\\sqrt[3]{\\square} = ${k}$. Find □.`, answer: tn(k ** 3) };
      },
    },
    {
      prompt: "$\\sqrt[3]{-27}$?",
      answer: "−3",
      vary: (r) => {
        const k = r.int(2, 10);
        return { prompt: `$\\sqrt[3]{-${ln(k ** 3)}}$?`, answer: tn(-k) };
      },
    },
    {
      prompt: "Two square roots of 49?",
      answer: "7 and −7",
      vary: (r) => {
        const k = r.int(2, 15);
        return { prompt: `Two square roots of ${k * k}?`, answer: `${k} and −${k}` };
      },
    },
  ],
  contexts: [
    {
      problem: "A square rug covers 6.25 m². Its side?",
      steps: [
        { step: "Root", result: "$\\sqrt{6.25}$" },
        { step: "So", result: "2.5" },
      ],
      answer: "2.5 m",
    },
    {
      problem: "A cube of ice is 1000 cm³. Its edge?",
      steps: [
        { step: "Cube root", result: "$\\sqrt[3]{1000}$" },
        { step: "So", result: "10" },
      ],
      answer: "10 cm",
    },
  ],
  exit: [
    { prompt: "$\\sqrt{81}$", answer: "9" },
    { prompt: "$\\sqrt{30}$ lies between…", answer: "5 and 6" },
    { prompt: "A square field is 400 m². Its side?", answer: "20 m" },
  ],
};

const recognise: TeachPlan = {
  lesson: "gf-powers/recognise",
  preflight: [
    { prompt: "Work out $2^6$.", answer: "64", reteach: "Keep doubling: 2, 4, 8, 16, 32, 64." },
    { prompt: "Work out $3^4$.", answer: "81", reteach: "3, 9, 27, 81: times 3 each time." },
    {
      prompt: "Work out $5^2$.",
      answer: "25",
      reteach: "Squared means times by itself: $5 \\times 5$.",
    },
  ],
  problem: {
    title: "The tournament",
    context: "A tournament has 81 players. Each round, a third go through: 81, 27, 9, 3, 1.",
    find: "81 as a power of 3.",
    steps: [
      { step: "Go up the powers of 3", result: "3, 9, 27, 81" },
      { step: "Count the steps", result: "4" },
      { step: "That count is the index", result: "$3^4$" },
    ],
    answer: "$3^4$",
  },
  nonExample: {
    text: "80 as a power of 3.",
    why: "Not on the list: 27, then 81. It isn't a power of 3.",
  },
  hinge: {
    prompt: "81 as a power of 3 is…",
    options: [
      { text: "$3^3$", means: "Counted 3 × 3 and 9 × 9 as three 3s." },
      { text: "$3^4$", correct: true, means: "3, 9, 27, 81: four steps." },
      { text: "$9^9$", means: "Read $9 \\times 9$ as $9^9$." },
    ],
  },
  faded: [
    {
      problem: "$2^n = 128$. Find n.",
      steps: [
        { step: "Powers of 2", result: "2, 4, 8, 16, 32, 64, 128" },
        { step: "Count", result: "7" },
      ],
      answer: "7",
    },
    {
      problem: "$4^n = 64$. Find n.",
      steps: [
        { step: "Powers of 4", result: "4, 16, 64" },
        { step: "Count", result: "3" },
      ],
      answer: "3",
    },
    {
      problem: "Write 64 as a power of 2 and of 4.",
      steps: [
        { step: "Powers of 2", result: "$2^6$" },
        { step: "Powers of 4", result: "$4^3$" },
        { step: "Both", result: "$2^6 = 4^3$" },
      ],
      answer: "$2^6$ and $4^3$",
    },
  ],
  youDo: {
    problem: "A sheet is folded in half again and again until it has 32 layers. How many folds?",
    steps: [
      { step: "Go up the powers of 2", result: "2, 4, 8, 16, 32" },
      { step: "Count the steps", result: "5" },
      { step: "That count is the index", result: "$2^5$" },
    ],
    answer: "5 folds",
  },
  change: [
    {
      prompt: "$81 = 3^n$",
      answer: "4",
      vary: (r) => {
        const b = r.int(2, 6);
        const k = r.pick(range(2, 10).filter((n) => b ** n <= 1024));
        return { prompt: `$${ln(b ** k)} = ${b}^n$`, answer: `${k}` };
      },
    },
    {
      prompt: "$81 = 9^n$",
      changed: "Base 9.",
      answer: "2",
      vary: (r) => {
        const b = r.pick([4, 8, 9, 10, 11, 12]);
        const k = r.pick(range(2, 5).filter((n) => b ** n <= 10000));
        return { prompt: `$${ln(b ** k)} = ${b}^n$`, answer: `${k}` };
      },
    },
    {
      prompt: "$27 = 3^n$",
      changed: "27.",
      answer: "3",
      vary: (r) => {
        const b = r.int(2, 6);
        const k = r.pick(range(2, 10).filter((n) => b ** n <= 1024));
        return { prompt: `$${ln(b ** k)} = ${b}^n$`, answer: `${k}` };
      },
    },
    {
      prompt: "$243 = 3^n$",
      changed: "243.",
      answer: "5",
      vary: (r) => {
        const b = r.int(2, 6);
        const k = r.pick(range(3, 10).filter((n) => b ** n <= 1024));
        return { prompt: `$${ln(b ** k)} = ${b}^n$`, answer: `${k}` };
      },
    },
    {
      prompt: "$1 = 3^n$",
      changed: "One.",
      answer: "0",
      vary: (r) => {
        const b = r.int(2, 20);
        return { prompt: `$1 = ${b}^n$`, answer: "0" };
      },
    },
  ],
  unknown: [
    {
      prompt: "Which is a power of 3: 27 or 36?",
      answer: "27",
      vary: (r) => {
        const b = r.int(2, 5);
        const k = r.pick(range(2, 6).filter((n) => b ** n <= 700));
        const p = b ** k;
        const other = p + r.pick([-3, -2, 2, 3, 4, 6, 9]);
        const [one, two] = r.shuffle([p, other]);
        return { prompt: `Which is a power of ${b}: ${one} or ${two}?`, answer: `${p}` };
      },
    },
    {
      prompt: "$1000 = 10^n$",
      answer: "3",
      vary: (r) => {
        const k = r.int(2, 7);
        return { prompt: `$${ln(10 ** k)} = 10^n$`, answer: `${k}` };
      },
    },
    {
      prompt: "$125 = 5^n$",
      answer: "3",
      vary: (r) => {
        const b = r.int(2, 6);
        const k = r.pick(range(2, 10).filter((n) => b ** n <= 1024));
        return { prompt: `$${ln(b ** k)} = ${b}^n$`, answer: `${k}` };
      },
    },
    {
      prompt: "Which is a power of 2 and a square: 32 or 64?",
      answer: "64",
      vary: (r) => {
        const [e, o] = [r.pick([2, 4, 6, 8, 10]), r.pick([3, 5, 7, 9])];
        const [one, two] = r.bool() ? [2 ** e, 2 ** o] : [2 ** o, 2 ** e];
        return {
          prompt: `Which is a power of 2 and a square: ${tn(one)} or ${tn(two)}?`,
          answer: tn(2 ** e),
        };
      },
    },
  ],
  contexts: [
    {
      problem: "A knockout has 64 teams. How many rounds to a winner?",
      steps: [
        { step: "Halve each round", result: "$2^n = 64$" },
        { step: "Count", result: "6" },
      ],
      answer: "6 rounds",
    },
    {
      problem: "A memory card holds 256 GB. As a power of 2?",
      steps: [
        { step: "Powers of 2", result: "…, 128, 256" },
        { step: "Count", result: "$2^8$" },
      ],
      answer: "$2^8$",
    },
  ],
  exit: [
    { prompt: "$2^n = 128$", answer: "7" },
    { prompt: "$4^n = 64$", answer: "3" },
    { prompt: "A cell splits in 2 each hour. When are there 16?", answer: "After 4 hours" },
  ],
};

const withRoots: TeachPlan = {
  lesson: "gf-powers/with-roots",
  preflight: [
    { prompt: "$\\sqrt{25}$", answer: "5", reteach: "What squares to 25? $5 \\times 5$." },
    { prompt: "$3^2 + 4^2$", answer: "25", reteach: "Powers first: $9 + 16$." },
    { prompt: "$2^3$", answer: "8", reteach: "Three 2s multiplied: $2 \\times 2 \\times 2$." },
  ],
  problem: {
    title: "The shortcut",
    context:
      "A path cuts across a field, 3 m one way and 4 m the other. Its length is $\\sqrt{3^2 + 4^2}$ m.",
    find: "How long it is.",
    steps: [
      { step: "Under the root: work it all out first", result: "$9 + 16 = 25$" },
      { step: "Then take the root", result: "$\\sqrt{25} = 5$" },
    ],
    answer: "5 m",
  },
  nonExample: {
    text: "$\\sqrt{3^2} + \\sqrt{4^2}$",
    why: "Each root on its own: $3 + 4 = 7$. A different calculation.",
  },
  hinge: {
    prompt: "$\\sqrt{64} + \\sqrt{36}$ is…",
    options: [
      { text: "10", means: "Rooted the total: that's $\\sqrt{100}$." },
      { text: "14", correct: true, means: "$8 + 6$." },
      { text: "100", means: "Added under one root and forgot to root." },
    ],
  },
  faded: [
    {
      problem: "$\\sqrt{6^2 + 8^2}$",
      steps: [
        { step: "Under the root", result: "$36 + 64 = 100$" },
        { step: "Root", result: "10" },
      ],
      answer: "10",
    },
    {
      problem: "$\\sqrt{9} \\times \\sqrt{25}$",
      steps: [
        { step: "Roots", result: "3 and 5" },
        { step: "Multiply", result: "15" },
      ],
      answer: "15",
    },
    {
      problem: "$\\dfrac{\\sqrt{81}}{3} + 2^3$",
      steps: [
        { step: "Root, then ÷", result: "$9 \\div 3 = 3$" },
        { step: "Power", result: "8" },
        { step: "Add", result: "11" },
      ],
      answer: "11",
    },
  ],
  youDo: {
    problem: "A ladder's length is $\\sqrt{5^2 + 12^2}$ m. How long?",
    steps: [
      { step: "Under the root: work it all out first", result: "$25 + 144 = 169$" },
      { step: "Then take the root", result: "$\\sqrt{169} = 13$" },
    ],
    answer: "13 m",
  },
  change: [
    {
      prompt: "$\\sqrt{49} + \\sqrt{1}$",
      answer: "8",
      vary: (r) => {
        const [a, b] = [r.int(1, 12), r.int(1, 12)];
        return { prompt: `$\\sqrt{${a * a}} + \\sqrt{${b * b}}$`, answer: `${a + b}` };
      },
    },
    {
      prompt: "$\\sqrt{49 + 51}$",
      changed: "One root.",
      answer: "10",
      vary: (r) => {
        const c = r.int(3, 15);
        const a = r.int(1, c * c - 1);
        return { prompt: `$\\sqrt{${a} + ${c * c - a}}$`, answer: `${c}` };
      },
    },
    {
      prompt: "$\\sqrt{49} - \\sqrt{9}$",
      changed: "Minus.",
      answer: "4",
      vary: (r) => {
        const [b, a] = draw(r, range(1, 12), 2, (x, y) => x < y);
        return { prompt: `$\\sqrt{${a * a}} - \\sqrt{${b * b}}$`, answer: `${a - b}` };
      },
    },
    {
      prompt: "$\\sqrt{49} \\times 2^2$",
      changed: "A power.",
      answer: "28",
      vary: (r) => {
        const [a, b] = [r.int(2, 12), r.int(2, 5)];
        return { prompt: `$\\sqrt{${a * a}} \\times ${b}^2$`, answer: `${a * b * b}` };
      },
    },
    {
      prompt: "$\\sqrt{49 \\times 4}$",
      changed: "Under one root.",
      answer: "14",
      vary: (r) => {
        const [a, b] = [r.int(2, 10), r.int(2, 10)];
        return { prompt: `$\\sqrt{${a * a} \\times ${b * b}}$`, answer: `${a * b}` };
      },
    },
  ],
  unknown: [
    {
      prompt: "$\\sqrt{50 - 1}$",
      answer: "7",
      vary: (r) => {
        const [c, d] = [r.int(2, 12), r.int(1, 20)];
        return { prompt: `$\\sqrt{${c * c + d} - ${d}}$`, answer: `${c}` };
      },
    },
    {
      prompt: "$\\sqrt{\\square + 9} = 5$. Find □.",
      answer: "16",
      vary: (r) => {
        const c = r.int(3, 12);
        const b = r.int(1, c * c - 1);
        return { prompt: `$\\sqrt{\\square + ${b}} = ${c}$. Find □.`, answer: `${c * c - b}` };
      },
    },
    { prompt: "Is $\\sqrt{a + b} = \\sqrt a + \\sqrt b$?", answer: "No" },
    {
      prompt: "$(\\sqrt{7})^2$",
      answer: "7",
      vary: (r) => {
        const n = r.int(2, 50);
        return { prompt: `$(\\sqrt{${n}})^2$`, answer: `${n}` };
      },
    },
  ],
  contexts: [
    {
      problem: "A TV screen's diagonal is $\\sqrt{80^2 + 60^2}$ cm. How long?",
      steps: [
        { step: "Under the root", result: "$6400 + 3600 = 10\\,000$" },
        { step: "Root", result: "100" },
      ],
      answer: "100 cm",
    },
    {
      problem: "A square patio is $\\sqrt{144}$ m wide. Its perimeter?",
      steps: [
        { step: "Root", result: "12" },
        { step: "× 4", result: "48" },
      ],
      answer: "48 m",
    },
  ],
  exit: [
    { prompt: "$\\sqrt{6^2 + 8^2}$", answer: "10" },
    { prompt: "$\\sqrt{9} \\times \\sqrt{25}$", answer: "15" },
    { prompt: "A ramp is $\\sqrt{8^2 + 15^2}$ m long. How long?", answer: "17 m" },
  ],
};

const indices: TeachPlan = {
  lesson: "gf-powers/indices",
  preflight: [
    {
      prompt: "Work out $2^3$.",
      answer: "8",
      reteach: "Three 2s multiplied: $2 \\times 2 \\times 2$.",
    },
    { prompt: "Half of 1?", answer: "0.5", reteach: "One shared into two equal parts: a half." },
    {
      prompt: "$3^2 \\times 3^4$ as one power?",
      answer: "$3^6$",
      reteach: "Same base, multiplying: add the powers.",
    },
  ],
  problem: {
    title: "Halving the bacteria",
    context:
      "A dish has $2^3 = 8$ cells. Going back in time, each hour halves them: $2^2$, $2^1$, $2^0$, $2^{-1}$.",
    find: "What $2^0$ and $2^{-1}$ mean.",
    steps: [
      { step: "Halve down the list", result: "8, 4, 2, 1, $\\frac12$" },
      { step: "Index 0: the answer is 1", result: "$2^0 = 1$" },
      { step: "Negative index: one over the positive", result: "$2^{-1} = \\frac12$" },
    ],
    answer: "1 and $\\frac12$",
  },
  nonExample: {
    text: "$2^3$",
    why: "A positive index: just multiply. Nothing new.",
  },
  hinge: {
    prompt: "$6^0 \\times 6^2$ is…",
    options: [
      { text: "0", means: "Took $6^0$ as 0." },
      { text: "36", correct: true, means: "$1 \\times 36$." },
      { text: "6", means: "Took $6^0$ as 6." },
    ],
  },
  faded: [
    {
      problem: "$9^0$",
      steps: [
        { step: "Index 0", result: "1" },
        { step: "So", result: "1" },
      ],
      answer: "1",
    },
    {
      problem: "$2^{-3}$",
      steps: [
        { step: "One over", result: "$\\frac{1}{2^3}$" },
        { step: "So", result: "$\\frac18$" },
      ],
      answer: "$\\frac18$",
    },
    {
      problem: "$3^2 \\times 3^{-4}$",
      steps: [
        { step: "Add the powers", result: "$2 + (-4) = -2$" },
        { step: "So", result: "$3^{-2}$" },
        { step: "As a fraction", result: "$\\frac19$" },
      ],
      answer: "$3^{-2} = \\frac19$",
    },
  ],
  youDo: {
    problem: "Write $5^{-2}$ as a fraction.",
    steps: [
      { step: "Negative index: one over the positive power", result: "$\\frac{1}{5^2}$" },
      { step: "Work out", result: "$\\frac{1}{25}$" },
    ],
    answer: "$\\frac{1}{25}$",
  },
  change: [
    {
      prompt: "$6^0 \\times 6^2$",
      answer: "36",
      vary: (r) => {
        const [b, k] = [r.int(2, 10), r.int(2, 3)];
        return { prompt: `$${b}^0 \\times ${b}^${k}$`, answer: tn(b ** k) };
      },
    },
    {
      prompt: "$6^0 + 6^2$",
      changed: "Add.",
      answer: "37",
      vary: (r) => {
        const [b, k] = [r.int(2, 10), r.int(2, 3)];
        return { prompt: `$${b}^0 + ${b}^${k}$`, answer: tn(1 + b ** k) };
      },
    },
    {
      prompt: "$6^{-1} \\times 6^2$",
      changed: "Negative.",
      answer: "6",
      vary: (r) => {
        const [b, m] = [r.int(2, 10), r.int(1, 4)];
        const n = m + r.int(1, 2);
        return { prompt: `$${b}^{-${m}} \\times ${b}^{${n}}$`, answer: tn(b ** (n - m)) };
      },
    },
    {
      prompt: "$6^{-2} \\times 6^2$",
      changed: "Cancel.",
      answer: "1",
      vary: (r) => {
        const [b, k] = [r.int(2, 12), r.int(1, 6)];
        return { prompt: `$${b}^{-${k}} \\times ${b}^{${k}}$`, answer: "1" };
      },
    },
    {
      prompt: "$6^{-2}$",
      changed: "Alone.",
      answer: "$\\frac{1}{36}$",
      vary: (r) => {
        const b = r.int(2, 10);
        const k = r.pick(range(1, 3).filter((n) => b ** n <= 1000));
        return { prompt: `$${b}^{-${k}}$`, answer: `$\\frac{1}{${ln(b ** k)}}$` };
      },
    },
  ],
  unknown: [
    {
      prompt: "$10^{-2}$ as a decimal?",
      answer: "0.01",
      vary: (r) => {
        const k = r.int(1, 6);
        return { prompt: `$10^{-${k}}$ as a decimal?`, answer: tn(10 ** -k) };
      },
    },
    {
      prompt: "$2^\\square = \\frac14$. Find □.",
      answer: "−2",
      vary: (r) => {
        const b = r.int(2, 5);
        const k = r.pick(range(1, 5).filter((n) => b ** n <= 625));
        return { prompt: `$${b}^\\square = \\frac{1}{${b ** k}}$. Find □.`, answer: tn(-k) };
      },
    },
    {
      prompt: "$1000^0$?",
      answer: "1",
      vary: (r) => {
        const n = r.pick([2, 7, 15, 99, 250, 1000, 5000, 1000000]);
        return { prompt: `$${ln(n)}^0$?`, answer: "1" };
      },
    },
    {
      prompt: "$x^5 \\div x^5$?",
      answer: "$x^0 = 1$",
      vary: (r) => {
        const [v, n] = [r.pick(VARS), r.int(2, 12)];
        return { prompt: `$${v}^{${n}} \\div ${v}^{${n}}$?`, answer: `$${v}^0 = 1$` };
      },
    },
  ],
  contexts: [
    {
      problem: "A bacterium is $10^{-3}$ mm long. As a decimal?",
      steps: [
        { step: "One over", result: "$\\frac{1}{1000}$" },
        { step: "So", result: "0.001" },
      ],
      answer: "0.001 mm",
    },
    {
      problem: "Cells double each hour. Now ($2^0$ hours) there are 24. How many an hour ago?",
      steps: [
        { step: "Going back an hour", result: "halve" },
        { step: "So", result: "12" },
      ],
      answer: "12",
    },
  ],
  exit: [
    { prompt: "$9^0$", answer: "1" },
    { prompt: "$2^{-3}$", answer: "$\\frac18$" },
    { prompt: "A grain of sand is $10^{-1}$ mm. As a decimal?", answer: "0.1 mm" },
  ],
};

const exactFractions: TeachPlan = {
  lesson: "gf-powers/exact-fractions",
  preflight: [
    {
      prompt: "$\\frac13$ as a decimal?",
      answer: "0.333…",
      reteach: "$1 \\div 3$: the 3s go on for ever.",
    },
    {
      prompt: "A common denominator for $\\frac23$ and $\\frac15$?",
      answer: "15",
      reteach: "The lowest number both 3 and 5 go into.",
    },
    {
      prompt: "Simplify $\\frac{6}{24}$.",
      answer: "$\\frac14$",
      reteach: "Divide top and bottom by 6.",
    },
  ],
  problem: {
    title: "The pizza",
    context:
      "Ali eats $\\frac23$ of a pizza and Ben eats $\\frac15$. A calculator shows 0.8666666…",
    find: "How much they ate, exactly.",
    steps: [
      { step: "Add: use a common denominator", result: "$\\frac{10}{15} + \\frac{3}{15}$" },
      { step: "Add the tops", result: "$\\frac{13}{15}$" },
      { step: "Simplify; don't change to a decimal", result: "$\\frac{13}{15}$" },
    ],
    answer: "$\\frac{13}{15}$",
  },
  nonExample: {
    text: "$\\frac12 + \\frac14$",
    why: "The decimal, 0.75, is exact too: no recurring digits to lose.",
  },
  hinge: {
    prompt: "$\\frac34 + \\frac16$ exactly is…",
    options: [
      { text: "0.92", means: "Rounded: not exact." },
      { text: "$\\frac{11}{12}$", correct: true, means: "$\\frac{9}{12} + \\frac{2}{12}$." },
      { text: "$\\frac{4}{10}$", means: "Added tops and bottoms." },
    ],
  },
  faded: [
    {
      problem: "$\\frac14 + \\frac13$",
      steps: [
        { step: "Common denominator", result: "$\\frac{3}{12} + \\frac{4}{12}$" },
        { step: "Add", result: "$\\frac{7}{12}$" },
      ],
      answer: "$\\frac{7}{12}$",
    },
    {
      problem: "$\\frac56 \\times \\frac{3}{10}$",
      steps: [
        { step: "Multiply", result: "$\\frac{15}{60}$" },
        { step: "Simplify", result: "$\\frac14$" },
      ],
      answer: "$\\frac14$",
    },
    {
      problem: "$\\frac23 - \\frac19$",
      steps: [
        { step: "Common denominator", result: "$\\frac69 - \\frac19$" },
        { step: "Subtract", result: "$\\frac59$" },
        { step: "Simplest?", result: "yes" },
      ],
      answer: "$\\frac59$",
    },
  ],
  youDo: {
    problem: "A jug is $\\frac37$ full. $\\frac13$ more is added. How full is it, exactly?",
    steps: [
      { step: "Add: use a common denominator", result: "$\\frac{9}{21} + \\frac{7}{21}$" },
      { step: "Add the tops", result: "$\\frac{16}{21}$" },
      { step: "Simplify", result: "$\\frac{16}{21}$" },
    ],
    answer: "$\\frac{16}{21}$",
  },
  change: [
    {
      prompt: "$\\frac12 + \\frac17$",
      answer: "$\\frac{9}{14}$",
      vary: (r) => {
        const [b, d] = draw(r, range(2, 9), 2);
        const [a, c] = [r.int(1, b - 1), r.int(1, d - 1)];
        if (hcfOf(a, b) !== 1 || hcfOf(c, d) !== 1) reject();
        return { prompt: `$${fr(a, b)} + ${fr(c, d)}$`, answer: `$${fr(a * d + c * b, b * d)}$` };
      },
    },
    {
      prompt: "$\\frac12 - \\frac17$",
      changed: "Minus.",
      answer: "$\\frac{5}{14}$",
      vary: (r) => {
        const [b, d] = draw(r, range(2, 9), 2);
        const [a, c] = [r.int(1, b - 1), r.int(1, d - 1)];
        if (hcfOf(a, b) !== 1 || hcfOf(c, d) !== 1 || a * d <= c * b) reject();
        return { prompt: `$${fr(a, b)} - ${fr(c, d)}$`, answer: `$${fr(a * d - c * b, b * d)}$` };
      },
    },
    {
      prompt: "$\\frac12 \\times \\frac17$",
      changed: "Times.",
      answer: "$\\frac{1}{14}$",
      vary: (r) => {
        const [b, d] = draw(r, range(2, 9), 2);
        const [a, c] = [r.int(1, b - 1), r.int(1, d - 1)];
        if (hcfOf(a, b) !== 1 || hcfOf(c, d) !== 1) reject();
        return { prompt: `$${fr(a, b)} \\times ${fr(c, d)}$`, answer: `$${fr(a * c, b * d)}$` };
      },
    },
    {
      prompt: "$\\frac12 \\div \\frac17$",
      changed: "Divide.",
      answer: "$\\frac72$",
      vary: (r) => {
        const [b, d] = draw(r, range(2, 9), 2);
        const [a, c] = [r.int(1, b - 1), r.int(1, d - 1)];
        if (hcfOf(a, b) !== 1 || hcfOf(c, d) !== 1) reject();
        return { prompt: `$${fr(a, b)} \\div ${fr(c, d)}$`, answer: `$${fr(a * d, b * c)}$` };
      },
    },
    {
      prompt: "$\\frac12 + \\frac12$",
      changed: "Same.",
      answer: "1",
      vary: (r) => {
        const b = r.int(2, 12);
        const a = r.int(1, b - 1);
        return { prompt: `$${fr(a, b)} + ${fr(b - a, b)}$`, answer: "1" };
      },
    },
  ],
  unknown: [
    { prompt: "An exact answer is…", answer: "Not rounded" },
    {
      prompt: "$\\frac13 + \\square = \\frac12$. Find □.",
      answer: "$\\frac16$",
      vary: (r) => {
        const [b, d] = draw(r, range(2, 9), 2);
        const [a, c] = [r.int(1, b - 1), r.int(1, d - 1)];
        if (hcfOf(a, b) !== 1 || hcfOf(c, d) !== 1 || a * d >= c * b) reject();
        return {
          prompt: `$${fr(a, b)} + \\square = ${fr(c, d)}$. Find □.`,
          answer: `$${fr(c * b - a * d, b * d)}$`,
        };
      },
    },
    {
      prompt: "$\\frac{2}{3} \\times \\square = \\frac{8}{15}$. Find □.",
      answer: "$\\frac45$",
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
      prompt: "Is 0.333 exactly $\\frac13$?",
      answer: "No",
      vary: (r) => {
        const [n, d, show] = r.pick([
          [1, 3, "0.333"],
          [2, 3, "0.667"],
          [1, 6, "0.167"],
          [1, 7, "0.143"],
          [1, 9, "0.111"],
          [1, 4, "0.25"],
          [3, 8, "0.375"],
          [2, 5, "0.4"],
          [1, 8, "0.125"],
        ] as const);
        return {
          prompt: `Is ${show} exactly $${fr(n, d)}$?`,
          answer: Math.abs(Number(show) - n / d) < 1e-9 ? "Yes" : "No",
        };
      },
    },
  ],
  contexts: [
    {
      problem:
        "A recipe uses $\\frac23$ cup of milk and $\\frac14$ cup of cream. Liquid in all, exactly?",
      steps: [
        { step: "Common denominator", result: "$\\frac{8}{12} + \\frac{3}{12}$" },
        { step: "Add", result: "$\\frac{11}{12}$" },
      ],
      answer: "$\\frac{11}{12}$ cup",
    },
    {
      problem:
        "$\\frac13$ of a class walk; $\\frac25$ of those walk with a friend. What fraction of the class?",
      steps: [
        { step: "Of: multiply", result: "$\\frac25 \\times \\frac13$" },
        { step: "So", result: "$\\frac{2}{15}$" },
      ],
      answer: "$\\frac{2}{15}$",
    },
  ],
  exit: [
    { prompt: "$\\frac14 + \\frac13$", answer: "$\\frac{7}{12}$" },
    { prompt: "$\\frac56 \\times \\frac{3}{10}$", answer: "$\\frac14$" },
    {
      prompt: "A tank is $\\frac16$ full; $\\frac23$ more is added. How full, exactly?",
      answer: "$\\frac56$",
    },
  ],
};

const exactPi: TeachPlan = {
  lesson: "gf-powers/exact-pi",
  preflight: [
    {
      prompt: "Work out $5^2$.",
      answer: "25",
      reteach: "Squared means times by itself: $5 \\times 5$.",
    },
    { prompt: "Work out $2 \\times 7$.", answer: "14", reteach: "Two sevens: $7 + 7 = 14$." },
    {
      prompt: "The radius of a circle with diameter 10?",
      answer: "5",
      reteach: "The radius is half the diameter.",
    },
  ],
  problem: {
    title: "The coaster",
    context: "A round coaster has a radius of 5 cm. A calculator says its area is 78.5398… cm².",
    find: "Its area exactly, in terms of π.",
    steps: [
      { step: "Write the formula", result: "$A = \\pi r^2$" },
      { step: "Put the numbers in, keeping π", result: "$\\pi \\times 5^2$" },
      { step: "Numbers first, then π", result: "$25\\pi$" },
    ],
    answer: "$25\\pi$ cm²",
  },
  nonExample: {
    text: "“Give the area to 1 d.p.”",
    why: "That asks for a rounded answer: 78.5 cm². Keep π only when asked for exact.",
  },
  hinge: {
    prompt: "Diameter 10. The area in terms of π is…",
    options: [
      { text: "$100\\pi$", means: "Used the diameter as r." },
      { text: "$25\\pi$", correct: true, means: "$r = 5$." },
      { text: "$10\\pi$", means: "That's the circumference." },
    ],
  },
  faded: [
    {
      problem: "Area, radius 4, in terms of π.",
      steps: [
        { step: "Formula", result: "$\\pi \\times 4^2$" },
        { step: "So", result: "$16\\pi$" },
      ],
      answer: "$16\\pi$",
    },
    {
      problem: "Circumference, diameter 12, in terms of π.",
      steps: [
        { step: "Formula", result: "$C = \\pi d$" },
        { step: "So", result: "$12\\pi$" },
      ],
      answer: "$12\\pi$",
    },
    {
      problem: "$7\\pi - 2\\pi$",
      steps: [
        { step: "Like terms", result: "both in π" },
        { step: "Subtract", result: "$5\\pi$" },
        { step: "So", result: "$5\\pi$" },
      ],
      answer: "$5\\pi$",
    },
  ],
  youDo: {
    problem: "A round table has diameter 6 m. Its area, in terms of π?",
    steps: [
      { step: "Write the formula", result: "$A = \\pi r^2$, $r = 3$" },
      { step: "Put the numbers in, keeping π", result: "$\\pi \\times 3^2$" },
      { step: "Numbers first, then π", result: "$9\\pi$" },
    ],
    answer: "$9\\pi$ m²",
  },
  change: [
    {
      prompt: "Area, diameter 6?",
      answer: "$9\\pi$",
      vary: (r) => {
        const d = 2 * r.int(1, 10);
        return { prompt: `Area, diameter ${d}?`, answer: `$${(d / 2) ** 2}\\pi$` };
      },
    },
    {
      prompt: "Area, diameter 14?",
      changed: "Bigger.",
      answer: "$49\\pi$",
      vary: (r) => {
        const d = 2 * r.int(1, 10);
        return { prompt: `Area, diameter ${d}?`, answer: `$${(d / 2) ** 2}\\pi$` };
      },
    },
    {
      prompt: "Circumference, diameter 14?",
      changed: "Round the edge.",
      answer: "$14\\pi$",
      vary: (r) => {
        const d = r.int(2, 30);
        return { prompt: `Circumference, diameter ${d}?`, answer: `$${d}\\pi$` };
      },
    },
    {
      prompt: "Semicircle area, diameter 14?",
      changed: "Half.",
      answer: "$24.5\\pi$",
      vary: (r) => {
        const d = 2 * r.int(1, 10);
        return {
          prompt: `Semicircle area, diameter ${d}?`,
          answer: `$${ln((d / 2) ** 2 / 2)}\\pi$`,
        };
      },
    },
    {
      prompt: "$5\\pi + 3\\pi - 2\\pi$",
      changed: "Collect.",
      answer: "$6\\pi$",
      vary: (r) => {
        const [a, b, c] = [r.int(2, 12), r.int(2, 12), r.int(1, 9)];
        const k = a + b - c;
        if (k <= 1) reject();
        return { prompt: `$${a}\\pi + ${b}\\pi - ${c === 1 ? "" : c}\\pi$`, answer: `$${k}\\pi$` };
      },
    },
  ],
  unknown: [
    {
      prompt: "Area $36\\pi$. Radius?",
      answer: "6",
      vary: (r) => {
        const a = r.int(2, 15);
        return { prompt: `Area $${a * a}\\pi$. Radius?`, answer: `${a}` };
      },
    },
    {
      prompt: "Circumference $20\\pi$. Diameter?",
      answer: "20",
      vary: (r) => {
        const d = r.int(2, 30);
        return { prompt: `Circumference $${d}\\pi$. Diameter?`, answer: `${d}` };
      },
    },
    { prompt: "Is $25\\pi$ exact?", answer: "Yes" },
    {
      prompt: "$\\pi r^2 = 49\\pi$. r?",
      answer: "7",
      vary: (r) => {
        const a = r.int(2, 15);
        return { prompt: `$\\pi r^2 = ${a * a}\\pi$. r?`, answer: `${a}` };
      },
    },
  ],
  contexts: [
    {
      problem: "A round pond has radius 3 m. Its edge length, in terms of π?",
      steps: [
        { step: "$C = 2\\pi r$", result: "$2 \\times 3 \\times \\pi$" },
        { step: "So", result: "$6\\pi$" },
      ],
      answer: "$6\\pi$ m",
    },
    {
      problem: "A clock face has radius 10 cm. Its area, in terms of π?",
      steps: [
        { step: "$\\pi r^2$", result: "$\\pi \\times 100$" },
        { step: "So", result: "$100\\pi$" },
      ],
      answer: "$100\\pi$ cm²",
    },
  ],
  exit: [
    { prompt: "Area, radius 4, in terms of π", answer: "$16\\pi$" },
    { prompt: "$7\\pi - 2\\pi$", answer: "$5\\pi$" },
    {
      prompt: "A wheel has diameter 50 cm. Its circumference, in terms of π?",
      answer: "$50\\pi$ cm",
    },
  ],
};

export const gfPowersPlans: TeachPlan[] = [
  powers,
  roots,
  recognise,
  withRoots,
  indices,
  exactFractions,
  exactPi,
];
