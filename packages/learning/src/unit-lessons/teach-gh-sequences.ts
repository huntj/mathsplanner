// Teacher plans for GCSE Higher, Sequences and growth: geometric sequences, the nth term of a
// quadratic sequence and iterative processes. Each opens with the pupil lesson's real-world
// problem.
import type { TeachPlan } from "./teach-plan.ts";
import { tn, fr, range, reject, poly, ordinal, gbp } from "./vary.ts";

const geometric: TeachPlan = {
  lesson: "gh-sequences/geometric",
  preflight: [
    {
      prompt: "Next term of 3, 6, 12, 24?",
      answer: "48",
      reteach: "Each term is double the one before.",
    },
    {
      prompt: "$\\sqrt2 \\times \\sqrt2$",
      answer: "2",
      reteach: "A root times itself gives the number back.",
    },
    {
      prompt: "$2 \\times \\sqrt2 \\times \\sqrt2$",
      answer: "4",
      reteach: "$\\sqrt2 \\times \\sqrt2 = 2$, then × 2.",
    },
  ],
  problem: {
    title: "Paper sizes",
    context: "Paper sizes grow by $\\sqrt2$ each step: $\\sqrt2$, 2, $2\\sqrt2$, 4, …",
    find: "The next two terms.",
    steps: [
      { step: "The ratio r", result: "$\\sqrt2$" },
      { step: "Check it's the same each time", result: "✓" },
      { step: "Multiply on", result: "$4\\sqrt2$, then 8" },
    ],
    answer: "$4\\sqrt2$ and 8",
  },
  nonExample: {
    text: "3, 7, 11, 15, …",
    why: "The same difference, 4: arithmetic, not geometric.",
  },
  hinge: {
    prompt: "a = 5, r = 2. The 5th term is…",
    options: [
      { text: "160", means: "Used power n, not n − 1." },
      { text: "80", correct: true, means: "$5 \\times 2^4$." },
      { text: "50", means: "Multiplied by 10." },
    ],
  },
  faded: [
    {
      problem: "The ratio of 5, 15, 45.",
      steps: [
        { step: "Divide", result: "$15 \\div 5$" },
        { step: "So", result: "3" },
      ],
      answer: "3",
    },
    {
      problem: "18, 6, 2, … next?",
      steps: [
        { step: "Ratio", result: "$\\frac13$" },
        { step: "Next", result: "$\\frac23$" },
      ],
      answer: "$\\frac23$",
    },
    {
      problem: "The 10th term of $\\sqrt2, 2, 2\\sqrt2, \\ldots$",
      steps: [
        { step: "$ar^{n-1}$", result: "$\\sqrt2 \\times (\\sqrt2)^9$" },
        { step: "Combine", result: "$(\\sqrt2)^{10}$" },
        { step: "So", result: "32" },
      ],
      answer: "32",
    },
  ],
  youDo: {
    problem: "A bouncing ball rises 3, 1.8, 1.08 m… The next bounce, and the nth term?",
    steps: [
      { step: "The ratio r", result: "0.6" },
      { step: "Check it's the same each time", result: "✓" },
      { step: "Multiply on; $ar^{n-1}$", result: "0.648 m; $3 \\times 0.6^{n-1}$" },
    ],
    answer: "0.648 m; $3 \\times 0.6^{n-1}$",
  },
  change: [
    {
      prompt: "2, 6, 18, … next?",
      answer: "54",
      vary: (r) => {
        const [a, k] = [r.int(1, 5), r.int(2, 5)];
        return { prompt: `${a}, ${a * k}, ${a * k * k}, … next?`, answer: tn(a * k ** 3) };
      },
    },
    {
      prompt: "2, −6, 18, …?",
      changed: "Negative r.",
      answer: "−54",
      vary: (r) => {
        const [a, k] = [r.int(1, 5), r.int(2, 5)];
        return { prompt: `${a}, ${tn(-a * k)}, ${a * k * k}, … next?`, answer: tn(-a * k ** 3) };
      },
    },
    {
      prompt: "18, 6, 2, …?",
      changed: "Shrinking.",
      answer: "$\\frac23$",
      vary: (r) => {
        const [a, k] = [r.int(1, 5), r.int(2, 4)];
        if (a % k === 0) reject();
        return { prompt: `${a * k * k}, ${a * k}, ${a}, … next?`, answer: `$${fr(a, k)}$` };
      },
    },
    {
      prompt: "2, $2\\sqrt2$, 4, …?",
      changed: "√2.",
      answer: "$4\\sqrt2$",
      vary: (r) => {
        const [a, n] = [r.int(1, 5), r.pick([2, 3, 5])];
        return {
          prompt: `${a}, $${a === 1 ? "" : a}\\sqrt{${n}}$, ${a * n}, … next?`,
          answer: `$${a * n}\\sqrt{${n}}$`,
        };
      },
    },
    {
      prompt: "2, 2, 2, …?",
      changed: "r = 1.",
      answer: "2",
      vary: (r) => {
        const a = r.int(3, 12);
        return { prompt: `${a}, ${a}, ${a}, … next?`, answer: `${a}` };
      },
    },
  ],
  unknown: [
    { prompt: "nth term of a geometric sequence:", answer: "$ar^{n-1}$" },
    {
      prompt: "Next in 2, 3, 5, 8, 13:",
      answer: "21",
      vary: (r) => {
        const [a, b] = [r.int(1, 9), r.int(1, 9)];
        return {
          prompt: `Next in ${[a, b, a + b, a + 2 * b, 2 * a + 3 * b].join(", ")}:`,
          answer: `${3 * a + 5 * b}`,
        };
      },
    },
    {
      prompt: "3, □, 12 geometric (positive). □?",
      answer: "6",
      vary: (r) => {
        const [a, k] = [r.int(1, 6), r.int(2, 5)];
        return { prompt: `${a}, □, ${a * k * k} geometric (positive). □?`, answer: `${a * k}` };
      },
    },
    { prompt: "r between 0 and 1 means…", answer: "The terms shrink" },
  ],
  contexts: [
    {
      problem: "Bacteria double every hour from 50. After 5 hours?",
      steps: [
        { step: "$50 \\times 2^5$", result: "1600" },
        { step: "So", result: "1600" },
      ],
      answer: "1600",
    },
    {
      problem: "A car loses 20% a year from £10 000. The value in year 3 (the 3rd term)?",
      steps: [
        { step: "$10\\,000 \\times 0.8^2$", result: "6400" },
        { step: "So", result: "£6400" },
      ],
      answer: "£6400",
    },
  ],
  exit: [
    { prompt: "Ratio of 5, 15, 45?", answer: "3" },
    { prompt: "nth term of a geometric sequence:", answer: "$ar^{n-1}$" },
    { prompt: "A rumour triples daily from 4 people. Day 4 (4th term)?", answer: "108" },
  ],
};

const quadraticNth: TeachPlan = {
  lesson: "gh-sequences/quadratic-nth",
  preflight: [
    {
      prompt: "The nth term of 3, 7, 11, 15?",
      answer: "$4n - 1$",
      reteach: "Difference 4: 4n, then 1 less.",
    },
    { prompt: "$2n^2$ when n = 3?", answer: "18", reteach: "Square first: 9, then × 2." },
    {
      prompt: "Second differences of 4, 11, 22, 37?",
      answer: "4",
      reteach: "First: 7, 11, 15. Then 4, 4.",
    },
  ],
  problem: {
    title: "Growing tiles",
    context: "A tile pattern grows 4, 11, 22, 37, 56, …",
    find: "The tiles in pattern 6.",
    steps: [
      { step: "Second difference ÷ 2", result: "$2n^2$" },
      { step: "Take away $2n^2$", result: "2, 3, 4, 5, 6: $n + 1$" },
      { step: "nth term", result: "$2n^2 + n + 1$: 79" },
    ],
    answer: "79",
  },
  nonExample: {
    text: "5, 8, 11, 14",
    why: "First differences are equal: linear, $3n + 2$.",
  },
  hinge: {
    prompt: "3, 9, 19, 33: after taking $2n^2$, you get 1, 1, 1, 1. The nth term is…",
    options: [
      { text: "$2n^2 - 1$", means: "The leftover is +1." },
      { text: "$2n^2 + 1$", correct: true, means: "Add the 1 back." },
      { text: "$n^2 + 1$", means: "Halve the second difference: 4 ÷ 2 = 2." },
    ],
  },
  faded: [
    {
      problem: "Second difference 6: the $n^2$ term?",
      steps: [
        { step: "Halve", result: "3" },
        { step: "So", result: "$3n^2$" },
      ],
      answer: "$3n^2$",
    },
    {
      problem: "nth term of 2, 5, 10, 17.",
      steps: [
        { step: "Second diff 2", result: "$n^2$" },
        { step: "Leftover", result: "1: $n^2 + 1$" },
      ],
      answer: "$n^2 + 1$",
    },
    {
      problem: "nth term of 2, 6, 12, 20.",
      steps: [
        { step: "Second diff 2", result: "$n^2$" },
        { step: "Leftover", result: "1, 2, 3, 4: n" },
        { step: "So", result: "$n^2 + n$" },
      ],
      answer: "$n^2 + n$",
    },
  ],
  youDo: {
    problem: "Seats in rows: 5, 12, 23, 38, … Find the nth term.",
    steps: [
      { step: "Second difference ÷ 2", result: "4 ÷ 2: $2n^2$" },
      { step: "Take away $2n^2$", result: "3, 4, 5, 6: $n + 2$" },
      { step: "nth term", result: "$2n^2 + n + 2$" },
    ],
    answer: "$2n^2 + n + 2$",
  },
  change: [
    {
      prompt: "3, 9, 19, 33",
      answer: "$2n^2 + 1$",
      vary: (r) => {
        const [a, c] = [r.int(2, 4), r.int(-5, 5)];
        return {
          prompt: range(1, 4)
            .map((n) => tn(a * n * n + c))
            .join(", "),
          answer: `$${poly([a, "n^2"], [c, ""])}$`,
        };
      },
    },
    {
      prompt: "2, 5, 10, 17",
      changed: "Diff 2.",
      answer: "$n^2 + 1$",
      vary: (r) => {
        const c = r.int(1, 9);
        return {
          prompt: range(1, 4)
            .map((n) => tn(n * n + c))
            .join(", "),
          answer: `$n^2 + ${c}$`,
        };
      },
    },
    {
      prompt: "3, 6, 11, 18",
      changed: "Plus 2.",
      answer: "$n^2 + 2$",
      vary: (r) => {
        const [b, c] = [r.pick([-3, -2, -1, 1, 2, 3]), r.pick([-4, -3, -2, -1, 1, 2, 3, 4])];
        return {
          prompt: range(1, 4)
            .map((n) => tn(n * n + b * n + c))
            .join(", "),
          answer: `$${poly([1, "n^2"], [b, "n"], [c, ""])}$`,
        };
      },
    },
    {
      prompt: "2, 6, 12, 20",
      changed: "Plus n.",
      answer: "$n^2 + n$",
      vary: (r) => {
        const b = r.pick([-3, -2, -1, 2, 3, 4, 5]);
        return {
          prompt: range(1, 4)
            .map((n) => tn(n * n + b * n))
            .join(", "),
          answer: `$${poly([1, "n^2"], [b, "n"])}$`,
        };
      },
    },
    {
      prompt: "0, 3, 8, 15",
      changed: "Minus 1.",
      answer: "$n^2 - 1$",
      vary: (r) => {
        const c = r.int(2, 9);
        return {
          prompt: range(1, 4)
            .map((n) => tn(n * n - c))
            .join(", "),
          answer: `$n^2 - ${c}$`,
        };
      },
    },
  ],
  unknown: [
    { prompt: "A sequence is quadratic if…", answer: "Second differences are constant" },
    {
      prompt: "$n^2 + 3n$: the 10th term?",
      answer: "130",
      vary: (r) => {
        const [b, k] = [r.int(1, 9), r.int(5, 20)];
        return {
          prompt: `$${poly([1, "n^2"], [b, "n"])}$: the ${ordinal(k)} term?`,
          answer: `${k * k + b * k}`,
        };
      },
    },
    {
      prompt: "Is 50 a term of $n^2 + 1$?",
      answer: "Yes: n = 7",
      vary: (r) => {
        const [c, k] = [r.int(1, 9), r.int(4, 12)];
        return { prompt: `Is ${k * k + c} a term of $n^2 + ${c}$?`, answer: `Yes: n = ${k}` };
      },
    },
    {
      prompt: "$an^2$: second difference 10. a?",
      answer: "5",
      vary: (r) => {
        const a = r.int(2, 9);
        return { prompt: `$an^2$: second difference ${2 * a}. a?`, answer: `${a}` };
      },
    },
  ],
  contexts: [
    {
      problem: "Handshakes: 0, 1, 3, 6, 10 for 1–5 people. The nth term?",
      steps: [
        { step: "Second diff 1", result: "$\\frac12 n^2$" },
        { step: "Leftover", result: "$-\\frac12 n$" },
      ],
      answer: "$\\frac12 n^2 - \\frac12 n$",
    },
    {
      problem: "Squares in an n by n grid of dots… 1, 4, 9, 16. Pattern 20?",
      steps: [
        { step: "nth term", result: "$n^2$" },
        { step: "n = 20", result: "400" },
      ],
      answer: "400",
    },
  ],
  exit: [
    { prompt: "Second difference 6: the $n^2$ term?", answer: "$3n^2$" },
    { prompt: "nth term of 2, 5, 10, 17?", answer: "$n^2 + 1$" },
    { prompt: "Patterns use 3, 8, 15, 24 tiles. The nth term?", answer: "$n^2 + 2n$" },
  ],
};

const iterativeProcesses: TeachPlan = {
  lesson: "gh-sequences/iterative-processes",
  preflight: [
    { prompt: "3% interest on £2000?", answer: "£60", reteach: "1% is £20; three lots is £60." },
    {
      prompt: "$2000 \\times 1.03 - 100$",
      answer: "1960",
      reteach: "Add 3%, then take 100: $2060 - 100$.",
    },
    {
      prompt: "$1.03 \\times 1960$",
      answer: "2018.80",
      reteach: "$1960 + 58.80$: 3% of 1960 added.",
    },
  ],
  problem: {
    title: "Saving and spending",
    context: "Kai has £2000 earning 3% a year. After each year's interest, he takes out £100.",
    find: "How much is left after 3 years.",
    steps: [
      { step: "Start", result: "$u_0 = 2000$" },
      { step: "Apply the rule", result: "$u_{n+1} = 1.03u_n - 100$" },
      { step: "Repeat with the newest", result: "1960, 1918.80, 1876.36" },
    ],
    answer: "£1876.36",
  },
  nonExample: {
    text: "Simple interest: £60 each year, the same.",
    why: "Each year doesn't depend on the last balance.",
  },
  hinge: {
    prompt: "Kai's second year: $u_2 =$…",
    options: [
      { text: "1960", means: "Used 2000 again, not the new value." },
      { text: "1918.80", correct: true, means: "$1.03 \\times 1960 - 100$." },
      { text: "1860", means: "Took off 100 without interest." },
    ],
  },
  faded: [
    {
      problem: "$u_{n+1} = 3u_n$, $u_1 = 2$. $u_3$?",
      steps: [
        { step: "$u_2$", result: "6" },
        { step: "$u_3$", result: "18" },
      ],
      answer: "18",
    },
    {
      problem: "$u_{n+1} = 0.5u_n + 4$, $u_1 = 10$. $u_2$?",
      steps: [
        { step: "Half of 10", result: "5" },
        { step: "+ 4", result: "9" },
      ],
      answer: "9",
    },
    {
      problem: "$u_{n+1} = 1.03u_n - 100$. What balance stays level?",
      steps: [
        { step: "Level: $u = 1.03u - 100$", result: "$0.03u = 100$" },
        { step: "Solve", result: "3333.33" },
        { step: "So", result: "about £3333" },
      ],
      answer: "About £3333",
    },
  ],
  youDo: {
    problem:
      "A pond has 500 fish. Each year the number grows 10%, then 40 are caught. After 2 years?",
    steps: [
      { step: "Start", result: "$u_0 = 500$" },
      { step: "Apply the rule", result: "$u_1 = 1.1 \\times 500 - 40 = 510$" },
      { step: "Repeat with the newest", result: "$u_2 = 1.1 \\times 510 - 40 = 521$" },
    ],
    answer: "521",
  },
  change: [
    {
      prompt: "From $u_1 = 1960$, $u_2$?",
      answer: "£1918.80",
      vary: (r) => {
        const u = 10 * r.int(100, 500);
        return { prompt: `From $u_1 = ${u}$, $u_2$?`, answer: gbp(103 * u - 10000) };
      },
    },
    {
      prompt: "From $u_0 = 3000$, $u_1$?",
      changed: "£3000.",
      answer: "£2990",
      vary: (r) => {
        const u = 100 * r.int(10, 50);
        return { prompt: `From $u_0 = ${u}$, $u_1$?`, answer: gbp(103 * u - 10000) };
      },
    },
    { prompt: "From $u_0 = 4000$, $u_1$?", changed: "£4000.", answer: "£4020" },
    { prompt: "Balance that stays level?", changed: "Steady.", answer: "About £3333" },
    { prompt: "From $u_0 = 1000$, $u_1$?", changed: "£1000.", answer: "£930" },
  ],
  unknown: [
    { prompt: "In an iterative process each value comes from…", answer: "The one before" },
    {
      prompt: "$u_{n+1} = 2u_n - 1$, $u_2 = 9$. $u_1$?",
      answer: "5",
      vary: (r) => {
        const [a, b, u] = [r.int(2, 5), r.int(-9, 9), r.int(1, 9)];
        if (b === 0) reject();
        return {
          prompt: `$u_{n+1} = ${poly([a, "u_n"], [b, ""])}$, $u_2 = ${a * u + b}$. $u_1$?`,
          answer: `${u}`,
        };
      },
    },
    {
      prompt: "$u_{n+1} = u_n + 4$ is…",
      answer: "Arithmetic",
      vary: (r) => {
        const d = r.pick([-5, -3, -2, 2, 3, 5, 6, 7, 10]);
        return { prompt: `$u_{n+1} = ${poly([1, "u_n"], [d, ""])}$ is…`, answer: "Arithmetic" };
      },
    },
    {
      prompt: "$u_{n+1} = 1.5u_n$ is…",
      answer: "Geometric",
      vary: (r) => {
        const k = r.pick([0.5, 0.8, 1.1, 1.2, 1.5, 2, 3, 1.05]);
        return { prompt: `$u_{n+1} = ${k}u_n$ is…`, answer: "Geometric" };
      },
    },
  ],
  contexts: [
    {
      problem:
        "A drug: each hour, 20% leaves the body; then 10 mg more is taken. From 50 mg, after 1 hour?",
      steps: [
        { step: "$0.8 \\times 50$", result: "40" },
        { step: "+ 10", result: "50" },
      ],
      answer: "50 mg: it stays level",
    },
    {
      problem: "A town of 10 000 grows 2% a year, then 100 leave. After 1 year?",
      steps: [
        { step: "$1.02 \\times 10\\,000$", result: "10 200" },
        { step: "− 100", result: "10 100" },
      ],
      answer: "10 100",
    },
  ],
  exit: [
    { prompt: "$u_{n+1} = 3u_n$, $u_1 = 2$. $u_3$?", answer: "18" },
    { prompt: "$u_{n+1} = 0.5u_n + 4$, $u_1 = 10$. $u_2$?", answer: "9" },
    { prompt: "£500 earns 4% a year, then £50 is spent. After 1 year?", answer: "£470" },
  ],
};

export const ghSequencesPlans: TeachPlan[] = [geometric, quadraticNth, iterativeProcesses];
