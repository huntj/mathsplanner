// Teacher plans for GCSE Higher, Counting, powers and surds: the product rule, estimating roots,
// fractional indices, simplifying surds, exact calculation and rationalising. Each opens with the
// pupil lesson's real-world problem.
import type { TeachPlan } from "./teach-plan.ts";
import { tn, ln, fr, fixed, hcfOf, range, reject, draw, WORDS } from "./vary.ts";

const productRule: TeachPlan = {
  lesson: "gh-surds/product-rule",
  preflight: [
    {
      prompt: "3 starters and 4 mains. How many pairs?",
      answer: "12",
      reteach: "Each starter goes with 4 mains: $3 \\times 4$.",
    },
    {
      prompt: "$10 \\times 9 \\times 8$",
      answer: "720",
      reteach: "$10 \\times 9 = 90$, then $90 \\times 8$.",
    },
    { prompt: "$3 \\times 2 \\times 1$", answer: "6", reteach: "Multiply in order: 6, then × 1." },
  ],
  problem: {
    title: "The bike lock",
    context: "A bike lock has 4 wheels, each with the digits 0 to 9. No digit can be used twice.",
    find: "How many codes there are.",
    steps: [
      { step: "List the stages", result: "4 wheels" },
      { step: "Choices at each: one fewer", result: "10, 9, 8, 7" },
      { step: "Multiply", result: "$10 \\times 9 \\times 8 \\times 7 = 5040$" },
    ],
    answer: "5040",
  },
  nonExample: {
    text: "A lock where digits can repeat.",
    why: "No “one fewer”: $10^4 = 10\\,000$ codes.",
  },
  hinge: {
    prompt: "3-letter codes from A, B, C, D with no repeats. How many?",
    options: [
      { text: "64", means: "Allowed repeats." },
      { text: "24", correct: true, means: "$4 \\times 3 \\times 2$." },
      { text: "12", means: "Stopped after two letters." },
    ],
  },
  faded: [
    {
      problem: "4 shirts, 6 ties: outfits?",
      steps: [
        { step: "Stages", result: "shirt, tie" },
        { step: "Multiply", result: "24" },
      ],
      answer: "24",
    },
    {
      problem: "Arrangements of 4 different books.",
      steps: [
        { step: "Choices", result: "4, 3, 2, 1" },
        { step: "Multiply", result: "24" },
      ],
      answer: "24",
    },
    {
      problem: "2-digit codes, 0–9, no repeats.",
      steps: [
        { step: "First", result: "10" },
        { step: "Second", result: "9" },
        { step: "Multiply", result: "90" },
      ],
      answer: "90",
    },
  ],
  youDo: {
    problem: "A club picks a captain, vice-captain and secretary from 12 members. How many ways?",
    steps: [
      { step: "List the stages", result: "3 roles" },
      { step: "Choices at each: one fewer", result: "12, 11, 10" },
      { step: "Multiply", result: "1320" },
    ],
    answer: "1320",
  },
  change: [
    {
      prompt: "A, B, C, D: all four in order?",
      answer: "24",
      vary: (r) => {
        const n = r.int(3, 8);
        let p = 1;
        for (let i = 2; i <= n; i++) p *= i;
        return {
          prompt: `${"ABCDEFGH".slice(0, n).split("").join(", ")}: all ${(WORDS[n] ?? "").toLowerCase()} in order?`,
          answer: `${p}`,
        };
      },
    },
    {
      prompt: "Any three of them?",
      changed: "Three.",
      answer: "24",
      vary: (r) => {
        const n = r.int(5, 8);
        const k = r.int(2, 4);
        let p = 1;
        for (let i = 0; i < k; i++) p *= n - i;
        return {
          prompt: `A–${"ABCDEFGH".slice(n - 1, n)}: any ${(WORDS[k] ?? "").toLowerCase()}?`,
          answer: `${p}`,
        };
      },
    },
    {
      prompt: "A–E: all five?",
      changed: "Five.",
      answer: "120",
      vary: (r) => {
        const n = r.int(5, 10);
        let p = 1;
        for (let i = 2; i <= n; i++) p *= i;
        return {
          prompt: `A–${"ABCDEFGHIJ".slice(n - 1, n)}: all ${(WORDS[n] ?? "").toLowerCase()}?`,
          answer: tn(p),
        };
      },
    },
    {
      prompt: "A–E: any two?",
      changed: "Two.",
      answer: "20",
      vary: (r) => {
        const n = r.int(4, 12);
        return {
          prompt: `A–${"ABCDEFGHIJKL".slice(n - 1, n)}: any two?`,
          answer: `${n * (n - 1)}`,
        };
      },
    },
    {
      prompt: "A–E: any two, repeats allowed?",
      changed: "Repeats.",
      answer: "25",
      vary: (r) => {
        const [n, k] = [r.int(4, 9), r.int(2, 3)];
        return {
          prompt: `A–${"ABCDEFGHI".slice(n - 1, n)}: any ${(WORDS[k] ?? "").toLowerCase()}, repeats allowed?`,
          answer: `${n ** k}`,
        };
      },
    },
  ],
  unknown: [
    {
      prompt: "5 starters, □ mains: 35 meals.",
      answer: "7",
      vary: (r) => {
        const [a, b] = draw(r, range(3, 9), 2);
        return { prompt: `${a} starters, □ mains: ${a * b} meals.`, answer: `${b}` };
      },
    },
    {
      prompt: "How many 3-digit numbers (100–999)?",
      answer: "900",
      vary: (r) => {
        const k = r.int(2, 7);
        return {
          prompt: `How many ${k}-digit numbers (${tn(10 ** (k - 1))}–${tn(10 ** k - 1)})?`,
          answer: tn(9 * 10 ** (k - 1)),
        };
      },
    },
    {
      prompt: "Arrangements of the letters of MATHS?",
      answer: "120",
      vary: (r) => {
        const w = r.pick([
          "CAT",
          "CUBE",
          "MATHS",
          "ANGLE",
          "PRISM",
          "GRAPH",
          "SQUARE",
          "PLANET",
          "NUMBER",
        ]);
        let p = 1;
        for (let i = 2; i <= w.length; i++) p *= i;
        return { prompt: `Arrangements of the letters of ${w}?`, answer: tn(p) };
      },
    },
    { prompt: "Why × not +?", answer: "Each choice pairs with every other" },
  ],
  contexts: [
    {
      problem: "A PIN has 4 digits, repeats allowed. How many PINs?",
      steps: [
        { step: "Each", result: "10" },
        { step: "Multiply", result: "10 000" },
      ],
      answer: "10 000",
    },
    {
      problem: "8 runners: how many ways to fill 1st, 2nd and 3rd?",
      steps: [
        { step: "Choices", result: "8, 7, 6" },
        { step: "Multiply", result: "336" },
      ],
      answer: "336",
    },
  ],
  exit: [
    { prompt: "4 shirts, 6 ties: outfits?", answer: "24" },
    { prompt: "2-digit codes, 0–9, no repeats?", answer: "90" },
    { prompt: "A playlist of 5 songs from 5: how many orders?", answer: "120" },
  ],
};

const estimate: TeachPlan = {
  lesson: "gh-surds/estimate",
  preflight: [
    { prompt: "$7^2$", answer: "49", reteach: "Seven lots of seven make 49." },
    { prompt: "$4^3$", answer: "64", reteach: "$4 \\times 4 = 16$, then $16 \\times 4$." },
    { prompt: "$8^2$", answer: "64", reteach: "Eight lots of eight make 64." },
  ],
  problem: {
    title: "The square rug",
    context: "A square rug has an area of 50 m². There's no calculator.",
    find: "About how long each side is.",
    steps: [
      { step: "Squares either side", result: "49 and 64" },
      { step: "The root lies between", result: "7 and 8" },
      { step: "Which is it nearer?", result: "very near 49: about 7.1" },
    ],
    answer: "About 7.1 m",
  },
  nonExample: {
    text: "$\\sqrt{49}$",
    why: "A square number: exactly 7. Nothing to estimate.",
  },
  hinge: {
    prompt: "$\\sqrt{60}$ is about…",
    options: [
      { text: "7.2", means: "60 is nearer 64 than 49." },
      { text: "7.7", correct: true, means: "Nearer 8." },
      { text: "30", means: "Halved." },
    ],
  },
  faded: [
    {
      problem: "$\\sqrt{40}$ is between…",
      steps: [
        { step: "Squares", result: "36 and 49" },
        { step: "So", result: "6 and 7" },
      ],
      answer: "6 and 7",
    },
    {
      problem: "$\\sqrt[3]{30}$ is between…",
      steps: [
        { step: "Cubes", result: "27 and 64" },
        { step: "So", result: "3 and 4" },
      ],
      answer: "3 and 4",
    },
    {
      problem: "Estimate $\\sqrt[3]{70}$.",
      steps: [
        { step: "Cubes", result: "64 and 125" },
        { step: "Near", result: "64" },
        { step: "So", result: "about 4.1" },
      ],
      answer: "About 4.1",
    },
  ],
  youDo: {
    problem: "A cube box holds 200 cm³. Estimate its edge without a calculator.",
    steps: [
      { step: "Cubes either side", result: "125 and 216" },
      { step: "The root lies between", result: "5 and 6" },
      { step: "Which is it nearer?", result: "216: about 5.8" },
    ],
    answer: "About 5.8 cm",
  },
  change: [
    {
      prompt: "$\\sqrt{60}$",
      answer: "≈ 7.7",
      vary: (r) => {
        const n = r.int(40, 99);
        if (Number.isInteger(Math.sqrt(n))) reject();
        return { prompt: `$\\sqrt{${n}}$`, answer: `≈ ${fixed(Math.sqrt(n), 1)}` };
      },
    },
    {
      prompt: "$\\sqrt{51}$",
      changed: "Near 49.",
      answer: "≈ 7.1",
      vary: (r) => {
        const [s, k] = [r.int(4, 9), r.int(1, 3)];
        const n = s * s + k;
        return { prompt: `$\\sqrt{${n}}$`, answer: `≈ ${fixed(Math.sqrt(n), 1)}` };
      },
    },
    {
      prompt: "$\\sqrt{63}$",
      changed: "Near 64.",
      answer: "≈ 7.9",
      vary: (r) => {
        const [s, k] = [r.int(4, 9), r.int(1, 2)];
        const n = s * s - k;
        return { prompt: `$\\sqrt{${n}}$`, answer: `≈ ${fixed(Math.sqrt(n), 1)}` };
      },
    },
    {
      prompt: "$\\sqrt{99}$",
      changed: "Near 100.",
      answer: "≈ 9.9",
      vary: (r) => {
        const [s, k] = [r.int(10, 14), r.int(1, 2)];
        const n = s * s - k;
        return { prompt: `$\\sqrt{${n}}$`, answer: `≈ ${fixed(Math.sqrt(n), 1)}` };
      },
    },
    {
      prompt: "$\\sqrt{110}$",
      changed: "Just over 100.",
      answer: "≈ 10.5",
      vary: (r) => {
        const n = r.int(101, 200);
        if (Number.isInteger(Math.sqrt(n))) reject();
        return { prompt: `$\\sqrt{${n}}$`, answer: `≈ ${fixed(Math.sqrt(n), 1)}` };
      },
    },
  ],
  unknown: [
    {
      prompt: "Best estimate of $\\sqrt{99}$?",
      answer: "9.9",
      vary: (r) => {
        const n = r.int(20, 200);
        if (Number.isInteger(Math.sqrt(n))) reject();
        return { prompt: `Best estimate of $\\sqrt{${n}}$?`, answer: fixed(Math.sqrt(n), 1) };
      },
    },
    {
      prompt: "$\\sqrt{\\square}$ is between 9 and 10.",
      answer: "Any of 82 to 99",
      vary: (r) => {
        const s = r.int(3, 14);
        return {
          prompt: `$\\sqrt{\\square}$ is between ${s} and ${s + 1}.`,
          answer: `Any of ${s * s + 1} to ${(s + 1) ** 2 - 1}`,
        };
      },
    },
    {
      prompt: "Is $\\sqrt{50} > 7$?",
      answer: "Yes",
      vary: (r) => {
        const [s, k] = [r.int(3, 12), r.pick([-3, -2, -1, 1, 2, 3])];
        const n = s * s + k;
        return { prompt: `Is $\\sqrt{${n}} > ${s}$?`, answer: k > 0 ? "Yes" : "No" };
      },
    },
    {
      prompt: "$\\sqrt[3]{1000}$?",
      answer: "10",
      vary: (r) => {
        const c = r.int(2, 10);
        return { prompt: `$\\sqrt[3]{${ln(c ** 3)}}$?`, answer: `${c}` };
      },
    },
  ],
  contexts: [
    {
      problem: "A square garden is 120 m². Estimate its side.",
      steps: [
        { step: "Squares", result: "100, 121" },
        { step: "Near 121", result: "about 10.95" },
      ],
      answer: "About 11 m",
    },
    {
      problem: "A cube of ice is 30 cm³. Estimate its edge.",
      steps: [
        { step: "Cubes", result: "27, 64" },
        { step: "Near 27", result: "about 3.1" },
      ],
      answer: "About 3.1 cm",
    },
  ],
  exit: [
    { prompt: "$\\sqrt{40}$ is between…", answer: "6 and 7" },
    { prompt: "Best estimate of $\\sqrt{99}$", answer: "9.9" },
    { prompt: "A square patio is 80 m². Estimate its side to 1 d.p.", answer: "About 8.9 m" },
  ],
};

const fractionalIndices: TeachPlan = {
  lesson: "gh-surds/fractional-indices",
  preflight: [
    {
      prompt: "$\\sqrt[3]{8}$",
      answer: "2",
      reteach: "Which number cubed is 8? $2 \\times 2 \\times 2$.",
    },
    {
      prompt: "$2^{-1}$ as a fraction?",
      answer: "$\\frac12$",
      reteach: "A negative power means one over it.",
    },
    { prompt: "$9^{1/2}$", answer: "3", reteach: "A power of a half is the square root." },
  ],
  problem: {
    title: "The cube tank",
    context: "A cube tank holds 8 m³. The area of one face is $8^{2/3}$ m².",
    find: "That area, exactly.",
    steps: [
      { step: "Bottom of the fraction: the root", result: "$\\sqrt[3]{8} = 2$" },
      { step: "Top: the power", result: "$2^2 = 4$" },
    ],
    answer: "4 m²",
  },
  nonExample: {
    text: "$8^2$",
    why: "A whole power: just 64. No root.",
  },
  hinge: {
    prompt: "$64^{-1/3}$ is…",
    options: [
      { text: "−4", means: "A negative power isn't a negative number." },
      { text: "$\\frac14$", correct: true, means: "One over $\\sqrt[3]{64}$." },
      { text: "$-\\frac{64}{3}$", means: "Multiplied." },
    ],
  },
  faded: [
    {
      problem: "$36^{1/2}$",
      steps: [
        { step: "Root", result: "$\\sqrt{36}$" },
        { step: "So", result: "6" },
      ],
      answer: "6",
    },
    {
      problem: "$9^{3/2}$",
      steps: [
        { step: "Root", result: "3" },
        { step: "Cube", result: "27" },
      ],
      answer: "27",
    },
    {
      problem: "$25^{-1/2}$",
      steps: [
        { step: "Root", result: "5" },
        { step: "Minus: one over", result: "$\\frac15$" },
        { step: "So", result: "$\\frac15$" },
      ],
      answer: "$\\frac15$",
    },
  ],
  youDo: {
    problem: "Work out $16^{3/4}$.",
    steps: [
      { step: "Bottom: the root", result: "$\\sqrt[4]{16} = 2$" },
      { step: "Top: the power", result: "$2^3 = 8$" },
    ],
    answer: "8",
  },
  change: [
    {
      prompt: "$8^{2/3}$",
      answer: "4",
      vary: (r) => {
        const [q, c] = r.pick([
          [2, 4],
          [2, 5],
          [2, 6],
          [2, 7],
          [2, 9],
          [2, 10],
          [3, 2],
          [3, 3],
          [3, 4],
          [3, 5],
        ] as const);
        const p = q === 2 ? 3 : 2;
        return { prompt: `$${c ** q}^{${p}/${q}}$`, answer: `${c ** p}` };
      },
    },
    {
      prompt: "$8^{-1/3}$",
      changed: "Negative.",
      answer: "$\\frac12$",
      vary: (r) => {
        const [q, c] = r.pick([
          [2, 3],
          [2, 4],
          [2, 5],
          [2, 6],
          [2, 7],
          [2, 9],
          [3, 2],
          [3, 3],
          [3, 4],
          [3, 5],
        ] as const);
        return { prompt: `$${c ** q}^{-1/${q}}$`, answer: `$${fr(1, c)}$` };
      },
    },
    {
      prompt: "$8^{-2/3}$",
      changed: "Squared too.",
      answer: "$\\frac14$",
      vary: (r) => {
        const [q, c] = r.pick([
          [2, 4],
          [2, 5],
          [2, 6],
          [2, 9],
          [3, 2],
          [3, 3],
          [3, 4],
          [3, 5],
        ] as const);
        const p = q === 2 ? 3 : 2;
        return { prompt: `$${c ** q}^{-${p}/${q}}$`, answer: `$${fr(1, c ** p)}$` };
      },
    },
    {
      prompt: "$8^{4/3}$",
      changed: "Power 4.",
      answer: "16",
      vary: (r) => {
        const [q, c] = r.pick([
          [3, 2],
          [3, 3],
          [2, 2],
          [2, 3],
          [2, 4],
          [2, 5],
          [4, 2],
          [4, 3],
        ] as const);
        return { prompt: `$${c ** q}^{${q + 1}/${q}}$`, answer: tn(c ** (q + 1)) };
      },
    },
    {
      prompt: "$8^0$",
      changed: "Zero.",
      answer: "1",
      vary: (r) => {
        const b = r.int(2, 200);
        return { prompt: `$${b}^0$`, answer: "1" };
      },
    },
  ],
  unknown: [
    {
      prompt: "$27^{\\square} = 3$",
      answer: "$\\frac13$",
      vary: (r) => {
        const [q, c] = r.pick([
          [2, 3],
          [2, 5],
          [2, 9],
          [3, 2],
          [3, 3],
          [3, 4],
          [3, 5],
          [4, 2],
          [4, 3],
        ] as const);
        return { prompt: `$${c ** q}^{\\square} = ${c}$`, answer: `$${fr(1, q)}$` };
      },
    },
    {
      prompt: "$\\square^{1/2} = 7$",
      answer: "49",
      vary: (r) => {
        const [q, c] = r.pick([
          [2, 3],
          [2, 6],
          [2, 8],
          [2, 9],
          [2, 11],
          [3, 2],
          [3, 3],
          [3, 4],
          [3, 5],
        ] as const);
        return { prompt: `$\\square^{1/${q}} = ${c}$`, answer: `${c ** q}` };
      },
    },
    {
      prompt: "$(\\frac{4}{9})^{1/2}$",
      answer: "$\\frac23$",
      vary: (r) => {
        const [a, b] = draw(r, range(1, 9), 2, (x, y) => hcfOf(x, y) === 1);
        return { prompt: `$(\\frac{${a * a}}{${b * b}})^{1/2}$`, answer: `$${fr(a, b)}$` };
      },
    },
    {
      prompt: "$(\\frac{1}{8})^{-1/3}$",
      answer: "2",
      vary: (r) => {
        const [q, c] = r.pick([
          [2, 3],
          [2, 4],
          [2, 5],
          [2, 7],
          [3, 2],
          [3, 3],
          [3, 4],
          [3, 5],
        ] as const);
        return { prompt: `$(\\frac{1}{${c ** q}})^{-1/${q}}$`, answer: `${c}` };
      },
    },
  ],
  contexts: [
    {
      problem: "A square's area is 49 cm². Its side is $49^{1/2}$. Work it out.",
      steps: [
        { step: "Root", result: "7" },
        { step: "So", result: "7 cm" },
      ],
      answer: "7 cm",
    },
    {
      problem: "A cube's volume is 27 m³. A face's area is $27^{2/3}$. Work it out.",
      steps: [
        { step: "Cube root", result: "3" },
        { step: "Square", result: "9" },
      ],
      answer: "9 m²",
    },
  ],
  exit: [
    { prompt: "$36^{1/2}$", answer: "6" },
    { prompt: "$9^{3/2}$", answer: "27" },
    {
      prompt: "A cube tank holds 64 m³. Its face area is $64^{2/3}$. Work it out.",
      answer: "16 m²",
    },
  ],
};

const simplifySurds: TeachPlan = {
  lesson: "gh-surds/simplify-surds",
  preflight: [
    { prompt: "$5^2 + 5^2$", answer: "50", reteach: "Square each, then add: $25 + 25$." },
    {
      prompt: "The biggest square factor of 50?",
      answer: "25",
      reteach: "Squares: 4, 9, 16, 25… 25 goes into 50.",
    },
    { prompt: "$\\sqrt{25}$", answer: "5", reteach: "Five lots of five make 25." },
  ],
  problem: {
    title: "The exact diagonal",
    context: "A square tile has sides of 5 cm. A builder needs the exact length of its diagonal.",
    find: "The diagonal, as a surd.",
    steps: [
      { step: "Pythagoras", result: "$d^2 = 50$" },
      { step: "Biggest square factor; split", result: "$\\sqrt{25} \\times \\sqrt2$" },
      { step: "Root the square", result: "$5\\sqrt2$" },
    ],
    answer: "$5\\sqrt2$ cm",
  },
  nonExample: {
    text: "$\\sqrt{15}$",
    why: "No square factor but 1: already simplest.",
  },
  hinge: {
    prompt: "$\\sqrt{80}$ in simplest form is…",
    options: [
      { text: "$2\\sqrt{20}$", means: "Not the biggest square factor." },
      { text: "$4\\sqrt5$", correct: true, means: "$\\sqrt{16} \\times \\sqrt5$." },
      { text: "$8\\sqrt{10}$", means: "Took a root of 80 ÷ 10." },
    ],
  },
  faded: [
    {
      problem: "$\\sqrt{18}$",
      steps: [
        { step: "Square factor", result: "9" },
        { step: "So", result: "$3\\sqrt2$" },
      ],
      answer: "$3\\sqrt2$",
    },
    {
      problem: "$\\sqrt{75}$",
      steps: [
        { step: "Square factor", result: "25" },
        { step: "So", result: "$5\\sqrt3$" },
      ],
      answer: "$5\\sqrt3$",
    },
    {
      problem: "$\\sqrt{5} \\times \\sqrt{20}$",
      steps: [
        { step: "Combine", result: "$\\sqrt{100}$" },
        { step: "Root", result: "10" },
        { step: "So", result: "10" },
      ],
      answer: "10",
    },
  ],
  youDo: {
    problem: "A square has area 72 cm². Its side, as a simplified surd?",
    steps: [
      { step: "Side", result: "$\\sqrt{72}$" },
      { step: "Biggest square factor; split", result: "$\\sqrt{36} \\times \\sqrt2$" },
      { step: "Root the square", result: "$6\\sqrt2$" },
    ],
    answer: "$6\\sqrt2$ cm",
  },
  change: [
    {
      prompt: "$\\sqrt{80}$",
      answer: "$4\\sqrt5$",
      vary: (r) => {
        const b = r.pick([2, 3, 5, 6, 7, 10, 11, 13, 14, 15]);
        return { prompt: `$\\sqrt{${16 * b}}$`, answer: `$4\\sqrt{${b}}$` };
      },
    },
    {
      prompt: "$\\sqrt{20}$",
      changed: "Smaller.",
      answer: "$2\\sqrt5$",
      vary: (r) => {
        const b = r.pick([2, 3, 5, 6, 7, 10, 11, 13, 14, 15]);
        return { prompt: `$\\sqrt{${4 * b}}$`, answer: `$2\\sqrt{${b}}$` };
      },
    },
    {
      prompt: "$\\sqrt{180}$",
      changed: "Bigger.",
      answer: "$6\\sqrt5$",
      vary: (r) => {
        const [a, b] = [r.int(5, 10), r.pick([2, 3, 5])];
        return { prompt: `$\\sqrt{${a * a * b}}$`, answer: `$${a}\\sqrt{${b}}$` };
      },
    },
    {
      prompt: "$\\sqrt{45}$",
      changed: "45.",
      answer: "$3\\sqrt5$",
      vary: (r) => {
        const b = r.pick([2, 3, 5, 6, 7, 10, 11, 13, 14, 15]);
        return { prompt: `$\\sqrt{${9 * b}}$`, answer: `$3\\sqrt{${b}}$` };
      },
    },
    {
      prompt: "$\\sqrt{5} \\times \\sqrt{20}$",
      changed: "Multiply.",
      answer: "10",
      vary: (r) => {
        const [a, b] = [r.int(2, 5), r.pick([2, 3, 5, 6, 7])];
        return { prompt: `$\\sqrt{${b}} \\times \\sqrt{${a * a * b}}$`, answer: `${a * b}` };
      },
    },
  ],
  unknown: [
    { prompt: "$\\sqrt{a} \\times \\sqrt{b} =$", answer: "$\\sqrt{ab}$" },
    {
      prompt: "$\\sqrt{\\square} = 3\\sqrt5$",
      answer: "45",
      vary: (r) => {
        const [a, b] = [r.int(2, 6), r.pick([2, 3, 5, 6, 7])];
        return { prompt: `$\\sqrt{\\square} = ${a}\\sqrt{${b}}$`, answer: `${a * a * b}` };
      },
    },
    {
      prompt: "$\\sqrt{12} \\times \\sqrt3$",
      answer: "6",
      vary: (r) => {
        const [a, b] = [r.int(2, 5), r.pick([2, 3, 5, 6, 7])];
        return { prompt: `$\\sqrt{${a * a * b}} \\times \\sqrt{${b}}$`, answer: `${a * b}` };
      },
    },
    { prompt: "Is $\\sqrt{a + b} = \\sqrt a + \\sqrt b$?", answer: "No" },
  ],
  contexts: [
    {
      problem: "A right triangle has legs 4 and 8. Its hypotenuse, as a surd?",
      steps: [
        { step: "$16 + 64$", result: "$\\sqrt{80}$" },
        { step: "Simplify", result: "$4\\sqrt5$" },
      ],
      answer: "$4\\sqrt5$",
    },
    {
      problem: "A square tile has area 98 cm². Its side, as a surd?",
      steps: [
        { step: "$\\sqrt{98}$", result: "$\\sqrt{49} \\times \\sqrt2$" },
        { step: "So", result: "$7\\sqrt2$" },
      ],
      answer: "$7\\sqrt2$ cm",
    },
  ],
  exit: [
    { prompt: "$\\sqrt{18}$", answer: "$3\\sqrt2$" },
    { prompt: "$\\sqrt{75}$", answer: "$5\\sqrt3$" },
    { prompt: "A square tile has side 3 cm. Its diagonal as a surd?", answer: "$3\\sqrt2$ cm" },
  ],
};

const exactSurds: TeachPlan = {
  lesson: "gh-surds/exact-surds",
  preflight: [
    {
      prompt: "$\\sqrt2 \\times \\sqrt2$",
      answer: "2",
      reteach: "A root times itself gives the number back.",
    },
    {
      prompt: "$(a + b)(a - b) =$",
      answer: "$a^2 - b^2$",
      reteach: "The middle terms cancel: difference of squares.",
    },
    { prompt: "$4x + 3x$", answer: "$7x$", reteach: "Collect like terms: 4 and 3 lots of x." },
  ],
  problem: {
    title: "The label",
    context: "A label is $(3 + \\sqrt2)$ cm by $(3 - \\sqrt2)$ cm.",
    find: "Its exact area.",
    steps: [
      { step: "Expand the brackets", result: "$9 - 3\\sqrt2 + 3\\sqrt2 - 2$" },
      { step: "$\\sqrt2 \\times \\sqrt2 = 2$", result: "the surds cancel" },
      { step: "Collect", result: "7" },
    ],
    answer: "7 cm²",
  },
  nonExample: {
    text: "Area to 2 d.p. with a calculator.",
    why: "That's rounded, not exact.",
  },
  hinge: {
    prompt: "$2\\sqrt3 \\times 4\\sqrt3$ is…",
    options: [
      { text: "$8\\sqrt3$", means: "$\\sqrt3 \\times \\sqrt3$ is 3." },
      { text: "24", correct: true, means: "$8 \\times 3$." },
      { text: "$6\\sqrt3$", means: "Added." },
    ],
  },
  faded: [
    {
      problem: "$4\\sqrt7 + 3\\sqrt7$",
      steps: [
        { step: "Like surds", result: "collect" },
        { step: "So", result: "$7\\sqrt7$" },
      ],
      answer: "$7\\sqrt7$",
    },
    {
      problem: "$\\sqrt3(1 + \\sqrt3)$",
      steps: [
        { step: "Expand", result: "$\\sqrt3 + 3$" },
        { step: "So", result: "$3 + \\sqrt3$" },
      ],
      answer: "$3 + \\sqrt3$",
    },
    {
      problem: "$(1 + \\sqrt3)^2$",
      steps: [
        { step: "Expand", result: "$1 + 2\\sqrt3 + 3$" },
        { step: "Collect", result: "$4 + 2\\sqrt3$" },
        { step: "So", result: "$4 + 2\\sqrt3$" },
      ],
      answer: "$4 + 2\\sqrt3$",
    },
  ],
  youDo: {
    problem: "A rectangle is $(5 + \\sqrt3)$ by $(5 - \\sqrt3)$ m. Its exact area?",
    steps: [
      { step: "Expand the brackets", result: "$25 - 5\\sqrt3 + 5\\sqrt3 - 3$" },
      { step: "Surds cancel", result: "$25 - 3$" },
      { step: "Collect", result: "22" },
    ],
    answer: "22 m²",
  },
  change: [
    {
      prompt: "$2\\sqrt3 \\times 4\\sqrt3$",
      answer: "24",
      vary: (r) => {
        const [[a, b], n] = [draw(r, range(2, 6), 2), r.pick([2, 3, 5, 7])];
        return { prompt: `$${a}\\sqrt{${n}} \\times ${b}\\sqrt{${n}}$`, answer: `${a * b * n}` };
      },
    },
    {
      prompt: "$(1 + \\sqrt3)^2$",
      changed: "Squared.",
      answer: "$4 + 2\\sqrt3$",
      vary: (r) => {
        const [a, n] = [r.int(1, 5), r.pick([2, 3, 5, 6, 7])];
        return {
          prompt: `$(${a} + \\sqrt{${n}})^2$`,
          answer: `$${a * a + n} + ${2 * a}\\sqrt{${n}}$`,
        };
      },
    },
    {
      prompt: "$(1 + \\sqrt3)(1 - \\sqrt3)$",
      changed: "Conjugates.",
      answer: "−2",
      vary: (r) => {
        const [a, n] = [r.int(1, 3), r.pick([5, 6, 7, 10, 11, 13])];
        return { prompt: `$(${a} + \\sqrt{${n}})(${a} - \\sqrt{${n}})$`, answer: tn(a * a - n) };
      },
    },
    {
      prompt: "$\\sqrt3(1 + \\sqrt3)$",
      changed: "One bracket.",
      answer: "$\\sqrt3 + 3$",
      vary: (r) => {
        const [a, n] = [r.int(1, 6), r.pick([2, 3, 5, 6, 7])];
        return {
          prompt: `$\\sqrt{${n}}(${a} + \\sqrt{${n}})$`,
          answer: `$${a === 1 ? "" : a}\\sqrt{${n}} + ${n}$`,
        };
      },
    },
    {
      prompt: "$(2 + \\sqrt3)(2 - \\sqrt3)$",
      changed: "2.",
      answer: "1",
      vary: (r) => {
        const [a, n] = r.pick([
          [2, 3],
          [4, 15],
          [6, 35],
          [3, 7],
          [4, 14],
          [5, 23],
          [3, 5],
          [4, 13],
        ] as const);
        return { prompt: `$(${a} + \\sqrt{${n}})(${a} - \\sqrt{${n}})$`, answer: `${a * a - n}` };
      },
    },
  ],
  unknown: [
    {
      prompt: "$\\sqrt5 \\times \\sqrt5$",
      answer: "5",
      vary: (r) => {
        const n = r.int(2, 20);
        if (Number.isInteger(Math.sqrt(n))) reject();
        return { prompt: `$\\sqrt{${n}} \\times \\sqrt{${n}}$`, answer: `${n}` };
      },
    },
    {
      prompt: "$(4 + \\sqrt3)(4 - \\sqrt3)$",
      answer: "13",
      vary: (r) => {
        const [a, n] = [r.int(3, 9), r.pick([2, 3, 5, 6, 7])];
        return { prompt: `$(${a} + \\sqrt{${n}})(${a} - \\sqrt{${n}})$`, answer: `${a * a - n}` };
      },
    },
    {
      prompt: "$\\sqrt{12} + \\sqrt{27}$",
      answer: "$5\\sqrt3$",
      vary: (r) => {
        const [[a, b], n] = [draw(r, range(2, 5), 2), r.pick([2, 3, 5])];
        return {
          prompt: `$\\sqrt{${a * a * n}} + \\sqrt{${b * b * n}}$`,
          answer: `$${a + b}\\sqrt{${n}}$`,
        };
      },
    },
    {
      prompt: "Why do the surds cancel in $(a + \\sqrt b)(a - \\sqrt b)$?",
      answer: "The middle terms are opposites",
    },
  ],
  contexts: [
    {
      problem: "A square has side $(1 + \\sqrt2)$ m. Its exact area?",
      steps: [
        { step: "Expand", result: "$1 + 2\\sqrt2 + 2$" },
        { step: "Collect", result: "$3 + 2\\sqrt2$" },
      ],
      answer: "$3 + 2\\sqrt2$ m²",
    },
    {
      problem: "Two pipes: $\\sqrt{18}$ m and $\\sqrt8$ m. Total length, exactly?",
      steps: [
        { step: "Simplify", result: "$3\\sqrt2 + 2\\sqrt2$" },
        { step: "Collect", result: "$5\\sqrt2$" },
      ],
      answer: "$5\\sqrt2$ m",
    },
  ],
  exit: [
    { prompt: "$4\\sqrt7 + 3\\sqrt7$", answer: "$7\\sqrt7$" },
    { prompt: "$(4 + \\sqrt3)(4 - \\sqrt3)$", answer: "13" },
    { prompt: "A rectangle is $\\sqrt6$ by $\\sqrt{24}$ cm. Its area?", answer: "12 cm²" },
  ],
};

const rationalise: TeachPlan = {
  lesson: "gh-surds/rationalise",
  preflight: [
    {
      prompt: "$\\sqrt3 \\times \\sqrt3$",
      answer: "3",
      reteach: "A root times itself gives the number back.",
    },
    {
      prompt: "$(3 + \\sqrt2)(3 - \\sqrt2)$",
      answer: "7",
      reteach: "Difference of squares: $9 - 2$.",
    },
    {
      prompt: "$\\frac{6\\sqrt3}{3}$",
      answer: "$2\\sqrt3$",
      reteach: "Divide the 6 by 3; the surd stays.",
    },
  ],
  problem: {
    title: "The scale factor",
    context:
      "A design program scales a logo by $\\frac{1}{3 + \\sqrt2}$. It can't take a surd on the bottom.",
    find: "Another way to write it.",
    steps: [
      {
        step: "Bottom $b + \\sqrt a$: × by $b - \\sqrt a$",
        result: "$\\frac{3 - \\sqrt2}{3 - \\sqrt2}$",
      },
      { step: "Bottom", result: "$9 - 2 = 7$" },
      { step: "Simplify", result: "$\\frac{3 - \\sqrt2}{7}$" },
    ],
    answer: "$\\frac{3 - \\sqrt2}{7}$",
  },
  nonExample: {
    text: "$\\frac{\\sqrt3}{2}$",
    why: "The surd is on top: the bottom is already rational.",
  },
  hinge: {
    prompt: "$\\frac{1}{2 + \\sqrt3}$ rationalised is…",
    options: [
      { text: "$\\frac{2 - \\sqrt3}{7}$", means: "The bottom is $4 - 3 = 1$." },
      { text: "$2 - \\sqrt3$", correct: true, means: "Bottom 1." },
      { text: "$\\frac{2 + \\sqrt3}{7}$", means: "Wrong sign and bottom." },
    ],
  },
  faded: [
    {
      problem: "$\\frac{1}{\\sqrt7}$",
      steps: [
        { step: "× $\\frac{\\sqrt7}{\\sqrt7}$", result: "$\\frac{\\sqrt7}{7}$" },
        { step: "So", result: "$\\frac{\\sqrt7}{7}$" },
      ],
      answer: "$\\frac{\\sqrt7}{7}$",
    },
    {
      problem: "$\\frac{12}{\\sqrt3}$",
      steps: [
        { step: "× $\\frac{\\sqrt3}{\\sqrt3}$", result: "$\\frac{12\\sqrt3}{3}$" },
        { step: "Simplify", result: "$4\\sqrt3$" },
      ],
      answer: "$4\\sqrt3$",
    },
    {
      problem: "$\\frac{1}{4 - \\sqrt3}$",
      steps: [
        { step: "× $\\frac{4 + \\sqrt3}{4 + \\sqrt3}$", result: "top $4 + \\sqrt3$" },
        { step: "Bottom", result: "$16 - 3 = 13$" },
        { step: "So", result: "$\\frac{4 + \\sqrt3}{13}$" },
      ],
      answer: "$\\frac{4 + \\sqrt3}{13}$",
    },
  ],
  youDo: {
    problem: "Rationalise $\\frac{5}{\\sqrt5 + 2}$.",
    steps: [
      { step: "× by $\\sqrt5 - 2$", result: "top $5\\sqrt5 - 10$" },
      { step: "Bottom", result: "$5 - 4 = 1$" },
      { step: "Simplify", result: "$5\\sqrt5 - 10$" },
    ],
    answer: "$5\\sqrt5 - 10$",
  },
  change: [
    {
      prompt: "$\\frac{1}{2 + \\sqrt3}$",
      answer: "$2 - \\sqrt3$",
      vary: (r) => {
        const [a, n] = r.pick([
          [2, 3],
          [4, 15],
          [6, 35],
          [1, 2],
          [2, 5],
          [3, 10],
          [4, 17],
          [5, 26],
          [6, 37],
        ] as const);
        return {
          prompt: `$\\frac{1}{${a} + \\sqrt{${n}}}$`,
          answer: a * a > n ? `$${a} - \\sqrt{${n}}$` : `$\\sqrt{${n}} - ${a}$`,
        };
      },
    },
    {
      prompt: "$\\frac{1}{2 - \\sqrt3}$",
      changed: "Minus.",
      answer: "$2 + \\sqrt3$",
      vary: (r) => {
        const [a, n] = r.pick([
          [2, 3],
          [4, 15],
          [6, 35],
          [1, 2],
          [2, 5],
          [3, 10],
          [4, 17],
          [5, 26],
          [6, 37],
        ] as const);
        return {
          prompt: `$\\frac{1}{${a} - \\sqrt{${n}}}$`,
          answer: a * a > n ? `$${a} + \\sqrt{${n}}$` : `$-${a} - \\sqrt{${n}}$`,
        };
      },
    },
    {
      prompt: "$\\frac{1}{3 + \\sqrt2}$",
      changed: "New numbers.",
      answer: "$\\frac{3 - \\sqrt2}{7}$",
      vary: (r) => {
        const [a, n] = [r.int(2, 6), r.pick([2, 3, 5, 6, 7])];
        const d = a * a - n;
        if (d < 2) reject();
        return {
          prompt: `$\\frac{1}{${a} + \\sqrt{${n}}}$`,
          answer: `$\\frac{${a} - \\sqrt{${n}}}{${d}}$`,
        };
      },
    },
    {
      prompt: "$\\frac{7}{3 + \\sqrt2}$",
      changed: "Top 7.",
      answer: "$3 - \\sqrt2$",
      vary: (r) => {
        const [a, n] = [r.int(2, 6), r.pick([2, 3, 5, 6, 7])];
        const d = a * a - n;
        if (d < 2) reject();
        return { prompt: `$\\frac{${d}}{${a} + \\sqrt{${n}}}$`, answer: `$${a} - \\sqrt{${n}}$` };
      },
    },
    {
      prompt: "$\\frac{1}{\\sqrt2}$",
      changed: "Single surd.",
      answer: "$\\frac{\\sqrt2}{2}$",
      vary: (r) => {
        const n = r.pick([2, 3, 5, 6, 7, 10, 11, 13, 14, 15, 17, 19]);
        return { prompt: `$\\frac{1}{\\sqrt{${n}}}$`, answer: `$\\frac{\\sqrt{${n}}}{${n}}$` };
      },
    },
  ],
  unknown: [
    {
      prompt: "Multiply $\\frac{1}{4 - \\sqrt3}$ by…",
      answer: "$\\frac{4 + \\sqrt3}{4 + \\sqrt3}$",
      vary: (r) => {
        const [a, n] = [r.int(2, 9), r.pick([2, 3, 5, 6, 7])];
        const s = r.bool();
        const [p, q] = s ? ["-", "+"] : ["+", "-"];
        return {
          prompt: `Multiply $\\frac{1}{${a} ${p} \\sqrt{${n}}}$ by…`,
          answer: `$\\frac{${a} ${q} \\sqrt{${n}}}{${a} ${q} \\sqrt{${n}}}$`,
        };
      },
    },
    {
      prompt: "$\\frac{\\square}{\\sqrt5} = 2\\sqrt5$",
      answer: "10",
      vary: (r) => {
        const [k, n] = [r.int(2, 6), r.pick([2, 3, 5, 6, 7])];
        return {
          prompt: `$\\frac{\\square}{\\sqrt{${n}}} = ${k}\\sqrt{${n}}$`,
          answer: `${k * n}`,
        };
      },
    },
    { prompt: "Why multiply top and bottom?", answer: "To keep the value the same" },
    {
      prompt: "$\\frac{6}{\\sqrt2}$",
      answer: "$3\\sqrt2$",
      vary: (r) => {
        const [k, n] = [r.int(2, 9), r.pick([2, 3, 5, 7])];
        return { prompt: `$\\frac{${k * n}}{\\sqrt{${n}}}$`, answer: `$${k}\\sqrt{${n}}$` };
      },
    },
  ],
  contexts: [
    {
      problem: "Speed is $\\frac{10}{\\sqrt5}$ m/s. Write it without a surd on the bottom.",
      steps: [
        { step: "× $\\frac{\\sqrt5}{\\sqrt5}$", result: "$\\frac{10\\sqrt5}{5}$" },
        { step: "Simplify", result: "$2\\sqrt5$" },
      ],
      answer: "$2\\sqrt5$ m/s",
    },
    {
      problem: "A ratio is $\\frac{1}{\\sqrt2 - 1}$. Rationalise it.",
      steps: [
        { step: "× $(\\sqrt2 + 1)$", result: "bottom $2 - 1 = 1$" },
        { step: "So", result: "$\\sqrt2 + 1$" },
      ],
      answer: "$\\sqrt2 + 1$",
    },
  ],
  exit: [
    { prompt: "$\\frac{1}{\\sqrt7}$", answer: "$\\frac{\\sqrt7}{7}$" },
    { prompt: "$\\frac{12}{\\sqrt3}$", answer: "$4\\sqrt3$" },
    { prompt: "A gradient is $\\frac{2}{\\sqrt3 - 1}$. Rationalise it.", answer: "$\\sqrt3 + 1$" },
  ],
};

export const ghSurdsPlans: TeachPlan[] = [
  productRule,
  estimate,
  fractionalIndices,
  simplifySurds,
  exactSurds,
  rationalise,
];
