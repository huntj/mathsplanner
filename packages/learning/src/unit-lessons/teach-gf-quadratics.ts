// Teacher plans for GCSE Foundation, Quadratics: solving by factorising, solutions from a graph,
// roots and intercepts, turning points and roots by algebra. Each opens with the pupil lesson's
// real-world problem.
import type { TeachPlan } from "./teach-plan.ts";
import { tn, range, reject, draw, poly, pt } from "./vary.ts";
import type { Picture } from "./types.ts";

/** The curve y = x² + bx + c, with optional horizontal lines y = k. */
const curve = (b: number, c: number, lines: number[] = []): Picture => ({
  kind: "graph",
  range: { xMin: -3, xMax: 5, yMin: -5, yMax: 6 },
  curves: [{ kind: "quadratic", a: 1, b, c }],
  ...(lines.length ? { lines: lines.map((k) => ({ m: 0, c: k })) } : {}),
});

const DRONE = curve(-2, -3);

const factorising: TeachPlan = {
  lesson: "gf-quadratics/factorising",
  preflight: [
    {
      prompt: "Factorise $x^2 + 3x - 28$.",
      answer: "$(x + 7)(x - 4)$",
      reteach: "Find two numbers: multiply to −28, add to 3.",
    },
    {
      prompt: "If $a \\times b = 0$, then…",
      answer: "$a = 0$ or $b = 0$",
      reteach: "Only zero times something gives zero.",
    },
    { prompt: "Expand $x(x + 3)$.", answer: "$x^2 + 3x$", reteach: "Times each term inside by x." },
  ],
  problem: {
    title: "The garden",
    context: "A garden is x m wide and $(x + 3)$ m long. Its area is 28 m².",
    find: "How wide it is.",
    steps: [
      { step: "Rearrange to = 0", result: "$x^2 + 3x - 28 = 0$" },
      { step: "Factorise", result: "$(x + 7)(x - 4) = 0$" },
      { step: "Each bracket = 0", result: "$x = -7$ or $x = 4$: width can't be negative" },
    ],
    answer: "4 m",
  },
  nonExample: {
    text: "$2x + 3 = 11$",
    why: "No $x^2$: a linear equation with one answer. Solve it directly.",
  },
  hinge: {
    prompt: "Solve $x^2 - 4x = 5$.",
    options: [
      { text: "$x = 5$ or $x = 9$", means: "Set brackets to 5, not 0." },
      { text: "$x = 5$ or $x = -1$", correct: true, means: "$(x - 5)(x + 1) = 0$." },
      { text: "$x = 5$ only", means: "Missed the second answer." },
    ],
  },
  faded: [
    {
      problem: "Solve $x^2 + 5x + 6 = 0$.",
      steps: [
        { step: "Factorise", result: "$(x + 2)(x + 3) = 0$" },
        { step: "Each = 0", result: "$x = -2$ or $-3$" },
      ],
      answer: "$x = -2$ or $-3$",
    },
    {
      problem: "Solve $x^2 - 3x = 0$.",
      steps: [
        { step: "Factorise", result: "$x(x - 3) = 0$" },
        { step: "Each = 0", result: "$x = 0$ or $3$" },
      ],
      answer: "$x = 0$ or $3$",
    },
    {
      problem: "Solve $x^2 - 16 = 0$.",
      steps: [
        { step: "Difference of squares", result: "$(x + 4)(x - 4) = 0$" },
        { step: "Each = 0", result: "$x = -4$ or $4$" },
        { step: "Write", result: "$x = \\pm 4$" },
      ],
      answer: "$x = \\pm 4$",
    },
  ],
  youDo: {
    problem: "A rug is x m wide and $(x + 2)$ m long, with area 15 m². How wide is it?",
    steps: [
      { step: "Rearrange to = 0", result: "$x^2 + 2x - 15 = 0$" },
      { step: "Factorise", result: "$(x + 5)(x - 3) = 0$" },
      { step: "Each bracket = 0", result: "$x = -5$ or $x = 3$: width 3" },
    ],
    answer: "3 m",
  },
  change: [
    {
      prompt: "$x^2 - 4x = 5$",
      answer: "5 or −1",
      vary: (r) => {
        const [p, q] = draw(r, range(1, 9), 2, (a, b) => a > b);
        return {
          prompt: `$${poly([1, "x^2"], [q - p, "x"])} = ${p * q}$`,
          answer: `${p} or ${tn(-q)}`,
        };
      },
    },
    {
      prompt: "$x^2 - 4x = 0$",
      changed: "= 0.",
      answer: "0 or 4",
      vary: (r) => {
        const p = r.int(2, 12);
        return { prompt: `$x^2 - ${p}x = 0$`, answer: `0 or ${p}` };
      },
    },
    {
      prompt: "$x^2 - 4x = 12$",
      changed: "12.",
      answer: "6 or −2",
      vary: (r) => {
        const [p, q] = draw(r, range(1, 9), 2, (a, b) => a > b);
        return {
          prompt: `$${poly([1, "x^2"], [q - p, "x"])} = ${p * q}$`,
          answer: `${p} or ${tn(-q)}`,
        };
      },
    },
    {
      prompt: "$x^2 - 4 = 0$",
      changed: "No x term.",
      answer: "2 or −2",
      vary: (r) => {
        const p = r.int(2, 12);
        return { prompt: `$x^2 - ${p * p} = 0$`, answer: `${p} or ${tn(-p)}` };
      },
    },
    {
      prompt: "$x^2 - 4x + 4 = 0$",
      changed: "A square.",
      answer: "2 only",
      vary: (r) => {
        const p = r.int(1, 9);
        return {
          prompt: `$${poly([1, "x^2"], [-2 * p, "x"], [p * p, ""])} = 0$`,
          answer: `${p} only`,
        };
      },
    },
  ],
  unknown: [
    {
      prompt: "$(x - 3)(x + \\square) = 0$ has roots 3 and −7. Find □.",
      answer: "7",
      vary: (r) => {
        const [p, q] = [r.int(1, 9), r.int(1, 9)];
        return {
          prompt: `$(x - ${p})(x + \\square) = 0$ has roots ${p} and ${tn(-q)}. Find □.`,
          answer: `${q}`,
        };
      },
    },
    {
      prompt: "Write a quadratic with roots 1 and 5.",
      answer: "$(x - 1)(x - 5) = 0$",
      vary: (r) => {
        const [p, q] = draw(r, range(1, 9), 2, (a, b) => a < b);
        return {
          prompt: `Write a quadratic with roots ${p} and ${q}.`,
          answer: `$(x - ${p})(x - ${q}) = 0$`,
        };
      },
    },
    { prompt: "Why get 0 on one side first?", answer: "Only 0 lets each bracket be 0" },
    {
      prompt: "Solve $x^2 = 9$.",
      answer: "$x = \\pm 3$",
      vary: (r) => {
        const p = r.int(2, 12);
        return { prompt: `Solve $x^2 = ${p * p}$.`, answer: `$x = \\pm ${p}$` };
      },
    },
  ],
  contexts: [
    {
      problem: "A photo is x cm by $(x - 2)$ cm, area 48 cm². Find x.",
      steps: [
        { step: "Equation", result: "$x^2 - 2x - 48 = 0$" },
        { step: "Solve", result: "$(x - 8)(x + 6)$: $x = 8$" },
      ],
      answer: "8 cm",
    },
    {
      problem: "Two consecutive numbers multiply to 56. Find the positive pair.",
      steps: [
        { step: "Equation", result: "$x^2 + x - 56 = 0$" },
        { step: "Solve", result: "$(x + 8)(x - 7)$: 7" },
      ],
      answer: "7 and 8",
    },
  ],
  exit: [
    { prompt: "$x^2 + 5x + 6 = 0$", answer: "$x = -2$ or $-3$" },
    { prompt: "$x^2 - 16 = 0$", answer: "$x = \\pm 4$" },
    { prompt: "A patio is x m by $(x + 1)$ m, area 12 m². Its width?", answer: "3 m" },
  ],
};

const fromGraph: TeachPlan = {
  lesson: "gf-quadratics/from-graph",
  preflight: [
    { prompt: "On the x-axis, y =", answer: "0", reteach: "The x-axis is the line y = 0." },
    { prompt: "$(-1)^2 - 2(-1) - 3$", answer: "0", reteach: "$1 + 2 - 3$: watch the signs." },
    {
      prompt: "The line $y = 2$ is…",
      answer: "Flat, 2 up",
      reteach: "Every point on it has y = 2.",
    },
  ],
  problem: {
    title: "The underwater drone",
    context:
      "An underwater drone's height is $y = x^2 - 2x - 3$ metres after x seconds. The surface is y = 0.",
    find: "When it is at the surface.",
    picture: DRONE,
    steps: [
      { step: "Write it as curve = number", result: "$x^2 - 2x - 3 = 0$" },
      { step: "Draw $y = 0$", result: "the x-axis" },
      { step: "Read the x values", result: "$x = -1$ and $x = 3$" },
    ],
    answer: "At 3 seconds (−1 is before the start)",
  },
  nonExample: {
    text: "Find y when $x = 2$.",
    why: "Put x in and work it out: no crossing to read.",
  },
  hinge: {
    prompt: "Solve $x^2 - 2x - 3 = 2$ from the graph. The answer is…",
    picture: curve(-2, -3, [2]),
    options: [
      { text: "$x = 2$", means: "That's the line, not the solution." },
      { text: "$x \\approx -1.4$ or $3.4$", correct: true, means: "Where $y = 2$ crosses." },
      { text: "$x = -1$ or $3$", means: "That solves $= 0$." },
    ],
  },
  faded: [
    {
      problem: "Solutions to $f(x) = 0$ are where the curve meets…",
      steps: [
        { step: "$y = 0$", result: "a line" },
        { step: "Name", result: "the x-axis" },
      ],
      answer: "The x-axis",
    },
    {
      problem: "From the graph: $x^2 - 2x - 3 = -4$.",
      picture: curve(-2, -3, [-4]),
      steps: [
        { step: "Draw $y = -4$", result: "touches the bottom" },
        { step: "Read", result: "$x = 1$ only" },
      ],
      answer: "$x = 1$",
    },
    {
      problem: "How many solutions: $x^2 - 2x - 3 = -5$?",
      picture: curve(-2, -3, [-5]),
      steps: [
        { step: "Draw $y = -5$", result: "below the curve" },
        { step: "Crossings", result: "none" },
        { step: "So", result: "no solutions" },
      ],
      answer: "None",
    },
  ],
  youDo: {
    problem: "Solve $x^2 - 2x - 3 = 5$ from the graph.",
    picture: curve(-2, -3, [5]),
    steps: [
      { step: "Write it as curve = number", result: "curve = 5" },
      { step: "Draw $y = 5$", result: "a flat line" },
      { step: "Read the x values", result: "$x = -2$ and $x = 4$" },
    ],
    answer: "$x = -2$ or $4$",
  },
  change: [
    {
      prompt: "$x^2 - 2x - 3 = 2$: how many solutions?",
      answer: "Two",
      vary: (r) => {
        const [h, m] = [r.int(1, 4), r.int(-9, -1)];
        const k = r.int(m + 1, m + 12);
        return {
          prompt: `$${poly([1, "x^2"], [-2 * h, "x"], [h * h + m, ""])} = ${k}$: how many solutions?`,
          answer: "Two",
        };
      },
    },
    {
      prompt: "$= -4$?",
      changed: "The bottom.",
      answer: "One",
      vary: (r) => {
        const [h, m] = [r.int(1, 4), r.int(-9, -1)];
        return {
          prompt: `$${poly([1, "x^2"], [-2 * h, "x"], [h * h + m, ""])} = ${m}$: how many solutions?`,
          answer: "One",
        };
      },
    },
    {
      prompt: "$= -5$?",
      changed: "Below.",
      answer: "None",
      vary: (r) => {
        const [h, m] = [r.int(1, 4), r.int(-9, -1)];
        const k = m - r.int(1, 5);
        return {
          prompt: `$${poly([1, "x^2"], [-2 * h, "x"], [h * h + m, ""])} = ${k}$: how many solutions?`,
          answer: "None",
        };
      },
    },
    {
      prompt: "$= 5$?",
      changed: "Higher.",
      answer: "Two",
      vary: (r) => {
        const [h, m] = [r.int(1, 4), r.int(-9, -1)];
        const k = r.int(1, 12);
        return {
          prompt: `$${poly([1, "x^2"], [-2 * h, "x"], [h * h + m, ""])} = ${k}$: how many solutions?`,
          answer: "Two",
        };
      },
    },
    {
      prompt: "$= 0$?",
      changed: "The axis.",
      answer: "Two",
      vary: (r) => {
        const [h, m] = [r.int(1, 4), r.int(-9, -1)];
        return {
          prompt: `$${poly([1, "x^2"], [-2 * h, "x"], [h * h + m, ""])} = 0$: how many solutions?`,
          answer: "Two",
        };
      },
    },
  ],
  unknown: [
    { prompt: "A line missing the curve means…", answer: "No solutions" },
    {
      prompt: "Which k gives one solution to $x^2 - 2x - 3 = k$?",
      answer: "−4",
      vary: (r) => {
        const [h, m] = [r.int(1, 4), r.int(-9, -1)];
        return {
          prompt: `Which k gives one solution to $${poly([1, "x^2"], [-2 * h, "x"], [h * h + m, ""])} = k$?`,
          answer: tn(m),
        };
      },
    },
    { prompt: "Why are graph answers often estimates?", answer: "We read them by eye" },
    {
      prompt: "Check $x = 3$ in $x^2 - 2x - 3 = 0$.",
      answer: "$9 - 6 - 3 = 0$ ✓",
      vary: (r) => {
        const [p, q] = draw(r, range(1, 9), 2, (a, b) => a !== b);
        return {
          prompt: `Check $x = ${p}$ in $${poly([1, "x^2"], [q - p, "x"], [-p * q, ""])} = 0$.`,
          answer: `$${poly([p * p, ""], [(q - p) * p, ""], [-p * q, ""])} = 0$ ✓`,
        };
      },
    },
  ],
  contexts: [
    {
      problem:
        "A ball's height is $y = x^2 - 2x - 3$ below a ledge. When is it at the ledge, y = 0, after the start?",
      picture: DRONE,
      steps: [
        { step: "Crossings", result: "−1, 3" },
        { step: "After start", result: "3" },
      ],
      answer: "At 3 s",
    },
    {
      problem: "When is the drone 2 m above the surface?",
      picture: curve(-2, -3, [2]),
      steps: [
        { step: "Draw y = 2", result: "two crossings" },
        { step: "Positive time", result: "about 3.4 s" },
      ],
      answer: "About 3.4 s",
    },
  ],
  exit: [
    { prompt: "Solutions to $f(x) = 0$ are where the curve meets…", answer: "The x-axis" },
    { prompt: "A line missing the curve means…", answer: "No solutions" },
    { prompt: "From the drone graph, when is $y = 5$?", answer: "$x = -2$ or $4$" },
  ],
};

const rootsIntercepts: TeachPlan = {
  lesson: "gf-quadratics/roots-intercepts",
  preflight: [
    {
      prompt: "y when $x = 0$ in $y = x^2 - 2x - 3$?",
      answer: "−3",
      reteach: "Both x terms vanish: only −3 is left.",
    },
    {
      prompt: "The y-axis is where…",
      answer: "$x = 0$",
      reteach: "Every point on the y-axis has x = 0.",
    },
    {
      prompt: "Factorise $x^2 - 2x - 3$.",
      answer: "$(x + 1)(x - 3)$",
      reteach: "Multiply to −3, add to −2: +1 and −3.",
    },
  ],
  problem: {
    title: "The underwater drone",
    context: "An underwater drone's height is $y = x^2 - 2x - 3$ metres after x seconds.",
    find: "Where it starts, and when it surfaces.",
    picture: DRONE,
    steps: [
      { step: "y-intercept: put $x = 0$", result: "(0, −3): starts 3 m down" },
      { step: "Roots: set $y = 0$; factorise", result: "$(x + 1)(x - 3) = 0$" },
      { step: "Roots as points", result: "(−1, 0) and (3, 0)" },
    ],
    answer: "Starts at −3 m; surfaces at 3 s",
  },
  nonExample: {
    text: "$y = 2x - 6$",
    why: "A straight line: one root and one intercept, no factorising.",
  },
  hinge: {
    prompt: "The roots of $y = (x - 2)(x - 4)$ are…",
    options: [
      { text: "−2 and −4", means: "Didn't flip the signs." },
      { text: "2 and 4", correct: true, means: "Each bracket = 0." },
      { text: "8", means: "That's the y-intercept." },
    ],
  },
  faded: [
    {
      problem: "The y-intercept of $y = x^2 + 3x - 10$.",
      steps: [
        { step: "$x = 0$", result: "−10" },
        { step: "Point", result: "(0, −10)" },
      ],
      answer: "(0, −10)",
    },
    {
      problem: "The roots of $y = (x + 2)(x - 6)$.",
      steps: [
        { step: "Each = 0", result: "$x + 2 = 0$; $x - 6 = 0$" },
        { step: "So", result: "−2 and 6" },
      ],
      answer: "−2 and 6",
    },
    {
      problem: "Roots and y-intercept of $y = x^2 - 6x + 8$.",
      steps: [
        { step: "Factorise", result: "$(x - 2)(x - 4)$" },
        { step: "Roots", result: "2 and 4" },
        { step: "y-intercept", result: "(0, 8)" },
      ],
      answer: "2, 4; (0, 8)",
    },
  ],
  youDo: {
    problem:
      "A dolphin's height is $y = x^2 - 5x + 4$ m after x s. Where does it start, and when is it at the surface?",
    steps: [
      { step: "y-intercept: put $x = 0$", result: "(0, 4)" },
      { step: "Roots: set $y = 0$; factorise", result: "$(x - 1)(x - 4) = 0$" },
      { step: "Roots as points", result: "(1, 0) and (4, 0)" },
    ],
    answer: "Starts 4 m up; at the surface at 1 s and 4 s",
  },
  change: [
    {
      prompt: "Roots of $y = (x - 2)(x - 4)$?",
      answer: "2 and 4",
      vary: (r) => {
        const [a, b] = draw(r, range(1, 9), 2, (p, q) => p < q);
        return { prompt: `Roots of $y = (x - ${a})(x - ${b})$?`, answer: `${a} and ${b}` };
      },
    },
    {
      prompt: "$y = (x + 2)(x - 4)$?",
      changed: "Plus 2.",
      answer: "−2 and 4",
      vary: (r) => {
        const [a, b] = [r.int(1, 9), r.int(1, 9)];
        return { prompt: `Roots of $y = (x + ${a})(x - ${b})$?`, answer: `${tn(-a)} and ${b}` };
      },
    },
    {
      prompt: "$y = x(x - 4)$?",
      changed: "Just x.",
      answer: "0 and 4",
      vary: (r) => {
        const a = r.int(1, 12);
        return { prompt: `Roots of $y = x(x - ${a})$?`, answer: `0 and ${a}` };
      },
    },
    {
      prompt: "$y = x^2 - 4$?",
      changed: "No x term.",
      answer: "−2 and 2",
      vary: (r) => {
        const a = r.int(1, 12);
        return { prompt: `Roots of $y = x^2 - ${a * a}$?`, answer: `${tn(-a)} and ${a}` };
      },
    },
    {
      prompt: "$y = (x - 4)^2$?",
      changed: "Squared.",
      answer: "4 only",
      vary: (r) => {
        const a = r.int(1, 12);
        return { prompt: `Roots of $y = (x - ${a})^2$?`, answer: `${a} only` };
      },
    },
  ],
  unknown: [
    { prompt: "Roots are where…", answer: "$y = 0$" },
    {
      prompt: "Roots 1 and 3. The y-intercept of $y = (x - 1)(x - 3)$?",
      answer: "(0, 3)",
      vary: (r) => {
        const [a, b] = draw(r, range(1, 9), 2, (p, q) => p < q);
        return {
          prompt: `Roots ${a} and ${b}. The y-intercept of $y = (x - ${a})(x - ${b})$?`,
          answer: pt(0, a * b),
        };
      },
    },
    {
      prompt: "y-intercept of $y = x^2 + 7$?",
      answer: "(0, 7)",
      vary: (r) => {
        const c = r.int(-12, 12);
        if (c === 0) reject();
        return { prompt: `y-intercept of $y = ${poly([1, "x^2"], [c, ""])}$?`, answer: pt(0, c) };
      },
    },
    {
      prompt: "Write a quadratic with roots −1 and 2.",
      answer: "$y = (x + 1)(x - 2)$",
      vary: (r) => {
        const [a, b] = [r.int(1, 9), r.int(1, 9)];
        return {
          prompt: `Write a quadratic with roots ${tn(-a)} and ${b}.`,
          answer: `$y = (x + ${a})(x - ${b})$`,
        };
      },
    },
  ],
  contexts: [
    {
      problem: "A ball's height: $y = -(x - 1)(x - 5)$ m. When is it at ground level?",
      steps: [
        { step: "Each bracket = 0", result: "1 and 5" },
        { step: "So", result: "at 1 s and 5 s" },
      ],
      answer: "1 s and 5 s",
    },
    {
      problem: "A profit curve $y = x^2 - 9$ (£1000s). Where does it break even?",
      steps: [
        { step: "y = 0", result: "$x^2 = 9$" },
        { step: "Positive", result: "3" },
      ],
      answer: "At 3",
    },
  ],
  exit: [
    { prompt: "y-intercept of $y = x^2 + 3x - 10$", answer: "(0, −10)" },
    { prompt: "Roots of $y = (x + 2)(x - 6)$", answer: "−2 and 6" },
    {
      prompt: "A path follows $y = x^2 - 7x + 10$. Where does it cross y = 0?",
      answer: "$x = 2$ and $x = 5$",
    },
  ],
};

const turningPoints: TeachPlan = {
  lesson: "gf-quadratics/turning-points",
  preflight: [
    {
      prompt: "Halfway between −1 and 3?",
      answer: "1",
      reteach: "Add and halve: $2 \\div 2 = 1$.",
    },
    { prompt: "$1^2 - 2(1) - 3$", answer: "−4", reteach: "$1 - 2 - 3$, from left to right." },
    {
      prompt: "Does $y = x^2$ open up or down?",
      answer: "Up",
      reteach: "Positive $x^2$: a ∪ shape.",
    },
  ],
  problem: {
    title: "The dip",
    context: "A skate ramp dips along $y = x^2 - 2x - 3$.",
    find: "Its lowest point.",
    picture: DRONE,
    steps: [
      { step: "Find the roots", result: "−1 and 3" },
      { step: "Halfway between them", result: "$x = 1$" },
      { step: "Put that x in", result: "$y = 1 - 2 - 3 = -4$" },
    ],
    answer: "(1, −4)",
  },
  nonExample: {
    text: "$y = 2x + 1$",
    why: "A straight line never turns: no turning point.",
  },
  hinge: {
    prompt: "The turning point of $y = x^2 - 4x$ is…",
    options: [
      { text: "(2, 4)", means: "$4 - 8$ is −4, not 4." },
      { text: "(2, −4)", correct: true, means: "Halfway between 0 and 4." },
      { text: "(4, 0)", means: "That's a root." },
    ],
  },
  faded: [
    {
      problem: "Roots 0 and 6: the turning point's x?",
      steps: [
        { step: "Halfway", result: "$6 \\div 2$" },
        { step: "So", result: "3" },
      ],
      answer: "3",
    },
    {
      problem: "Turning point of $y = x^2 - 2x + 1$.",
      steps: [
        { step: "Factorise", result: "$(x - 1)^2$: root 1" },
        { step: "y", result: "(1, 0)" },
      ],
      answer: "(1, 0)",
    },
    {
      problem: "Turning point of $y = x^2 - 6x + 5$.",
      steps: [
        { step: "Roots", result: "1 and 5" },
        { step: "Halfway", result: "3" },
        { step: "y", result: "$9 - 18 + 5 = -4$" },
      ],
      answer: "(3, −4)",
    },
  ],
  youDo: {
    problem: "A bowl's cross-section is $y = x^2 - 8x + 12$. Its lowest point?",
    steps: [
      { step: "Find the roots", result: "2 and 6" },
      { step: "Halfway between them", result: "4" },
      { step: "Put that x in", result: "$16 - 32 + 12 = -4$" },
    ],
    answer: "(4, −4)",
  },
  change: [
    {
      prompt: "$y = x^2 - 4x$",
      answer: "(2, −4)",
      vary: (r) => {
        const h = r.int(1, 9);
        return { prompt: `$y = ${poly([1, "x^2"], [-2 * h, "x"])}$`, answer: pt(h, -h * h) };
      },
    },
    {
      prompt: "$y = x^2 - 4x + 4$",
      changed: "Plus 4.",
      answer: "(2, 0)",
      vary: (r) => {
        const h = r.int(1, 9);
        return {
          prompt: `$y = ${poly([1, "x^2"], [-2 * h, "x"], [h * h, ""])}$`,
          answer: pt(h, 0),
        };
      },
    },
    {
      prompt: "$y = x^2 - 2x$",
      changed: "2x.",
      answer: "(1, −1)",
      vary: (r) => {
        const h = r.int(1, 9);
        return { prompt: `$y = ${poly([1, "x^2"], [-2 * h, "x"])}$`, answer: pt(h, -h * h) };
      },
    },
    {
      prompt: "$y = -x^2 + 4x$",
      changed: "Negative $x^2$.",
      answer: "(2, 4): maximum",
      vary: (r) => {
        const h = r.int(1, 9);
        return {
          prompt: `$y = ${poly([-1, "x^2"], [2 * h, "x"])}$`,
          answer: `${pt(h, h * h)}: maximum`,
        };
      },
    },
    {
      prompt: "$y = x^2 - 4x + 5$",
      changed: "Plus 5.",
      answer: "(2, 1)",
      vary: (r) => {
        const [h, m] = [r.int(1, 6), r.int(1, 9)];
        return {
          prompt: `$y = ${poly([1, "x^2"], [-2 * h, "x"], [h * h + m, ""])}$`,
          answer: pt(h, m),
        };
      },
    },
  ],
  unknown: [
    { prompt: "$a > 0$: the turning point is a…", answer: "Minimum" },
    { prompt: "$a < 0$: the turning point is a…", answer: "Maximum" },
    {
      prompt: "Turning point (3, −1), one root 2. The other?",
      answer: "4",
      vary: (r) => {
        const [h, d] = [r.int(1, 8), r.int(1, 4)];
        return {
          prompt: `Turning point ${pt(h, -d * d)}, one root ${tn(h - d)}. The other?`,
          answer: `${h + d}`,
        };
      },
    },
    {
      prompt: "Turning point of $y = x^2 + 5$?",
      answer: "(0, 5)",
      vary: (r) => {
        const c = r.int(-12, 12);
        return { prompt: `Turning point of $y = ${poly([1, "x^2"], [c, ""])}$?`, answer: pt(0, c) };
      },
    },
  ],
  contexts: [
    {
      problem: "A ball's path: $y = -x^2 + 6x$. Its highest point?",
      steps: [
        { step: "Roots", result: "0 and 6" },
        { step: "x = 3", result: "$-9 + 18 = 9$" },
      ],
      answer: "(3, 9)",
    },
    {
      problem: "Cost: $y = x^2 - 10x + 30$. The cheapest x?",
      steps: [
        { step: "Halfway of $x^2 - 10x$'s roots 0, 10", result: "5" },
        { step: "y", result: "$25 - 50 + 30 = 5$" },
      ],
      answer: "x = 5, cost 5",
    },
  ],
  exit: [
    { prompt: "Roots 0 and 6: turning point's x?", answer: "3" },
    { prompt: "$y = x^2 - 2x + 1$: turning point?", answer: "(1, 0)" },
    { prompt: "A cable hangs as $y = x^2 - 10x + 21$. Its lowest point?", answer: "(5, −4)" },
  ],
};

const deduceRoots: TeachPlan = {
  lesson: "gf-quadratics/deduce-roots",
  preflight: [
    {
      prompt: "Factorise $x^2 + 2x - 8$.",
      answer: "$(x + 4)(x - 2)$",
      reteach: "Multiply to −8, add to 2: +4 and −2.",
    },
    {
      prompt: "The y-intercept of $y = x^2 + 2x - 8$?",
      answer: "−8",
      reteach: "Put in $x = 0$: only −8 is left.",
    },
    {
      prompt: "If $x + 4 = 0$, x is…",
      answer: "−4",
      reteach: "Take 4 from both sides: flip the sign.",
    },
  ],
  problem: {
    title: "The valley",
    context: "A valley's floor follows $y = x^2 + 2x - 8$, where y = 0 is the river.",
    find: "Where it meets the river.",
    steps: [
      { step: "Set y = 0", result: "$x^2 + 2x - 8 = 0$" },
      { step: "Factorise", result: "$(x + 4)(x - 2) = 0$" },
      { step: "Each bracket: flip its sign", result: "$x = -4$ and $x = 2$" },
    ],
    answer: "At $x = -4$ and $x = 2$",
  },
  nonExample: {
    text: "Reading the roots off a drawn graph.",
    why: "That's by eye. By algebra, you factorise for exact roots.",
  },
  hinge: {
    prompt: "The roots of $y = x^2 - 5x + 4$ are…",
    options: [
      { text: "−1 and −4", means: "Didn't flip the signs." },
      { text: "1 and 4", correct: true, means: "$(x - 1)(x - 4)$." },
      { text: "4 only", means: "That's the y-intercept." },
    ],
  },
  faded: [
    {
      problem: "Roots of $y = x^2 + x - 2$.",
      steps: [
        { step: "Factorise", result: "$(x + 2)(x - 1)$" },
        { step: "Flip", result: "−2 and 1" },
      ],
      answer: "1 and −2",
    },
    {
      problem: "Roots of $y = x^2 - 10x$.",
      steps: [
        { step: "Factorise", result: "$x(x - 10)$" },
        { step: "Roots", result: "0 and 10" },
      ],
      answer: "0 and 10",
    },
    {
      problem: "Where does $y = (x + 1)^2$ meet the x-axis?",
      steps: [
        { step: "Both brackets", result: "$x + 1 = 0$" },
        { step: "One root", result: "−1" },
        { step: "So", result: "touches once, at −1" },
      ],
      answer: "Once, at −1",
    },
  ],
  youDo: {
    problem: "Sketch $y = x^2 - 2x - 8$: roots, y-intercept, shape.",
    steps: [
      { step: "Set y = 0; factorise", result: "$(x - 4)(x + 2)$" },
      { step: "Each bracket: flip its sign", result: "4 and −2" },
      { step: "y-intercept and shape", result: "(0, −8); ∪, turning at x = 1" },
    ],
    answer: "Roots −2, 4; (0, −8); ∪",
  },
  change: [
    {
      prompt: "Roots 1 and 4: equation?",
      answer: "$y = (x - 1)(x - 4)$",
      vary: (r) => {
        const [a, b] = draw(r, range(1, 9), 2, (p, q) => p < q);
        return { prompt: `Roots ${a} and ${b}: equation?`, answer: `$y = (x - ${a})(x - ${b})$` };
      },
    },
    {
      prompt: "Roots 1 and −4?",
      changed: "Negative.",
      answer: "$y = (x - 1)(x + 4)$",
      vary: (r) => {
        const [a, b] = [r.int(1, 9), r.int(1, 9)];
        return {
          prompt: `Roots ${a} and ${tn(-b)}: equation?`,
          answer: `$y = (x - ${a})(x + ${b})$`,
        };
      },
    },
    {
      prompt: "Roots −1 and 4?",
      changed: "Swap sign.",
      answer: "$y = (x + 1)(x - 4)$",
      vary: (r) => {
        const [a, b] = [r.int(1, 9), r.int(1, 9)];
        return {
          prompt: `Roots ${tn(-a)} and ${b}: equation?`,
          answer: `$y = (x + ${a})(x - ${b})$`,
        };
      },
    },
    {
      prompt: "Touches at 2 only?",
      changed: "Once.",
      answer: "$y = (x - 2)^2$",
      vary: (r) => {
        const a = r.int(1, 9);
        return {
          prompt: `Touches the x-axis at ${a} only: equation?`,
          answer: `$y = (x - ${a})^2$`,
        };
      },
    },
    {
      prompt: "Roots 0 and 3?",
      changed: "Zero.",
      answer: "$y = x(x - 3)$",
      vary: (r) => {
        const a = r.int(1, 12);
        return { prompt: `Roots 0 and ${a}: equation?`, answer: `$y = x(x - ${a})$` };
      },
    },
  ],
  unknown: [
    {
      prompt: "$y = (x + 1)^2$ meets the x-axis…",
      answer: "Once, at −1",
      vary: (r) => {
        const a = r.int(1, 9);
        return { prompt: `$y = (x + ${a})^2$ meets the x-axis…`, answer: `Once, at ${tn(-a)}` };
      },
    },
    {
      prompt: "Roots of $y = x^2 - 25$?",
      answer: "±5",
      vary: (r) => {
        const a = r.int(2, 12);
        return { prompt: `Roots of $y = x^2 - ${a * a}$?`, answer: `±${a}` };
      },
    },
    {
      prompt: "A ∪ curve with y-intercept −8 crosses the x-axis how many times?",
      answer: "Twice",
      vary: (r) => {
        const c = r.int(-20, -1);
        return {
          prompt: `A ∪ curve with y-intercept ${tn(c)} crosses the x-axis how many times?`,
          answer: "Twice",
        };
      },
    },
    {
      prompt: "Roots −3 and 3. Equation?",
      answer: "$y = x^2 - 9$",
      vary: (r) => {
        const a = r.int(1, 12);
        return { prompt: `Roots ${tn(-a)} and ${a}. Equation?`, answer: `$y = x^2 - ${a * a}$` };
      },
    },
  ],
  contexts: [
    {
      problem: "A tunnel's arch: $y = -(x^2 - 6x)$. Where does it meet the ground, y = 0?",
      steps: [
        { step: "Factorise", result: "$-x(x - 6)$" },
        { step: "Roots", result: "0 and 6" },
      ],
      answer: "At 0 m and 6 m",
    },
    {
      problem:
        "A firework's height: $y = -(x - 1)(x - 7)$. When does it hit the ground after launch?",
      steps: [
        { step: "Roots", result: "1 and 7" },
        { step: "Later", result: "7" },
      ],
      answer: "At 7 s",
    },
  ],
  exit: [
    { prompt: "Roots of $y = x^2 + x - 2$", answer: "1 and −2" },
    { prompt: "Roots of $y = x^2 - 10x$", answer: "0 and 10" },
    {
      prompt: "A path: $y = x^2 - 3x - 10$. Where does it meet y = 0?",
      answer: "$x = 5$ and $x = -2$",
    },
  ],
};

export const gfQuadraticsPlans: TeachPlan[] = [
  factorising,
  fromGraph,
  rootsIntercepts,
  turningPoints,
  deduceRoots,
];
