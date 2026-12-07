// Teacher plans for GCSE Foundation, Expressions 2: expanding two brackets, factorising quadratics,
// the difference of two squares and indices in algebra. Each opens with the pupil lesson's
// real-world problem.
import type { TeachPlan } from "./teach-plan.ts";
import { tn, hcfOf, range, reject, draw, poly } from "./vary.ts";

const expand: TeachPlan = {
  lesson: "gf-expressions-2/expand",
  preflight: [
    { prompt: "Expand $3(x + 4)$.", answer: "$3x + 12$", reteach: "Times each term inside by 3." },
    {
      prompt: "Work out $5 \\times -3$.",
      answer: "−15",
      reteach: "Different signs multiply to a negative.",
    },
    {
      prompt: "Simplify $-3x + 5x$.",
      answer: "$2x$",
      reteach: "Start at −3 and go up 5: 2 lots of x.",
    },
  ],
  problem: {
    title: "The new patio",
    context: "A square patio, x m wide, is made 5 m longer and 3 m narrower.",
    find: "Its area, without brackets.",
    steps: [
      { step: "Draw a 2 by 2 grid", result: "$(x + 5)$ by $(x - 3)$" },
      { step: "Multiply each pair, signs and all", result: "$x^2$, $-3x$, $5x$, $-15$" },
      { step: "Collect the two x terms", result: "$x^2 + 2x - 15$" },
    ],
    answer: "$x^2 + 2x - 15$ m²",
  },
  nonExample: {
    text: "$5(x - 3)$",
    why: "Only one bracket: multiply by 5 and you're done. No grid.",
  },
  hinge: {
    prompt: "$(x - 6)(x - 1)$ expands to…",
    options: [
      { text: "$x^2 - 7x - 6$", means: "$-6 \\times -1$ is $+6$." },
      { text: "$x^2 - 7x + 6$", correct: true, means: "Signs and all." },
      { text: "$x^2 + 6$", means: "Missed the x terms." },
    ],
  },
  faded: [
    {
      problem: "Expand $(x + 4)(x + 3)$.",
      steps: [
        { step: "Grid", result: "$x^2 + 3x + 4x + 12$" },
        { step: "Collect", result: "$x^2 + 7x + 12$" },
      ],
      answer: "$x^2 + 7x + 12$",
    },
    {
      problem: "Expand $(x - 2)(x + 8)$.",
      steps: [
        { step: "Grid", result: "$x^2 + 8x - 2x - 16$" },
        { step: "Collect", result: "$x^2 + 6x - 16$" },
      ],
      answer: "$x^2 + 6x - 16$",
    },
    {
      problem: "Expand $(x + 4)^2$.",
      steps: [
        { step: "Two brackets", result: "$(x + 4)(x + 4)$" },
        { step: "Grid", result: "$x^2 + 4x + 4x + 16$" },
        { step: "Collect", result: "$x^2 + 8x + 16$" },
      ],
      answer: "$x^2 + 8x + 16$",
    },
  ],
  youDo: {
    problem: "Expand and simplify $(x - 5)(x + 2)$.",
    steps: [
      { step: "Draw a 2 by 2 grid", result: "$x$, $-5$ by $x$, $+2$" },
      { step: "Multiply each pair, signs and all", result: "$x^2$, $2x$, $-5x$, $-10$" },
      { step: "Collect the two x terms", result: "$x^2 - 3x - 10$" },
    ],
    answer: "$x^2 - 3x - 10$",
  },
  change: [
    {
      prompt: "$(x + 6)^2$",
      answer: "$x^2 + 12x + 36$",
      vary: (r) => {
        const p = r.int(1, 12);
        return {
          prompt: `$(x + ${p})^2$`,
          answer: `$${poly([1, "x^2"], [2 * p, "x"], [p * p, ""])}$`,
        };
      },
    },
    {
      prompt: "$(x - 6)^2$",
      changed: "Minus.",
      answer: "$x^2 - 12x + 36$",
      vary: (r) => {
        const p = r.int(1, 12);
        return {
          prompt: `$(x - ${p})^2$`,
          answer: `$${poly([1, "x^2"], [-2 * p, "x"], [p * p, ""])}$`,
        };
      },
    },
    {
      prompt: "$(x + 6)(x - 6)$",
      changed: "One of each.",
      answer: "$x^2 - 36$",
      vary: (r) => {
        const p = r.int(1, 12);
        return { prompt: `$(x + ${p})(x - ${p})$`, answer: `$x^2 - ${p * p}$` };
      },
    },
    {
      prompt: "$(2x + 6)^2$",
      changed: "2x.",
      answer: "$4x^2 + 24x + 36$",
      vary: (r) => {
        const [a, p] = [r.int(2, 5), r.int(1, 9)];
        return {
          prompt: `$(${a}x + ${p})^2$`,
          answer: `$${poly([a * a, "x^2"], [2 * a * p, "x"], [p * p, ""])}$`,
        };
      },
    },
    {
      prompt: "$(x + 6)(x + 1)$",
      changed: "Different numbers.",
      answer: "$x^2 + 7x + 6$",
      vary: (r) => {
        const [p, q] = draw(r, range(1, 12), 2, (a, b) => a > b);
        return {
          prompt: `$(x + ${p})(x + ${q})$`,
          answer: `$${poly([1, "x^2"], [p + q, "x"], [p * q, ""])}$`,
        };
      },
    },
  ],
  unknown: [
    {
      prompt: "$(x + 3)(x + \\square)$ is $x^2 + 8x + 15$. Find □.",
      answer: "5",
      vary: (r) => {
        const [p, q] = draw(r, range(1, 12), 2);
        return {
          prompt: `$(x + ${p})(x + \\square)$ is $${poly([1, "x^2"], [p + q, "x"], [p * q, ""])}$. Find □.`,
          answer: `${q}`,
        };
      },
    },
    {
      prompt: "$(x - \\square)^2$ is $x^2 - 10x + 25$. Find □.",
      answer: "5",
      vary: (r) => {
        const p = r.int(2, 12);
        return {
          prompt: `$(x - \\square)^2$ is $${poly([1, "x^2"], [-2 * p, "x"], [p * p, ""])}$. Find □.`,
          answer: `${p}`,
        };
      },
    },
    {
      prompt: "Is $(x + 3)^2 = x^2 + 9$?",
      answer: "No: $x^2 + 6x + 9$",
      vary: (r) => {
        const p = r.int(2, 12);
        return {
          prompt: `Is $(x + ${p})^2 = x^2 + ${p * p}$?`,
          answer: `No: $${poly([1, "x^2"], [2 * p, "x"], [p * p, ""])}$`,
        };
      },
    },
    {
      prompt: "Two brackets that give $x^2 - 4$?",
      answer: "$(x + 2)(x - 2)$",
      vary: (r) => {
        const p = r.int(1, 12);
        return {
          prompt: `Two brackets that give $x^2 - ${p * p}$?`,
          answer: `$(x + ${p})(x - ${p})$`,
        };
      },
    },
  ],
  contexts: [
    {
      problem: "A photo is $(x + 2)$ by $(x + 1)$ cm. Its area, without brackets?",
      steps: [
        { step: "Grid", result: "$x^2 + x + 2x + 2$" },
        { step: "Collect", result: "$x^2 + 3x + 2$" },
      ],
      answer: "$x^2 + 3x + 2$ cm²",
    },
    {
      problem: "A square lawn of side $(x - 4)$ m. Its area?",
      steps: [
        { step: "Grid", result: "$x^2 - 4x - 4x + 16$" },
        { step: "Collect", result: "$x^2 - 8x + 16$" },
      ],
      answer: "$x^2 - 8x + 16$ m²",
    },
  ],
  exit: [
    { prompt: "$(x + 4)(x + 3)$", answer: "$x^2 + 7x + 12$" },
    { prompt: "$(x - 2)(x + 8)$", answer: "$x^2 + 6x - 16$" },
    {
      prompt: "A pool is $(x + 6)$ by $(x - 1)$ m. Its area without brackets?",
      answer: "$x^2 + 5x - 6$ m²",
    },
  ],
};

const factoriseQuadratics: TeachPlan = {
  lesson: "gf-expressions-2/factorise-quadratics",
  preflight: [
    {
      prompt: "Two numbers multiply to 12 and add to 7.",
      answer: "3 and 4",
      reteach: "List pairs for 12: 1, 12; 2, 6; 3, 4. Which adds to 7?",
    },
    {
      prompt: "Expand $(x + 3)(x + 4)$.",
      answer: "$x^2 + 7x + 12$",
      reteach: "Grid: $x^2$, $4x$, $3x$, 12; collect the x terms.",
    },
    {
      prompt: "Two numbers multiply to −8 and add to −2.",
      answer: "−4 and 2",
      reteach: "Different signs; the bigger one is negative.",
    },
  ],
  problem: {
    title: "The rug",
    context: "A rectangular rug has an area of $x^2 + 7x + 12$ m².",
    find: "How long its sides are.",
    steps: [
      { step: "List pairs that multiply to c", result: "1, 12; 2, 6; 3, 4" },
      { step: "Pick the pair that adds to b", result: "3 + 4 = 7" },
      { step: "Write the brackets; expand to check", result: "$(x + 3)(x + 4)$ ✓" },
    ],
    answer: "$(x + 3)$ m and $(x + 4)$ m",
  },
  nonExample: {
    text: "$x^2 + 7x$",
    why: "No number term: take out x, $x(x + 7)$. No pairs needed.",
  },
  hinge: {
    prompt: "$x^2 - 2x - 8$ factorises to…",
    options: [
      { text: "$(x + 4)(x - 2)$", means: "Those add to +2." },
      { text: "$(x - 4)(x + 2)$", correct: true, means: "−4 and +2 add to −2." },
      { text: "$(x - 4)(x - 2)$", means: "Those multiply to +8." },
    ],
  },
  faded: [
    {
      problem: "Factorise $x^2 + 6x + 8$.",
      steps: [
        { step: "Pair", result: "2 and 4" },
        { step: "Brackets", result: "$(x + 2)(x + 4)$" },
      ],
      answer: "$(x + 2)(x + 4)$",
    },
    {
      problem: "Factorise $x^2 - 7x + 10$.",
      steps: [
        { step: "Multiply to +10, add to −7", result: "−2 and −5" },
        { step: "Brackets", result: "$(x - 2)(x - 5)$" },
      ],
      answer: "$(x - 2)(x - 5)$",
    },
    {
      problem: "Factorise $x^2 + x - 6$.",
      steps: [
        { step: "Multiply to −6", result: "different signs" },
        { step: "Add to +1", result: "+3 and −2" },
        { step: "Brackets", result: "$(x + 3)(x - 2)$" },
      ],
      answer: "$(x + 3)(x - 2)$",
    },
  ],
  youDo: {
    problem: "Factorise $x^2 - x - 12$.",
    steps: [
      { step: "List pairs that multiply to c", result: "−12: 1, 12; 2, 6; 3, 4" },
      { step: "Pick the pair that adds to b", result: "−4 and +3" },
      { step: "Write the brackets; expand to check", result: "$(x - 4)(x + 3)$ ✓" },
    ],
    answer: "$(x - 4)(x + 3)$",
  },
  change: [
    {
      prompt: "$x^2 - 2x - 15$",
      answer: "$(x - 5)(x + 3)$",
      vary: (r) => {
        const [p, q] = draw(r, range(1, 9), 2, (a, b) => a > b);
        return {
          prompt: `$${poly([1, "x^2"], [q - p, "x"], [-p * q, ""])}$`,
          answer: `$(x - ${p})(x + ${q})$`,
        };
      },
    },
    {
      prompt: "$x^2 + 2x - 15$",
      changed: "Plus 2x.",
      answer: "$(x + 5)(x - 3)$",
      vary: (r) => {
        const [p, q] = draw(r, range(1, 9), 2, (a, b) => a > b);
        return {
          prompt: `$${poly([1, "x^2"], [p - q, "x"], [-p * q, ""])}$`,
          answer: `$(x + ${p})(x - ${q})$`,
        };
      },
    },
    {
      prompt: "$x^2 - 16x + 15$",
      changed: "Plus 15.",
      answer: "$(x - 1)(x - 15)$",
      vary: (r) => {
        const q = r.int(2, 20);
        return {
          prompt: `$${poly([1, "x^2"], [-(q + 1), "x"], [q, ""])}$`,
          answer: `$(x - 1)(x - ${q})$`,
        };
      },
    },
    {
      prompt: "$x^2 - 14x - 15$",
      changed: "Minus 15.",
      answer: "$(x - 15)(x + 1)$",
      vary: (r) => {
        const q = r.int(2, 20);
        return {
          prompt: `$${poly([1, "x^2"], [1 - q, "x"], [-q, ""])}$`,
          answer: `$(x - ${q})(x + 1)$`,
        };
      },
    },
    {
      prompt: "$x^2 + 8x + 15$",
      changed: "All plus.",
      answer: "$(x + 3)(x + 5)$",
      vary: (r) => {
        const [p, q] = draw(r, range(1, 9), 2, (a, b) => a < b);
        return {
          prompt: `$${poly([1, "x^2"], [p + q, "x"], [p * q, ""])}$`,
          answer: `$(x + ${p})(x + ${q})$`,
        };
      },
    },
  ],
  unknown: [
    {
      prompt: "$x^2 + \\square x + 10$ is $(x + 2)(x + 5)$. Find □.",
      answer: "7",
      vary: (r) => {
        const [p, q] = draw(r, range(1, 9), 2, (a, b) => a < b);
        return {
          prompt: `$x^2 + \\square x + ${p * q}$ is $(x + ${p})(x + ${q})$. Find □.`,
          answer: `${p + q}`,
        };
      },
    },
    {
      prompt: "$x^2 + 5x + \\square$ is $(x + 2)(x + 3)$. Find □.",
      answer: "6",
      vary: (r) => {
        const [p, q] = draw(r, range(1, 9), 2, (a, b) => a < b);
        return {
          prompt: `$x^2 + ${p + q}x + \\square$ is $(x + ${p})(x + ${q})$. Find □.`,
          answer: `${p * q}`,
        };
      },
    },
    {
      prompt: "c is positive and b negative: the signs?",
      answer: "Both negative",
      vary: (r) => {
        const [when, signs] = r.pick([
          ["c and b are positive", "Both positive"],
          ["c is positive and b negative", "Both negative"],
          ["c is negative", "One +, one −"],
        ] as const);
        return { prompt: `${when}: the signs?`, answer: signs };
      },
    },
    {
      prompt: "c is negative: the signs?",
      answer: "One +, one −",
      vary: (r) => {
        const [when, signs] = r.pick([
          ["c and b are positive", "Both positive"],
          ["c is positive and b negative", "Both negative"],
          ["c is negative", "One +, one −"],
        ] as const);
        return { prompt: `${when}: the signs?`, answer: signs };
      },
    },
  ],
  contexts: [
    {
      problem: "A garden's area is $x^2 + 9x + 20$ m². Its sides?",
      steps: [
        { step: "Pair", result: "4 and 5" },
        { step: "Brackets", result: "$(x + 4)(x + 5)$" },
      ],
      answer: "$(x + 4)$ and $(x + 5)$ m",
    },
    {
      problem: "A poster's area is $x^2 - 5x + 6$ cm². Its sides?",
      steps: [
        { step: "Pair", result: "−2 and −3" },
        { step: "Brackets", result: "$(x - 2)(x - 3)$" },
      ],
      answer: "$(x - 2)$ and $(x - 3)$ cm",
    },
  ],
  exit: [
    { prompt: "$x^2 + 6x + 8$", answer: "$(x + 2)(x + 4)$" },
    { prompt: "$x^2 - 7x + 10$", answer: "$(x - 2)(x - 5)$" },
    {
      prompt: "A table top's area is $x^2 + 3x - 10$. Its sides?",
      answer: "$(x + 5)$ and $(x - 2)$",
    },
  ],
};

const differenceOfSquares: TeachPlan = {
  lesson: "gf-expressions-2/difference-of-squares",
  preflight: [
    {
      prompt: "Work out $7^2$.",
      answer: "49",
      reteach: "Squared means times by itself: $7 \\times 7$.",
    },
    {
      prompt: "Two numbers multiply to −49 and add to 0.",
      answer: "7 and −7",
      reteach: "Adding to 0 means opposites: 7 and −7.",
    },
    {
      prompt: "Expand $(x + 3)(x - 3)$.",
      answer: "$x^2 - 9$",
      reteach: "Grid: $3x$ and $-3x$ cancel out.",
    },
  ],
  problem: {
    title: "The square frame",
    context:
      "A square frame is cut from a square of side x. The hole is 7 by 7, so the frame's area is $x^2 - 49$.",
    find: "Another way to write it.",
    steps: [
      { step: "Check: two squares, minus between", result: "$x^2 - 7^2$ ✓" },
      { step: "Square-root each one", result: "x and 7" },
      { step: "Write $(a + b)(a - b)$", result: "$(x + 7)(x - 7)$" },
    ],
    answer: "$(x + 7)(x - 7)$",
  },
  nonExample: {
    text: "$x^2 + 49$",
    why: "A plus between: not a difference. It doesn't factorise.",
  },
  hinge: {
    prompt: "$x^2 - 81$ factorises to…",
    options: [
      { text: "$(x - 9)(x - 9)$", means: "That gives $+81$ and $-18x$." },
      { text: "$(x + 9)(x - 9)$", correct: true, means: "One plus, one minus." },
      { text: "$(x - 81)(x + 1)$", means: "Those don't add to 0." },
    ],
  },
  faded: [
    {
      problem: "Factorise $x^2 - 9$.",
      steps: [
        { step: "Roots", result: "x and 3" },
        { step: "Brackets", result: "$(x + 3)(x - 3)$" },
      ],
      answer: "$(x + 3)(x - 3)$",
    },
    {
      problem: "Factorise $25x^2 - 4$.",
      steps: [
        { step: "Roots", result: "5x and 2" },
        { step: "Brackets", result: "$(5x + 2)(5x - 2)$" },
      ],
      answer: "$(5x + 2)(5x - 2)$",
    },
    {
      problem: "Work out $21^2 - 19^2$ without squaring.",
      steps: [
        { step: "Difference of squares", result: "$(21 + 19)(21 - 19)$" },
        { step: "Brackets", result: "$40 \\times 2$" },
        { step: "So", result: "80" },
      ],
      answer: "80",
    },
  ],
  youDo: {
    problem: "Factorise $4x^2 - 25$.",
    steps: [
      { step: "Check: two squares, minus between", result: "$(2x)^2 - 5^2$ ✓" },
      { step: "Square-root each one", result: "2x and 5" },
      { step: "Write $(a + b)(a - b)$", result: "$(2x + 5)(2x - 5)$" },
    ],
    answer: "$(2x + 5)(2x - 5)$",
  },
  change: [
    {
      prompt: "$x^2 - 81$",
      answer: "$(x + 9)(x - 9)$",
      vary: (r) => {
        const p = r.int(2, 12);
        return { prompt: `$x^2 - ${p * p}$`, answer: `$(x + ${p})(x - ${p})$` };
      },
    },
    {
      prompt: "$4x^2 - 81$",
      changed: "$4x^2$.",
      answer: "$(2x + 9)(2x - 9)$",
      vary: (r) => {
        const [a, p] = [r.int(2, 5), r.int(1, 9)];
        if (hcfOf(a, p) !== 1) reject();
        return { prompt: `$${a * a}x^2 - ${p * p}$`, answer: `$(${a}x + ${p})(${a}x - ${p})$` };
      },
    },
    {
      prompt: "$x^2 - 81y^2$",
      changed: "Two letters.",
      answer: "$(x + 9y)(x - 9y)$",
      vary: (r) => {
        const p = r.int(2, 12);
        return { prompt: `$x^2 - ${p * p}y^2$`, answer: `$(x + ${p}y)(x - ${p}y)$` };
      },
    },
    {
      prompt: "$81 - x^2$",
      changed: "Swapped.",
      answer: "$(9 + x)(9 - x)$",
      vary: (r) => {
        const p = r.int(2, 12);
        return { prompt: `$${p * p} - x^2$`, answer: `$(${p} + x)(${p} - x)$` };
      },
    },
    {
      prompt: "$x^2 + 81$",
      changed: "Plus.",
      answer: "Doesn't factorise",
      vary: (r) => {
        const p = r.int(2, 12);
        return { prompt: `$x^2 + ${p * p}$`, answer: "Doesn't factorise" };
      },
    },
  ],
  unknown: [
    {
      prompt: "$x^2 - \\square$ is $(x + 6)(x - 6)$. Find □.",
      answer: "36",
      vary: (r) => {
        const p = r.int(2, 15);
        return {
          prompt: `$x^2 - \\square$ is $(x + ${p})(x - ${p})$. Find □.`,
          answer: `${p * p}`,
        };
      },
    },
    {
      prompt: "Is $x^2 - 10$ a difference of two squares (with whole numbers)?",
      answer: "No: 10 isn't square",
      vary: (r) => {
        const n = r.int(2, 150);
        const p = Math.round(Math.sqrt(n));
        const square = p * p === n;
        return {
          prompt: `Is $x^2 - ${n}$ a difference of two squares (with whole numbers)?`,
          answer: square ? `Yes: $(x + ${p})(x - ${p})$` : `No: ${n} isn't square`,
        };
      },
    },
    {
      prompt: "$50^2 - 49^2$?",
      answer: "99",
      vary: (r) => {
        const [a, d] = [r.int(20, 99), r.int(1, 3)];
        return { prompt: `$${a}^2 - ${a - d}^2$?`, answer: tn((2 * a - d) * d) };
      },
    },
    {
      prompt: "Factorise $x^2 - 1$.",
      answer: "$(x + 1)(x - 1)$",
      vary: (r) => {
        const v = r.pick(["x", "y", "a", "n", "m", "t"]);
        return { prompt: `Factorise $${v}^2 - 1$.`, answer: `$(${v} + 1)(${v} - 1)$` };
      },
    },
  ],
  contexts: [
    {
      problem: "A square tile of side x has a 2 by 2 square cut out. Factorise the area left.",
      steps: [
        { step: "Area", result: "$x^2 - 4$" },
        { step: "Factorise", result: "$(x + 2)(x - 2)$" },
      ],
      answer: "$(x + 2)(x - 2)$",
    },
    {
      problem: "Work out $103^2 - 97^2$ in your head.",
      steps: [
        { step: "Brackets", result: "$200 \\times 6$" },
        { step: "So", result: "1200" },
      ],
      answer: "1200",
    },
  ],
  exit: [
    { prompt: "$x^2 - 9$", answer: "$(x + 3)(x - 3)$" },
    { prompt: "$25x^2 - 4$", answer: "$(5x + 2)(5x - 2)$" },
    {
      prompt: "A square rug of side x has a 5 by 5 hole. Factorise its area.",
      answer: "$(x + 5)(x - 5)$",
    },
  ],
};

const indices: TeachPlan = {
  lesson: "gf-expressions-2/indices",
  preflight: [
    {
      prompt: "$x^3$ means…",
      answer: "$x \\times x \\times x$",
      reteach: "The power counts how many xs multiply.",
    },
    { prompt: "Work out $3 \\times 5$.", answer: "15", reteach: "Three fives: 5, 10, 15." },
    { prompt: "Work out $2^5$.", answer: "32", reteach: "Keep doubling: 2, 4, 8, 16, 32." },
  ],
  problem: {
    title: "The tiles",
    context: "A tile is $3x^4$ cm long and $5x^2$ cm wide.",
    find: "Its area, as simply as possible.",
    steps: [
      { step: "Numbers: multiply as usual", result: "$3 \\times 5 = 15$" },
      { step: "Same letter: add powers", result: "$x^4 \\times x^2 = x^6$" },
      { step: "Together", result: "$15x^6$" },
    ],
    answer: "$15x^6$ cm²",
  },
  nonExample: {
    text: "$x^4 + x^2$",
    why: "Adding, not multiplying: unlike terms, so it stays as it is.",
  },
  hinge: {
    prompt: "$(3b^4)^2$ is…",
    options: [
      { text: "$3b^8$", means: "Didn't square the 3." },
      { text: "$9b^8$", correct: true, means: "Square the 3 and the $b^4$." },
      { text: "$9b^6$", means: "Added the powers." },
    ],
  },
  faded: [
    {
      problem: "Simplify $a^4 \\times a^5$.",
      steps: [
        { step: "Add powers", result: "$4 + 5$" },
        { step: "So", result: "$a^9$" },
      ],
      answer: "$a^9$",
    },
    {
      problem: "Simplify $\\dfrac{x^9}{x^4}$.",
      steps: [
        { step: "Subtract powers", result: "$9 - 4$" },
        { step: "So", result: "$x^5$" },
      ],
      answer: "$x^5$",
    },
    {
      problem: "Simplify $\\dfrac{12y^7}{4y^2}$.",
      steps: [
        { step: "Numbers", result: "$12 \\div 4 = 3$" },
        { step: "Letters", result: "$y^5$" },
        { step: "Together", result: "$3y^5$" },
      ],
      answer: "$3y^5$",
    },
  ],
  youDo: {
    problem: "Simplify $4a^3b \\times 2a^2b^4$.",
    steps: [
      { step: "Numbers: multiply as usual", result: "8" },
      { step: "Same letter: add powers", result: "$a^5$, $b^5$" },
      { step: "Together", result: "$8a^5b^5$" },
    ],
    answer: "$8a^5b^5$",
  },
  change: [
    {
      prompt: "$(2c^5)^2$",
      answer: "$4c^{10}$",
      vary: (r) => {
        const [k, n, v] = [r.int(2, 5), r.int(2, 6), r.pick(["c", "x", "a", "m"])];
        return { prompt: `$(${k}${v}^{${n}})^2$`, answer: `$${k * k}${v}^{${2 * n}}$` };
      },
    },
    {
      prompt: "$(2c^5)^3$",
      changed: "Cubed.",
      answer: "$8c^{15}$",
      vary: (r) => {
        const [k, n, v] = [r.int(2, 4), r.int(2, 5), r.pick(["c", "x", "a", "m"])];
        return { prompt: `$(${k}${v}^{${n}})^3$`, answer: `$${k ** 3}${v}^{${3 * n}}$` };
      },
    },
    {
      prompt: "$2(c^5)^3$",
      changed: "2 outside.",
      answer: "$2c^{15}$",
      vary: (r) => {
        const [k, n, m, v] = [r.int(2, 9), r.int(2, 6), r.int(2, 4), r.pick(["c", "x", "a", "m"])];
        return { prompt: `$${k}(${v}^{${n}})^{${m}}$`, answer: `$${k}${v}^{${n * m}}$` };
      },
    },
    {
      prompt: "$(2c)^5$",
      changed: "Power outside.",
      answer: "$32c^5$",
      vary: (r) => {
        const [k, n, v] = [r.int(2, 3), r.int(2, 5), r.pick(["c", "x", "a", "m"])];
        return { prompt: `$(${k}${v})^{${n}}$`, answer: `$${k ** n}${v}^{${n}}$` };
      },
    },
    {
      prompt: "$2c^5 \\times 2c^5$",
      changed: "Multiply.",
      answer: "$4c^{10}$",
      vary: (r) => {
        const [a, b, n, m, v] = [
          r.int(2, 6),
          r.int(2, 6),
          r.int(2, 7),
          r.int(2, 7),
          r.pick(["c", "x", "a", "m"]),
        ];
        return {
          prompt: `$${a}${v}^{${n}} \\times ${b}${v}^{${m}}$`,
          answer: `$${a * b}${v}^{${n + m}}$`,
        };
      },
    },
  ],
  unknown: [
    {
      prompt: "$(m^3)^4$",
      answer: "$m^{12}$",
      vary: (r) => {
        const [n, m, v] = [r.int(2, 6), r.int(2, 6), r.pick(["m", "x", "a", "y"])];
        return { prompt: `$(${v}^{${n}})^{${m}}$`, answer: `$${v}^{${n * m}}$` };
      },
    },
    {
      prompt: "$x^\\square \\times x^3 = x^{10}$. Find □.",
      answer: "7",
      vary: (r) => {
        const [n, m] = [r.int(2, 9), r.int(2, 9)];
        return { prompt: `$x^\\square \\times x^{${m}} = x^{${n + m}}$. Find □.`, answer: `${n}` };
      },
    },
    {
      prompt: "$x^5 \\div x^5$?",
      answer: "$x^0 = 1$",
      vary: (r) => {
        const [n, v] = [r.int(2, 9), r.pick(["x", "a", "m", "y"])];
        return { prompt: `$${v}^{${n}} \\div ${v}^{${n}}$?`, answer: `$${v}^0 = 1$` };
      },
    },
    {
      prompt: "$(a^\\square)^3 = a^{12}$. Find □.",
      answer: "4",
      vary: (r) => {
        const [n, m] = [r.int(2, 6), r.int(2, 5)];
        return { prompt: `$(a^\\square)^{${m}} = a^{${n * m}}$. Find □.`, answer: `${n}` };
      },
    },
  ],
  contexts: [
    {
      problem: "A cube has side $2x^2$. Its volume?",
      steps: [
        { step: "Cube it", result: "$(2x^2)^3$" },
        { step: "So", result: "$8x^6$" },
      ],
      answer: "$8x^6$",
    },
    {
      problem: "A rectangle has area $20x^5$ and width $4x^2$. Its length?",
      steps: [
        { step: "Divide", result: "$20 \\div 4$; $x^{5 - 2}$" },
        { step: "So", result: "$5x^3$" },
      ],
      answer: "$5x^3$",
    },
  ],
  exit: [
    { prompt: "$a^4 \\times a^5$", answer: "$a^9$" },
    { prompt: "$(m^3)^4$", answer: "$m^{12}$" },
    { prompt: "A square tile has side $3y^2$. Its area?", answer: "$9y^4$" },
  ],
};

export const gfExpressions2Plans: TeachPlan[] = [
  expand,
  factoriseQuadratics,
  differenceOfSquares,
  indices,
];
