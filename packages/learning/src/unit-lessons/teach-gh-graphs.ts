// Teacher plans for GCSE Higher, Graphs of functions: exponential graphs, trig graphs,
// transforming graphs, exponential models, gradients of curves, areas under graphs and
// velocity–time graphs. Each opens with the pupil lesson's real-world problem.
import type { TeachPlan } from "./teach-plan.ts";
import { tn, fr, round, range, reject, draw, poly, pt } from "./vary.ts";

const v = (a: number | string, b: number | string) =>
  `$\\begin{pmatrix} ${a} \\\\ ${b} \\end{pmatrix}$`;

const exponential: TeachPlan = {
  lesson: "gh-graphs/exponential",
  preflight: [
    { prompt: "$2^0$", answer: "1", reteach: "Any non-zero number to the power 0 is 1." },
    { prompt: "$2^{-1}$", answer: "0.5", reteach: "A negative power means one over: $\\frac12$." },
    { prompt: "$(\\frac12)^2$", answer: "$\\frac14$", reteach: "Square top and bottom." },
  ],
  problem: {
    title: "Up or down?",
    context: "A savings pot follows $y = 2^x$. A medicine in the blood follows $y = (\\frac12)^x$.",
    find: "Which goes down over time.",
    steps: [
      { step: "Make a table", result: "$2^x$: 1, 2, 4…; $(\\frac12)^x$: 1, 0.5, 0.25…" },
      { step: "Both pass through", result: "(0, 1)" },
      { step: "Which falls?", result: "$(\\frac12)^x$" },
    ],
    answer: "$y = (\\frac12)^x$",
  },
  nonExample: {
    text: "$y = x^2$",
    why: "x is the base, not the power: a parabola, not exponential.",
  },
  hinge: {
    prompt: "$y = 4^x$ passes through…",
    options: [
      { text: "(0, 4)", means: "$4^0$ is 1." },
      { text: "(0, 1)", correct: true, means: "Every $k^x$ does." },
      { text: "(0, 0)", means: "It never reaches 0." },
    ],
  },
  faded: [
    {
      problem: "$y = 2^x$ at $x = 5$.",
      steps: [
        { step: "Double five times", result: "2, 4, 8, 16, 32" },
        { step: "So", result: "32" },
      ],
      answer: "32",
    },
    {
      problem: "Is $y = 0.3^x$ increasing or decreasing?",
      steps: [
        { step: "Base under 1", result: "shrinks" },
        { step: "So", result: "decreasing" },
      ],
      answer: "Decreasing",
    },
    {
      problem: "Table for $y = 3^x$, $x = -1$ to 2.",
      steps: [
        { step: "$3^{-1}$, $3^0$", result: "$\\frac13$, 1" },
        { step: "$3^1$, $3^2$", result: "3, 9" },
        { step: "Shape", result: "rising, through (0, 1)" },
      ],
      answer: "$\\frac13$, 1, 3, 9",
    },
  ],
  youDo: {
    problem: "Sketch $y = 3^x$ and $y = (\\frac13)^x$ on one grid. Where do they meet?",
    steps: [
      { step: "Make a table", result: "3^x rises; (1/3)^x falls" },
      { step: "Both pass through", result: "(0, 1)" },
      { step: "Meet", result: "only at (0, 1)" },
    ],
    answer: "(0, 1)",
  },
  change: [
    {
      prompt: "Rising, through (0, 1), doubling?",
      answer: "$y = 2^x$",
      vary: (r) => {
        const [w, k] = r.pick([
          ["doubling", 2],
          ["tripling", 3],
          ["quadrupling", 4],
        ] as const);
        return { prompt: `Rising, through (0, 1), ${w}?`, answer: `$y = ${k}^x$` };
      },
    },
    {
      prompt: "Falling, halving?",
      changed: "Falling.",
      answer: "$y = (\\frac12)^x$",
      vary: (r) => {
        const [w, k] = r.pick([
          ["halving", 2],
          ["÷ 3 each step", 3],
          ["÷ 4 each step", 4],
          ["÷ 5 each step", 5],
          ["÷ 10 each step", 10],
        ] as const);
        return { prompt: `Falling, through (0, 1), ${w}?`, answer: `$y = (${fr(1, k)})^x$` };
      },
    },
    {
      prompt: "Rising, tripling?",
      changed: "Faster.",
      answer: "$y = 3^x$",
      vary: (r) => {
        const [w, k] = r.pick([
          ["× 5 each step", 5],
          ["× 6 each step", 6],
          ["× 10 each step", 10],
          ["× 1.5 each step", 1.5],
        ] as const);
        return { prompt: `Rising, through (0, 1), ${w}?`, answer: `$y = ${k}^x$` };
      },
    },
    { prompt: "∪ through (0, 0)?", changed: "Parabola.", answer: "$y = x^2$" },
    { prompt: "Flat at y = 1?", changed: "Base 1.", answer: "$y = 1^x$" },
  ],
  unknown: [
    { prompt: "Every $y = k^x$ (k > 0) passes through…", answer: "(0, 1)" },
    {
      prompt: "$y = k^x$ through (2, 25). k?",
      answer: "5",
      vary: (r) => {
        const [k, n] = [r.int(2, 9), r.int(2, 3)];
        return { prompt: `$y = k^x$ through ${pt(n, k ** n)}. k?`, answer: `${k}` };
      },
    },
    { prompt: "Does $y = 2^x$ touch the x-axis?", answer: "No" },
    {
      prompt: "$2^x = 64$. x?",
      answer: "6",
      vary: (r) => {
        const [b, n] = [r.int(2, 5), r.int(2, 6)];
        if (b ** n > 1000) reject();
        return { prompt: `$${b}^x = ${b ** n}$. x?`, answer: `${n}` };
      },
    },
  ],
  contexts: [
    {
      problem: "A video's views triple daily from 1. Day 4?",
      steps: [
        { step: "$3^4$", result: "81" },
        { step: "So", result: "81 views" },
      ],
      answer: "81",
    },
    {
      problem: "A drug halves each hour from 1 unit. After 3 hours?",
      steps: [
        { step: "$(\\frac12)^3$", result: "$\\frac18$" },
        { step: "So", result: "0.125 units" },
      ],
      answer: "0.125 units",
    },
  ],
  exit: [
    { prompt: "Every $y = k^x$ passes through…", answer: "(0, 1)" },
    { prompt: "$y = 0.3^x$ is…", answer: "Decreasing" },
    { prompt: "Bacteria double each hour from 1. After 6 hours?", answer: "64" },
  ],
};

const trigGraphs: TeachPlan = {
  lesson: "gh-graphs/trig-graphs",
  preflight: [
    { prompt: "$\\sin 90°$", answer: "1", reteach: "The sine graph peaks at 90°." },
    { prompt: "$\\cos 0°$", answer: "1", reteach: "The cosine graph starts at 1." },
    { prompt: "$180 - 30$", answer: "150", reteach: "Count back 30 from 180." },
  ],
  problem: {
    title: "The big wheel",
    context: "A big wheel's height follows a sine graph. At 30°, $\\sin 30° = 0.5$.",
    find: "The other angle in 0°–360° with the same height.",
    steps: [
      { step: "One answer", result: "30°" },
      { step: "Sine is symmetric about 90°", result: "$180 - 30$" },
      { step: "Inside 0°–360°", result: "150°" },
    ],
    answer: "150°",
  },
  nonExample: {
    text: "Find $\\sin 30°$.",
    why: "One value forwards: no second angle needed.",
  },
  hinge: {
    prompt: "$\\sin x = 0.5$: the other answer in 0°–360° is…",
    options: [
      { text: "330°", means: "That's for cos: sin 330° = −0.5." },
      { text: "150°", correct: true, means: "$180 - 30$." },
      { text: "210°", means: "$180 + 30$: sin is negative there." },
    ],
  },
  faded: [
    {
      problem: "$\\cos x = 0.5$; one answer 60°. The other?",
      steps: [
        { step: "Cos symmetry", result: "about 180°" },
        { step: "$360 - 60$", result: "300°" },
      ],
      answer: "300°",
    },
    {
      problem: "$\\tan x = 1$; one answer 45°. The other?",
      steps: [
        { step: "Tan repeats", result: "every 180°" },
        { step: "$45 + 180$", result: "225°" },
      ],
      answer: "225°",
    },
    {
      problem: "$\\sin x = 0.8$, 0°–360°, to 1 d.p.",
      steps: [
        { step: "Calculator", result: "53.1°" },
        { step: "Symmetry", result: "$180 - 53.1$" },
        { step: "So", result: "53.1° and 126.9°" },
      ],
      answer: "53.1°, 126.9°",
    },
  ],
  youDo: {
    problem: "Solve $\\cos x = 0.4$ for 0°–360°, to 1 d.p.",
    steps: [
      { step: "One answer", result: "66.4°" },
      { step: "Cos is symmetric about 180°", result: "$360 - 66.4$" },
      { step: "Inside 0°–360°", result: "293.6°" },
    ],
    answer: "66.4° and 293.6°",
  },
  change: [
    {
      prompt: "$\\sin x = 0.5$; one is 30°?",
      answer: "150°",
      vary: (r) => {
        const v = r.int(1, 5) / 10;
        const t = round((Math.asin(v) * 180) / Math.PI, 1);
        return {
          prompt: `$\\sin x = ${v}$; one is ${tn(t)}°?`,
          answer: `${tn(round(180 - t, 1))}°`,
        };
      },
    },
    {
      prompt: "$\\sin x = 0.8$; one is 53.1°?",
      changed: "0.8.",
      answer: "126.9°",
      vary: (r) => {
        const v = r.int(6, 9) / 10;
        const t = round((Math.asin(v) * 180) / Math.PI, 1);
        return {
          prompt: `$\\sin x = ${v}$; one is ${tn(t)}°?`,
          answer: `${tn(round(180 - t, 1))}°`,
        };
      },
    },
    {
      prompt: "$\\cos x = 0.5$; one is 60°?",
      changed: "Cos.",
      answer: "300°",
      vary: (r) => {
        const v = r.int(1, 9) / 10;
        const t = round((Math.acos(v) * 180) / Math.PI, 1);
        return {
          prompt: `$\\cos x = ${v}$; one is ${tn(t)}°?`,
          answer: `${tn(round(360 - t, 1))}°`,
        };
      },
    },
    {
      prompt: "$\\tan x = 1$; one is 45°?",
      changed: "Tan.",
      answer: "225°",
      vary: (r) => {
        const v = r.pick([0.2, 0.4, 0.5, 0.8, 1, 1.5]);
        const t = round((Math.atan(v) * 180) / Math.PI, 1);
        return {
          prompt: `$\\tan x = ${v}$; one is ${tn(t)}°?`,
          answer: `${tn(round(180 + t, 1))}°`,
        };
      },
    },
    {
      prompt: "$\\tan x = 2$; one is 63.4°?",
      changed: "Tan 2.",
      answer: "243.4°",
      vary: (r) => {
        const v = r.pick([2, 2.5, 3, 4, 5, 6]);
        const t = round((Math.atan(v) * 180) / Math.PI, 1);
        return {
          prompt: `$\\tan x = ${v}$; one is ${tn(t)}°?`,
          answer: `${tn(round(180 + t, 1))}°`,
        };
      },
    },
  ],
  unknown: [
    { prompt: "$\\sin x$ repeats every…", answer: "360°" },
    { prompt: "$\\tan x$ repeats every…", answer: "180°" },
    {
      prompt: "$\\cos 180°$",
      answer: "−1",
      vary: (r) => {
        const [f, t, v] = r.pick([
          ["cos", 0, "1"],
          ["cos", 90, "0"],
          ["cos", 180, "−1"],
          ["cos", 270, "0"],
          ["cos", 360, "1"],
          ["sin", 0, "0"],
          ["sin", 90, "1"],
          ["sin", 180, "0"],
          ["sin", 270, "−1"],
          ["sin", 360, "0"],
        ] as const);
        return { prompt: `$\\${f} ${t}°$`, answer: v };
      },
    },
    {
      prompt: "Max of $\\sin x$?",
      answer: "1",
      vary: (r) => {
        const [m, f, a] = [r.pick(["Max", "Min"]), r.pick(["sin", "cos"]), r.int(2, 9)];
        return { prompt: `${m} of $${a}\\${f} x$?`, answer: m === "Max" ? `${a}` : tn(-a) };
      },
    },
  ],
  contexts: [
    {
      problem:
        "A tide's height is $\\sin x$ (scaled). It's 0.3 at 17.5°. The other time in 0°–360°?",
      steps: [
        { step: "Symmetry", result: "$180 - 17.5$" },
        { step: "So", result: "162.5°" },
      ],
      answer: "162.5°",
    },
    {
      problem: "A pendulum: $\\cos x = 1$. Which angles in 0°–360°?",
      steps: [
        { step: "Cos peaks", result: "at 0° and 360°" },
        { step: "So", result: "0°, 360°" },
      ],
      answer: "0° and 360°",
    },
  ],
  exit: [
    { prompt: "$\\sin x$ repeats every…", answer: "360°" },
    { prompt: "$\\cos 180°$", answer: "−1" },
    { prompt: "$\\sin x = 0.5$: both answers in 0°–360°?", answer: "30°, 150°" },
  ],
};

const transformations: TeachPlan = {
  lesson: "gh-graphs/transformations",
  preflight: [
    { prompt: "$y = x^2$ at $x = 2$?", answer: "4", reteach: "Square 2: $2 \\times 2 = 4$." },
    { prompt: "$y = (x - 2)^2$ at $x = 4$?", answer: "4", reteach: "$4 - 2 = 2$, squared." },
    {
      prompt: "$y = x^2 + 3$ at $x = 0$?",
      answer: "3",
      reteach: "$0 + 3$: the curve is 3 higher.",
    },
  ],
  problem: {
    title: "The game curve",
    context: "A game slides the curve $y = x^2$ to $y = (x - 2)^2$.",
    find: "Which way it moved, and how far.",
    steps: [
      { step: "Inside the bracket", result: "$f(x - 2)$" },
      { step: "Opposite way", result: "right 2" },
      { step: "Vector", result: v(2, 0) },
    ],
    answer: `Translation by ${v(2, 0)}`,
  },
  nonExample: {
    text: "$y = 2x^2$",
    why: "A stretch, not a slide: beyond translations and reflections.",
  },
  hinge: {
    prompt: "From $y = x^2$ to $y = x^2 + 5$ is…",
    options: [
      { text: `${v(5, 0)}`, means: "Outside the bracket moves up." },
      { text: `${v(0, 5)}`, correct: true, means: "5 up." },
      { text: `${v(-5, 0)}`, means: "Inside would move left." },
    ],
  },
  faded: [
    {
      problem: "$f(x) + 4$",
      steps: [
        { step: "Outside", result: "up or down as it says" },
        { step: "So", result: "up 4" },
      ],
      answer: "Up 4",
    },
    {
      problem: "$f(x - 5)$",
      steps: [
        { step: "Inside", result: "opposite way" },
        { step: "So", result: "right 5" },
      ],
      answer: "Right 5",
    },
    {
      problem: "(1, 3) on $y = f(x)$. On $y = -f(x)$?",
      steps: [
        { step: "Minus outside", result: "reflect in the x-axis" },
        { step: "y flips", result: "(1, −3)" },
        { step: "So", result: "(1, −3)" },
      ],
      answer: "(1, −3)",
    },
  ],
  youDo: {
    problem: "The turning point of $y = x^2$ is (0, 0). Where is it on $y = (x + 3)^2 - 1$?",
    steps: [
      { step: "Inside", result: "+3: left 3" },
      { step: "Outside", result: "−1: down 1" },
      { step: "Move (0, 0)", result: "(−3, −1)" },
    ],
    answer: "(−3, −1)",
  },
  change: [
    {
      prompt: "(1, 3) on $y = f(x) + 2$?",
      answer: "(1, 5)",
      vary: (r) => {
        const [x, y, k] = [r.int(-4, 5), r.int(-4, 5), r.pick([-4, -3, -2, -1, 1, 2, 3, 4, 5])];
        return {
          prompt: `${pt(x, y)} on $y = ${poly([1, "f(x)"], [k, ""])}$?`,
          answer: pt(x, y + k),
        };
      },
    },
    {
      prompt: "On $y = f(x + 2)$?",
      changed: "Inside.",
      answer: "(−1, 3)",
      vary: (r) => {
        const [x, y, k] = [r.int(-4, 5), r.int(-4, 5), r.pick([-4, -3, -2, -1, 1, 2, 3, 4, 5])];
        return {
          prompt: `${pt(x, y)} on $y = f(${poly([1, "x"], [k, ""])})$?`,
          answer: pt(x - k, y),
        };
      },
    },
    {
      prompt: "On $y = -f(x)$?",
      changed: "Minus outside.",
      answer: "(1, −3)",
      vary: (r) => {
        const [x, y] = [r.int(-5, 6), r.int(-5, 6)];
        if (y === 0) reject();
        return { prompt: `${pt(x, y)} on $y = -f(x)$?`, answer: pt(x, -y) };
      },
    },
    {
      prompt: "On $y = f(-x)$?",
      changed: "Minus inside.",
      answer: "(−1, 3)",
      vary: (r) => {
        const [x, y] = [r.int(-5, 6), r.int(-5, 6)];
        if (x === 0) reject();
        return { prompt: `${pt(x, y)} on $y = f(-x)$?`, answer: pt(-x, y) };
      },
    },
    {
      prompt: "On $y = f(x - 1) - 1$?",
      changed: "Both.",
      answer: "(2, 2)",
      vary: (r) => {
        const [x, y, a, b] = [
          r.int(-4, 5),
          r.int(-4, 5),
          r.pick([-3, -2, -1, 1, 2, 3]),
          r.pick([-3, -2, -1, 1, 2, 3]),
        ];
        return {
          prompt: `${pt(x, y)} on $y = ${poly([1, `f(${poly([1, "x"], [-a, ""])})`], [b, ""])}$?`,
          answer: pt(x + a, y + b),
        };
      },
    },
  ],
  unknown: [
    { prompt: "$-f(x)$ reflects in…", answer: "The x-axis" },
    { prompt: "$f(-x)$ reflects in…", answer: "The y-axis" },
    { prompt: `$f(x - a) + b$ is translation by…`, answer: v("a", "b") },
    {
      prompt: "$\\sin(x - 90°)$ moves the sine graph…",
      answer: "90° right",
      vary: (r) => {
        const [t, s] = [r.pick([30, 45, 60, 90, 180]), r.bool()];
        return {
          prompt: `$\\sin(x ${s ? "-" : "+"} ${t}°)$ moves the sine graph…`,
          answer: `${t}° ${s ? "right" : "left"}`,
        };
      },
    },
  ],
  contexts: [
    {
      problem: "A logo's curve $y = f(x)$ must move 3 left and 2 down. Its new equation?",
      steps: [
        { step: "Left 3", result: "$f(x + 3)$" },
        { step: "Down 2", result: "$f(x + 3) - 2$" },
      ],
      answer: "$y = f(x + 3) - 2$",
    },
    {
      problem: "A slide's profile $y = f(x)$ is mirrored for the other side. Equation?",
      steps: [
        { step: "Mirror in the y-axis", result: "inside minus" },
        { step: "So", result: "$y = f(-x)$" },
      ],
      answer: "$y = f(-x)$",
    },
  ],
  exit: [
    { prompt: "$f(x) + 4$:", answer: "Up 4" },
    { prompt: "$f(x - 5)$:", answer: "Right 5" },
    { prompt: "The vertex (0, 0) of $y = x^2$ on $y = (x - 4)^2 + 1$?", answer: "(4, 1)" },
  ],
};

const exponentialContext: TeachPlan = {
  lesson: "gh-graphs/exponential-context",
  preflight: [
    {
      prompt: "500 doubled 3 times?",
      answer: "4000",
      reteach: "Double three times: 1000, 2000, 4000.",
    },
    { prompt: "$2^4$", answer: "16", reteach: "Keep doubling: 2, 4, 8, 16." },
    {
      prompt: "Falling 20%: what's kept?",
      answer: "80%: × 0.8",
      reteach: "What is kept: 100% − 20% = 80%.",
    },
  ],
  problem: {
    title: "Bacteria",
    context: "A dish has 500 bacteria. They double every hour: $P = 500 \\times 2^t$.",
    find: "When they first pass 10 000.",
    steps: [
      { step: "a: the start", result: "500" },
      { step: "b: the multiplier", result: "2" },
      { step: "Try t", result: "t = 4: 8000; t = 5: 16 000" },
    ],
    answer: "During the 5th hour",
  },
  nonExample: {
    text: "$P = 500 + 200t$",
    why: "Adding the same each step: linear, not exponential.",
  },
  hinge: {
    prompt: "300 trees, falling 20% a year. The model is…",
    options: [
      { text: "$300 \\times 0.2^t$", means: "That keeps 20%, not 80%." },
      { text: "$300 \\times 0.8^t$", correct: true, means: "80% kept each year." },
      { text: "$300 - 0.2t$", means: "Linear." },
    ],
  },
  faded: [
    {
      problem: "$P = 50 \\times 3^t$: start value?",
      steps: [
        { step: "t = 0", result: "$3^0 = 1$" },
        { step: "So", result: "50" },
      ],
      answer: "50",
    },
    {
      problem: "$P = 100 \\times 0.7^t$ is…",
      steps: [
        { step: "b = 0.7", result: "keeps 70%" },
        { step: "So", result: "30% decay" },
      ],
      answer: "30% decay",
    },
    {
      problem: "Through (0, 3) and (2, 48). b?",
      steps: [
        { step: "a", result: "3" },
        { step: "$b^2 = 16$", result: "b = 4" },
        { step: "So", result: "4" },
      ],
      answer: "4",
    },
  ],
  youDo: {
    problem: "A car worth £15 000 loses 15% a year. Write the model; value after 3 years?",
    steps: [
      { step: "a: the start", result: "15 000" },
      { step: "b: the multiplier", result: "0.85" },
      { step: "$V = 15\\,000 \\times 0.85^3$", result: "£9211.88" },
    ],
    answer: "$V = 15\\,000 \\times 0.85^t$; £9211.88",
  },
  change: [
    {
      prompt: "(0, 3) and (1, 6): b?",
      answer: "2",
      vary: (r) => {
        const [a, b] = [r.int(2, 9), r.int(2, 5)];
        return { prompt: `${pt(0, a)} and ${pt(1, a * b)}: b?`, answer: `${b}` };
      },
    },
    {
      prompt: "(0, 3) and (2, 12)?",
      changed: "Two steps.",
      answer: "2",
      vary: (r) => {
        const [a, b] = [r.int(2, 9), r.int(2, 3)];
        return { prompt: `${pt(0, a)} and ${pt(2, a * b * b)}: b?`, answer: `${b}` };
      },
    },
    {
      prompt: "(0, 3) and (2, 48)?",
      changed: "48.",
      answer: "4",
      vary: (r) => {
        const [a, b] = [r.int(2, 6), r.int(4, 6)];
        return { prompt: `${pt(0, a)} and ${pt(2, a * b * b)}: b?`, answer: `${b}` };
      },
    },
    {
      prompt: "(0, 200) and (1, 180)?",
      changed: "Falling.",
      answer: "0.9",
      vary: (r) => {
        const [a, b] = [100 * r.int(1, 9), r.pick([0.5, 0.6, 0.7, 0.75, 0.8, 0.85, 0.9, 0.95])];
        return { prompt: `${pt(0, a)} and ${pt(1, round(a * b, 2))}: b?`, answer: tn(b) };
      },
    },
    {
      prompt: "(0, 1000) and (1, 1050)?",
      changed: "Growth.",
      answer: "1.05",
      vary: (r) => {
        const [a, b] = [100 * r.int(1, 20), r.pick([1.02, 1.03, 1.04, 1.05, 1.1, 1.2, 1.25, 1.5])];
        return { prompt: `${pt(0, a)} and ${pt(1, round(a * b, 2))}: b?`, answer: tn(b) };
      },
    },
  ],
  unknown: [
    {
      prompt: "(0, 5) and (1, 15): b?",
      answer: "3",
      vary: (r) => {
        const [a, b] = [r.int(2, 9), r.int(2, 6)];
        return { prompt: `${pt(0, a)} and ${pt(1, a * b)}: b?`, answer: `${b}` };
      },
    },
    {
      prompt: "b = 1.2 means…",
      answer: "20% growth",
      vary: (r) => {
        const b = r.pick([1.05, 1.1, 1.15, 1.3, 1.5, 0.9, 0.8, 0.95, 0.75]);
        const p = round(Math.abs(b - 1) * 100, 0);
        return { prompt: `b = ${tn(b)} means…`, answer: `${p}% ${b > 1 ? "growth" : "decay"}` };
      },
    },
    {
      prompt: "Start value of $P = 80 \\times 1.1^t$?",
      answer: "80",
      vary: (r) => {
        const [a, b] = [10 * r.int(2, 50), r.pick([1.05, 1.1, 1.2, 0.9, 0.8, 1.5])];
        return { prompt: `Start value of $P = ${a} \\times ${b}^t$?`, answer: `${a}` };
      },
    },
    {
      prompt: "When does $200 \\times 0.9^t$ fall below 150? (whole t)",
      answer: "t = 3",
      vary: (r) => {
        const [a, b, f] = [
          100 * r.int(1, 10),
          r.pick([0.8, 0.85, 0.9, 0.95]),
          r.pick([0.5, 0.6, 0.75]),
        ];
        const c = a * f;
        let t = 0;
        while (a * b ** t >= c) t++;
        if (t < 2 || Math.abs(a * b ** t - c) < 0.5 || Math.abs(a * b ** (t - 1) - c) < 0.5)
          reject();
        return {
          prompt: `When does $${a} \\times ${b}^t$ fall below ${tn(c)}? (whole t)`,
          answer: `t = ${t}`,
        };
      },
    },
  ],
  contexts: [
    {
      problem: "A town of 1000 grows 50% every 10 years. After 30 years?",
      steps: [
        { step: "$1000 \\times 1.5^3$", result: "3375" },
        { step: "So", result: "3375" },
      ],
      answer: "3375",
    },
    {
      problem: "A phone's value: $V = 600 \\times 0.75^t$. After 2 years?",
      steps: [
        { step: "$0.75^2$", result: "0.5625" },
        { step: "× 600", result: "£337.50" },
      ],
      answer: "£337.50",
    },
  ],
  exit: [
    { prompt: "$P = 50 \\times 3^t$: start value?", answer: "50" },
    { prompt: "$P = 100 \\times 0.7^t$ is…", answer: "30% decay" },
    { prompt: "200 cells triple each day. After 3 days?", answer: "5400" },
  ],
};

const gradients: TeachPlan = {
  lesson: "gh-graphs/gradients",
  preflight: [
    {
      prompt: "Gradient between (1, 0) and (4, 6)?",
      answer: "2",
      reteach: "Gradient is rise 6 over run 3.",
    },
    { prompt: "$\\frac{2^2}{2}$", answer: "2", reteach: "Square 2, then halve: $4 \\div 2$." },
    {
      prompt: "A tangent touches a curve…",
      answer: "At one point",
      reteach: "It matches the curve's slope there.",
    },
  ],
  problem: {
    title: "How steep, right there?",
    context: "A ball rolls $y = \\frac{x^2}{2}$ metres in x seconds. The graph is a curve.",
    find: "How fast it's going at 2 seconds.",
    steps: [
      { step: "Draw a tangent at (2, 2)", result: "touching the curve" },
      { step: "Two points far apart", result: "(1, 0) and (4, 6)" },
      { step: "Rise ÷ run", result: "$6 \\div 3 = 2$" },
    ],
    answer: "About 2 m/s",
  },
  nonExample: {
    text: "A straight line's gradient.",
    why: "The same everywhere: no tangent needed.",
  },
  hinge: {
    prompt: "A tangent through (1, 0) and (4, 6). Its gradient is…",
    options: [
      { text: "$\\frac12$", means: "Run over rise: upside down." },
      { text: "2", correct: true, means: "$\\frac{6}{3}$." },
      { text: "6", means: "Just the rise." },
    ],
  },
  faded: [
    {
      problem: "Gradient at a turning point.",
      steps: [
        { step: "Tangent", result: "flat" },
        { step: "So", result: "0" },
      ],
      answer: "0",
    },
    {
      problem: "Tangent through (0, 2) and (3, 8).",
      steps: [
        { step: "Rise", result: "6" },
        { step: "÷ run 3", result: "2" },
      ],
      answer: "2",
    },
    {
      problem: "Tangent through (1, 6) and (3, 2).",
      steps: [
        { step: "Rise", result: "−4" },
        { step: "Run", result: "2" },
        { step: "So", result: "−2" },
      ],
      answer: "−2",
    },
  ],
  youDo: {
    problem:
      "A cooling curve: the tangent at 5 minutes passes through (2, 70) and (8, 40). Rate of cooling?",
    steps: [
      { step: "Draw a tangent", result: "at t = 5" },
      { step: "Two points", result: "(2, 70), (8, 40)" },
      { step: "Rise ÷ run", result: "$-30 \\div 6 = -5$" },
    ],
    answer: "−5 °C per minute",
  },
  change: [
    {
      prompt: "Through (1, 0) and (4, 6)?",
      answer: "2",
      vary: (r) => {
        const [x1, d, m, y1] = [r.int(0, 4), r.int(1, 4), r.int(1, 5), r.int(0, 6)];
        return { prompt: `Through ${pt(x1, y1)} and ${pt(x1 + d, y1 + m * d)}?`, answer: `${m}` };
      },
    },
    {
      prompt: "(0, 2) and (2, 10)?",
      changed: "Steeper.",
      answer: "4",
      vary: (r) => {
        const [y1, d, m] = [r.int(0, 6), r.int(1, 4), r.int(2, 6)];
        return { prompt: `Through ${pt(0, y1)} and ${pt(d, y1 + m * d)}?`, answer: `${m}` };
      },
    },
    {
      prompt: "(1, 6) and (3, 2)?",
      changed: "Falling.",
      answer: "−2",
      vary: (r) => {
        const [x1, d, m, y2] = [r.int(0, 4), r.int(1, 4), r.int(1, 5), r.int(0, 6)];
        return { prompt: `Through ${pt(x1, y2 + m * d)} and ${pt(x1 + d, y2)}?`, answer: tn(-m) };
      },
    },
    {
      prompt: "(2, 3) and (6, 5)?",
      changed: "Gentle.",
      answer: "0.5",
      vary: (r) => {
        const [x1, y1, d] = [r.int(0, 5), r.int(0, 6), r.int(1, 4)];
        return { prompt: `Through ${pt(x1, y1)} and ${pt(x1 + 2 * d, y1 + d)}?`, answer: "0.5" };
      },
    },
    {
      prompt: "(0, 4) and (5, 4)?",
      changed: "Flat.",
      answer: "0",
      vary: (r) => {
        const [x1, d, y] = [r.int(0, 5), r.int(1, 6), r.int(1, 9)];
        return { prompt: `Through ${pt(x1, y)} and ${pt(x1 + d, y)}?`, answer: "0" };
      },
    },
  ],
  unknown: [
    { prompt: "A line joining two points on a curve is a…", answer: "Chord" },
    { prompt: "Why pick tangent points far apart?", answer: "More accurate" },
    { prompt: "A tangent's gradient on distance–time gives…", answer: "Speed at that instant" },
    { prompt: "Negative gradient means…", answer: "Decreasing there" },
  ],
  contexts: [
    {
      problem: "A plant's height curve: tangent at week 4 through (2, 5) and (6, 13). Growth rate?",
      steps: [
        { step: "Rise ÷ run", result: "$8 \\div 4$" },
        { step: "So", result: "2 cm/week" },
      ],
      answer: "2 cm per week",
    },
    {
      problem: "A car's distance curve: tangent at 10 s through (5, 50) and (15, 250). Speed?",
      steps: [
        { step: "Rise ÷ run", result: "$200 \\div 10$" },
        { step: "So", result: "20 m/s" },
      ],
      answer: "20 m/s",
    },
  ],
  exit: [
    { prompt: "Gradient at a turning point?", answer: "0" },
    { prompt: "Tangent through (0, 2) and (3, 8)?", answer: "2" },
    {
      prompt: "A tank's volume curve: tangent through (1, 10) and (5, 30). Rate?",
      answer: "5 per unit time",
    },
  ],
};

const areas: TeachPlan = {
  lesson: "gh-graphs/areas",
  preflight: [
    { prompt: "Triangle, base 10, height 20?", answer: "100", reteach: "Half of base × height." },
    {
      prompt: "Trapezium: sides 3 and 5, width 2?",
      answer: "8",
      reteach: "$\\frac12(3 + 5) \\times 2$.",
    },
    { prompt: "Rectangle 20 by 20?", answer: "400", reteach: "Area is length times width." },
  ],
  problem: {
    title: "Distance from speed",
    context: "A car speeds up from 0 to 20 m/s in 10 s, then holds 20 m/s for 20 s.",
    find: "How far it goes.",
    steps: [
      { step: "Split into shapes", result: "triangle, rectangle" },
      { step: "Each area", result: "100 and 400" },
      { step: "Add", result: "500" },
    ],
    answer: "500 m",
  },
  nonExample: {
    text: "The gradient of the first part.",
    why: "That's acceleration, not distance.",
  },
  hinge: {
    prompt: "Strips width 2, heights 1, 3, 7. The trapezium total is…",
    options: [
      { text: "7", means: "Halved again." },
      { text: "14", correct: true, means: "4 + 10." },
      { text: "22", means: "Added the heights × 2." },
    ],
  },
  faded: [
    {
      problem: "Area under $v = 10$ from 0 to 5.",
      steps: [
        { step: "Rectangle", result: "$10 \\times 5$" },
        { step: "So", result: "50" },
      ],
      answer: "50",
    },
    {
      problem: "Trapezium heights 2, 4, width 1.",
      steps: [
        { step: "Average height", result: "3" },
        { step: "× width", result: "3" },
      ],
      answer: "3",
    },
    {
      problem: "$y = x^2$ from 0 to 4, strips width 1: estimate.",
      steps: [
        { step: "Heights", result: "0, 1, 4, 9, 16" },
        { step: "Trapezia", result: "0.5, 2.5, 6.5, 12.5" },
        { step: "Add", result: "22" },
      ],
      answer: "22",
    },
  ],
  youDo: {
    problem: "A train: 0 to 30 m/s in 20 s, steady for 40 s, then stops in 10 s. Distance?",
    steps: [
      { step: "Split into shapes", result: "triangle, rectangle, triangle" },
      { step: "Each area", result: "300, 1200, 150" },
      { step: "Add", result: "1650" },
    ],
    answer: "1650 m",
  },
  change: [
    {
      prompt: "Width 1, heights 0, 1, 4?",
      answer: "3",
      vary: (r) => {
        const [a, b, c] = [r.int(0, 9), r.int(0, 9), r.int(0, 9)];
        return { prompt: `Width 1, heights ${a}, ${b}, ${c}?`, answer: tn((a + 2 * b + c) / 2) };
      },
    },
    {
      prompt: "Width 2, heights 0, 4, 16?",
      changed: "Wider.",
      answer: "24",
      vary: (r) => {
        const [a, b, c] = [r.int(0, 9), r.int(0, 9), r.int(0, 16)];
        return { prompt: `Width 2, heights ${a}, ${b}, ${c}?`, answer: `${a + 2 * b + c}` };
      },
    },
    {
      prompt: "Width 1, heights 2, 2, 2?",
      changed: "Flat.",
      answer: "4",
      vary: (r) => {
        const [w, h] = [r.int(1, 4), r.int(1, 9)];
        return { prompt: `Width ${w}, heights ${h}, ${h}, ${h}?`, answer: `${2 * w * h}` };
      },
    },
    {
      prompt: "Width 2, heights 1, 3, 7?",
      changed: "New.",
      answer: "14",
      vary: (r) => {
        const [a, b, c] = draw(r, range(0, 12), 3, (p, q, s) => p < q && q < s);
        return { prompt: `Width 2, heights ${a}, ${b}, ${c}?`, answer: `${a + 2 * b + c}` };
      },
    },
    {
      prompt: "Width 1, heights 5, 3, 1?",
      changed: "Falling.",
      answer: "6",
      vary: (r) => {
        const [c, b, a] = draw(r, range(0, 12), 3, (p, q, s) => p < q && q < s);
        return { prompt: `Width 1, heights ${a}, ${b}, ${c}?`, answer: tn((a + 2 * b + c) / 2) };
      },
    },
  ],
  unknown: [
    { prompt: "For a curve bending upwards, trapezia…", answer: "Overestimate" },
    { prompt: "More, thinner strips make the estimate…", answer: "Better" },
    { prompt: "Area under a velocity–time graph means…", answer: "Distance" },
    { prompt: "Units: m/s × s =", answer: "m" },
  ],
  contexts: [
    {
      problem: "A cyclist: 0 to 8 m/s in 4 s, steady for 6 s. Distance?",
      steps: [
        { step: "Triangle", result: "16" },
        { step: "Rectangle", result: "48: total 64" },
      ],
      answer: "64 m",
    },
    {
      problem: "Water flow (litres/s) is 2, 4, 6 at 0, 10, 20 s. Litres in 20 s, by trapezia?",
      steps: [
        { step: "$\\frac12(2 + 4) \\times 10$", result: "30" },
        { step: "$\\frac12(4 + 6) \\times 10$", result: "50: total 80" },
      ],
      answer: "80 litres",
    },
  ],
  exit: [
    { prompt: "Area under $v = 10$ from 0 to 5?", answer: "50" },
    { prompt: "Trapezium heights 2, 4, width 1?", answer: "3" },
    { prompt: "A lift: 0 to 4 m/s in 2 s, steady for 5 s. Distance?", answer: "24 m" },
  ],
};

const velocityTime: TeachPlan = {
  lesson: "gh-graphs/velocity-time",
  preflight: [
    {
      prompt: "Gradient from (0, 0) to (10, 20)?",
      answer: "2",
      reteach: "Gradient is rise 20 over run 10.",
    },
    {
      prompt: "Area of a 20 by 20 rectangle?",
      answer: "400",
      reteach: "Area is length times width.",
    },
    {
      prompt: "Units of acceleration?",
      answer: "m/s²",
      reteach: "Metres per second, each second.",
    },
  ],
  problem: {
    title: "What the graph tells you",
    context: "A car's velocity–time graph rises from 0 to 20 m/s in 10 s, then is level for 20 s.",
    find: "Its first acceleration, and its distance.",
    steps: [
      { step: "Gradient: acceleration", result: "$20 \\div 10 = 2$ m/s²" },
      { step: "Area: distance", result: "$100 + 400$" },
      { step: "So", result: "500 m" },
    ],
    answer: "2 m/s²; 500 m",
  },
  nonExample: {
    text: "A distance–time graph.",
    why: "There the gradient is speed, and area means nothing.",
  },
  hinge: {
    prompt: "The car's total distance is…",
    options: [
      { text: "600 m", means: "Treated it as one rectangle." },
      { text: "500 m", correct: true, means: "Triangle 100 + rectangle 400." },
      { text: "2 m", means: "That's the acceleration." },
    ],
  },
  faded: [
    {
      problem: "0 to 30 m/s in 6 s: acceleration?",
      steps: [
        { step: "Gradient", result: "$30 \\div 6$" },
        { step: "So", result: "5 m/s²" },
      ],
      answer: "5 m/s²",
    },
    {
      problem: "Steady 15 m/s for 10 s: distance?",
      steps: [
        { step: "Rectangle", result: "$15 \\times 10$" },
        { step: "So", result: "150 m" },
      ],
      answer: "150 m",
    },
    {
      problem: "10 to 20 m/s over 10 s: distance?",
      steps: [
        { step: "Trapezium", result: "$\\frac12(10 + 20) \\times 10$" },
        { step: "So", result: "150" },
        { step: "Units", result: "150 m" },
      ],
      answer: "150 m",
    },
  ],
  youDo: {
    problem: "A bus slows from 12 m/s to 0 in 8 s. Its deceleration and stopping distance?",
    steps: [
      { step: "Gradient: acceleration", result: "$-12 \\div 8 = -1.5$ m/s²" },
      { step: "Area: distance", result: "$\\frac12 \\times 8 \\times 12$" },
      { step: "So", result: "48 m" },
    ],
    answer: "−1.5 m/s²; 48 m",
  },
  change: [
    {
      prompt: "Steady 15 m/s for 10 s?",
      answer: "150 m",
      vary: (r) => {
        const [v, t] = [r.int(2, 30), r.int(2, 20)];
        return { prompt: `Steady ${v} m/s for ${t} s?`, answer: `${v * t} m` };
      },
    },
    {
      prompt: "0 to 20 m/s over 10 s?",
      changed: "Speeding up.",
      answer: "100 m",
      vary: (r) => {
        const [v, t] = [2 * r.int(2, 15), r.int(2, 20)];
        return { prompt: `0 to ${v} m/s over ${t} s?`, answer: `${(v * t) / 2} m` };
      },
    },
    {
      prompt: "10 to 20 m/s over 10 s?",
      changed: "Not from 0.",
      answer: "150 m",
      vary: (r) => {
        const [u, v, t] = [r.int(2, 15), r.int(16, 30), 2 * r.int(1, 10)];
        return { prompt: `${u} to ${v} m/s over ${t} s?`, answer: `${((u + v) * t) / 2} m` };
      },
    },
    {
      prompt: "The whole journey (0–10 up, 20 s steady)?",
      changed: "All.",
      answer: "500 m",
      vary: (r) => {
        const [v, t1, t2] = [2 * r.int(2, 15), r.int(2, 15), r.int(5, 30)];
        return {
          prompt: `The whole journey (0 to ${v} m/s in ${t1} s, then ${t2} s steady)?`,
          answer: `${tn((v * t1) / 2 + v * t2)} m`,
        };
      },
    },
    {
      prompt: "20 to 0 m/s over 5 s?",
      changed: "Stopping.",
      answer: "50 m",
      vary: (r) => {
        const [v, t] = [2 * r.int(2, 15), r.int(2, 12)];
        return { prompt: `${v} to 0 m/s over ${t} s?`, answer: `${(v * t) / 2} m` };
      },
    },
  ],
  unknown: [
    { prompt: "Gradient of a velocity–time graph:", answer: "Acceleration" },
    { prompt: "Area under it:", answer: "Distance" },
    { prompt: "A flat section means…", answer: "Steady speed" },
    { prompt: "A line sloping down means…", answer: "Slowing down" },
  ],
  contexts: [
    {
      problem: "A sprinter: 0 to 10 m/s in 4 s, steady for 6 s. Distance?",
      steps: [
        { step: "Triangle", result: "20" },
        { step: "Rectangle", result: "60: total 80" },
      ],
      answer: "80 m",
    },
    {
      problem: "A plane: 0 to 80 m/s in 40 s on the runway. Acceleration?",
      steps: [
        { step: "Gradient", result: "$80 \\div 40$" },
        { step: "So", result: "2 m/s²" },
      ],
      answer: "2 m/s²",
    },
  ],
  exit: [
    { prompt: "Gradient of a velocity–time graph:", answer: "Acceleration" },
    { prompt: "0 to 30 m/s in 6 s: acceleration?", answer: "5 m/s²" },
    { prompt: "A scooter: steady 6 m/s for 25 s. Distance?", answer: "150 m" },
  ],
};

export const ghGraphsPlans: TeachPlan[] = [
  exponential,
  trigGraphs,
  transformations,
  exponentialContext,
  gradients,
  areas,
  velocityTime,
];
