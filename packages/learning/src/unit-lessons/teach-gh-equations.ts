// Teacher plans for GCSE Higher, Equations, iteration and inequalities: solving with graphs,
// linear and quadratic simultaneous equations, iteration, regions, quadratic inequalities and set
// notation. Each opens with the pupil lesson's real-world problem.
import type { TeachPlan } from "./teach-plan.ts";
import { tn, ln, round, range, reject, draw, poly, pt } from "./vary.ts";
import type { Picture } from "./types.ts";

const SAVINGS: Picture = {
  kind: "graph",
  range: { xMin: -1, xMax: 5, yMin: -2, yMax: 6 },
  lines: [
    { m: 2, c: -1 },
    { m: -1, c: 5 },
  ],
};

const BOWL: Picture = {
  kind: "graph",
  range: { xMin: -3, xMax: 3, yMin: -1, yMax: 6 },
  curves: [{ kind: "quadratic", a: 1, b: 0, c: 0 }],
  lines: [{ m: 1, c: 2 }],
};

const fromGraphs: TeachPlan = {
  lesson: "gh-equations/from-graphs",
  preflight: [
    { prompt: "$y = 2x - 1$ when $x = 2$?", answer: "3", reteach: "Swap x for 2: $4 - 1$." },
    { prompt: "$y = 5 - x$ when $x = 2$?", answer: "3", reteach: "Swap x for 2: $5 - 2$." },
    {
      prompt: "Where two graphs cross, their y-values are…",
      answer: "Equal",
      reteach: "The crossing point lies on both graphs.",
    },
  ],
  problem: {
    title: "Two savings pots",
    context: "After x weeks, Ali has $2x - 1$ pounds and Ben has $5 - x$ pounds.",
    find: "When they have the same.",
    picture: SAVINGS,
    steps: [
      { step: "Draw both sides as graphs", result: "$y = 2x - 1$, $y = 5 - x$" },
      { step: "Find where they cross", result: "(2, 3)" },
      { step: "Read the x-value", result: "$x = 2$" },
    ],
    answer: "Week 2, £3 each",
  },
  nonExample: {
    text: "Find Ali's money at week 4.",
    why: "Put x = 4 into one graph: no crossing needed.",
  },
  hinge: {
    prompt: "To solve $x^2 - x - 2 = 0$ with $y = x^2$, draw…",
    options: [
      { text: "$y = x - 2$", means: "Sign slip when moving the 2." },
      { text: "$y = x + 2$", correct: true, means: "$x^2 = x + 2$." },
      { text: "$y = 2$", means: "Left out the x." },
    ],
  },
  faded: [
    {
      problem: "Graphs cross at (4, 1). The solution?",
      steps: [
        { step: "Read x", result: "4" },
        { step: "So", result: "$x = 4$" },
      ],
      answer: "$x = 4$",
    },
    {
      problem: "To solve $x^2 = 2x + 3$ with $y = x^2$, draw…",
      steps: [
        { step: "Other side", result: "$2x + 3$" },
        { step: "So", result: "$y = 2x + 3$" },
      ],
      answer: "$y = 2x + 3$",
    },
    {
      problem: "Solve $x^2 = x + 2$ from the graph.",
      picture: BOWL,
      steps: [
        { step: "Crossings", result: "(−1, 1) and (2, 4)" },
        { step: "x-values", result: "−1 and 2" },
        { step: "So", result: "$x = -1$ or $2$" },
      ],
      answer: "$x = -1$ or $2$",
    },
  ],
  youDo: {
    problem: "Solve $x^2 - 3x + 1 = 0$ using $y = x^2$. Which line, and how many solutions?",
    steps: [
      { step: "Rearrange", result: "$x^2 = 3x - 1$" },
      { step: "Draw", result: "$y = 3x - 1$" },
      { step: "Crossings", result: "two: about 0.4 and 2.6" },
    ],
    answer: "$y = 3x - 1$; two solutions",
  },
  change: [
    {
      prompt: "$y = x^2$ and $y = x + 2$: solutions?",
      answer: "−1 or 2",
      vary: (r) => {
        const [p, q] = draw(r, range(-4, 4), 2, (a, b) => a < b && a + b !== 0 && a * b !== 0);
        return {
          prompt: `$y = x^2$ and $y = ${poly([p + q, "x"], [-p * q, ""])}$: solutions?`,
          answer: `${tn(p)} or ${tn(q)}`,
        };
      },
    },
    {
      prompt: "$y = x^2$ and $y = 1$?",
      changed: "Flat.",
      answer: "−1 or 1",
      vary: (r) => {
        const k = r.int(2, 9);
        return { prompt: `$y = x^2$ and $y = ${k * k}$: solutions?`, answer: `${tn(-k)} or ${k}` };
      },
    },
    {
      prompt: "$y = x^2$ and $y = 2x - 1$?",
      changed: "Touches.",
      answer: "1 only",
      vary: (r) => {
        const a = r.pick([-4, -3, -2, -1, 2, 3, 4]);
        return {
          prompt: `$y = x^2$ and $y = ${poly([2 * a, "x"], [-a * a, ""])}$: solutions?`,
          answer: `${tn(a)} only`,
        };
      },
    },
    {
      prompt: "$y = x^2$ and $y = -1$?",
      changed: "Below.",
      answer: "None",
      vary: (r) => {
        const k = r.int(2, 12);
        return { prompt: `$y = x^2$ and $y = -${k}$: solutions?`, answer: "None" };
      },
    },
    {
      prompt: "$y = x^2$ and $y = 4$?",
      changed: "4.",
      answer: "−2 or 2",
      vary: (r) => {
        const k = r.int(3, 12);
        return { prompt: `$y = x^2$ and $y = ${k * k}$: solutions?`, answer: `${tn(-k)} or ${k}` };
      },
    },
  ],
  unknown: [
    { prompt: "Two crossing points means…", answer: "Two solutions" },
    { prompt: "A line touching the curve once means…", answer: "One repeated solution" },
    { prompt: "Why are graph solutions estimates?", answer: "Read by eye" },
    {
      prompt: "$x^2 - 5 = 0$ with $y = x^2$: draw?",
      answer: "$y = 5$",
      vary: (r) => {
        const [b, c] = [r.pick([0, 0, -3, -2, -1, 1, 2, 3]), r.int(-9, 9)];
        if (c === 0) reject();
        return {
          prompt: `$${poly([1, "x^2"], [b, "x"], [c, ""])} = 0$ with $y = x^2$: draw?`,
          answer: `$y = ${poly([-b, "x"], [-c, ""])}$`,
        };
      },
    },
  ],
  contexts: [
    {
      problem: "Plan A: $y = 10 + 2x$. Plan B: $y = 4x$. When equal?",
      steps: [
        { step: "Cross", result: "(5, 20)" },
        { step: "So", result: "5" },
      ],
      answer: "At 5",
    },
    {
      problem: "A ball: $y = x^2$. A ramp: $y = x + 6$. Where do they meet?",
      steps: [
        { step: "Cross", result: "x = −2 and 3" },
        { step: "So", result: "(−2, 4) and (3, 9)" },
      ],
      answer: "(−2, 4) and (3, 9)",
    },
  ],
  exit: [
    { prompt: "Graphs cross at (4, 1). The solution?", answer: "$x = 4$" },
    { prompt: "To solve $x^2 = 2x + 3$ with $y = x^2$, draw…", answer: "$y = 2x + 3$" },
    { prompt: "Ali: $y = 3x$. Ben: $y = 12 - x$. When equal?", answer: "$x = 3$" },
  ],
};

const linearQuadratic: TeachPlan = {
  lesson: "gh-equations/linear-quadratic",
  preflight: [
    {
      prompt: "Factorise $x^2 - x - 2$.",
      answer: "$(x - 2)(x + 1)$",
      reteach: "Multiply to −2, add to −1.",
    },
    { prompt: "If $x = -1$, $y = x + 2 =$", answer: "1", reteach: "Swap x for −1: $-1 + 2$." },
    {
      prompt: "Expand $(x + 1)^2$.",
      answer: "$x^2 + 2x + 1$",
      reteach: "Grid: $x^2$, two lots of x, and 1.",
    },
  ],
  problem: {
    title: "The laser",
    context: "A bowl's edge follows $y = x^2$. A laser beam follows $y = x + 2$.",
    find: "Where the beam hits the bowl.",
    picture: BOWL,
    steps: [
      { step: "y from the linear one", result: "$y = x + 2$" },
      { step: "Substitute; solve", result: "$x^2 - x - 2 = 0$: 2 or −1" },
      { step: "Partner values", result: "(2, 4) and (−1, 1)" },
    ],
    answer: "(2, 4) and (−1, 1)",
  },
  nonExample: {
    text: "$x + y = 5$, $x - y = 1$",
    why: "Both linear: eliminate. One answer pair.",
  },
  hinge: {
    prompt: "$y = x + 1$ into $x^2 + y^2 = 13$ gives…",
    options: [
      { text: "$2x^2 + 1 = 13$", means: "$(x + 1)^2$ isn't $x^2 + 1$." },
      { text: "$2x^2 + 2x - 12 = 0$", correct: true, means: "Then x = 2 or −3." },
      { text: "$x^2 + x + 1 = 13$", means: "Didn't square y." },
    ],
  },
  faded: [
    {
      problem: "$y = x^2$, $y = 4$.",
      steps: [
        { step: "$x^2 = 4$", result: "±2" },
        { step: "Pairs", result: "(2, 4), (−2, 4)" },
      ],
      answer: "(2, 4) and (−2, 4)",
    },
    {
      problem: "$y = x^2$, $y = 3x$: the x-values.",
      steps: [
        { step: "$x^2 = 3x$", result: "$x(x - 3) = 0$" },
        { step: "So", result: "0 and 3" },
      ],
      answer: "0 and 3",
    },
    {
      problem: "$y = x + 1$, $x^2 + y^2 = 13$.",
      steps: [
        { step: "Substitute", result: "$2x^2 + 2x - 12 = 0$" },
        { step: "Solve", result: "$x = 2$ or $-3$" },
        { step: "Pairs", result: "(2, 3), (−3, −2)" },
      ],
      answer: "(2, 3) and (−3, −2)",
    },
  ],
  youDo: {
    problem: "A path $y = 2x$ crosses a hill $y = x^2 - 3$. Where?",
    steps: [
      { step: "y from the linear one", result: "$y = 2x$" },
      { step: "Substitute; solve", result: "$x^2 - 2x - 3 = 0$: 3 or −1" },
      { step: "Partner values", result: "(3, 6) and (−1, −2)" },
    ],
    answer: "(3, 6) and (−1, −2)",
  },
  change: [
    {
      prompt: "$y = x^2$, $y = x + 6$",
      answer: "(3, 9) and (−2, 4)",
      vary: (r) => {
        const [p, q] = draw(r, range(-4, 5), 2, (a, b) => a < b && a + b !== 0 && a * b !== 0);
        return {
          prompt: `$y = x^2$, $y = ${poly([p + q, "x"], [-p * q, ""])}$`,
          answer: `${pt(q, q * q)} and ${pt(p, p * p)}`,
        };
      },
    },
    {
      prompt: "$y = x^2$, $y = 2x$",
      changed: "2x.",
      answer: "(0, 0) and (2, 4)",
      vary: (r) => {
        const k = r.pick([-5, -4, -3, -2, -1, 1, 3, 4, 5]);
        return {
          prompt: `$y = x^2$, $y = ${poly([k, "x"])}$`,
          answer: `(0, 0) and ${pt(k, k * k)}`,
        };
      },
    },
    {
      prompt: "$y = x^2$, $y = 9$",
      changed: "Flat.",
      answer: "(3, 9) and (−3, 9)",
      vary: (r) => {
        const k = r.int(1, 10);
        return {
          prompt: `$y = x^2$, $y = ${k * k}$`,
          answer: `${pt(k, k * k)} and ${pt(-k, k * k)}`,
        };
      },
    },
    {
      prompt: "$y = x^2 - 3$, $y = 2x$",
      changed: "Shifted.",
      answer: "(3, 6) and (−1, −2)",
      vary: (r) => {
        const [p, q] = draw(r, range(-4, 4), 2, (a, b) => a < b && a + b !== 0 && a * b !== 0);
        const m = p + q;
        return {
          prompt: `$y = ${poly([1, "x^2"], [p * q, ""])}$, $y = ${poly([m, "x"])}$`,
          answer: `${pt(q, m * q)} and ${pt(p, m * p)}`,
        };
      },
    },
    {
      prompt: "$y = x^2$, $y = -1$",
      changed: "Below.",
      answer: "No solutions",
      vary: (r) => {
        const k = r.int(2, 12);
        return { prompt: `$y = x^2$, $y = -${k}$`, answer: "No solutions" };
      },
    },
  ],
  unknown: [
    { prompt: "Substitute the… into the…", answer: "Linear into the quadratic" },
    { prompt: "How many answer pairs at most?", answer: "Two" },
    {
      prompt: "$x + y = 5$, $xy = 6$: the pairs?",
      answer: "(2, 3) and (3, 2)",
      vary: (r) => {
        const [a, b] = draw(r, range(1, 9), 2, (p, q) => p < q);
        return {
          prompt: `$x + y = ${a + b}$, $xy = ${a * b}$: the pairs?`,
          answer: `${pt(a, b)} and ${pt(b, a)}`,
        };
      },
    },
    { prompt: "Why find y for each x?", answer: "Answers come in pairs" },
  ],
  contexts: [
    {
      problem: "A circle $x^2 + y^2 = 25$ and the line $y = 7 - x$. Where do they meet?",
      steps: [
        { step: "Substitute", result: "$2x^2 - 14x + 24 = 0$" },
        { step: "Solve", result: "(3, 4) and (4, 3)" },
      ],
      answer: "(3, 4) and (4, 3)",
    },
    {
      problem: "A rectangle has perimeter 14 and area 12. Its sides?",
      steps: [
        { step: "$x + y = 7$, $xy = 12$", result: "$x^2 - 7x + 12 = 0$" },
        { step: "Solve", result: "3 and 4" },
      ],
      answer: "3 by 4",
    },
  ],
  exit: [
    { prompt: "$y = x^2$, $y = 4$", answer: "(2, 4) and (−2, 4)" },
    { prompt: "Substitute the…", answer: "Linear into the quadratic" },
    { prompt: "A beam $y = x + 6$ hits a dish $y = x^2$. Where?", answer: "(3, 9) and (−2, 4)" },
  ],
};

const iteration: TeachPlan = {
  lesson: "gh-equations/iteration",
  preflight: [
    {
      prompt: "$2^3 + 2(2) - 13$",
      answer: "−1",
      reteach: "Cube, double, then take 13: $8 + 4 - 13$.",
    },
    {
      prompt: "$3^3 + 2(3) - 13$",
      answer: "20",
      reteach: "Cube, double, then take 13: $27 + 6 - 13$.",
    },
    {
      prompt: "$\\sqrt[3]{9}$ to 3 d.p.?",
      answer: "2.080",
      reteach: "Use the calculator's cube root key.",
    },
  ],
  problem: {
    title: "Closer and closer",
    context: "An engineer needs x where $x^3 + 2x = 13$. No formula works, so she repeats a step.",
    find: "x, to 2 d.p.",
    steps: [
      { step: "Sign change", result: "−1 at 2, +20 at 3: a root between" },
      { step: "$x_{n+1} = \\sqrt[3]{13 - 2x_n}$, $x_0 = 2$", result: "2.080, 2.068, 2.070, 2.069" },
      { step: "Until they agree", result: "2.07" },
    ],
    answer: "2.07",
  },
  nonExample: {
    text: "$x^2 - 5x + 6 = 0$",
    why: "It factorises: exact answers 2 and 3. No need to iterate.",
  },
  hinge: {
    prompt: "$f(1) = -4$, $f(2) = 3$ for $x^3 - 5$. This shows…",
    options: [
      { text: "The root is 1.5", means: "It shows where, not exactly what." },
      { text: "A root between 1 and 2", correct: true, means: "The sign changes." },
      { text: "No root", means: "A sign change means a root." },
    ],
  },
  faded: [
    {
      problem: "$f(1) = -2$, $f(2) = 5$ shows…",
      steps: [
        { step: "Signs", result: "− then +" },
        { step: "So", result: "a root between 1 and 2" },
      ],
      answer: "A root between 1 and 2",
    },
    {
      problem: "$x_{n+1} = \\frac{x_n}{2} + 1$, $x_0 = 4$. $x_1$?",
      steps: [
        { step: "Put in 4", result: "$2 + 1$" },
        { step: "So", result: "3" },
      ],
      answer: "3",
    },
    {
      problem: "$x_{n+1} = \\sqrt{x_n + 3}$, $x_0 = 1$. Find $x_2$ to 3 d.p.",
      steps: [
        { step: "$x_1$", result: "$\\sqrt4 = 2$" },
        { step: "$x_2$", result: "$\\sqrt5$" },
        { step: "So", result: "2.236" },
      ],
      answer: "2.236",
    },
  ],
  youDo: {
    problem: "Use $x_{n+1} = \\sqrt[3]{5 - x_n}$, $x_0 = 1.5$, to solve $x^3 + x = 5$ to 2 d.p.",
    steps: [
      { step: "Check: sign change", result: "f(1) = −3, f(2) = 5" },
      { step: "Iterate", result: "1.518, 1.516, 1.516" },
      { step: "Until they agree", result: "1.52" },
    ],
    answer: "1.52",
  },
  change: [
    {
      prompt: "$f(1) = -4$, $f(2) = 3$: root between?",
      answer: "Yes: the sign changes",
      vary: (r) => {
        const [a, u, v] = [r.int(-3, 6), r.int(1, 9), r.int(1, 9)];
        const [s, t] = r.bool() ? [-u, v] : [u, -v];
        return {
          prompt: `$f(${a}) = ${s}$, $f(${a + 1}) = ${t}$: root between?`,
          answer: "Yes: the sign changes",
        };
      },
    },
    {
      prompt: "$f(1) = 4$, $f(2) = 3$?",
      changed: "Both +.",
      answer: "No sign change here",
      vary: (r) => {
        const [a, u, v] = [r.int(-3, 6), r.int(1, 9), r.int(1, 9)];
        return {
          prompt: `$f(${a}) = ${u}$, $f(${a + 1}) = ${v}$: root between?`,
          answer: "No sign change here",
        };
      },
    },
    {
      prompt: "$f(1) = -4$, $f(2) = -1$?",
      changed: "Both −.",
      answer: "No sign change here",
      vary: (r) => {
        const [a, u, v] = [r.int(-3, 6), r.int(1, 9), r.int(1, 9)];
        return {
          prompt: `$f(${a}) = -${u}$, $f(${a + 1}) = -${v}$: root between?`,
          answer: "No sign change here",
        };
      },
    },
    {
      prompt: "$f(2.065) = -0.1$, $f(2.075) = 0.2$?",
      changed: "Close.",
      answer: "Yes: 2.07 to 2 d.p.",
      vary: (r) => {
        const [x, u, v] = [r.int(101, 499) / 100, r.int(1, 9) / 10, r.int(1, 9) / 10];
        if (Number.isInteger(x * 10)) reject();
        return {
          prompt: `$f(${ln(round(x - 0.005, 3))}) = ${ln(-u)}$, $f(${ln(round(x + 0.005, 3))}) = ${ln(v)}$?`,
          answer: `Yes: ${tn(x)} to 2 d.p.`,
        };
      },
    },
    {
      prompt: "$f(3) = 0$?",
      changed: "Zero.",
      answer: "3 is a root",
      vary: (r) => {
        const a = r.int(-5, 9);
        return { prompt: `$f(${a}) = 0$?`, answer: `${tn(a)} is a root` };
      },
    },
  ],
  unknown: [
    { prompt: "Iterate until answers…", answer: "Agree to the accuracy asked" },
    {
      prompt: "Rearrange $x^3 + 2x = 13$ as $x = \\sqrt[3]{\\square}$.",
      answer: "$13 - 2x$",
      vary: (r) => {
        const [a, b] = [r.int(2, 9), r.int(5, 30)];
        const s = r.pick([1, -1]);
        return {
          prompt: `Rearrange $${poly([1, "x^3"], [s * a, "x"])} = ${b}$ as $x = \\sqrt[3]{\\square}$.`,
          answer: `$${poly([b, ""], [-s * a, "x"])}$`,
        };
      },
    },
    { prompt: "Why check 2.065 and 2.075?", answer: "To prove 2.07 to 2 d.p." },
    { prompt: "Does every rearrangement converge?", answer: "No" },
  ],
  contexts: [
    {
      problem: "A box's volume gives $x^3 + x = 5$. Show a root between 1 and 2.",
      steps: [
        { step: "$f(1)$", result: "$1 + 1 - 5 = -3$" },
        { step: "$f(2)$", result: "$8 + 2 - 5 = 5$: sign change" },
      ],
      answer: "Sign change: a root between 1 and 2",
    },
    {
      problem: "A loan grows by $x_{n+1} = 1.05x_n - 100$, $x_0 = 2000$. $x_2$?",
      steps: [
        { step: "$x_1$", result: "2000" },
        { step: "$x_2$", result: "2000" },
      ],
      answer: "2000: it stays the same",
    },
  ],
  exit: [
    { prompt: "$f(1) = -2$, $f(2) = 5$ shows…", answer: "A root between 1 and 2" },
    { prompt: "$x_{n+1} = \\frac{x_n}{2} + 1$, $x_0 = 4$: $x_1$?", answer: "3" },
    { prompt: "$x_{n+1} = \\sqrt{x_n + 3}$, $x_0 = 1$: $x_1$?", answer: "2" },
  ],
};

const regions: TeachPlan = {
  lesson: "gh-equations/regions",
  preflight: [
    { prompt: "$x + y$ at (2, 2)?", answer: "4", reteach: "Add the two coordinates." },
    { prompt: "Is $4 \\le 5$?", answer: "Yes", reteach: "Yes: 4 is less than 5." },
    {
      prompt: "≤ uses a solid or dashed line?",
      answer: "Solid",
      reteach: "The line itself is included.",
    },
  ],
  problem: {
    title: "The field",
    context:
      "A field R is where $y \\ge 1$, $x \\ge 1$ and $x + y \\le 5$. A sheep stands at (2, 2).",
    find: "Whether it's in the field.",
    steps: [
      { step: "Draw each boundary", result: "solid: $y = 1$, $x = 1$, $x + y = 5$" },
      { step: "Test the point", result: "2 ≥ 1, 2 ≥ 1, 4 ≤ 5" },
      { step: "Fits every inequality?", result: "yes" },
    ],
    answer: "Yes",
  },
  nonExample: {
    text: "$x + y = 5$",
    why: "An equation: just the line, not a region.",
  },
  hinge: {
    prompt: "$y \\le 2x + 1$: the boundary is…",
    options: [
      { text: "Dashed", means: "≤ includes the line." },
      { text: "Solid", correct: true, means: "Points on it count." },
      { text: "Not drawn", means: "You need it to shade." },
    ],
  },
  faded: [
    {
      problem: "$y \\ge 3$ uses a…",
      steps: [
        { step: "≥", result: "includes" },
        { step: "So", result: "solid line" },
      ],
      answer: "Solid line",
    },
    {
      problem: "Does (3, 1) satisfy $x + y \\le 4$?",
      steps: [
        { step: "Sum", result: "4" },
        { step: "≤ 4", result: "yes" },
      ],
      answer: "Yes",
    },
    {
      problem: "Region: $x > 0$, $y > 0$, $x + y < 3$. Integer points inside?",
      steps: [
        { step: "x, y at least 1", result: "(1, 1)" },
        { step: "Sum under 3", result: "only (1, 1)" },
        { step: "So", result: "1 point" },
      ],
      answer: "(1, 1)",
    },
  ],
  youDo: {
    problem: "Is (1, 3) in the region $y > x$, $y \\le 4$, $x \\ge 0$?",
    steps: [
      { step: "Draw each boundary", result: "dashed $y = x$; solid $y = 4$, $x = 0$" },
      { step: "Test the point", result: "3 > 1, 3 ≤ 4, 1 ≥ 0" },
      { step: "Fits every inequality?", result: "yes" },
    ],
    answer: "Yes",
  },
  change: [
    {
      prompt: "(2, 2) in R?",
      answer: "Yes",
      vary: (r) => {
        const [x, y] = [r.int(3, 6) / 2, r.int(3, 6) / 2];
        if (x + y >= 5 || (x === 2 && y === 2)) reject();
        return { prompt: `${pt(x, y)} in R?`, answer: "Yes" };
      },
    },
    {
      prompt: "(4, 2)?",
      changed: "Further right.",
      answer: "No: 4 + 2 > 5",
      vary: (r) => {
        const [x, y] = [r.int(1, 6), r.int(1, 6)];
        if (x + y <= 5 || (x === 4 && y === 2)) reject();
        return { prompt: `${pt(x, y)} in R?`, answer: `No: ${x} + ${y} > 5` };
      },
    },
    {
      prompt: "(3, 2)?",
      changed: "On the line.",
      answer: "Yes: the line counts",
      vary: (r) => {
        const x = r.int(2, 8) / 2;
        if (x === 3) reject();
        return { prompt: `${pt(x, 5 - x)} in R?`, answer: "Yes: the line counts" };
      },
    },
    {
      prompt: "(0, 3)?",
      changed: "x = 0.",
      answer: "No: x < 1",
      vary: (r) => {
        const [x, y] = [r.pick([-2, -1, 0, 0.5]), r.int(1, 4)];
        if (x === 0 && y === 3) reject();
        return { prompt: `${pt(x, y)} in R?`, answer: "No: x < 1" };
      },
    },
    {
      prompt: "(1, 1)?",
      changed: "Corner.",
      answer: "Yes",
      vary: (r) => {
        const [x, y] = r.pick([
          [4, 1],
          [1, 4],
          [1, 2],
          [1, 3],
          [2, 1],
          [3, 1],
          [1, 1.5],
          [2.5, 1],
        ] as const);
        return { prompt: `${pt(x, y)} in R?`, answer: "Yes" };
      },
    },
  ],
  unknown: [
    { prompt: "The region of several inequalities is…", answer: "Where all overlap" },
    { prompt: "Why test (0, 0)?", answer: "To see which side to shade" },
    {
      prompt: "R's corners for $y \\ge 1$, $x \\ge 1$, $x + y \\le 5$?",
      answer: "(1, 1), (4, 1), (1, 4)",
      vary: (r) => {
        const [a, b, c] = [r.int(0, 3), r.int(0, 3), r.int(4, 10)];
        if (c - a - b < 2) reject();
        return {
          prompt: `R's corners for $y \\ge ${a}$, $x \\ge ${b}$, $x + y \\le ${c}$?`,
          answer: `${pt(b, a)}, ${pt(c - a, a)}, ${pt(b, c - b)}`,
        };
      },
    },
    { prompt: "When can't you test (0, 0)?", answer: "When it's on the line" },
  ],
  contexts: [
    {
      problem:
        "A café sells x teas and y cakes: $x + y \\le 50$, $x \\ge 20$. Can it sell 25 teas and 30 cakes?",
      steps: [
        { step: "Sum", result: "55 > 50" },
        { step: "So", result: "no" },
      ],
      answer: "No",
    },
    {
      problem: "A trip: at least 2 adults (a), and $a + c \\le 12$ seats. Is a = 3, c = 8 allowed?",
      steps: [
        { step: "a ≥ 2", result: "yes" },
        { step: "11 ≤ 12", result: "yes" },
      ],
      answer: "Yes",
    },
  ],
  exit: [
    { prompt: "$y \\ge 3$ uses a…", answer: "Solid line" },
    { prompt: "Does (3, 1) satisfy $x + y \\le 4$?", answer: "Yes" },
    { prompt: "Is (2, 5) in $y < 2x + 1$?", answer: "No: 5 is not less than 5" },
  ],
};

const quadraticInequalities: TeachPlan = {
  lesson: "gh-equations/quadratic-inequalities",
  preflight: [
    {
      prompt: "The positive root of $x^2 - 9 = 0$?",
      answer: "3",
      reteach: "$x^2 = 9$, so $x = \\pm 3$.",
    },
    {
      prompt: "Factorise $x^2 - x - 6$.",
      answer: "$(x - 3)(x + 2)$",
      reteach: "Multiply to −6, add to −1.",
    },
    {
      prompt: "A ∪ is below the x-axis…",
      answer: "Between its roots",
      reteach: "The dip sits between where it crosses.",
    },
  ],
  problem: {
    title: "Under the arch",
    context: "A road runs under a bridge's arch where $x^2 - 9 < 0$.",
    find: "For which x the road is under the arch.",
    steps: [
      { step: "Solve = 0", result: "±3" },
      { step: "Sketch the ∪", result: "below the axis between the roots" },
      { step: "< 0: between", result: "$-3 < x < 3$" },
    ],
    answer: "$-3 < x < 3$",
  },
  nonExample: {
    text: "$2x - 6 < 0$",
    why: "Linear: one boundary, $x < 3$. No sketch needed.",
  },
  hinge: {
    prompt: "Solve $x^2 - x - 6 \\ge 0$.",
    options: [
      { text: "$-2 \\le x \\le 3$", means: "That's where it's below." },
      { text: "$x \\le -2$ or $x \\ge 3$", correct: true, means: "Outside the roots." },
      { text: "$x \\ge 3$", means: "Missed the left part." },
    ],
  },
  faded: [
    {
      problem: "$x^2 < 4$",
      steps: [
        { step: "Roots", result: "±2" },
        { step: "Between", result: "$-2 < x < 2$" },
      ],
      answer: "$-2 < x < 2$",
    },
    {
      problem: "$x^2 \\ge 36$",
      steps: [
        { step: "Roots", result: "±6" },
        { step: "Outside", result: "$x \\le -6$ or $x \\ge 6$" },
      ],
      answer: "$x \\le -6$ or $x \\ge 6$",
    },
    {
      problem: "$(x - 2)(x - 5) < 0$",
      steps: [
        { step: "Roots", result: "2 and 5" },
        { step: "< 0", result: "between" },
        { step: "So", result: "$2 < x < 5$" },
      ],
      answer: "$2 < x < 5$",
    },
  ],
  youDo: {
    problem: "A profit $x^2 - 8x + 12$ is negative (a loss). For which x?",
    steps: [
      { step: "Solve = 0", result: "$(x - 2)(x - 6)$: 2 and 6" },
      { step: "Sketch the ∪", result: "below between" },
      { step: "< 0: between", result: "$2 < x < 6$" },
    ],
    answer: "$2 < x < 6$",
  },
  change: [
    {
      prompt: "$x^2 - x - 6 \\ge 0$",
      answer: "$x \\le -2$ or $x \\ge 3$",
      vary: (r) => {
        const [p, q] = draw(r, range(-6, 6), 2, (a, b) => a < b);
        return {
          prompt: `$${poly([1, "x^2"], [-(p + q), "x"], [p * q, ""])} \\ge 0$`,
          answer: `$x \\le ${p}$ or $x \\ge ${q}$`,
        };
      },
    },
    {
      prompt: "$\\le 0$",
      changed: "≤.",
      answer: "$-2 \\le x \\le 3$",
      vary: (r) => {
        const [p, q] = draw(r, range(-6, 6), 2, (a, b) => a < b);
        return {
          prompt: `$${poly([1, "x^2"], [-(p + q), "x"], [p * q, ""])} \\le 0$`,
          answer: `$${p} \\le x \\le ${q}$`,
        };
      },
    },
    {
      prompt: "$< 0$",
      changed: "Strict.",
      answer: "$-2 < x < 3$",
      vary: (r) => {
        const [p, q] = draw(r, range(-6, 6), 2, (a, b) => a < b);
        return {
          prompt: `$${poly([1, "x^2"], [-(p + q), "x"], [p * q, ""])} < 0$`,
          answer: `$${p} < x < ${q}$`,
        };
      },
    },
    {
      prompt: "$x^2 < 9$",
      changed: "New.",
      answer: "$-3 < x < 3$",
      vary: (r) => {
        const k = r.int(2, 12);
        return { prompt: `$x^2 < ${k * k}$`, answer: `$-${k} < x < ${k}$` };
      },
    },
    {
      prompt: "$x^2 > 0$",
      changed: "Zero.",
      answer: "$x \\ne 0$",
      vary: (r) => {
        const a = r.pick([-5, -4, -3, -2, -1, 1, 2, 3, 4, 5]);
        return { prompt: `$(${poly([1, "x"], [-a, ""])})^2 > 0$`, answer: `$x \\ne ${a}$` };
      },
    },
  ],
  unknown: [
    { prompt: "< 0 for a ∪: between or outside?", answer: "Between" },
    {
      prompt: "$x^2 + 1 < 0$: solutions?",
      answer: "None",
      vary: (r) => {
        const k = r.int(2, 20);
        return { prompt: `$x^2 + ${k} < 0$: solutions?`, answer: "None" };
      },
    },
    {
      prompt: "Integers with $x^2 < 10$?",
      answer: "−3 to 3",
      vary: (r) => {
        const n = r.int(2, 60);
        const s = Math.ceil(Math.sqrt(n)) - 1;
        if (s < 1) reject();
        return { prompt: `Integers with $x^2 < ${n}$?`, answer: `${tn(-s)} to ${s}` };
      },
    },
    { prompt: "Why sketch?", answer: "To see where it's above or below" },
  ],
  contexts: [
    {
      problem: "A ball is above 0 m while $-x^2 + 4x > 0$. For which x?",
      steps: [
        { step: "$x^2 - 4x < 0$", result: "$x(x - 4) < 0$" },
        { step: "Between", result: "$0 < x < 4$" },
      ],
      answer: "$0 < x < 4$",
    },
    {
      problem: "A garden's area $x^2$ must be at least 49 m². x?",
      steps: [
        { step: "$x^2 \\ge 49$", result: "outside ±7" },
        { step: "Lengths positive", result: "$x \\ge 7$" },
      ],
      answer: "$x \\ge 7$",
    },
  ],
  exit: [
    { prompt: "$x^2 < 4$", answer: "$-2 < x < 2$" },
    { prompt: "$(x - 2)(x - 5) < 0$", answer: "$2 < x < 5$" },
    { prompt: "A tunnel is clear where $x^2 - 16 < 0$. For which x?", answer: "$-4 < x < 4$" },
  ],
};

const setNotation: TeachPlan = {
  lesson: "gh-equations/set-notation",
  preflight: [
    { prompt: "Solve $x^2 - 9 < 0$.", answer: "$-3 < x < 3$", reteach: "Between the roots ±3." },
    {
      prompt: "Integers n with $-3 < n < 3$?",
      answer: "5",
      reteach: "Count them: −2, −1, 0, 1, 2.",
    },
    { prompt: "∪ means…", answer: "Or (union)", reteach: "Everything in either set." },
  ],
  problem: {
    title: "Under the arch",
    context: "The road is under the arch where $x^2 - 9 < 0$. The plan needs it in set notation.",
    find: "How to write it.",
    steps: [
      { step: "Solve the inequality", result: "$-3 < x < 3$" },
      { step: "Write it in braces", result: "$\\{x : -3 < x < 3\\}$" },
    ],
    answer: "$\\{x : -3 < x < 3\\}$",
  },
  nonExample: {
    text: "$x = 3$",
    why: "One value: just write it. No set of values.",
  },
  hinge: {
    prompt: "The solution of $x^2 \\le 16$ in set notation is…",
    options: [
      { text: "$\\{x : -4 < x < 4\\}$", means: "Lost the ≤." },
      { text: "$\\{x : -4 \\le x \\le 4\\}$", correct: true, means: "Keep the ≤." },
      { text: "$\\{x : x \\le 4\\}$", means: "Missed the lower end." },
    ],
  },
  faded: [
    {
      problem: "Does $\\{x : x \\ge 0\\}$ contain 0?",
      steps: [
        { step: "≥", result: "includes 0" },
        { step: "So", result: "yes" },
      ],
      answer: "Yes",
    },
    {
      problem: "Integers in $\\{x : -1 < x \\le 2\\}$.",
      steps: [
        { step: "−1 out, 2 in", result: "0, 1, 2" },
        { step: "So", result: "{0, 1, 2}" },
      ],
      answer: "{0, 1, 2}",
    },
    {
      problem: "$x < -4$ or $x > 4$ in set notation.",
      steps: [
        { step: "Two parts", result: "two sets" },
        { step: "Join", result: "with ∪" },
        { step: "So", result: "$\\{x : x < -4\\} \\cup \\{x : x > 4\\}$" },
      ],
      answer: "$\\{x : x < -4\\} \\cup \\{x : x > 4\\}$",
    },
  ],
  youDo: {
    problem: "Solve $x^2 - 2x - 8 > 0$ and give it in set notation.",
    steps: [
      { step: "Solve the inequality", result: "roots 4 and −2: outside" },
      { step: "Two parts", result: "$x < -2$ or $x > 4$" },
      { step: "Braces, joined by ∪", result: "$\\{x : x < -2\\} \\cup \\{x : x > 4\\}$" },
    ],
    answer: "$\\{x : x < -2\\} \\cup \\{x : x > 4\\}$",
  },
  change: [
    {
      prompt: "$-4 \\le x \\le 4$",
      answer: "$\\{x : -4 \\le x \\le 4\\}$",
      vary: (r) => {
        const [a, b] = draw(r, range(-9, 9), 2, (p, q) => p < q);
        return { prompt: `$${a} \\le x \\le ${b}$`, answer: `$\\{x : ${a} \\le x \\le ${b}\\}$` };
      },
    },
    {
      prompt: "$-4 < x < 4$",
      changed: "Strict.",
      answer: "$\\{x : -4 < x < 4\\}$",
      vary: (r) => {
        const [a, b] = draw(r, range(-9, 9), 2, (p, q) => p < q);
        return { prompt: `$${a} < x < ${b}$`, answer: `$\\{x : ${a} < x < ${b}\\}$` };
      },
    },
    {
      prompt: "$x < -4$ or $x > 4$",
      changed: "Outside.",
      answer: "$\\{x : x < -4\\} \\cup \\{x : x > 4\\}$",
      vary: (r) => {
        const [a, b] = draw(r, range(-9, 9), 2, (p, q) => p < q);
        return {
          prompt: `$x < ${a}$ or $x > ${b}$`,
          answer: `$\\{x : x < ${a}\\} \\cup \\{x : x > ${b}\\}$`,
        };
      },
    },
    {
      prompt: "$x \\ge 0$",
      changed: "One side.",
      answer: "$\\{x : x \\ge 0\\}$",
      vary: (r) => {
        const [op, a] = [r.pick(["\\ge", "\\le", ">", "<"]), r.int(-9, 9)];
        return { prompt: `$x ${op} ${a}$`, answer: `$\\{x : x ${op} ${a}\\}$` };
      },
    },
    {
      prompt: "$x = 2$ or $x = 5$",
      changed: "Two values.",
      answer: "{2, 5}",
      vary: (r) => {
        const [a, b] = draw(r, range(-9, 9), 2, (p, q) => p < q);
        return { prompt: `$x = ${a}$ or $x = ${b}$`, answer: `{${tn(a)}, ${tn(b)}}` };
      },
    },
  ],
  unknown: [
    {
      prompt: "$\\{x : x \\ge 0\\}$ contains 0?",
      answer: "Yes",
      vary: (r) => {
        const [op, a] = [r.pick(["\\ge", "\\le", ">", "<"]), r.int(-9, 9)];
        return {
          prompt: `$\\{x : x ${op} ${a}\\}$ contains ${tn(a)}?`,
          answer: op.startsWith("\\") ? "Yes" : "No",
        };
      },
    },
    { prompt: "∪ means…", answer: "Or (union)" },
    { prompt: "∩ means…", answer: "And (intersection)" },
    {
      prompt: "Integers in $\\{x : 0 < x < 1\\}$?",
      answer: "None",
      vary: (r) => {
        const a = r.int(-6, 9);
        return { prompt: `Integers in $\\{x : ${a} < x < ${a + 1}\\}$?`, answer: "None" };
      },
    },
  ],
  contexts: [
    {
      problem: "Safe speeds: $20 \\le s \\le 60$. In set notation?",
      steps: [
        { step: "Braces", result: "$\\{s : 20 \\le s \\le 60\\}$" },
        { step: "So", result: "done" },
      ],
      answer: "$\\{s : 20 \\le s \\le 60\\}$",
    },
    {
      problem: "Temperatures outside $15 \\le t \\le 25$ are “not comfy”. Set notation?",
      steps: [
        { step: "Outside", result: "$t < 15$ or $t > 25$" },
        { step: "Join", result: "$\\{t : t < 15\\} \\cup \\{t : t > 25\\}$" },
      ],
      answer: "$\\{t : t < 15\\} \\cup \\{t : t > 25\\}$",
    },
  ],
  exit: [
    { prompt: "$\\{x : x \\ge 0\\}$ contains 0?", answer: "Yes" },
    { prompt: "Integers in $\\{x : -1 < x \\le 2\\}$", answer: "{0, 1, 2}" },
    { prompt: "Solve $x^2 < 25$ in set notation.", answer: "$\\{x : -5 < x < 5\\}$" },
  ],
};

export const ghEquationsPlans: TeachPlan[] = [
  fromGraphs,
  linearQuadratic,
  iteration,
  regions,
  quadraticInequalities,
  setNotation,
];
