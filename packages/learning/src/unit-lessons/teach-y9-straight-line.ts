// Teacher plans for Year 9, Straight-line graphs: the gradient, the intercept, parallel lines,
// rearranging into y = mx + c, and what a line means. See teach-plan.ts for the stages.
import type { TeachPlan } from "./teach-plan.ts";
import { tn, round, range, reject, draw, poly, pt } from "./vary.ts";

const gradient: TeachPlan = {
  lesson: "y9-straight-line/gradient",
  preflight: [
    {
      prompt: "Which line is steeper: $y = 3x$ or $y = x$?",
      answer: "$y = 3x$",
      reteach: "Up 3 for each 1 across beats up 1.",
    },
    {
      prompt: "How far is it from 2 to 6?",
      answer: "4",
      reteach: "The distance between them: 6 − 2 = 4.",
    },
    { prompt: "What is $-3 - 5$?", answer: "$-8$", reteach: "Start at −3 and go down 5." },
  ],
  problem: {
    title: "Is the ramp too steep?",
    context: "A wheelchair ramp rises 0.5 m over 5 m. Its gradient can be 0.083 at most.",
    find: "Whether it is too steep.",
    steps: [
      { step: "Up", result: "0.5 m" },
      { step: "Across", result: "5 m" },
      { step: "Gradient = up ÷ across", result: "$0.5 \\div 5 = 0.1$" },
    ],
    answer: "Too steep: 0.1 is more than 0.083",
  },
  nonExample: {
    text: "Up ÷ across using 0.5 m and the slope's own length.",
    why: "Across is the flat distance, not the sloping one. Use the horizontal 5 m.",
  },
  hinge: {
    prompt: "The gradient from (0, 5) to (4, −3) is…",
    options: [
      { text: "2", means: "Lost the minus: y goes down." },
      { text: "−2", correct: true, means: "$-8 \\div 4$." },
      { text: "−0.5", means: "Across ÷ up." },
    ],
  },
  faded: [
    {
      problem: "The gradient through (2, 1) and (6, 9)?",
      steps: [
        { step: "Up and across", result: "8 and 4" },
        { step: "Divide", result: "2" },
      ],
      answer: "2",
    },
    {
      problem: "The gradient through (1, 2) and (3, 8)?",
      steps: [
        { step: "Up and across", result: "6 and 2" },
        { step: "Divide", result: "3" },
      ],
      answer: "3",
    },
    {
      problem: "The gradient through (0, 6) and (3, 0)?",
      steps: [
        { step: "Up", result: "$0 - 6 = -6$" },
        { step: "Across", result: "$3 - 0 = 3$" },
        { step: "Divide", result: "−2" },
      ],
      answer: "−2",
    },
  ],
  youDo: {
    problem: "The gradient through (−1, 4) and (3, 6)?",
    steps: [
      { step: "Up: take the y-values away", result: "$6 - 4 = 2$" },
      { step: "Across, in the same order", result: "$3 - (-1) = 4$" },
      { step: "Gradient = up ÷ across", result: "0.5" },
    ],
    answer: "0.5",
  },
  change: [
    {
      prompt: "(0, 0) to (2, 6)?",
      answer: "3",
      vary: (r) => {
        const [a, m] = [r.int(1, 6), r.int(1, 6)];
        return { prompt: `(0, 0) to ${pt(a, a * m)}?`, answer: `${m}` };
      },
    },
    {
      prompt: "(0, 0) to (3, 6)?",
      changed: "Further across.",
      answer: "2",
      vary: (r) => {
        const [a, m] = [r.int(1, 6), r.int(1, 6)];
        return { prompt: `(0, 0) to ${pt(a, a * m)}?`, answer: `${m}` };
      },
    },
    {
      prompt: "(0, 0) to (6, 3)?",
      changed: "Swapped.",
      answer: "0.5",
      vary: (r) => {
        const m = r.pick([0.5, 0.25, 0.2, 1.5, 2.5]);
        const xs = range(2, 9).filter((x) => Number.isInteger(x * m));
        const x = r.pick(xs);
        return { prompt: `(0, 0) to ${pt(x, x * m)}?`, answer: tn(m) };
      },
    },
    {
      prompt: "(0, 6) to (2, 0)?",
      changed: "Going down.",
      answer: "−3",
      vary: (r) => {
        const [a, m] = [r.int(1, 6), r.int(1, 6)];
        return { prompt: `${pt(0, a * m)} to ${pt(a, 0)}?`, answer: tn(-m) };
      },
    },
    {
      prompt: "(0, 4) to (5, 4)?",
      changed: "Flat.",
      answer: "0",
      vary: (r) => {
        const [a, c] = [r.int(1, 9), r.int(-5, 9)];
        return { prompt: `${pt(0, c)} to ${pt(a, c)}?`, answer: "0" };
      },
    },
  ],
  unknown: [
    {
      prompt: "Gradient 2, from (1, 3) across 4. Where is the other point?",
      answer: "(5, 11)",
      vary: (r) => {
        const [m, x, y, a] = [r.int(-3, 5), r.int(0, 5), r.int(0, 9), r.int(2, 6)];
        if (m === 0) reject();
        return {
          prompt: `Gradient ${tn(m)}, from ${pt(x, y)} across ${a}. Where is the other point?`,
          answer: pt(x + a, y + m * a),
        };
      },
    },
    {
      prompt: "(2, k) and (4, 10) have gradient 3. Find k.",
      answer: "4",
      vary: (r) => {
        const [m, x, k, a] = [r.int(1, 5), r.int(0, 5), r.int(-3, 9), r.int(1, 4)];
        return {
          prompt: `(${tn(x)}, k) and ${pt(x + a, k + m * a)} have gradient ${m}. Find k.`,
          answer: tn(k),
        };
      },
    },
    {
      prompt: "A line slopes down from left to right. Its gradient is…",
      answer: "Negative",
      vary: (r) => {
        const [way, answer] = r.pick([
          ["slopes down from left to right", "Negative"],
          ["slopes up from left to right", "Positive"],
          ["is flat", "0"],
        ] as const);
        return { prompt: `A line ${way}. Its gradient is…`, answer };
      },
    },
    {
      prompt: "Gradient 0.083 and a 0.5 m rise. About how far across?",
      answer: "6 m",
      vary: (r) => {
        const [rise, a] = [r.pick([0.5, 1]), r.int(2, 12)];
        return {
          prompt: `Gradient ${tn(round(rise / a, 3))} and a ${tn(rise)} m rise. About how far across?`,
          answer: `${a} m`,
        };
      },
    },
  ],
  contexts: [
    {
      problem: "A road rises 30 m over 600 m. Its gradient, as a decimal?",
      steps: [
        { step: "Up ÷ across", result: "$30 \\div 600$" },
        { step: "Work it out", result: "0.05" },
      ],
      answer: "0.05 (1 in 20)",
    },
    {
      problem: "A roof rises 3 m over 4 m across. Its gradient?",
      steps: [
        { step: "Up ÷ across", result: "$3 \\div 4$" },
        { step: "Work it out", result: "0.75" },
      ],
      answer: "0.75",
    },
  ],
  exit: [
    { prompt: "The gradient through (1, 2) and (3, 8)?", answer: "3" },
    { prompt: "(1, k) and (3, 9) have gradient 2. Find k.", answer: "5" },
    { prompt: "A ramp rises 0.4 m over 8 m. Is it under the 0.083 limit?", answer: "Yes: 0.05" },
  ],
};

const intercept: TeachPlan = {
  lesson: "y9-straight-line/intercept",
  preflight: [
    {
      prompt: "Where on a graph is x = 0?",
      answer: "On the y-axis",
      reteach: "The y-axis is where you haven't gone across at all.",
    },
    {
      prompt: "$y = 2x + 3$. Find y when $x = 0$.",
      answer: "3",
      reteach: "$2 \\times 0 = 0$, then add 3.",
    },
    { prompt: "Solve $7 = 6 + c$.", answer: "$c = 1$", reteach: "Take 6 from both sides." },
  ],
  problem: {
    title: "A taxi fare",
    context:
      "A taxi fare graph is a straight line with gradient 2 (£2 a km). A 1 km ride costs £5.",
    find: "What it costs to get in, and the line's equation.",
    steps: [
      { step: "Write $y = mx + c$ with the gradient in", result: "$y = 2x + c$" },
      { step: "Put in the point's x and y", result: "$5 = 2 \\times 1 + c$" },
      { step: "Solve for c", result: "$c = 3$" },
    ],
    answer: "£3 to get in; $y = 2x + 3$",
  },
  nonExample: {
    text: "A line through (0, 4).",
    why: "The point is on the y-axis: c is 4, read straight off. No working needed.",
  },
  hinge: {
    prompt: "Gradient 2, through (3, 11). Find c.",
    options: [
      { text: "17", means: "Added 6 instead of taking it away." },
      { text: "5", correct: true, means: "$11 - 6$." },
      { text: "11", means: "Used the y-value." },
    ],
  },
  faded: [
    {
      problem: "Gradient 3, through (2, 7). Find c.",
      steps: [
        { step: "Put in", result: "$7 = 6 + c$" },
        { step: "Solve", result: "$c = 1$" },
      ],
      answer: "$c = 1$",
    },
    {
      problem: "Gradient 3, through (2, 8). Find c.",
      steps: [
        { step: "Put in", result: "$8 = 6 + c$" },
        { step: "Solve", result: "$c = 2$" },
      ],
      answer: "$c = 2$",
    },
    {
      problem: "Gradient −2, through (4, 1). Find the equation.",
      steps: [
        { step: "Write it", result: "$y = -2x + c$" },
        { step: "Put in", result: "$1 = -8 + c$" },
        { step: "Solve", result: "$c = 9$: $y = -2x + 9$" },
      ],
      answer: "$y = -2x + 9$",
    },
  ],
  youDo: {
    problem: "Gradient 4, through (2, 5). Find the equation.",
    steps: [
      { step: "Write $y = mx + c$ with the gradient in", result: "$y = 4x + c$" },
      { step: "Put in the point's x and y", result: "$5 = 8 + c$" },
      { step: "Solve for c", result: "$c = -3$: $y = 4x - 3$" },
    ],
    answer: "$y = 4x - 3$",
  },
  change: [
    {
      prompt: "Gradient 2, through (3, 11). c?",
      answer: "5",
      vary: (r) => {
        const [m, x, c] = [r.int(1, 5), r.int(1, 5), r.int(1, 9)];
        return { prompt: `Gradient ${m}, through ${pt(x, m * x + c)}. c?`, answer: `${c}` };
      },
    },
    {
      prompt: "Gradient 2, through (3, 8)?",
      changed: "Lower point.",
      answer: "2",
      vary: (r) => {
        const [m, x, c] = [r.int(1, 5), r.int(1, 5), r.int(1, 9)];
        return { prompt: `Gradient ${m}, through ${pt(x, m * x + c)}?`, answer: `${c}` };
      },
    },
    {
      prompt: "Gradient 2, through (3, 4)?",
      changed: "Lower again.",
      answer: "−2",
      vary: (r) => {
        const [m, x, c] = [r.int(1, 5), r.int(1, 5), r.int(-9, -1)];
        return { prompt: `Gradient ${m}, through ${pt(x, m * x + c)}?`, answer: tn(c) };
      },
    },
    {
      prompt: "Gradient 2, through (0, 4)?",
      changed: "On the y-axis.",
      answer: "4",
      vary: (r) => {
        const [m, c] = [r.int(-5, 5), r.int(-9, 9)];
        if (m === 0) reject();
        return { prompt: `Gradient ${tn(m)}, through ${pt(0, c)}?`, answer: tn(c) };
      },
    },
    {
      prompt: "Gradient −2, through (3, 4)?",
      changed: "Negative gradient.",
      answer: "10",
      vary: (r) => {
        const [m, x, c] = [r.int(-5, -1), r.int(1, 5), r.int(-3, 12)];
        return { prompt: `Gradient ${tn(m)}, through ${pt(x, m * x + c)}?`, answer: tn(c) };
      },
    },
  ],
  unknown: [
    {
      prompt: "$y = 3x + 1$ goes through (k, 13). Find k.",
      answer: "4",
      vary: (r) => {
        const [m, c, k] = [r.int(2, 6), r.int(-5, 9), r.int(1, 9)];
        return {
          prompt: `$y = ${poly([m, "x"], [c, ""])}$ goes through (k, ${tn(m * k + c)}). Find k.`,
          answer: `${k}`,
        };
      },
    },
    {
      prompt: "$y = mx + 2$ goes through (3, 14). Find m.",
      answer: "4",
      vary: (r) => {
        const [m, c, x] = [r.int(2, 6), r.int(1, 9), r.int(2, 6)];
        return {
          prompt: `$y = mx + ${c}$ goes through ${pt(x, m * x + c)}. Find m.`,
          answer: `${m}`,
        };
      },
    },
    {
      prompt: "Where does $y = 6 - x$ cross the y-axis?",
      answer: "(0, 6)",
      vary: (r) => {
        const [c, m] = [r.int(2, 12), r.int(1, 5)];
        return {
          prompt: `Where does $y = ${c} - ${m === 1 ? "" : m}x$ cross the y-axis?`,
          answer: pt(0, c),
        };
      },
    },
    {
      prompt: "The line through (0, 3) and (2, 7)?",
      answer: "$y = 2x + 3$",
      vary: (r) => {
        const [c, m, x] = [r.int(-5, 9), r.int(-4, 5), r.int(1, 5)];
        if (m === 0 || c === 0) reject();
        return {
          prompt: `The line through ${pt(0, c)} and ${pt(x, m * x + c)}?`,
          answer: `$y = ${poly([m, "x"], [c, ""])}$`,
        };
      },
    },
  ],
  contexts: [
    {
      problem: "A plumber charges £40 an hour; 3 hours cost £150. What is the call-out fee?",
      steps: [
        { step: "Put in", result: "$150 = 40 \\times 3 + c$" },
        { step: "Solve", result: "$c = 30$" },
      ],
      answer: "£30",
    },
    {
      problem:
        "A candle burns 2 cm an hour; after 3 hours it's 9 cm. How tall was it at the start?",
      steps: [
        { step: "Put in", result: "$9 = -2 \\times 3 + c$" },
        { step: "Solve", result: "$c = 15$" },
      ],
      answer: "15 cm",
    },
  ],
  exit: [
    { prompt: "The intercept of $y = 4x + 7$?", answer: "7" },
    { prompt: "Gradient 3, through (2, 8). Find c.", answer: "2" },
    { prompt: "A gym: £20 a month; 6 months cost £170. The joining fee?", answer: "£50" },
  ],
};

const parallel: TeachPlan = {
  lesson: "y9-straight-line/parallel",
  preflight: [
    { prompt: "The gradient of $y = 3x + 1$?", answer: "3", reteach: "The number multiplying x." },
    {
      prompt: "The intercept of $y = 3x + 1$?",
      answer: "1",
      reteach: "The number on its own: where it crosses the y-axis.",
    },
    {
      prompt: "Gradient 5 through (1, 9): find c.",
      answer: "4",
      reteach: "$9 = 5 + c$, so $c = 4$.",
    },
  ],
  problem: {
    title: "Railway tracks",
    context:
      "One rail is $y = 2x + 1$. The other crosses the y-axis at 4, and never gets any closer.",
    find: "Its equation.",
    steps: [
      { step: "Copy the gradient: parallel lines share m", result: "$m = 2$" },
      { step: "Find c: read it", result: "$c = 4$" },
      { step: "Write $y = mx + c$", result: "$y = 2x + 4$" },
    ],
    answer: "$y = 2x + 4$",
  },
  nonExample: {
    text: "$y = 2x + 1$ and $y = 3x + 1$",
    why: "Same intercept, different gradients: they meet at (0, 1). Parallel needs the same gradient.",
  },
  hinge: {
    prompt: "Parallel to $y = 5x + 2$, through (1, 9). The line is…",
    options: [
      { text: "$y = 4x + 5$", means: "Swapped m and c." },
      { text: "$y = 5x + 4$", correct: true, means: "m = 5; $9 = 5 + c$." },
      { text: "$y = 5x + 9$", means: "Used the y-value as c." },
    ],
  },
  faded: [
    {
      problem: "Parallel to $y = 4x - 1$, crossing the y-axis at 6.",
      steps: [
        { step: "m and c", result: "4 and 6" },
        { step: "The line", result: "$y = 4x + 6$" },
      ],
      answer: "$y = 4x + 6$",
    },
    {
      problem: "Parallel to $y = 3x + 1$, through (0, 5).",
      steps: [
        { step: "m and c", result: "3 and 5" },
        { step: "The line", result: "$y = 3x + 5$" },
      ],
      answer: "$y = 3x + 5$",
    },
    {
      problem: "Parallel to $y = 2x$, through (2, 9).",
      steps: [
        { step: "m", result: "2" },
        { step: "Put in the point", result: "$9 = 4 + c$, so $c = 5$" },
        { step: "The line", result: "$y = 2x + 5$" },
      ],
      answer: "$y = 2x + 5$",
    },
  ],
  youDo: {
    problem: "Parallel to $y = -3x + 2$, through (1, 4).",
    steps: [
      { step: "Copy the gradient", result: "$m = -3$" },
      { step: "Find c: put in the point", result: "$4 = -3 + c$, so $c = 7$" },
      { step: "Write $y = mx + c$", result: "$y = -3x + 7$" },
    ],
    answer: "$y = -3x + 7$",
  },
  change: [
    {
      prompt: "Parallel to $y = 5x$, through (1, 9)?",
      answer: "$y = 5x + 4$",
      vary: (r) => {
        const [m, x, c] = [r.int(2, 6), r.int(1, 4), r.int(1, 9)];
        return {
          prompt: `Parallel to $y = ${m}x$, through ${pt(x, m * x + c)}?`,
          answer: `$y = ${poly([m, "x"], [c, ""])}$`,
        };
      },
    },
    {
      prompt: "Parallel to $y = 5x$, through (2, 9)?",
      changed: "A different point.",
      answer: "$y = 5x - 1$",
      vary: (r) => {
        const [m, x, c] = [r.int(2, 6), r.int(1, 4), r.int(-5, -1)];
        return {
          prompt: `Parallel to $y = ${m}x$, through ${pt(x, m * x + c)}?`,
          answer: `$y = ${poly([m, "x"], [c, ""])}$`,
        };
      },
    },
    {
      prompt: "Parallel to $y = 5x$, through (0, 9)?",
      changed: "On the y-axis.",
      answer: "$y = 5x + 9$",
      vary: (r) => {
        const [m, c] = [r.int(2, 9), r.int(-9, 12)];
        if (c === 0) reject();
        return {
          prompt: `Parallel to $y = ${m}x$, through ${pt(0, c)}?`,
          answer: `$y = ${poly([m, "x"], [c, ""])}$`,
        };
      },
    },
    {
      prompt: "Parallel to $y = -5x$, through (1, 9)?",
      changed: "Negative gradient.",
      answer: "$y = -5x + 14$",
      vary: (r) => {
        const [m, x, y] = [r.int(2, 6), r.int(1, 4), r.int(1, 9)];
        return {
          prompt: `Parallel to $y = -${m}x$, through ${pt(x, y)}?`,
          answer: `$y = ${poly([-m, "x"], [y + m * x, ""])}$`,
        };
      },
    },
    {
      prompt: "Parallel to $y = 5x + 2$, through (0, 2)?",
      changed: "A point on it.",
      answer: "The same line",
      vary: (r) => {
        const [m, c] = [r.int(2, 9), r.int(1, 9)];
        return {
          prompt: `Parallel to $y = ${m}x + ${c}$, through ${pt(0, c)}?`,
          answer: "The same line",
        };
      },
    },
  ],
  unknown: [
    {
      prompt: "Which is parallel to $y = 4x - 3$: $y = 4x + 7$ or $y = 3x + 4$?",
      answer: "$y = 4x + 7$",
      vary: (r) => {
        const [m, n] = draw(r, range(2, 9), 2);
        const [c, d, e] = [r.int(-9, 9), r.int(1, 9), r.int(1, 9)];
        if (c === 0) reject();
        const right = `$y = ${m}x + ${d}$`;
        const wrong = `$y = ${n}x + ${e}$`;
        const [one, two] = r.bool() ? [right, wrong] : [wrong, right];
        return {
          prompt: `Which is parallel to $y = ${poly([m, "x"], [c, ""])}$: ${one} or ${two}?`,
          answer: right,
        };
      },
    },
    {
      prompt: "$y = kx + 1$ is parallel to $y = 6x - 2$. Find k.",
      answer: "6",
      vary: (r) => {
        const [m, c, d] = [r.int(2, 9), r.int(1, 9), r.int(-9, 9)];
        if (d === 0) reject();
        return {
          prompt: `$y = kx + ${c}$ is parallel to $y = ${poly([m, "x"], [d, ""])}$. Find k.`,
          answer: `${m}`,
        };
      },
    },
    {
      prompt: "Are $y = 2x + 1$ and $2y = 4x + 5$ parallel?",
      answer: "Yes: both gradient 2",
      vary: (r) => {
        const [m, a, c, d] = [r.int(2, 5), r.int(2, 3), r.int(1, 9), r.int(1, 9)];
        return {
          prompt: `Are $y = ${m}x + ${c}$ and $${a}y = ${a * m}x + ${d}$ parallel?`,
          answer: `Yes: both gradient ${m}`,
        };
      },
    },
    {
      prompt: "How many lines parallel to $y = x$ go through (3, 3)?",
      answer: "One: $y = x$ itself",
    },
  ],
  contexts: [
    {
      problem:
        "Two parallel paths: one is $y = 0.5x + 2$. The other starts at (0, 6). Its equation?",
      steps: [
        { step: "m and c", result: "0.5 and 6" },
        { step: "The line", result: "$y = 0.5x + 6$" },
      ],
      answer: "$y = 0.5x + 6$",
    },
    {
      problem:
        "A fence runs along $y = 3x - 2$. A second fence, parallel, passes the gate at (2, 10). Its equation?",
      steps: [
        { step: "m", result: "3" },
        { step: "Put in", result: "$10 = 6 + c$, so $c = 4$" },
      ],
      answer: "$y = 3x + 4$",
    },
  ],
  exit: [
    {
      prompt: "Which is parallel to $y = 4x - 3$: $y = 4x + 7$ or $y = 7x + 4$?",
      answer: "$y = 4x + 7$",
    },
    { prompt: "Parallel to $y = 2x$, through (2, 9). Find c.", answer: "5" },
    {
      prompt: "A rail follows $y = 3x + 1$. A parallel rail passes (1, 8). Its equation?",
      answer: "$y = 3x + 5$",
    },
  ],
};

const rearrange: TeachPlan = {
  lesson: "y9-straight-line/rearrange",
  preflight: [
    { prompt: "Solve $2y = 10$.", answer: "$y = 5$", reteach: "Divide both sides by 2." },
    {
      prompt: "Take 3x from both sides of $y + 3x = 7$.",
      answer: "$y = 7 - 3x$",
      reteach: "Whatever you take from one side, take from the other.",
    },
    {
      prompt: "Divide every term of $2y = 6 - 4x$ by 2.",
      answer: "$y = 3 - 2x$",
      reteach: "Each term halves: 6 → 3, 4x → 2x.",
    },
  ],
  problem: {
    title: "Will the roads meet?",
    context: "One road is $y = -2x + 8$. Another is $2y + 4x = 6$.",
    find: "Whether they will ever meet.",
    steps: [
      { step: "Move the x term to the other side", result: "$2y = 6 - 4x$" },
      { step: "Divide every term by the number in front of y", result: "$y = 3 - 2x$" },
      { step: "Write it as $y = mx + c$", result: "$y = -2x + 3$" },
      { step: "Compare gradients", result: "both −2: parallel" },
    ],
    answer: "Never: they are parallel",
  },
  nonExample: {
    text: "$y = 4x + 1$",
    why: "It's already $y = mx + c$: read m and c straight off.",
  },
  hinge: {
    prompt: "Rearrange $2y + 6x = 8$. The gradient is…",
    options: [
      { text: "−6", means: "Divided only the 8 by 2." },
      { text: "6", means: "Didn't change the sign moving 6x across." },
      { text: "−3", correct: true, means: "$y = 4 - 3x$." },
    ],
  },
  faded: [
    {
      problem: "Rearrange $y - 3x = 2$.",
      steps: [
        { step: "Move the x term", result: "$y = 2 + 3x$" },
        { step: "As $y = mx + c$", result: "$y = 3x + 2$" },
      ],
      answer: "$y = 3x + 2$",
    },
    {
      problem: "Rearrange $2y = 8x + 6$.",
      steps: [
        { step: "Divide every term by 2", result: "$y = 4x + 3$" },
        { step: "Read m and c", result: "4 and 3" },
      ],
      answer: "$y = 4x + 3$",
    },
    {
      problem: "Rearrange $3y + 6x = 9$.",
      steps: [
        { step: "Move the x term", result: "$3y = 9 - 6x$" },
        { step: "Divide every term by 3", result: "$y = 3 - 2x$" },
        { step: "As $y = mx + c$", result: "$y = -2x + 3$" },
      ],
      answer: "$y = -2x + 3$",
    },
  ],
  youDo: {
    problem: "Find the gradient and intercept of $4y - 8x = 12$.",
    steps: [
      { step: "Move the x term to the other side", result: "$4y = 8x + 12$" },
      { step: "Divide every term by 4", result: "$y = 2x + 3$" },
      { step: "Read them off", result: "gradient 2, intercept 3" },
    ],
    answer: "Gradient 2, intercept 3",
  },
  change: [
    {
      prompt: "The gradient of $y + 6x = 8$?",
      answer: "−6",
      vary: (r) => {
        const [m, c] = [r.int(2, 9), r.int(1, 12)];
        return { prompt: `The gradient of $y + ${m}x = ${c}$?`, answer: tn(-m) };
      },
    },
    {
      prompt: "Of $2y + 6x = 8$?",
      changed: "A 2 in front of y.",
      answer: "−3",
      vary: (r) => {
        const [a, k, c] = [r.int(2, 5), r.int(1, 5), r.int(1, 12)];
        return { prompt: `Of $${a}y + ${a * k}x = ${c}$?`, answer: tn(-k) };
      },
    },
    {
      prompt: "Of $2y - 6x = 8$?",
      changed: "Minus, not plus.",
      answer: "3",
      vary: (r) => {
        const [a, k, c] = [r.int(2, 5), r.int(1, 5), r.int(1, 12)];
        return { prompt: `Of $${a}y - ${a * k}x = ${c}$?`, answer: `${k}` };
      },
    },
    {
      prompt: "Of $3y + 6x = 8$?",
      changed: "A 3 in front of y.",
      answer: "−2",
      vary: (r) => {
        const [a, k, c] = [r.int(2, 5), r.int(1, 5), r.int(1, 12)];
        return { prompt: `Of $${a}y + ${a * k}x = ${c}$?`, answer: tn(-k) };
      },
    },
    {
      prompt: "Of $6x - 2y = 8$?",
      changed: "y comes second, with a minus.",
      answer: "3",
      vary: (r) => {
        const [a, k, c] = [r.int(2, 5), r.int(1, 5), r.int(1, 12)];
        return { prompt: `Of $${a * k}x - ${a}y = ${c}$?`, answer: `${k}` };
      },
    },
  ],
  unknown: [
    {
      prompt: "$ky + 4x = 8$ has gradient −2. Find k.",
      answer: "2",
      vary: (r) => {
        const [a, m, c] = [r.int(2, 5), r.int(1, 5), r.int(1, 12)];
        return {
          prompt: `$ky + ${a * m}x = ${c}$ has gradient ${tn(-m)}. Find k.`,
          answer: `${a}`,
        };
      },
    },
    {
      prompt: "Are $2y = 4x + 1$ and $y = 2x - 5$ parallel?",
      answer: "Yes",
      vary: (r) => {
        const [a, m, c, d] = [r.int(2, 4), r.int(1, 5), r.int(1, 9), r.int(-9, 9)];
        if (d === 0) reject();
        const yes = r.bool();
        const n = yes ? m : m + r.pick([-1, 1]);
        if (n === 0) reject();
        return {
          prompt: `Are $${a}y = ${a * m}x + ${c}$ and $y = ${poly([n, "x"], [d, ""])}$ parallel?`,
          answer: yes ? "Yes" : "No",
        };
      },
    },
    {
      prompt: "Where does $3y + 6x = 12$ cross the y-axis?",
      answer: "(0, 4)",
      vary: (r) => {
        const [a, b, k] = [r.int(2, 5), r.int(1, 9), r.int(1, 6)];
        return {
          prompt: `Where does $${a}y + ${b}x = ${a * k}$ cross the y-axis?`,
          answer: pt(0, k),
        };
      },
    },
    {
      prompt: "Write $y = 2x + 3$ in the form $ay + bx = c$.",
      answer: "Such as $y - 2x = 3$",
      vary: (r) => {
        const [m, c] = [r.int(1, 9), r.int(1, 12)];
        return {
          prompt: `Write $y = ${poly([m, "x"], [c, ""])}$ in the form $ay + bx = c$.`,
          answer: `Such as $${poly([1, "y"], [-m, "x"])} = ${c}$`,
        };
      },
    },
  ],
  contexts: [
    {
      problem: "A pipe follows $2y + 3x = 10$. A second pipe is $y = -1.5x + 2$. Do they meet?",
      steps: [
        { step: "Rearrange", result: "$y = -1.5x + 5$" },
        { step: "Compare", result: "same gradient: parallel" },
      ],
      answer: "No: they are parallel",
    },
    {
      problem: "A ramp's edge is $5y - x = 10$. What is its gradient?",
      steps: [
        { step: "Rearrange", result: "$5y = x + 10$" },
        { step: "Divide by 5", result: "$y = 0.2x + 2$" },
      ],
      answer: "0.2",
    },
  ],
  exit: [
    { prompt: "Rearrange $y - 3x = 2$.", answer: "$y = 3x + 2$" },
    { prompt: "$ky + 6x = 10$ has gradient −3. Find k.", answer: "2" },
    {
      prompt: "Road A: $y = 3x + 1$. Road B: $2y - 6x = 4$. Do they meet?",
      answer: "No: both gradient 3",
    },
  ],
};

const meaning: TeachPlan = {
  lesson: "y9-straight-line/meaning",
  preflight: [
    {
      prompt: "In $y = 3x + 2$, the gradient and intercept?",
      answer: "3 and 2",
      reteach: "m is with x; c is on its own.",
    },
    {
      prompt: "$y = 3x + 2$. Find y when $x = 4$.",
      answer: "14",
      reteach: "$3 \\times 4 = 12$, plus 2.",
    },
    {
      prompt: "Solve $12 - 2t = 0$.",
      answer: "$t = 6$",
      reteach: "Add 2t to both sides: $2t = 12$, so $t = 6$.",
    },
  ],
  problem: {
    title: "A burning candle",
    context: "A candle's height is $h = 12 - 2t$ cm after t hours.",
    find: "How tall it is at the start, and when it burns out.",
    steps: [
      { step: "The number on its own is the start", result: "12 cm" },
      { step: "The number with t is the rate", result: "down 2 cm an hour" },
      { step: "Burns out when h = 0", result: "$12 - 2t = 0$, $t = 6$" },
    ],
    answer: "12 cm at the start; burns out after 6 hours",
  },
  nonExample: {
    text: "A line through (0, 0), such as $C = 3n$.",
    why: "There's no fixed start: c is 0. Don't read in a charge that isn't there.",
  },
  hinge: {
    prompt: "A candle: $h = 12 - 2t$. When does it burn out?",
    options: [
      { text: "After 2 hours", means: "Read the rate as the time." },
      { text: "After 12 hours", means: "Read the start as the time." },
      { text: "After 6 hours", correct: true, means: "$12 - 2t = 0$." },
    ],
  },
  faded: [
    {
      problem: "A phone plan: $C = 5n + 10$ pounds for n GB. What do 5 and 10 mean?",
      steps: [
        { step: "The start and the rate", result: "£10 a month; £5 a GB" },
        { step: "3 GB", result: "£25" },
      ],
      answer: "£10 fixed, £5 a GB; 3 GB costs £25",
    },
    {
      problem: "A taxi: $C = 2d + 4$. The cost of a 0 km ride?",
      steps: [
        { step: "The start", result: "c = 4" },
        { step: "In context", result: "£4 to get in" },
      ],
      answer: "£4",
    },
    {
      problem: "A tank: $V = 120 - 8t$ litres. When is it empty?",
      steps: [
        { step: "The start and the rate", result: "120 litres; −8 a minute" },
        { step: "Empty when V = 0", result: "$120 - 8t = 0$" },
        { step: "Solve", result: "15 minutes" },
      ],
      answer: "After 15 minutes",
    },
  ],
  youDo: {
    problem:
      "A party venue charges $C = 20g + 50$ pounds for g guests. What do the numbers mean? What do 30 guests cost?",
    steps: [
      { step: "The number on its own is the start", result: "£50 fixed charge" },
      { step: "The number with g is the rate", result: "£20 a guest" },
      { step: "30 guests", result: "$600 + 50 = £650$" },
    ],
    answer: "£50 fixed, £20 a guest; £650",
  },
  change: [
    {
      prompt: "$h = 12 - 2t$: burns out after?",
      answer: "6 hours",
      vary: (r) => {
        const [k, t] = [r.int(2, 5), r.int(2, 10)];
        return { prompt: `$h = ${k * t} - ${k}t$: burns out after?`, answer: `${t} hours` };
      },
    },
    {
      prompt: "$h = 12 - 3t$?",
      changed: "Burns faster.",
      answer: "4 hours",
      vary: (r) => {
        const [k, t] = [r.int(2, 5), r.int(2, 10)];
        return { prompt: `$h = ${k * t} - ${k}t$?`, answer: `${t} hours` };
      },
    },
    {
      prompt: "$h = 18 - 3t$?",
      changed: "Taller.",
      answer: "6 hours",
      vary: (r) => {
        const [k, t] = [r.int(2, 5), r.int(2, 10)];
        return { prompt: `$h = ${k * t} - ${k}t$?`, answer: `${t} hours` };
      },
    },
    {
      prompt: "$h = 15 - 2t$?",
      changed: "Odd start.",
      answer: "7.5 hours",
      vary: (r) => {
        const n = 2 * r.int(2, 14) + 1;
        return { prompt: `$h = ${n} - 2t$?`, answer: `${tn(n / 2)} hours` };
      },
    },
    {
      prompt: "$h = 15 + 2t$?",
      changed: "Plus.",
      answer: "Never: it's growing",
      vary: (r) => {
        const [n, k] = [r.int(5, 30), r.int(1, 5)];
        return { prompt: `$h = ${n} + ${k === 1 ? "" : k}t$?`, answer: "Never: it's growing" };
      },
    },
  ],
  unknown: [
    {
      prompt: "A candle starts at 20 cm and burns out after 5 hours. Its equation?",
      answer: "$h = 20 - 4t$",
      vary: (r) => {
        const [k, t] = [r.int(2, 5), r.int(2, 10)];
        return {
          prompt: `A candle starts at ${k * t} cm and burns out after ${t} hours. Its equation?`,
          answer: `$h = ${k * t} - ${k}t$`,
        };
      },
    },
    {
      prompt: "$C = 5n + 10$ and C = 40. Find n.",
      answer: "6",
      vary: (r) => {
        const [a, b, n] = [r.int(2, 9), r.int(1, 20), r.int(2, 12)];
        return { prompt: `$C = ${a}n + ${b}$ and C = ${a * n + b}. Find n.`, answer: `${n}` };
      },
    },
    { prompt: "A line has gradient 0. In a story, that means…", answer: "Nothing changes" },
    {
      prompt: "Which is the fixed charge in $C = 15h + 35$?",
      answer: "£35",
      vary: (r) => {
        const [a, b] = draw(
          r,
          range(2, 12).map((k) => 5 * k),
          2,
        );
        return { prompt: `Which is the fixed charge in $C = ${a}h + ${b}$?`, answer: `£${b}` };
      },
    },
  ],
  contexts: [
    {
      problem: "A plant is $h = 3w + 5$ cm tall after w weeks. What do 3 and 5 mean?",
      steps: [
        { step: "The start", result: "5 cm when bought" },
        { step: "The rate", result: "grows 3 cm a week" },
      ],
      answer: "5 cm at first; 3 cm a week",
    },
    {
      problem: "A battery: $B = 100 - 4t$ % after t hours. When is it at 20%?",
      steps: [
        { step: "Set B = 20", result: "$100 - 4t = 20$" },
        { step: "Solve", result: "$t = 20$" },
      ],
      answer: "After 20 hours",
    },
  ],
  exit: [
    { prompt: "Party: $C = 20g + 50$. The 50 is…", answer: "A fixed charge" },
    { prompt: "Tank: $V = 120 - 8t$. Empty after how many minutes?", answer: "15" },
    {
      prompt: "A gym: $C = 30m + 25$. What does each number mean?",
      answer: "£30 a month; £25 to join",
    },
  ],
};

export const y9StraightLinePlans: TeachPlan[] = [gradient, intercept, parallel, rearrange, meaning];
