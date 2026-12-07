// Teacher plans for GCSE Higher, Functions, lines and quadratics: inverse and composite functions,
// perpendicular lines, completing the square, the quadratic formula, rearranging first and turning
// points. Each opens with the pupil lesson's real-world problem.
import type { TeachPlan } from "./teach-plan.ts";
import { tn, fr, hcfOf, range, reject, draw, poly, pt } from "./vary.ts";

const functions: TeachPlan = {
  lesson: "gh-quadratics/functions",
  preflight: [
    {
      prompt: "$f(x) = 2x + 1$. $f(4)$?",
      answer: "9",
      reteach: "Swap x for 4: $2 \\times 4 + 1$.",
    },
    { prompt: "Solve $2y + 1 = 7$.", answer: "3", reteach: "Take 1 from both sides, then halve." },
    {
      prompt: "Make x the subject of $y = 2x + 1$.",
      answer: "$x = \\frac{y - 1}{2}$",
      reteach: "Undo + 1, then undo × 2.",
    },
  ],
  problem: {
    title: "The taxi",
    context:
      "A taxi costs $f(x) = 2x + 1$ pounds for x miles. You know the cost and want the miles.",
    find: "The function that undoes it.",
    steps: [
      { step: "Write $y = f(x)$", result: "$y = 2x + 1$" },
      { step: "Make x the subject", result: "$x = \\frac{y - 1}{2}$" },
      { step: "Swap y for x", result: "$f^{-1}(x) = \\frac{x - 1}{2}$" },
    ],
    answer: "$f^{-1}(x) = \\frac{x - 1}{2}$",
  },
  nonExample: {
    text: "$f(5)$",
    why: "Forwards: just put 5 in. No inverse.",
  },
  hinge: {
    prompt: "$f(x) = x + 1$, $g(x) = 3x$. $fg(2)$ is…",
    options: [
      { text: "9", means: "Did f first: fg means g first." },
      { text: "7", correct: true, means: "$g(2) = 6$, $f(6) = 7$." },
      { text: "6", means: "Stopped after g." },
    ],
  },
  faded: [
    {
      problem: "$f(x) = x - 3$, $g(x) = 4x$. $fg(2)$?",
      steps: [
        { step: "g first", result: "8" },
        { step: "Then f", result: "5" },
      ],
      answer: "5",
    },
    {
      problem: "$f(x) = 4x$. $f^{-1}(x)$?",
      steps: [
        { step: "$y = 4x$", result: "$x = \\frac{y}{4}$" },
        { step: "Swap", result: "$\\frac{x}{4}$" },
      ],
      answer: "$\\frac{x}{4}$",
    },
    {
      problem: "$f(x) = 2x + 1$, $g(x) = x^2$. $fg(x)$?",
      steps: [
        { step: "g first", result: "$x^2$" },
        { step: "Into f", result: "$2(x^2) + 1$" },
        { step: "So", result: "$2x^2 + 1$" },
      ],
      answer: "$2x^2 + 1$",
    },
  ],
  youDo: {
    problem: "A thermometer converts with $f(x) = 1.8x + 32$. Find $f^{-1}(x)$.",
    steps: [
      { step: "Write $y = f(x)$", result: "$y = 1.8x + 32$" },
      { step: "Make x the subject", result: "$x = \\frac{y - 32}{1.8}$" },
      { step: "Swap y for x", result: "$f^{-1}(x) = \\frac{x - 32}{1.8}$" },
    ],
    answer: "$\\frac{x - 32}{1.8}$",
  },
  change: [
    {
      prompt: "$f(x) = x + 5$: $f^{-1}$?",
      answer: "$x - 5$",
      vary: (r) => {
        const a = r.int(1, 12);
        return { prompt: `$f(x) = x + ${a}$: $f^{-1}$?`, answer: `$x - ${a}$` };
      },
    },
    {
      prompt: "$f(x) = 2x + 5$?",
      changed: "× 2.",
      answer: "$\\frac{x - 5}{2}$",
      vary: (r) => {
        const [a, b] = [r.int(2, 9), r.int(1, 12)];
        return { prompt: `$f(x) = ${a}x + ${b}$: $f^{-1}$?`, answer: `$\\frac{x - ${b}}{${a}}$` };
      },
    },
    {
      prompt: "$f(x) = \\frac{x}{2} + 5$?",
      changed: "÷ 2.",
      answer: "$2(x - 5)$",
      vary: (r) => {
        const [a, b] = [r.int(2, 9), r.int(1, 12)];
        return { prompt: `$f(x) = \\frac{x}{${a}} + ${b}$: $f^{-1}$?`, answer: `$${a}(x - ${b})$` };
      },
    },
    {
      prompt: "$f(x) = \\frac{x + 5}{2}$?",
      changed: "Order.",
      answer: "$2x - 5$",
      vary: (r) => {
        const [a, b] = [r.int(2, 9), r.int(1, 12)];
        return { prompt: `$f(x) = \\frac{x + ${b}}{${a}}$: $f^{-1}$?`, answer: `$${a}x - ${b}$` };
      },
    },
    {
      prompt: "$f(x) = 5 - x$?",
      changed: "Minus x.",
      answer: "$5 - x$",
      vary: (r) => {
        const a = r.int(1, 20);
        if (a === 5) reject();
        return { prompt: `$f(x) = ${a} - x$: $f^{-1}$?`, answer: `$${a} - x$` };
      },
    },
  ],
  unknown: [
    { prompt: "$fg(x)$ means…", answer: "g first, then f" },
    {
      prompt: "$f(x) = 3x$, $f(\\square) = 12$",
      answer: "4",
      vary: (r) => {
        const [a, k] = [r.int(2, 9), r.int(2, 12)];
        return { prompt: `$f(x) = ${a}x$, $f(\\square) = ${a * k}$`, answer: `${k}` };
      },
    },
    {
      prompt: "$ff(x)$ for $f(x) = x + 2$?",
      answer: "$x + 4$",
      vary: (r) => {
        const a = r.int(3, 12);
        return { prompt: `$ff(x)$ for $f(x) = x + ${a}$?`, answer: `$x + ${2 * a}$` };
      },
    },
    {
      prompt: "$f^{-1}(f(5))$?",
      answer: "5",
      vary: (r) => {
        const k = r.int(-9, 20);
        return { prompt: `$f^{-1}(f(${k}))$?`, answer: tn(k) };
      },
    },
  ],
  contexts: [
    {
      problem:
        "A phone bill: $f(m) = 0.1m + 8$ pounds. The inverse gives minutes from a bill. Find it.",
      steps: [
        { step: "Rearrange", result: "$m = \\frac{y - 8}{0.1}$" },
        { step: "Swap", result: "$f^{-1}(x) = 10(x - 8)$" },
      ],
      answer: "$10(x - 8)$",
    },
    {
      problem: "Add VAT: $v(x) = 1.2x$. Then £5 delivery: $d(x) = x + 5$. dv(50)?",
      steps: [
        { step: "v first", result: "60" },
        { step: "Then d", result: "65" },
      ],
      answer: "£65",
    },
  ],
  exit: [
    { prompt: "$f(x) = x - 3$, $g(x) = 4x$. $fg(2)$?", answer: "5" },
    { prompt: "$f(x) = 4x$. $f^{-1}(x)$?", answer: "$\\frac{x}{4}$" },
    {
      prompt: "A gym costs $f(n) = 5n + 20$ for n visits. Find $f^{-1}(x)$.",
      answer: "$\\frac{x - 20}{5}$",
    },
  ],
};

const perpendicular: TeachPlan = {
  lesson: "gh-quadratics/perpendicular",
  preflight: [
    {
      prompt: "Gradient of $y = 2x + 1$?",
      answer: "2",
      reteach: "The gradient is the number times x.",
    },
    {
      prompt: "$2 \\times -\\frac12$",
      answer: "−1",
      reteach: "Perpendicular gradients multiply to −1.",
    },
    {
      prompt: "Make y the subject of $2y = 6x + 1$.",
      answer: "$y = 3x + \\frac12$",
      reteach: "Divide every term by 2.",
    },
  ],
  problem: {
    title: "At right angles",
    context:
      "A road follows $y = 2x + 1$. A path meets it at right angles and passes through (2, 5).",
    find: "The path's equation.",
    steps: [
      { step: "Read m", result: "2" },
      { step: "Flip and change sign", result: "$-\\frac12$" },
      { step: "Put the point in", result: "$5 = -1 + c$, $c = 6$" },
    ],
    answer: "$y = -\\frac12 x + 6$",
  },
  nonExample: {
    text: "A path parallel to the road.",
    why: "Same gradient, 2: no flipping.",
  },
  hinge: {
    prompt: "Perpendicular to $2y = 6x + 1$, the gradient is…",
    options: [
      { text: "$-\\frac16$", means: "Didn't make y the subject." },
      { text: "$-\\frac13$", correct: true, means: "The gradient is 3." },
      { text: "−3", means: "Changed the sign only." },
    ],
  },
  faded: [
    {
      problem: "Perpendicular to gradient 4.",
      steps: [
        { step: "Flip", result: "$\\frac14$" },
        { step: "Change sign", result: "$-\\frac14$" },
      ],
      answer: "$-\\frac14$",
    },
    {
      problem: "Parallel to $y = 3x - 2$, through (0, 5).",
      steps: [
        { step: "Same m", result: "3" },
        { step: "c", result: "$y = 3x + 5$" },
      ],
      answer: "$y = 3x + 5$",
    },
    {
      problem: "Perpendicular to $y = -\\frac23 x$, through (2, 1).",
      steps: [
        { step: "m", result: "$\\frac32$" },
        { step: "Point", result: "$1 = 3 + c$" },
        { step: "So", result: "$y = \\frac32 x - 2$" },
      ],
      answer: "$y = \\frac32 x - 2$",
    },
  ],
  youDo: {
    problem:
      "A fence runs along $y = \\frac13 x + 2$. A post line meets it at right angles through (1, 4). Its equation?",
    steps: [
      { step: "Read m", result: "$\\frac13$" },
      { step: "Flip and change sign", result: "−3" },
      { step: "Put the point in", result: "$4 = -3 + c$, $c = 7$" },
    ],
    answer: "$y = -3x + 7$",
  },
  change: [
    {
      prompt: "Perp. to $y = 2x + 1$ through (2, 5)?",
      answer: "$y = -\\frac12 x + 6$",
      vary: (r) => {
        const [m, c0, k, q] = [
          r.pick([2, 3, 4, -2, -3, -4]),
          r.int(-5, 5),
          r.int(1, 2),
          r.int(-3, 9),
        ];
        const p = m * k;
        const g = m > 0 ? `-\\frac{1}{${m}}` : `\\frac{1}{${-m}}`;
        return {
          prompt: `Perp. to $y = ${poly([m, "x"], [c0, ""])}$ through ${pt(p, q)}?`,
          answer: `$y = ${poly([1, `${g} x`], [q + k, ""])}$`,
        };
      },
    },
    {
      prompt: "Through (0, 3)?",
      changed: "On the axis.",
      answer: "$y = -\\frac12 x + 3$",
      vary: (r) => {
        const [m, c0, q] = [r.pick([2, 3, 4, -2, -3, -4]), r.int(-5, 5), r.int(-9, 9)];
        const g = m > 0 ? `-\\frac{1}{${m}}` : `\\frac{1}{${-m}}`;
        return {
          prompt: `Perp. to $y = ${poly([m, "x"], [c0, ""])}$ through ${pt(0, q)}?`,
          answer: `$y = ${poly([1, `${g} x`], [q, ""])}$`,
        };
      },
    },
    {
      prompt: "Through (4, 0)?",
      changed: "(4, 0).",
      answer: "$y = -\\frac12 x + 2$",
      vary: (r) => {
        const [m, c0, k] = [r.pick([2, 3, 4, -2, -3, -4]), r.int(-5, 5), r.pick([-2, -1, 1, 2])];
        const g = m > 0 ? `-\\frac{1}{${m}}` : `\\frac{1}{${-m}}`;
        return {
          prompt: `Perp. to $y = ${poly([m, "x"], [c0, ""])}$ through ${pt(m * k, 0)}?`,
          answer: `$y = ${poly([1, `${g} x`], [k, ""])}$`,
        };
      },
    },
    {
      prompt: "Through (−2, 1)?",
      changed: "Negative x.",
      answer: "$y = -\\frac12 x$",
      vary: (r) => {
        const [m, c0, k] = [r.pick([2, 3, 4, -2, -3, -4]), r.int(-5, 5), r.pick([-2, -1, 1, 2])];
        const g = m > 0 ? `-\\frac{1}{${m}}` : `\\frac{1}{${-m}}`;
        return {
          prompt: `Perp. to $y = ${poly([m, "x"], [c0, ""])}$ through ${pt(m * k, -k)}?`,
          answer: `$y = ${g} x$`,
        };
      },
    },
    {
      prompt: "Parallel, through (2, 5)?",
      changed: "Parallel.",
      answer: "$y = 2x + 1$",
      vary: (r) => {
        const [m, c0, p, q] = [
          r.pick([2, 3, 4, -2, -3, -4]),
          r.int(-5, 5),
          r.int(-3, 4),
          r.int(-5, 9),
        ];
        return {
          prompt: `Parallel to $y = ${poly([m, "x"], [c0, ""])}$, through ${pt(p, q)}?`,
          answer: `$y = ${poly([m, "x"], [q - m * p, ""])}$`,
        };
      },
    },
  ],
  unknown: [
    { prompt: "Perpendicular gradients multiply to…", answer: "−1" },
    {
      prompt: "Perpendicular to a flat line $y = 3$?",
      answer: "A vertical line",
      vary: (r) => {
        const k = r.int(-9, 12);
        if (k === 3) reject();
        return { prompt: `Perpendicular to a flat line $y = ${k}$?`, answer: "A vertical line" };
      },
    },
    {
      prompt: "Are $y = 4x$ and $y = -\\frac14 x + 2$ perpendicular?",
      answer: "Yes",
      vary: (r) => {
        const [m, c, yes] = [r.int(2, 9), r.int(1, 9), r.bool()];
        return {
          prompt: `Are $y = ${m}x$ and $y = ${yes ? "-" : ""}\\frac{1}{${m}} x + ${c}$ perpendicular?`,
          answer: yes ? "Yes" : "No",
        };
      },
    },
    {
      prompt: "Perp. to gradient $-\\frac25$?",
      answer: "$\\frac52$",
      vary: (r) => {
        const [a, b] = draw(r, range(1, 9), 2, (p, q) => hcfOf(p, q) === 1 && q > 1);
        const s = r.pick([1, -1]);
        return { prompt: `Perp. to gradient $${fr(s * a, b)}$?`, answer: `$${fr(-s * b, a)}$` };
      },
    },
  ],
  contexts: [
    {
      problem: "A radius from (0, 0) to (3, 4) on a circle. The tangent's gradient there?",
      steps: [
        { step: "Radius gradient", result: "$\\frac43$" },
        { step: "Perpendicular", result: "$-\\frac34$" },
      ],
      answer: "$-\\frac34$",
    },
    {
      problem: "A ramp rises 1 in 5. A support meets it at right angles. Its gradient?",
      steps: [
        { step: "Ramp", result: "$\\frac15$" },
        { step: "Perpendicular", result: "−5" },
      ],
      answer: "−5",
    },
  ],
  exit: [
    { prompt: "Perpendicular to gradient 4?", answer: "$-\\frac14$" },
    { prompt: "Perpendicular gradients multiply to…", answer: "−1" },
    {
      prompt: "A pipe along $y = 2x$. A branch at right angles through (4, 1). Its equation?",
      answer: "$y = -\\frac12 x + 3$",
    },
  ],
};

const completeSquareSolve: TeachPlan = {
  lesson: "gh-quadratics/complete-square-solve",
  preflight: [
    {
      prompt: "Expand $(x + 3)^2$.",
      answer: "$x^2 + 6x + 9$",
      reteach: "The middle is $2 \\times 3x$; the end is $3^2$.",
    },
    { prompt: "Half of 6, squared?", answer: "9", reteach: "Half of 6 is 3; $3^2 = 9$." },
    {
      prompt: "Solve $y^2 = 5$.",
      answer: "$\\pm\\sqrt5$",
      reteach: "Square root, and remember the negative.",
    },
  ],
  problem: {
    title: "The drone",
    context: "A drone's height is $x^2 + 6x + 4$ metres. It is on the ground when that is 0.",
    find: "When, exactly.",
    steps: [
      { step: "Halve b", result: "$(x + 3)^2$" },
      { step: "Subtract $3^2$, add c", result: "$(x + 3)^2 - 5 = 0$" },
      { step: "Root with ±", result: "$x = -3 \\pm \\sqrt5$" },
    ],
    answer: "$x = -3 \\pm \\sqrt5$",
  },
  nonExample: {
    text: "$x^2 + 5x + 6 = 0$",
    why: "It factorises: $(x + 2)(x + 3)$. Quicker that way.",
  },
  hinge: {
    prompt: "$x^2 + 6x + 4$ in completed-square form is…",
    options: [
      { text: "$(x + 6)^2 - 32$", means: "Didn't halve the 6." },
      { text: "$(x + 3)^2 - 5$", correct: true, means: "$9$ off, 4 on." },
      { text: "$(x + 3)^2 + 4$", means: "Forgot to subtract 9." },
    ],
  },
  faded: [
    {
      problem: "$x^2 + 8x$ completed.",
      steps: [
        { step: "Halve 8", result: "$(x + 4)^2$" },
        { step: "Subtract 16", result: "$(x + 4)^2 - 16$" },
      ],
      answer: "$(x + 4)^2 - 16$",
    },
    {
      problem: "Solve $(x + 1)^2 = 2$.",
      steps: [
        { step: "Root", result: "$x + 1 = \\pm\\sqrt2$" },
        { step: "So", result: "$-1 \\pm \\sqrt2$" },
      ],
      answer: "$-1 \\pm \\sqrt2$",
    },
    {
      problem: "Solve $x^2 + 4x - 1 = 0$.",
      steps: [
        { step: "Complete", result: "$(x + 2)^2 - 5 = 0$" },
        { step: "Root", result: "$x + 2 = \\pm\\sqrt5$" },
        { step: "So", result: "$-2 \\pm \\sqrt5$" },
      ],
      answer: "$-2 \\pm \\sqrt5$",
    },
  ],
  youDo: {
    problem: "Solve $x^2 - 6x + 4 = 0$, exactly.",
    steps: [
      { step: "Halve b", result: "$(x - 3)^2$" },
      { step: "Subtract 9, add 4", result: "$(x - 3)^2 - 5 = 0$" },
      { step: "Root with ±", result: "$x = 3 \\pm \\sqrt5$" },
    ],
    answer: "$3 \\pm \\sqrt5$",
  },
  change: [
    {
      prompt: "$(x + 3)^2 = 5$",
      answer: "$-3 \\pm \\sqrt5$",
      vary: (r) => {
        const [a, n] = [r.int(1, 9), r.pick([2, 3, 5, 6, 7, 10, 11, 13])];
        return { prompt: `$(x + ${a})^2 = ${n}$`, answer: `$-${a} \\pm \\sqrt{${n}}$` };
      },
    },
    {
      prompt: "$(x - 3)^2 = 5$",
      changed: "Minus.",
      answer: "$3 \\pm \\sqrt5$",
      vary: (r) => {
        const [a, n] = [r.int(1, 9), r.pick([2, 3, 5, 6, 7, 10, 11, 13])];
        return { prompt: `$(x - ${a})^2 = ${n}$`, answer: `$${a} \\pm \\sqrt{${n}}$` };
      },
    },
    {
      prompt: "$(x - 3)^2 = 16$",
      changed: "A square.",
      answer: "7 or −1",
      vary: (r) => {
        const [a, k] = draw(r, range(1, 9), 2);
        return { prompt: `$(x - ${a})^2 = ${k * k}$`, answer: `${a + k} or ${tn(a - k)}` };
      },
    },
    {
      prompt: "$(x - 3)^2 = -4$",
      changed: "Negative.",
      answer: "No solutions",
      vary: (r) => {
        const [a, k] = [r.int(-9, 9), r.int(1, 20)];
        if (a === 0) reject();
        return { prompt: `$(${poly([1, "x"], [a, ""])})^2 = -${k}$`, answer: "No solutions" };
      },
    },
    {
      prompt: "$(x - 3)^2 = 0$",
      changed: "Zero.",
      answer: "3 only",
      vary: (r) => {
        const a = r.int(-9, 9);
        if (a === 0) reject();
        return { prompt: `$(${poly([1, "x"], [-a, ""])})^2 = 0$`, answer: `${tn(a)} only` };
      },
    },
  ],
  unknown: [
    {
      prompt: "$x^2 + 6x + 2 =$",
      answer: "$(x + 3)^2 - 7$",
      vary: (r) => {
        const [a, c] = [r.pick([-6, -5, -4, -3, -2, -1, 1, 2, 3, 4, 5, 6]), r.int(-9, 9)];
        if (c === a * a) reject();
        return {
          prompt: `$${poly([1, "x^2"], [2 * a, "x"], [c, ""])} =$`,
          answer: `$${poly([1, `(${poly([1, "x"], [a, ""])})^2`], [c - a * a, ""])}$`,
        };
      },
    },
    {
      prompt: "$x^2 - 10x + \\square = (x - 5)^2$",
      answer: "25",
      vary: (r) => {
        const a = r.pick([-12, -9, -7, -6, -4, -3, 3, 4, 6, 7, 8, 9, 11, 12]);
        return {
          prompt: `$${poly([1, "x^2"], [-2 * a, "x"])} + \\square = (${poly([1, "x"], [-a, ""])})^2$`,
          answer: `${a * a}`,
        };
      },
    },
    { prompt: "Why ±?", answer: "Both roots square to the number" },
    {
      prompt: "$(x + p)^2 = -1$: solutions?",
      answer: "None",
      vary: (r) => {
        const k = r.int(2, 20);
        return { prompt: `$(x + p)^2 = -${k}$: solutions?`, answer: "None" };
      },
    },
  ],
  contexts: [
    {
      problem: "A garden: $x(x + 4) = 21$. Solve by completing the square.",
      steps: [
        { step: "$x^2 + 4x - 21 = 0$", result: "$(x + 2)^2 = 25$" },
        { step: "Root", result: "$x = 3$ or $-7$" },
      ],
      answer: "3 m",
    },
    {
      problem: "A ball: $h = -(x - 2)^2 + 9$. When does it land, h = 0, after 0?",
      steps: [
        { step: "$(x - 2)^2 = 9$", result: "$x - 2 = \\pm 3$" },
        { step: "Positive", result: "5" },
      ],
      answer: "x = 5",
    },
  ],
  exit: [
    { prompt: "$x^2 + 8x$ =", answer: "$(x + 4)^2 - 16$" },
    { prompt: "Solve $(x + 1)^2 = 2$.", answer: "$-1 \\pm \\sqrt2$" },
    { prompt: "Solve $x^2 + 2x - 2 = 0$ exactly.", answer: "$-1 \\pm \\sqrt3$" },
  ],
};

const formula: TeachPlan = {
  lesson: "gh-quadratics/formula",
  preflight: [
    { prompt: "$(-3)^2$", answer: "9", reteach: "A negative squared is positive." },
    {
      prompt: "$4 \\times 2 \\times (-4)$",
      answer: "−32",
      reteach: "$8 \\times -4$: different signs, negative.",
    },
    {
      prompt: "In $2x^2 - 3x - 4$, what is b?",
      answer: "−3",
      reteach: "b is the number with x, sign and all.",
    },
  ],
  problem: {
    title: "The slide",
    context: "A curved slide follows $y = 2x^2 - 3x - 4$. It meets the ground where y = 0.",
    find: "Where, to 2 d.p.",
    steps: [
      { step: "a, b, c with signs", result: "2, −3, −4" },
      { step: "$b^2 - 4ac$ first", result: "$9 + 32 = 41$" },
      { step: "The formula", result: "$\\frac{3 \\pm \\sqrt{41}}{4}$: 2.35, −0.85" },
    ],
    answer: "2.35 and −0.85",
  },
  nonExample: {
    text: "$x^2 - 5x + 6 = 0$",
    why: "It factorises easily: $(x - 2)(x - 3)$.",
  },
  hinge: {
    prompt: "$x^2 - 4x + 1 = 0$. The formula starts…",
    options: [
      { text: "$\\frac{-4 \\pm \\sqrt{12}}{2}$", means: "$-b$ is +4." },
      { text: "$\\frac{4 \\pm \\sqrt{12}}{2}$", correct: true, means: "3.73 or 0.27." },
      { text: "$\\frac{4 \\pm \\sqrt{20}}{2}$", means: "Added 4ac." },
    ],
  },
  faded: [
    {
      problem: "$x^2 + 3x + 1$: $b^2 - 4ac$?",
      steps: [
        { step: "$9 - 4$", result: "5" },
        { step: "So", result: "two roots" },
      ],
      answer: "5",
    },
    {
      problem: "$b^2 - 4ac = 0$ means…",
      steps: [
        { step: "± 0", result: "same answer" },
        { step: "So", result: "one repeated root" },
      ],
      answer: "One repeated root",
    },
    {
      problem: "Solve $x^2 - 5x + 2 = 0$ to 2 d.p.",
      steps: [
        { step: "$b^2 - 4ac$", result: "17" },
        { step: "Formula", result: "$\\frac{5 \\pm \\sqrt{17}}{2}$" },
        { step: "So", result: "4.56 and 0.44" },
      ],
      answer: "4.56, 0.44",
    },
  ],
  youDo: {
    problem: "A path follows $3x^2 + x - 5 = 0$. Solve to 2 d.p.",
    steps: [
      { step: "a, b, c with signs", result: "3, 1, −5" },
      { step: "$b^2 - 4ac$ first", result: "$1 + 60 = 61$" },
      { step: "The formula", result: "$\\frac{-1 \\pm \\sqrt{61}}{6}$: 1.14, −1.47" },
    ],
    answer: "1.14 and −1.47",
  },
  change: [
    {
      prompt: "$b^2 - 4ac = 41$: roots?",
      answer: "Two",
      vary: (r) => {
        const k = r.int(1, 99);
        return { prompt: `$b^2 - 4ac = ${k}$: roots?`, answer: "Two" };
      },
    },
    { prompt: "$= 0$?", changed: "Zero.", answer: "One" },
    {
      prompt: "$= -7$?",
      changed: "Negative.",
      answer: "None",
      vary: (r) => {
        const k = r.int(1, 99);
        return { prompt: `$b^2 - 4ac = -${k}$: roots?`, answer: "None" };
      },
    },
    {
      prompt: "$x^2 + 2x + 5 = 0$?",
      changed: "An equation.",
      answer: "None",
      vary: (r) => {
        const [b, c] = [r.int(-6, 6), r.int(1, 20)];
        if (b * b - 4 * c >= 0) reject();
        return { prompt: `$${poly([1, "x^2"], [b, "x"], [c, ""])} = 0$: roots?`, answer: "None" };
      },
    },
    {
      prompt: "$x^2 + 2x - 5 = 0$?",
      changed: "Minus 5.",
      answer: "Two",
      vary: (r) => {
        const [b, c] = [r.int(-6, 6), r.int(-20, 9)];
        if (b * b - 4 * c <= 0 || c === 0) reject();
        return { prompt: `$${poly([1, "x^2"], [b, "x"], [c, ""])} = 0$: roots?`, answer: "Two" };
      },
    },
  ],
  unknown: [
    { prompt: "In the formula, the bottom is…", answer: "$2a$" },
    {
      prompt: "$x^2 + kx + 9$ has one root. k (positive)?",
      answer: "6",
      vary: (r) => {
        const s = r.int(2, 10);
        return { prompt: `$x^2 + kx + ${s * s}$ has one root. k (positive)?`, answer: `${2 * s}` };
      },
    },
    { prompt: "Can the formula solve every quadratic with real roots?", answer: "Yes" },
    { prompt: "Why work out $b^2 - 4ac$ first?", answer: "It tells you how many roots" },
  ],
  contexts: [
    {
      problem: "A ball's height: $-5t^2 + 20t + 2 = 0$ at landing. When, to 2 d.p.?",
      steps: [
        { step: "$5t^2 - 20t - 2 = 0$", result: "$b^2 - 4ac = 440$" },
        { step: "Positive root", result: "4.10" },
      ],
      answer: "4.10 s",
    },
    {
      problem: "A garden: $x^2 + 4x = 1$. Its width to 2 d.p.?",
      steps: [
        { step: "$x^2 + 4x - 1 = 0$", result: "$\\frac{-4 \\pm \\sqrt{20}}{2}$" },
        { step: "Positive", result: "0.24" },
      ],
      answer: "0.24 m",
    },
  ],
  exit: [
    { prompt: "$x^2 + 3x + 1$: $b^2 - 4ac$?", answer: "5" },
    { prompt: "$b^2 - 4ac = 0$ means…", answer: "One repeated root" },
    { prompt: "Solve $2x^2 + 5x - 1 = 0$ to 2 d.p.", answer: "0.19 and −2.69" },
  ],
};

const rearrangeFirst: TeachPlan = {
  lesson: "gh-quadratics/rearrange-first",
  preflight: [
    { prompt: "Expand $x(x + 1)$.", answer: "$x^2 + x$", reteach: "Times each term inside by x." },
    {
      prompt: "Does $x^2 - 4x - 3$ factorise?",
      answer: "No: use the formula",
      reteach: "No two whole numbers multiply to −3 and add to −4.",
    },
    { prompt: "Clear $\\frac{2}{x} = 5$.", answer: "$2 = 5x$", reteach: "Times both sides by x." },
  ],
  problem: {
    title: "Two painters",
    context:
      "Ali's part of a job takes $\\frac{3}{x}$ of a day, and Ben's $\\frac{2}{x + 1}$. Together they fill the day.",
    find: "x.",
    steps: [
      { step: "Clear fractions: × $x(x + 1)$", result: "$3(x + 1) + 2x = x(x + 1)$" },
      { step: "Expand", result: "$5x + 3 = x^2 + x$" },
      { step: "To one side = 0; solve", result: "$x^2 - 4x - 3 = 0$: $x = 2 \\pm \\sqrt7$" },
    ],
    answer: "$x = 2 + \\sqrt7$ (positive)",
  },
  nonExample: {
    text: "$x^2 - 4x - 3 = 0$",
    why: "Already = 0: go straight to solving.",
  },
  hinge: {
    prompt: "Clear $\\frac{4}{x} + 1 = x$. You get…",
    options: [
      { text: "$4 + 1 = x^2$", means: "Didn't multiply the 1 by x." },
      { text: "$4 + x = x^2$", correct: true, means: "Every term × x." },
      { text: "$4 + x = x$", means: "Didn't multiply the right side." },
    ],
  },
  faded: [
    {
      problem: "$x^2 = 3x + 4$ becomes…",
      steps: [
        { step: "To one side", result: "$x^2 - 3x - 4 = 0$" },
        { step: "So", result: "$x^2 - 3x - 4 = 0$" },
      ],
      answer: "$x^2 - 3x - 4 = 0$",
    },
    {
      problem: "Solve $x(x - 2) = 8$.",
      steps: [
        { step: "Expand, = 0", result: "$x^2 - 2x - 8 = 0$" },
        { step: "Factorise", result: "$(x - 4)(x + 2)$: 4 or −2" },
      ],
      answer: "4 or −2",
    },
    {
      problem: "Solve $\\frac{2}{x} = x + 1$.",
      steps: [
        { step: "× x", result: "$2 = x^2 + x$" },
        { step: "= 0", result: "$x^2 + x - 2 = 0$" },
        { step: "Factorise", result: "$(x + 2)(x - 1)$: 1 or −2" },
      ],
      answer: "1 or −2",
    },
  ],
  youDo: {
    problem: "A rectangle has area 15 and one side 2 longer than the other. Solve $x(x + 2) = 15$.",
    steps: [
      { step: "No fractions; expand", result: "$x^2 + 2x = 15$" },
      { step: "To one side = 0", result: "$x^2 + 2x - 15 = 0$" },
      { step: "Solve", result: "$(x + 5)(x - 3)$: $x = 3$" },
    ],
    answer: "3 by 5",
  },
  change: [
    {
      prompt: "$x(x + 3) = 10$",
      answer: "2 or −5",
      vary: (r) => {
        const [a, p] = [r.int(1, 9), r.int(1, 9)];
        return { prompt: `$x(x + ${a}) = ${p * (p + a)}$`, answer: `${p} or ${tn(-(p + a))}` };
      },
    },
    {
      prompt: "$x(x + 3) = 0$",
      changed: "Zero.",
      answer: "0 or −3",
      vary: (r) => {
        const a = r.int(1, 12);
        return { prompt: `$x(x + ${a}) = 0$`, answer: `0 or ${tn(-a)}` };
      },
    },
    {
      prompt: "$x(x + 3) = 4$",
      changed: "4.",
      answer: "1 or −4",
      vary: (r) => {
        const a = r.int(2, 12);
        return { prompt: `$x(x + ${a}) = ${1 + a}$`, answer: `1 or ${tn(-(1 + a))}` };
      },
    },
    {
      prompt: "$x(x + 3) = 18$",
      changed: "18.",
      answer: "3 or −6",
      vary: (r) => {
        const [a, p] = draw(r, range(1, 9), 2, (x, y) => y > x);
        return { prompt: `$x(x - ${a}) = ${p * (p - a)}$`, answer: `${p} or ${tn(a - p)}` };
      },
    },
    {
      prompt: "$x(x + 3) = 28$",
      changed: "28.",
      answer: "4 or −7",
      vary: (r) => {
        const [a, p] = [r.int(5, 9), r.int(4, 9)];
        return { prompt: `$x(x + ${a}) = ${p * (p + a)}$`, answer: `${p} or ${tn(-(p + a))}` };
      },
    },
  ],
  unknown: [
    {
      prompt: "$\\frac{2}{x} = x + 1$: multiply by…",
      answer: "x",
      vary: (r) => {
        const [k, a] = [r.int(2, 12), r.int(1, 9)];
        return { prompt: `$\\frac{${k}}{x} = x + ${a}$: multiply by…`, answer: "x" };
      },
    },
    {
      prompt: "$\\frac{1}{x} + \\frac{1}{x + 2}$: multiply by…",
      answer: "$x(x + 2)$",
      vary: (r) => {
        const a = r.int(1, 9);
        return {
          prompt: `$\\frac{1}{x} + \\frac{1}{x + ${a}}$: multiply by…`,
          answer: `$x(x + ${a})$`,
        };
      },
    },
    { prompt: "Why reject a negative length?", answer: "Lengths are positive" },
    {
      prompt: "Can x be 0 in $\\frac{3}{x}$?",
      answer: "No",
      vary: (r) => {
        const k = r.int(2, 20);
        return { prompt: `Can x be 0 in $\\frac{${k}}{x}$?`, answer: "No" };
      },
    },
  ],
  contexts: [
    {
      problem: "A speed problem gives $\\frac{60}{x} - \\frac{60}{x + 10} = 1$. The quadratic?",
      steps: [
        { step: "× $x(x + 10)$", result: "$60(x + 10) - 60x = x^2 + 10x$" },
        { step: "= 0", result: "$x^2 + 10x - 600 = 0$" },
      ],
      answer: "$x^2 + 10x - 600 = 0$ (x = 20)",
    },
    {
      problem: "A tile: area $x(x - 1) = 12$. Its side x?",
      steps: [
        { step: "$x^2 - x - 12 = 0$", result: "$(x - 4)(x + 3)$" },
        { step: "Positive", result: "4" },
      ],
      answer: "4",
    },
  ],
  exit: [
    { prompt: "$x^2 = 3x + 4$ becomes…", answer: "$x^2 - 3x - 4 = 0$" },
    { prompt: "Solve $x(x - 2) = 8$.", answer: "4 or −2" },
    { prompt: "A pen is x by $(x + 4)$ m with area 32 m². Find x.", answer: "4" },
  ],
};

const turningPoints: TeachPlan = {
  lesson: "gh-quadratics/turning-points",
  preflight: [
    {
      prompt: "$x^2 - 4x + 1$ completed?",
      answer: "$(x - 2)^2 - 3$",
      reteach: "Halve −4: $(x - 2)^2 - 4 + 1$.",
    },
    {
      prompt: "The smallest value of $(x - 2)^2$?",
      answer: "0",
      reteach: "A square can't be negative: least is 0.",
    },
    {
      prompt: "When is $(x - 2)^2 = 0$?",
      answer: "$x = 2$",
      reteach: "The bracket is 0 when x = 2.",
    },
  ],
  problem: {
    title: "The skate ramp",
    context: "A skate ramp follows $y = x^2 - 4x + 1$.",
    find: "Its lowest point.",
    steps: [
      { step: "Complete the square", result: "$(x - 2)^2 - 3$" },
      { step: "Bracket 0 when", result: "$x = 2$" },
      { step: "Turning point", result: "(2, −3)" },
    ],
    answer: "(2, −3)",
  },
  nonExample: {
    text: "$y = 2x + 1$",
    why: "A straight line never turns.",
  },
  hinge: {
    prompt: "$y = (x - 5)^2 + 5$. The turning point is…",
    options: [
      { text: "(−5, 5)", means: "The bracket is 0 at x = +5." },
      { text: "(5, 5)", correct: true, means: "x = 5, y = 5." },
      { text: "(5, −5)", means: "Changed the sign of q." },
    ],
  },
  faded: [
    {
      problem: "Turning point of $(x - 3)^2 + 2$.",
      steps: [
        { step: "x", result: "3" },
        { step: "y", result: "(3, 2)" },
      ],
      answer: "(3, 2)",
    },
    {
      problem: "$x^2 - 8x + 20 = (x - 4)^2 + q$. q?",
      steps: [
        { step: "Subtract 16", result: "$-16 + 20$" },
        { step: "So", result: "4" },
      ],
      answer: "4",
    },
    {
      problem: "Turning point of $y = x^2 + 2x + 6$.",
      steps: [
        { step: "Complete", result: "$(x + 1)^2 + 5$" },
        { step: "Bracket 0", result: "$x = -1$" },
        { step: "So", result: "(−1, 5)" },
      ],
      answer: "(−1, 5)",
    },
  ],
  youDo: {
    problem: "A cable hangs as $y = x^2 - 6x + 14$. Its lowest point?",
    steps: [
      { step: "Complete the square", result: "$(x - 3)^2 + 5$" },
      { step: "Bracket 0 when", result: "$x = 3$" },
      { step: "Turning point", result: "(3, 5)" },
    ],
    answer: "(3, 5)",
  },
  change: [
    {
      prompt: "Min y of $x^2 - 10x + 30$?",
      answer: "5",
      vary: (r) => {
        const [h, m] = [r.int(1, 7), r.int(1, 9)];
        return {
          prompt: `Min y of $${poly([1, "x^2"], [-2 * h, "x"], [h * h + m, ""])}$?`,
          answer: `${m}`,
        };
      },
    },
    {
      prompt: "$x^2 - 10x + 20$?",
      changed: "20.",
      answer: "−5",
      vary: (r) => {
        const [h, m] = [r.int(2, 7), r.int(-9, -1)];
        if (h * h + m === 0) reject();
        return {
          prompt: `Min y of $${poly([1, "x^2"], [-2 * h, "x"], [h * h + m, ""])}$?`,
          answer: tn(m),
        };
      },
    },
    {
      prompt: "$x^2 + 2x + 6$?",
      changed: "+ 2x.",
      answer: "5",
      vary: (r) => {
        const [h, m] = [r.int(-7, -1), r.int(1, 9)];
        return {
          prompt: `Min y of $${poly([1, "x^2"], [-2 * h, "x"], [h * h + m, ""])}$?`,
          answer: `${m}`,
        };
      },
    },
    {
      prompt: "$(x - 6)^2 + 9$?",
      changed: "Completed.",
      answer: "9",
      vary: (r) => {
        const [h, m] = [r.int(1, 9), r.int(1, 12)];
        return { prompt: `Min y of $(x - ${h})^2 + ${m}$?`, answer: `${m}` };
      },
    },
    {
      prompt: "$x^2 - 10x + 25$?",
      changed: "A square.",
      answer: "0",
      vary: (r) => {
        const h = r.pick([-6, -4, -3, -2, -1, 1, 2, 3, 4, 6, 7]);
        return {
          prompt: `Min y of $${poly([1, "x^2"], [-2 * h, "x"], [h * h, ""])}$?`,
          answer: "0",
        };
      },
    },
  ],
  unknown: [
    {
      prompt: "Minimum value of $(x - 6)^2 + 9$?",
      answer: "9",
      vary: (r) => {
        const [h, m] = [r.int(-9, 9), r.int(-9, 12)];
        if (h === 0 || m === 0) reject();
        return {
          prompt: `Minimum value of $${poly([1, `(${poly([1, "x"], [-h, ""])})^2`], [m, ""])}$?`,
          answer: tn(m),
        };
      },
    },
    {
      prompt: "Line of symmetry of $(x + 2)^2 - 1$?",
      answer: "$x = -2$",
      vary: (r) => {
        const [h, m] = [r.int(-9, 9), r.int(-9, 9)];
        if (h === 0 || m === 0) reject();
        return {
          prompt: `Line of symmetry of $${poly([1, `(${poly([1, "x"], [-h, ""])})^2`], [m, ""])}$?`,
          answer: `$x = ${h}$`,
        };
      },
    },
    {
      prompt: "Turning point (4, −1). The curve, $y = x^2 + \\ldots$?",
      answer: "$(x - 4)^2 - 1$",
      vary: (r) => {
        const [h, m] = [r.int(-9, 9), r.int(-9, 9)];
        if (h === 0 || m === 0) reject();
        return {
          prompt: `Turning point ${pt(h, m)}. The curve, $y = x^2 + \\ldots$?`,
          answer: `$${poly([1, `(${poly([1, "x"], [-h, ""])})^2`], [m, ""])}$`,
        };
      },
    },
    { prompt: "How many roots if the minimum is above 0?", answer: "None" },
  ],
  contexts: [
    {
      problem: "Cost: $C = x^2 - 12x + 50$. The cheapest x, and the cost?",
      steps: [
        { step: "Complete", result: "$(x - 6)^2 + 14$" },
        { step: "So", result: "x = 6, C = 14" },
      ],
      answer: "6, costing 14",
    },
    {
      problem: "A dip: $y = x^2 + 4x + 7$. Does it go below 0?",
      steps: [
        { step: "Complete", result: "$(x + 2)^2 + 3$" },
        { step: "Minimum", result: "3: no" },
      ],
      answer: "No: lowest is 3",
    },
  ],
  exit: [
    { prompt: "Turning point of $(x - 3)^2 + 2$?", answer: "(3, 2)" },
    { prompt: "$x^2 - 8x + 20 = (x - 4)^2 + q$. q?", answer: "4" },
    { prompt: "A valley follows $y = x^2 - 2x + 5$. Its lowest point?", answer: "(1, 4)" },
  ],
};

export const ghQuadraticsPlans: TeachPlan[] = [
  functions,
  perpendicular,
  completeSquareSolve,
  formula,
  rearrangeFirst,
  turningPoints,
];
