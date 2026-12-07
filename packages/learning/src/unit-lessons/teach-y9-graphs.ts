// Teacher plans for Year 9, Graphs and sequences: reading a graph, solving with a quadratic graph,
// geometric sequences, and special sequences. See teach-plan.ts for the stages.
import type { TeachPlan } from "./teach-plan.ts";
import { tn, round, fixed, range, reject, ordinal } from "./vary.ts";
import type { Picture } from "./types.ts";

const MILES: Picture = {
  kind: "graph",
  range: { xMin: 0, xMax: 10, yMin: 0, yMax: 16 },
  lines: [{ m: 1.6, c: 0 }],
};

const reading: TeachPlan = {
  lesson: "y9-graphs/reading",
  preflight: [
    {
      prompt: "$y = 2x$. Find y when $x = 3$.",
      answer: "6",
      reteach: "y = 2x means double x: $2 \\times 3 = 6$.",
    },
    {
      prompt: "Read the point 2 across, 4 up.",
      answer: "(2, 4)",
      reteach: "Across first, then up: the point is (2, 4).",
    },
    {
      prompt: "A scale goes 0, 2, 4, 6. Each small square is…",
      answer: "2",
      reteach: "Count the jump between labels.",
    },
  ],
  problem: {
    title: "How far in miles?",
    context: "The beach is 8 km away. A conversion graph turns miles into km: 5 miles is 8 km.",
    picture: MILES,
    find: "How far it is in miles.",
    steps: [
      { step: "Find the value you know on its axis", result: "8 on the km axis" },
      { step: "Go to the line", result: "across to the line" },
      { step: "Turn, and read the other axis", result: "down to 5" },
    ],
    answer: "About 5 miles",
  },
  nonExample: {
    text: "Finding 8 on the miles axis to change 8 km.",
    why: "Start on the axis of the value you know: km.",
  },
  hinge: {
    prompt: "On the graph, 6 miles is about…",
    picture: MILES,
    options: [
      { text: "3.8 km", means: "Started on the km axis." },
      { text: "9.6 km", correct: true, means: "Up from 6 miles, across." },
      { text: "6 km", means: "Thinks miles and km match." },
    ],
  },
  faded: [
    {
      problem: "Estimate 2 miles in km.",
      picture: MILES,
      steps: [
        { step: "Up from 2 miles to the line", result: "the line" },
        { step: "Across", result: "about 3.2 km" },
      ],
      answer: "About 3.2 km",
    },
    {
      problem: "Estimate 3 km in miles.",
      picture: MILES,
      steps: [
        { step: "Across from 3 km to the line", result: "the line" },
        { step: "Down", result: "about 1.9 miles" },
      ],
      answer: "About 1.9 miles",
    },
    {
      problem: "Estimate 50 miles in km, using the graph.",
      picture: MILES,
      steps: [
        { step: "Off the graph: use 5 miles", result: "5 miles is 8 km" },
        { step: "Scale up", result: "× 10" },
        { step: "So", result: "80 km" },
      ],
      answer: "80 km",
    },
  ],
  youDo: {
    problem: "Estimate 12 km in miles.",
    picture: MILES,
    steps: [
      { step: "Find the value you know on its axis", result: "12 on the km axis" },
      { step: "Go to the line", result: "across" },
      { step: "Turn, and read the other axis", result: "about 7.5 miles" },
    ],
    answer: "About 7.5 miles",
  },
  change: [
    {
      prompt: "3 km in miles?",
      answer: "About 1.9",
      vary: (r) => {
        const k = r.int(1, 16);
        return { prompt: `${k} km in miles?`, answer: `About ${tn(round(k / 1.6, 1))}` };
      },
    },
    {
      prompt: "3 miles in km?",
      changed: "The other way.",
      answer: "About 4.8",
      vary: (r) => {
        const m = r.int(1, 10);
        return { prompt: `${m} miles in km?`, answer: `About ${tn(round(m * 1.6, 1))}` };
      },
    },
    {
      prompt: "6 km in miles?",
      changed: "Double.",
      answer: "About 3.8",
      vary: (r) => {
        const k = r.int(1, 16);
        return { prompt: `${k} km in miles?`, answer: `About ${tn(round(k / 1.6, 1))}` };
      },
    },
    {
      prompt: "6 miles in km?",
      changed: "The other way again.",
      answer: "About 9.6",
      vary: (r) => {
        const m = r.int(1, 10);
        return { prompt: `${m} miles in km?`, answer: `About ${tn(round(m * 1.6, 1))}` };
      },
    },
    { prompt: "0 miles in km?", changed: "The origin.", answer: "0" },
  ],
  unknown: [
    { prompt: "To read a graph, you start on…", answer: "The axis of the value you know" },
    {
      prompt: "Using 1 mile ≈ 1.6 km, about how many km is 4 miles?",
      answer: "6.4",
      vary: (r) => {
        const m = r.int(2, 30);
        return {
          prompt: `Using 1 mile ≈ 1.6 km, about how many km is ${m} miles?`,
          answer: tn(round(m * 1.6, 1)),
        };
      },
    },
    {
      prompt: "A taxi graph: £3 then £2 a km. What does 2 km cost?",
      answer: "£7",
      vary: (r) => {
        const [a, b, k] = [r.int(2, 6), r.int(1, 4), r.int(2, 12)];
        return {
          prompt: `A taxi graph: £${a} then £${b} a km. What does ${k} km cost?`,
          answer: `£${a + b * k}`,
        };
      },
    },
    {
      prompt: "Why is a conversion graph a straight line through (0, 0)?",
      answer: "The two are in direct proportion",
    },
  ],
  contexts: [
    {
      problem: "A speed sign in France says 80 km/h. Roughly what in mph?",
      steps: [
        { step: "8 km ≈ 5 miles", result: "so 80 km ≈ 50 miles" },
        { step: "So", result: "about 50 mph" },
      ],
      answer: "About 50 mph",
    },
    {
      problem: "A marathon is 26 miles. Roughly how many km?",
      steps: [
        { step: "Times 1.6", result: "41.6" },
        { step: "So", result: "about 42 km" },
      ],
      answer: "About 42 km",
    },
  ],
  exit: [
    { prompt: "About how many km is 4 miles?", answer: "6.4" },
    { prompt: "About how many miles is 16 km?", answer: "10" },
    { prompt: "A walk is 24 km. Roughly how many miles?", answer: "15" },
  ],
};

const quadratic: TeachPlan = {
  lesson: "y9-graphs/quadratic",
  preflight: [
    {
      prompt: "$y = x^2 - 3$. Find y when $x = 2$.",
      answer: "1",
      reteach: "Square first: $2^2 = 4$, then take 3: 1.",
    },
    {
      prompt: "$y = x^2$. Find y when $x = -3$.",
      answer: "9",
      reteach: "A negative squared is positive: $-3 \\times -3$.",
    },
    {
      prompt: "Where is y = 0 on a graph?",
      answer: "The x-axis",
      reteach: "Every point on the x-axis has y = 0.",
    },
  ],
  problem: {
    title: "A thrown ball",
    context: "A ball's height is $h = 4x - x^2$ metres, x seconds after it is thrown.",
    picture: { kind: "graph", range: { xMin: 0, xMax: 4, yMin: 0, yMax: 5 } },
    find: "When it is 3 m high.",
    steps: [
      { step: "Make it 'curve = number'", result: "$4x - x^2 = 3$" },
      { step: "Draw the line h = 3", result: "a flat line at 3" },
      { step: "Read x where they meet: usually two", result: "$x = 1$ and $x = 3$" },
    ],
    answer: "After 1 s going up, and after 3 s coming down",
  },
  nonExample: {
    text: "$2x + 1 = 7$",
    why: "That's linear: one answer, solved by balancing. A curve can cross a line twice.",
  },
  hinge: {
    prompt: "Solve $x^2 - 2x - 3 = 0$ from its graph. You look where the curve crosses…",
    options: [
      { text: "The y-axis, at −3", means: "= 0 means y = 0, not x = 0." },
      { text: "The x-axis, at −1 and 3", correct: true, means: "y = 0 there." },
      { text: "The lowest point", means: "That's the turning point." },
    ],
  },
  faded: [
    {
      problem: "Use the graph of $y = x^2 - 4$ to solve $x^2 - 4 = 0$.",
      steps: [
        { step: "= 0: the x-axis", result: "y = 0" },
        { step: "Read x", result: "$x = -2$ and $x = 2$" },
      ],
      answer: "$x = \\pm 2$",
    },
    {
      problem: "Use the graph of $y = x^2$ to solve $x^2 = 9$.",
      steps: [
        { step: "The line", result: "y = 9" },
        { step: "Read x", result: "$x = -3$ and $x = 3$" },
      ],
      answer: "$x = \\pm 3$",
    },
    {
      problem: "Use the graph of $y = x^2$ to solve $x^2 = 2$, to 1 d.p.",
      steps: [
        { step: "Curve = number", result: "$x^2 = 2$" },
        { step: "The line", result: "y = 2" },
        { step: "Read x", result: "about −1.4 and 1.4" },
      ],
      answer: "$x \\approx \\pm 1.4$",
    },
  ],
  youDo: {
    problem: "Use the graph of $y = x^2 - 2x - 3$ to solve $x^2 - 2x - 3 = 5$.",
    steps: [
      { step: "Make it 'curve = number'", result: "curve = 5" },
      { step: "Draw the line y = 5", result: "a flat line" },
      { step: "Read x where they meet", result: "$x = -2$ and $x = 4$" },
    ],
    answer: "$x = -2$ or $x = 4$",
  },
  change: [
    {
      prompt: "Solve $x^2 = 9$.",
      answer: "$x = \\pm 3$",
      vary: (r) => {
        const n = r.int(1, 12);
        return { prompt: `Solve $x^2 = ${n * n}$.`, answer: `$x = \\pm ${n}$` };
      },
    },
    {
      prompt: "Solve $x^2 = 4$.",
      changed: "A smaller number.",
      answer: "$x = \\pm 2$",
      vary: (r) => {
        const n = r.int(1, 12);
        return { prompt: `Solve $x^2 = ${n * n}$.`, answer: `$x = \\pm ${n}$` };
      },
    },
    { prompt: "Solve $x^2 = 0$.", changed: "Zero.", answer: "$x = 0$" },
    {
      prompt: "Solve $x^2 = -1$.",
      changed: "Negative.",
      answer: "No solution: the curve never goes below 0",
      vary: (r) => {
        const n = r.int(1, 25);
        return {
          prompt: `Solve $x^2 = -${n}$.`,
          answer: "No solution: the curve never goes below 0",
        };
      },
    },
    {
      prompt: "Solve $x^2 = 2$, positive, to 1 d.p.",
      changed: "Not a square.",
      answer: "1.4",
      vary: (r) => {
        const n = r.int(2, 50);
        if (Number.isInteger(Math.sqrt(n))) reject();
        return {
          prompt: `Solve $x^2 = ${n}$, positive, to 1 d.p.`,
          answer: fixed(Math.sqrt(n), 1),
        };
      },
    },
  ],
  unknown: [
    { prompt: "How many times can a straight line cross $y = x^2$?", answer: "0, 1 or 2" },
    {
      prompt: "$x^2 - 9 = 0$. The positive answer?",
      answer: "3",
      vary: (r) => {
        const n = r.int(2, 12);
        return { prompt: `$x^2 - ${n * n} = 0$. The positive answer?`, answer: `${n}` };
      },
    },
    {
      prompt: "A ball: $h = 4x - x^2$. When does it land?",
      answer: "$x = 4$",
      vary: (r) => {
        const a = r.int(2, 10);
        return { prompt: `A ball: $h = ${a}x - x^2$. When does it land?`, answer: `$x = ${a}$` };
      },
    },
    {
      prompt: "$h = 4x - x^2$: its greatest height?",
      answer: "4 m, at x = 2",
      vary: (r) => {
        const a = 2 * r.int(1, 6);
        return {
          prompt: `$h = ${a}x - x^2$: its greatest height?`,
          answer: `${(a / 2) ** 2} m, at x = ${a / 2}`,
        };
      },
    },
  ],
  contexts: [
    {
      problem: "A ball: $h = 4x - x^2$. When is it 4 m high?",
      steps: [
        { step: "The line h = 4", result: "touches once" },
        { step: "Read x", result: "$x = 2$" },
      ],
      answer: "At 2 seconds: its highest",
    },
    {
      problem: "A square patio has area $x^2 = 20$ m². Its side, to 1 d.p., from the graph?",
      steps: [
        { step: "The line y = 20", result: "meets the curve" },
        { step: "Read the positive x", result: "4.5" },
      ],
      answer: "About 4.5 m",
    },
  ],
  exit: [
    { prompt: "Solve $x^2 = 16$.", answer: "$x = \\pm 4$" },
    {
      prompt: "The solutions of $x^2 - 2x - 3 = 0$ are where the curve…",
      answer: "Crosses the x-axis",
    },
    { prompt: "A ball: $h = 4x - x^2$. When is it 3 m high?", answer: "At 1 s and 3 s" },
  ],
};

const geometric: TeachPlan = {
  lesson: "y9-graphs/geometric",
  preflight: [
    {
      prompt: "4, 7, 10, 13, … what comes next?",
      answer: "16",
      reteach: "It adds 3 each time: 13 + 3 = 16.",
    },
    {
      prompt: "What is $3 \\times 2 \\times 2 \\times 2$?",
      answer: "24",
      reteach: "Double three times from 3: 6, 12, 24.",
    },
    {
      prompt: "What is $45 \\div 15$?",
      answer: "3",
      reteach: "How many 15s in 45? 15, 30, 45: three.",
    },
  ],
  problem: {
    title: "Growing bacteria",
    context: "3 bacteria double in number every hour.",
    find: "How many there are after 5 hours.",
    steps: [
      { step: "The common ratio", result: "× 2" },
      { step: "Multiply to continue", result: "3, 6, 12, 24, 48, 96" },
    ],
    answer: "96",
  },
  nonExample: {
    text: "3, 9, 15, 21, …",
    why: "It adds 6 each time: arithmetic, not geometric.",
  },
  hinge: {
    prompt: "3, 12, 48, … what comes next?",
    options: [
      { text: "57", means: "Found a difference, not a ratio." },
      { text: "192", correct: true, means: "× 4." },
      { text: "96", means: "Doubled." },
    ],
  },
  faded: [
    {
      problem: "5, 15, 45, … the ratio and the next term?",
      steps: [
        { step: "Divide", result: "3" },
        { step: "Multiply", result: "135" },
      ],
      answer: "Ratio 3; 135",
    },
    {
      problem: "2, 10, 50, … the next term?",
      steps: [
        { step: "Divide", result: "5" },
        { step: "Multiply", result: "250" },
      ],
      answer: "250",
    },
    {
      problem: "48, 12, 3, … the next term?",
      steps: [
        { step: "Divide", result: "$12 \\div 48 = \\frac14$" },
        { step: "Check", result: "$3 \\div 12 = \\frac14$ ✓" },
        { step: "Multiply", result: "0.75" },
      ],
      answer: "0.75",
    },
  ],
  youDo: {
    problem: "4, 12, 36, … the ratio and the next two terms?",
    steps: [
      { step: "Divide a term by the one before", result: "3" },
      { step: "Check with another pair", result: "$36 \\div 12 = 3$ ✓" },
      { step: "Multiply to continue", result: "108, 324" },
    ],
    answer: "Ratio 3; 108, 324",
  },
  change: [
    {
      prompt: "3, 12, 48, … the ratio?",
      answer: "4",
      vary: (r) => {
        const [a, k] = [r.int(1, 9), r.int(2, 5)];
        return { prompt: `${a}, ${a * k}, ${a * k * k}, … the ratio?`, answer: `${k}` };
      },
    },
    {
      prompt: "3, 12, 48, … the next term?",
      changed: "Continue it.",
      answer: "192",
      vary: (r) => {
        const [a, k] = [r.int(1, 9), r.int(2, 5)];
        return { prompt: `${a}, ${a * k}, ${a * k * k}, … the next term?`, answer: tn(a * k ** 3) };
      },
    },
    {
      prompt: "48, 12, 3, … the next term?",
      changed: "Shrinking.",
      answer: "0.75",
      vary: (r) => {
        const [a, k] = [r.int(1, 9), r.pick([2, 4, 5, 10])];
        return { prompt: `${tn(a * k * k)}, ${a * k}, ${a}, … the next term?`, answer: tn(a / k) };
      },
    },
    {
      prompt: "3, −6, 12, … the next term?",
      changed: "A negative ratio.",
      answer: "−24",
      vary: (r) => {
        const [a, k] = [r.int(1, 9), r.int(2, 5)];
        return {
          prompt: `${a}, ${tn(-a * k)}, ${a * k * k}, … the next term?`,
          answer: tn(-a * k ** 3),
        };
      },
    },
    {
      prompt: "3, 9, 15, … geometric?",
      changed: "Adding, not multiplying.",
      answer: "No: it adds 6",
      vary: (r) => {
        const [a, d] = [r.int(1, 9), r.int(2, 9)];
        return { prompt: `${a}, ${a + d}, ${a + 2 * d}, … geometric?`, answer: `No: it adds ${d}` };
      },
    },
  ],
  unknown: [
    {
      prompt: "A geometric sequence: 2, □, 18. Find □.",
      answer: "6",
      vary: (r) => {
        const [a, k] = [r.int(1, 9), r.int(2, 5)];
        return {
          prompt: `A geometric sequence: ${a}, □, ${a * k * k}. Find □.`,
          answer: `${a * k}`,
        };
      },
    },
    {
      prompt: "Ratio 2, third term 20. The first?",
      answer: "5",
      vary: (r) => {
        const [a, k] = [r.int(1, 9), r.int(2, 5)];
        return { prompt: `Ratio ${k}, third term ${a * k * k}. The first?`, answer: `${a}` };
      },
    },
    {
      prompt: "Which is geometric: 1, 3, 9, 27 or 1, 3, 5, 7?",
      answer: "1, 3, 9, 27",
      vary: (r) => {
        const k = r.int(2, 5);
        const geo = `1, ${k}, ${k * k}, ${k ** 3}`;
        const ari = `1, ${k}, ${2 * k - 1}, ${3 * k - 2}`;
        const [one, two] = r.bool() ? [geo, ari] : [ari, geo];
        return { prompt: `Which is geometric: ${one} or ${two}?`, answer: geo };
      },
    },
    {
      prompt: "The nth term of 3, 6, 12, …?",
      answer: "$3 \\times 2^{n-1}$",
      vary: (r) => {
        const [a, k] = [r.int(2, 9), r.int(2, 5)];
        return {
          prompt: `The nth term of ${a}, ${a * k}, ${a * k * k}, …?`,
          answer: `$${a} \\times ${k}^{n-1}$`,
        };
      },
    },
  ],
  contexts: [
    {
      problem:
        "A ball bounces to half its height each time. It's dropped from 8 m. Its 3rd bounce height?",
      steps: [
        { step: "Ratio", result: "½" },
        { step: "4, 2, 1", result: "1 m" },
      ],
      answer: "1 m",
    },
    {
      problem: "£100 grows by 10% a year: 100, 110, 121, … What next?",
      steps: [
        { step: "Ratio", result: "1.1" },
        { step: "Multiply", result: "133.1" },
      ],
      answer: "£133.10",
    },
  ],
  exit: [
    { prompt: "4, 12, 36, … the ratio?", answer: "3" },
    { prompt: "2, □, 32: geometric. Find □.", answer: "8" },
    {
      prompt:
        "A chain email is sent to 2 people, who each send it to 2 more. How many get it in round 6?",
      answer: "64",
    },
  ],
};

const special: TeachPlan = {
  lesson: "y9-graphs/special",
  preflight: [
    {
      prompt: "What is $4^2$?",
      answer: "16",
      reteach: "4 squared is $4 \\times 4$, not $4 \\times 2$.",
    },
    {
      prompt: "What is $1 + 2 + 3 + 4$?",
      answer: "10",
      reteach: "Add in turn: 1 + 2 = 3, then 6, then 10.",
    },
    { prompt: "What is $5 + 8$?", answer: "13", reteach: "5 + 5 = 10, then 3 more." },
  ],
  problem: {
    title: "Fibonacci's rabbits",
    context: "Fibonacci's rabbits breed so the pairs each month go 1, 1, 2, 3, 5, 8, …",
    find: "How many pairs there are in month 10.",
    steps: [
      { step: "Fibonacci: add the two before", result: "8 + 5 = 13, then 21, 34" },
      { step: "Keep going to month 10", result: "1, 1, 2, 3, 5, 8, 13, 21, 34, 55" },
    ],
    answer: "55 pairs",
  },
  nonExample: {
    text: "1, 2, 4, 8, 16, …",
    why: "It doubles each time: geometric, not Fibonacci.",
  },
  hinge: {
    prompt: "1, 1, 2, 3, 5, 8, … what comes next?",
    options: [
      { text: "16", means: "Doubled." },
      { text: "11", means: "Added 3." },
      { text: "13", correct: true, means: "5 + 8." },
    ],
  },
  faded: [
    {
      problem: "The 6th triangular number?",
      steps: [
        { step: "1, 3, 6, 10, 15", result: "add 2, 3, 4, 5" },
        { step: "Add 6", result: "21" },
      ],
      answer: "21",
    },
    {
      problem: "The 9th square number?",
      steps: [
        { step: "Times itself", result: "$9 \\times 9$" },
        { step: "So", result: "81" },
      ],
      answer: "81",
    },
    {
      problem: "3, 4, 7, 11, … (Fibonacci-type). Next?",
      steps: [
        { step: "Check the rule", result: "3 + 4 = 7, 4 + 7 = 11" },
        { step: "Add the two before", result: "7 + 11" },
        { step: "So", result: "18" },
      ],
      answer: "18",
    },
  ],
  youDo: {
    problem: "The 8th triangular number?",
    steps: [
      { step: "Triangular: add 1, 2, 3, 4, … in turn", result: "1, 3, 6, 10, 15, 21, 28" },
      { step: "Add 8", result: "36" },
    ],
    answer: "36",
  },
  change: [
    {
      prompt: "The 12th square number?",
      answer: "144",
      vary: (r) => {
        const n = r.int(5, 20);
        return { prompt: `The ${ordinal(n)} square number?`, answer: `${n * n}` };
      },
    },
    {
      prompt: "The 12th triangular number?",
      changed: "Triangular.",
      answer: "78",
      vary: (r) => {
        const n = r.int(5, 20);
        return { prompt: `The ${ordinal(n)} triangular number?`, answer: `${(n * (n + 1)) / 2}` };
      },
    },
    {
      prompt: "The 12th Fibonacci number?",
      changed: "Fibonacci.",
      answer: "144",
      vary: (r) => {
        const n = r.int(5, 20);
        const fib = [1, 1];
        while (fib.length < n) fib.push((fib.at(-1) ?? 0) + (fib.at(-2) ?? 0));
        return { prompt: `The ${ordinal(n)} Fibonacci number?`, answer: tn(fib[n - 1] ?? 0) };
      },
    },
    {
      prompt: "The 12th even number?",
      changed: "Even.",
      answer: "24",
      vary: (r) => {
        const n = r.int(5, 50);
        return { prompt: `The ${ordinal(n)} even number?`, answer: `${2 * n}` };
      },
    },
    {
      prompt: "The 12th cube number?",
      changed: "Cubes.",
      answer: "1728",
      vary: (r) => {
        const n = r.int(3, 12);
        return { prompt: `The ${ordinal(n)} cube number?`, answer: tn(n ** 3) };
      },
    },
  ],
  unknown: [
    { prompt: "Which square number is also triangular, under 50?", answer: "1 or 36" },
    {
      prompt: "Fibonacci-type: 2, □, 7, 12. Find □.",
      answer: "5",
      vary: (r) => {
        const [a, b] = [r.int(1, 9), r.int(1, 9)];
        return {
          prompt: `Fibonacci-type: ${a}, □, ${a + b}, ${a + 2 * b}. Find □.`,
          answer: `${b}`,
        };
      },
    },
    {
      prompt: "Is 45 triangular?",
      answer: "Yes: the 9th",
      vary: (r) => {
        const n = r.int(10, 80);
        const k = range(1, 12).find((i) => (i * (i + 1)) / 2 === n);
        return { prompt: `Is ${n} triangular?`, answer: k ? `Yes: the ${ordinal(k)}` : "No" };
      },
    },
    { prompt: "Two triangular numbers in a row add to a…", answer: "Square number" },
  ],
  contexts: [
    {
      problem: "Snooker balls are racked in a triangle of 5 rows. How many balls?",
      steps: [
        { step: "1 + 2 + 3 + 4 + 5", result: "the 5th triangular number" },
        { step: "So", result: "15" },
      ],
      answer: "15",
    },
    {
      problem: "A square patio uses a square number of tiles. Side 7 tiles: how many?",
      steps: [
        { step: "Square it", result: "$7^2$" },
        { step: "So", result: "49" },
      ],
      answer: "49",
    },
  ],
  exit: [
    { prompt: "The 5th triangular number?", answer: "15" },
    { prompt: "Fibonacci-type: 2, □, 5, 8. Find □.", answer: "3" },
    {
      prompt: "Cans are stacked in a triangle with 7 on the bottom row. How many cans?",
      answer: "28",
    },
  ],
};

export const y9GraphsPlans: TeachPlan[] = [reading, quadratic, geometric, special];
