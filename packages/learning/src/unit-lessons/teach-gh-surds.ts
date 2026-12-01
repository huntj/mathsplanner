// Teacher plans for GCSE Higher, Counting, powers and surds: the product rule, estimating roots,
// fractional indices, simplifying surds, exact calculation and rationalising. Each opens with the
// pupil lesson's real-world problem.
import type { TeachPlan } from "./teach-plan.ts";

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
    { prompt: "A, B, C, D: all four in order?", answer: "24" },
    { prompt: "Any three of them?", changed: "Three.", answer: "24" },
    { prompt: "A–E: all five?", changed: "Five.", answer: "120" },
    { prompt: "A–E: any two?", changed: "Two.", answer: "20" },
    { prompt: "A–E: any two, repeats allowed?", changed: "Repeats.", answer: "25" },
  ],
  unknown: [
    { prompt: "5 starters, □ mains: 35 meals.", answer: "7" },
    { prompt: "How many 3-digit numbers (100–999)?", answer: "900" },
    { prompt: "Arrangements of the letters of MATHS?", answer: "120" },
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
    { prompt: "$\\sqrt{60}$", answer: "≈ 7.7" },
    { prompt: "$\\sqrt{51}$", changed: "Near 49.", answer: "≈ 7.1" },
    { prompt: "$\\sqrt{63}$", changed: "Near 64.", answer: "≈ 7.9" },
    { prompt: "$\\sqrt{99}$", changed: "Near 100.", answer: "≈ 9.9" },
    { prompt: "$\\sqrt{110}$", changed: "Just over 100.", answer: "≈ 10.5" },
  ],
  unknown: [
    { prompt: "Best estimate of $\\sqrt{99}$?", answer: "9.9" },
    { prompt: "$\\sqrt{\\square}$ is between 9 and 10.", answer: "Any of 82 to 99" },
    { prompt: "Is $\\sqrt{50} > 7$?", answer: "Yes" },
    { prompt: "$\\sqrt[3]{1000}$?", answer: "10" },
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
    { prompt: "$8^{2/3}$", answer: "4" },
    { prompt: "$8^{-1/3}$", changed: "Negative.", answer: "$\\frac12$" },
    { prompt: "$8^{-2/3}$", changed: "Squared too.", answer: "$\\frac14$" },
    { prompt: "$8^{4/3}$", changed: "Power 4.", answer: "16" },
    { prompt: "$8^0$", changed: "Zero.", answer: "1" },
  ],
  unknown: [
    { prompt: "$27^{\\square} = 3$", answer: "$\\frac13$" },
    { prompt: "$\\square^{1/2} = 7$", answer: "49" },
    { prompt: "$(\\frac{4}{9})^{1/2}$", answer: "$\\frac23$" },
    { prompt: "$(\\frac{1}{8})^{-1/3}$", answer: "2" },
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
    { prompt: "$\\sqrt{80}$", answer: "$4\\sqrt5$" },
    { prompt: "$\\sqrt{20}$", changed: "Smaller.", answer: "$2\\sqrt5$" },
    { prompt: "$\\sqrt{180}$", changed: "Bigger.", answer: "$6\\sqrt5$" },
    { prompt: "$\\sqrt{45}$", changed: "45.", answer: "$3\\sqrt5$" },
    { prompt: "$\\sqrt{5} \\times \\sqrt{20}$", changed: "Multiply.", answer: "10" },
  ],
  unknown: [
    { prompt: "$\\sqrt{a} \\times \\sqrt{b} =$", answer: "$\\sqrt{ab}$" },
    { prompt: "$\\sqrt{\\square} = 3\\sqrt5$", answer: "45" },
    { prompt: "$\\sqrt{12} \\times \\sqrt3$", answer: "6" },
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
    { prompt: "$2\\sqrt3 \\times 4\\sqrt3$", answer: "24" },
    { prompt: "$(1 + \\sqrt3)^2$", changed: "Squared.", answer: "$4 + 2\\sqrt3$" },
    { prompt: "$(1 + \\sqrt3)(1 - \\sqrt3)$", changed: "Conjugates.", answer: "−2" },
    { prompt: "$\\sqrt3(1 + \\sqrt3)$", changed: "One bracket.", answer: "$\\sqrt3 + 3$" },
    { prompt: "$(2 + \\sqrt3)(2 - \\sqrt3)$", changed: "2.", answer: "1" },
  ],
  unknown: [
    { prompt: "$\\sqrt5 \\times \\sqrt5$", answer: "5" },
    { prompt: "$(4 + \\sqrt3)(4 - \\sqrt3)$", answer: "13" },
    { prompt: "$\\sqrt{12} + \\sqrt{27}$", answer: "$5\\sqrt3$" },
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
    { prompt: "$\\frac{1}{2 + \\sqrt3}$", answer: "$2 - \\sqrt3$" },
    { prompt: "$\\frac{1}{2 - \\sqrt3}$", changed: "Minus.", answer: "$2 + \\sqrt3$" },
    {
      prompt: "$\\frac{1}{3 + \\sqrt2}$",
      changed: "New numbers.",
      answer: "$\\frac{3 - \\sqrt2}{7}$",
    },
    { prompt: "$\\frac{7}{3 + \\sqrt2}$", changed: "Top 7.", answer: "$3 - \\sqrt2$" },
    { prompt: "$\\frac{1}{\\sqrt2}$", changed: "Single surd.", answer: "$\\frac{\\sqrt2}{2}$" },
  ],
  unknown: [
    {
      prompt: "Multiply $\\frac{1}{4 - \\sqrt3}$ by…",
      answer: "$\\frac{4 + \\sqrt3}{4 + \\sqrt3}$",
    },
    { prompt: "$\\frac{\\square}{\\sqrt5} = 2\\sqrt5$", answer: "10" },
    { prompt: "Why multiply top and bottom?", answer: "To keep the value the same" },
    { prompt: "$\\frac{6}{\\sqrt2}$", answer: "$3\\sqrt2$" },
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
