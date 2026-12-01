// Teacher plans for GCSE Higher, Expressions and proof: identities, algebraic proof, three
// brackets, factorising ax² + bx + c, algebraic fractions and surd expressions. Each opens with
// the pupil lesson's real-world problem.
import type { TeachPlan } from "./teach-plan.ts";

const identities: TeachPlan = {
  lesson: "gh-expressions/identities",
  preflight: [
    {
      prompt: "Expand $(x + 3)^2$.",
      answer: "$x^2 + 6x + 9$",
      reteach: "$(x + 3)(x + 3)$: the middle is $2 \\times 3x$.",
    },
    { prompt: "If $2a = 6$, a =", answer: "3", reteach: "Divide both sides by 2." },
    {
      prompt: "Expand $(x + a)^2$.",
      answer: "$x^2 + 2ax + a^2$",
      reteach: "Two middle terms of ax: $2ax$.",
    },
  ],
  problem: {
    title: "The square lawn",
    context: "A garden's area is $x^2 + 6x + 11$ m². A designer wants it as $(x + a)^2 + b$.",
    find: "a and b.",
    steps: [
      { step: "Expand the side with letters", result: "$x^2 + 2ax + a^2 + b$" },
      { step: "Match x terms", result: "$2a = 6$, $a = 3$" },
      { step: "Match numbers", result: "$9 + b = 11$, $b = 2$" },
    ],
    answer: "$a = 3$, $b = 2$",
  },
  nonExample: {
    text: "$(x + 3)^2 = 25$",
    why: "An equation: solve for x. Not matching coefficients.",
  },
  hinge: {
    prompt: "$(x + a)^2 \\equiv x^2 + 8x + 16$. a is…",
    options: [
      { text: "8", means: "The middle is 2ax, not ax." },
      { text: "4", correct: true, means: "$2a = 8$." },
      { text: "16", means: "That's $a^2$." },
    ],
  },
  faded: [
    {
      problem: "$5(x + k) \\equiv 5x + 20$. k?",
      steps: [
        { step: "Expand", result: "$5x + 5k$" },
        { step: "Match", result: "$5k = 20$, $k = 4$" },
      ],
      answer: "4",
    },
    {
      problem: "$(x + a)^2 \\equiv x^2 + 12x + 36$. a?",
      steps: [
        { step: "Match x", result: "$2a = 12$" },
        { step: "So", result: "6" },
      ],
      answer: "6",
    },
    {
      problem: "$a(x + b) \\equiv 3x + 12$. a and b?",
      steps: [
        { step: "Expand", result: "$ax + ab$" },
        { step: "Match x", result: "$a = 3$" },
        { step: "Match number", result: "$3b = 12$, $b = 4$" },
      ],
      answer: "$a = 3$, $b = 4$",
    },
  ],
  youDo: {
    problem: "$(x - a)^2 + b \\equiv x^2 - 10x + 30$. Find a and b.",
    steps: [
      { step: "Expand the side with letters", result: "$x^2 - 2ax + a^2 + b$" },
      { step: "Match x terms", result: "$2a = 10$, $a = 5$" },
      { step: "Match numbers", result: "$25 + b = 30$, $b = 5$" },
    ],
    answer: "$a = 5$, $b = 5$",
  },
  change: [
    { prompt: "$(x + a)^2 \\equiv x^2 + 8x + 16$", answer: "$a = 4$" },
    { prompt: "$\\equiv x^2 + 20x + 100$", changed: "20x.", answer: "$a = 10$" },
    { prompt: "$(x - a)^2 \\equiv x^2 - 6x + 9$", changed: "Minus.", answer: "$a = 3$" },
    { prompt: "$(x + a)^2 + 1 \\equiv x^2 + 6x + 10$", changed: "Plus 1.", answer: "$a = 3$" },
    {
      prompt: "$(x + a)^2 + b \\equiv x^2 + 6x + 5$",
      changed: "Find b.",
      answer: "$a = 3$, $b = -4$",
    },
  ],
  unknown: [
    { prompt: "An identity holds…", answer: "For every value" },
    { prompt: "$2(x + \\square) - 3 \\equiv 2x + 7$", answer: "5" },
    { prompt: "$(x + 1)(x + p) \\equiv x^2 + 5x + 4$. p?", answer: "4" },
    { prompt: "Why match coefficients?", answer: "Both sides are equal for every x" },
  ],
  contexts: [
    {
      problem: "A profit is $x^2 - 4x + 7$. Write it as $(x - a)^2 + b$.",
      steps: [
        { step: "$2a = 4$", result: "$a = 2$" },
        { step: "$4 + b = 7$", result: "$b = 3$" },
      ],
      answer: "$(x - 2)^2 + 3$",
    },
    {
      problem: "A box's surface is $2(x + p) \\equiv 2x + 14$. p?",
      steps: [
        { step: "Expand", result: "$2x + 2p$" },
        { step: "Match", result: "$p = 7$" },
      ],
      answer: "7",
    },
  ],
  exit: [
    { prompt: "$5(x + k) \\equiv 5x + 20$. k?", answer: "4" },
    { prompt: "$(x + a)^2 \\equiv x^2 + 12x + 36$. a?", answer: "6" },
    { prompt: "Write $x^2 + 8x + 20$ as $(x + a)^2 + b$.", answer: "$(x + 4)^2 + 4$" },
  ],
};

const proof: TeachPlan = {
  lesson: "gh-expressions/proof",
  preflight: [
    {
      prompt: "Two consecutive odd numbers?",
      answer: "$2n + 1$ and $2n + 3$",
      reteach: "Odd numbers are 2 apart, starting at an odd one.",
    },
    {
      prompt: "Expand $(2n + 3)^2$.",
      answer: "$4n^2 + 12n + 9$",
      reteach: "Grid: $4n^2$, two lots of $6n$, and 9.",
    },
    { prompt: "$8n + 8$ factorised?", answer: "$8(n + 1)$", reteach: "Take out the common 8." },
  ],
  problem: {
    title: "Square patios",
    context:
      "Square patios 3 by 3 and 5 by 5 use 9 and 25 slabs: 16 more. Sizes 5 and 7 differ by 24.",
    find: "Whether the difference is always a multiple of 8.",
    steps: [
      { step: "Write the numbers with n", result: "$(2n + 3)^2 - (2n + 1)^2$" },
      { step: "Expand and simplify", result: "$8n + 8$" },
      { step: "Factorise; a sentence", result: "$8(n + 1)$: a multiple of 8" },
    ],
    answer: "Yes: $8(n + 1)$",
  },
  nonExample: {
    text: "Checking 3 and 5, 5 and 7, 7 and 9.",
    why: "Examples, not a proof. It must work for every n.",
  },
  hinge: {
    prompt: "$(2n + 3)^2 - (2n + 1)^2$ simplifies to…",
    options: [
      { text: "$16n + 10$", means: "Didn't subtract every term." },
      { text: "$8n + 8$", correct: true, means: "$-4n^2 - 4n - 1$." },
      { text: "$2$", means: "Subtracted before squaring." },
    ],
  },
  faded: [
    {
      problem: "$4(n + 3)$ is a multiple of…",
      steps: [
        { step: "Factor", result: "4" },
        { step: "So", result: "4" },
      ],
      answer: "4",
    },
    {
      problem: "Prove the sum of three consecutive numbers is a multiple of 3.",
      steps: [
        { step: "$n + (n + 1) + (n + 2)$", result: "$3n + 3$" },
        { step: "Factorise", result: "$3(n + 1)$" },
      ],
      answer: "$3(n + 1)$",
    },
    {
      problem: "Prove $(n + 1)^2 - n^2$ is always odd.",
      steps: [
        { step: "Expand", result: "$n^2 + 2n + 1 - n^2$" },
        { step: "Simplify", result: "$2n + 1$" },
        { step: "So", result: "odd" },
      ],
      answer: "$2n + 1$: odd",
    },
  ],
  youDo: {
    problem: "Prove that the product of two consecutive even numbers is a multiple of 8.",
    steps: [
      { step: "Write the numbers with n", result: "$2n$ and $2n + 2$" },
      { step: "Expand and simplify", result: "$4n^2 + 4n = 4n(n + 1)$" },
      {
        step: "Factorise; a sentence",
        result: "$n(n + 1)$ is even, so $8 \\times$ a whole number",
      },
    ],
    answer: "A multiple of 8",
  },
  change: [
    { prompt: "$8n + 8$ is a multiple of…", answer: "8" },
    { prompt: "$6n + 12$?", changed: "6n.", answer: "6" },
    { prompt: "$12n + 8$?", changed: "HCF 4.", answer: "4" },
    { prompt: "$9n + 6$?", changed: "HCF 3.", answer: "3" },
    { prompt: "$10n + 5$?", changed: "HCF 5.", answer: "5" },
  ],
  unknown: [
    { prompt: "Any even number:", answer: "$2n$" },
    { prompt: "A proof must work for…", answer: "Every case" },
    {
      prompt: "Why $2a + 1$ and $2b + 1$, not $2n + 1$ twice?",
      answer: "Two different odd numbers",
    },
    {
      prompt: "Disprove: “$n^2 + n + 41$ is always prime.”",
      answer: "$n = 41$ gives $41 \\times 43$",
    },
  ],
  contexts: [
    {
      problem: "Prove that the sum of any two odd numbers is even.",
      steps: [
        { step: "$2a + 1 + 2b + 1$", result: "$2a + 2b + 2$" },
        { step: "Factorise", result: "$2(a + b + 1)$: even" },
      ],
      answer: "$2(a + b + 1)$",
    },
    {
      problem: "Prove $(n + 3)^2 - (n + 1)^2$ is a multiple of 4.",
      steps: [
        { step: "Expand", result: "$4n + 8$" },
        { step: "Factorise", result: "$4(n + 2)$" },
      ],
      answer: "$4(n + 2)$",
    },
  ],
  exit: [
    { prompt: "Any even number:", answer: "$2n$" },
    { prompt: "$4(n + 3)$ is a multiple of…", answer: "4" },
    {
      prompt: "Prove $(2n + 1)^2 - 1$ is a multiple of 4: the key line?",
      answer: "$4n^2 + 4n = 4n(n + 1)$",
    },
  ],
};

const threeBinomials: TeachPlan = {
  lesson: "gh-expressions/three-binomials",
  preflight: [
    {
      prompt: "Expand $(x + 1)(x + 2)$.",
      answer: "$x^2 + 3x + 2$",
      reteach: "Grid: $x^2$, $2x$, $x$, 2.",
    },
    {
      prompt: "Expand $x(x^2 + 3x + 2)$.",
      answer: "$x^3 + 3x^2 + 2x$",
      reteach: "Times each term by x.",
    },
    { prompt: "Collect $3x^2 + 3x^2$.", answer: "$6x^2$", reteach: "Like terms: add the numbers." },
  ],
  problem: {
    title: "The box",
    context: "A box is $(x + 1)$ by $(x + 2)$ by $(x + 3)$ cm.",
    find: "Its volume, without brackets.",
    steps: [
      { step: "Expand two brackets", result: "$x^2 + 3x + 2$" },
      { step: "Times each term by the third", result: "$x^3 + 3x^2 + 3x^2 + 9x + 2x + 6$" },
      { step: "Collect", result: "$x^3 + 6x^2 + 11x + 6$" },
    ],
    answer: "$x^3 + 6x^2 + 11x + 6$ cm³",
  },
  nonExample: {
    text: "$(x + 1)(x + 2)$",
    why: "Two brackets: a quadratic. No third step.",
  },
  hinge: {
    prompt: "$(x + 1)^2(x - 2)$: the constant term is…",
    options: [
      { text: "+2", means: "$1 \\times -2 = -2$." },
      { text: "−2", correct: true, means: "$1 \\times 1 \\times -2$." },
      { text: "−1", means: "Added." },
    ],
  },
  faded: [
    {
      problem: "The constant of $(x + 1)(x + 4)(x + 5)$.",
      steps: [
        { step: "Multiply the numbers", result: "$1 \\times 4 \\times 5$" },
        { step: "So", result: "20" },
      ],
      answer: "20",
    },
    {
      problem: "The $x^2$ coefficient of $(x + 1)(x + 3)(x + 5)$.",
      steps: [
        { step: "Add the numbers", result: "$1 + 3 + 5$" },
        { step: "So", result: "9" },
      ],
      answer: "9",
    },
    {
      problem: "Expand $(x + 1)^3$.",
      steps: [
        { step: "$(x + 1)^2$", result: "$x^2 + 2x + 1$" },
        { step: "× $(x + 1)$", result: "$x^3 + 2x^2 + x + x^2 + 2x + 1$" },
        { step: "Collect", result: "$x^3 + 3x^2 + 3x + 1$" },
      ],
      answer: "$x^3 + 3x^2 + 3x + 1$",
    },
  ],
  youDo: {
    problem: "Expand $(x + 2)(x - 1)(x + 3)$.",
    steps: [
      { step: "Expand two brackets", result: "$x^2 + x - 2$" },
      { step: "Times each by $(x + 3)$", result: "$x^3 + 3x^2 + x^2 + 3x - 2x - 6$" },
      { step: "Collect", result: "$x^3 + 4x^2 + x - 6$" },
    ],
    answer: "$x^3 + 4x^2 + x - 6$",
  },
  change: [
    { prompt: "x coefficient of $(x + 1)(x + 1)(x - 2)$?", answer: "−3" },
    { prompt: "$(x + 1)(x + 1)(x + 2)$?", changed: "+ 2.", answer: "5" },
    { prompt: "$(x + 1)(x + 2)(x + 3)$?", changed: "+ 3.", answer: "11" },
    { prompt: "$(x + 1)^3$?", changed: "Cube.", answer: "3" },
    { prompt: "$(x - 1)^3$?", changed: "Minus.", answer: "3" },
  ],
  unknown: [
    { prompt: "Three brackets: products before collecting?", answer: "8" },
    { prompt: "$x^3$ coefficient of $(2x + 1)(x + 1)(x + 1)$?", answer: "2" },
    { prompt: "Constant of $(x - 2)^3$?", answer: "−8" },
    { prompt: "Does the order of brackets matter?", answer: "No" },
  ],
  contexts: [
    {
      problem: "A cube of side $(x + 2)$. Its volume, expanded?",
      steps: [
        { step: "$(x + 2)^2(x + 2)$", result: "$(x^2 + 4x + 4)(x + 2)$" },
        { step: "Collect", result: "$x^3 + 6x^2 + 12x + 8$" },
      ],
      answer: "$x^3 + 6x^2 + 12x + 8$",
    },
    {
      problem: "A tank: x by $(x + 1)$ by $(x - 1)$. Its volume?",
      steps: [
        { step: "$(x + 1)(x - 1)$", result: "$x^2 - 1$" },
        { step: "× x", result: "$x^3 - x$" },
      ],
      answer: "$x^3 - x$",
    },
  ],
  exit: [
    { prompt: "Constant of $(x + 1)(x + 4)(x + 5)$", answer: "20" },
    { prompt: "$x^2$ coefficient of $(x + 1)(x + 3)(x + 5)$", answer: "9" },
    {
      prompt: "A crate is $x$ by $(x + 2)$ by $(x + 4)$. Its volume, expanded?",
      answer: "$x^3 + 6x^2 + 8x$",
    },
  ],
};

const factoriseAx2: TeachPlan = {
  lesson: "gh-expressions/factorise-ax2",
  preflight: [
    {
      prompt: "Factorise $x^2 + 5x + 6$.",
      answer: "$(x + 2)(x + 3)$",
      reteach: "Multiply to 6, add to 5: 2 and 3.",
    },
    {
      prompt: "Multiply to 6 and add to 7: the larger?",
      answer: "6",
      reteach: "1 and 6: product 6, sum 7.",
    },
    {
      prompt: "Factorise $x(2x + 1) + 3(2x + 1)$.",
      answer: "$(2x + 1)(x + 3)$",
      reteach: "Take out the common bracket.",
    },
  ],
  problem: {
    title: "The field",
    context: "A rectangular field has an area of $2x^2 + 7x + 3$ m².",
    find: "The lengths of its sides.",
    steps: [
      { step: "Multiply to ac, add to b", result: "6: 1 and 6" },
      { step: "Split the middle", result: "$2x^2 + x + 6x + 3$" },
      { step: "Factorise in pairs", result: "$(2x + 1)(x + 3)$" },
    ],
    answer: "$(2x + 1)$ m and $(x + 3)$ m",
  },
  nonExample: {
    text: "$x^2 + 7x + 12$",
    why: "a = 1: just find two numbers. No splitting.",
  },
  hinge: {
    prompt: "$3x^2 + 5x + 2$ factorises to…",
    options: [
      { text: "$(3x + 3)(x + 2)$", means: "Didn't factorise in pairs." },
      { text: "$(3x + 2)(x + 1)$", correct: true, means: "Expand to check." },
      { text: "$(3x + 1)(x + 2)$", means: "That gives 7x." },
    ],
  },
  faded: [
    {
      problem: "$2x^2 + 5x + 2$",
      steps: [
        { step: "ac = 4: 1 and 4", result: "$2x^2 + x + 4x + 2$" },
        { step: "Pairs", result: "$(2x + 1)(x + 2)$" },
      ],
      answer: "$(2x + 1)(x + 2)$",
    },
    {
      problem: "$3x^2 + 7x + 2$",
      steps: [
        { step: "ac = 6: 1 and 6", result: "$3x^2 + x + 6x + 2$" },
        { step: "Pairs", result: "$(3x + 1)(x + 2)$" },
      ],
      answer: "$(3x + 1)(x + 2)$",
    },
    {
      problem: "$2x^2 - x - 6$",
      steps: [
        { step: "ac = −12: −4 and 3", result: "$2x^2 - 4x + 3x - 6$" },
        { step: "Pairs", result: "$2x(x - 2) + 3(x - 2)$" },
        { step: "So", result: "$(2x + 3)(x - 2)$" },
      ],
      answer: "$(2x + 3)(x - 2)$",
    },
  ],
  youDo: {
    problem: "A poster's area is $6x^2 + 7x + 2$ cm². Its sides?",
    steps: [
      { step: "Multiply to ac, add to b", result: "12: 3 and 4" },
      { step: "Split the middle", result: "$6x^2 + 3x + 4x + 2$" },
      { step: "Factorise in pairs", result: "$(2x + 1)(3x + 2)$" },
    ],
    answer: "$(2x + 1)$ and $(3x + 2)$ cm",
  },
  change: [
    { prompt: "$3x^2 + 5x + 2$", answer: "$(3x + 2)(x + 1)$" },
    { prompt: "$3x^2 + 7x + 2$", changed: "7x.", answer: "$(3x + 1)(x + 2)$" },
    { prompt: "$3x^2 - 7x + 2$", changed: "Minus.", answer: "$(3x - 1)(x - 2)$" },
    { prompt: "$9x^2 - 4$", changed: "Squares.", answer: "$(3x - 2)(3x + 2)$" },
    { prompt: "$3x^2 + x - 2$", changed: "Minus 2.", answer: "$(3x - 2)(x + 1)$" },
  ],
  unknown: [
    { prompt: "For $ax^2 + bx + c$, the pair multiplies to…", answer: "$ac$" },
    { prompt: "$(2x + \\square)(x + 3) = 2x^2 + 7x + 3$", answer: "1" },
    { prompt: "Factorise $4x^2 - 25$.", answer: "$(2x - 5)(2x + 5)$" },
    { prompt: "Take out a common factor first: $4x^2 + 10x + 4$?", answer: "$2(2x + 1)(x + 2)$" },
  ],
  contexts: [
    {
      problem: "A tile's area is $2x^2 + 11x + 12$. Its sides?",
      steps: [
        { step: "ac = 24: 3 and 8", result: "$2x^2 + 3x + 8x + 12$" },
        { step: "Pairs", result: "$(2x + 3)(x + 4)$" },
      ],
      answer: "$(2x + 3)$ and $(x + 4)$",
    },
    {
      problem: "Solve $2x^2 + 7x + 3 = 0$.",
      steps: [
        { step: "Factorise", result: "$(2x + 1)(x + 3)$" },
        { step: "Each = 0", result: "$x = -\\frac12$ or $-3$" },
      ],
      answer: "$-\\frac12$ or $-3$",
    },
  ],
  exit: [
    { prompt: "$2x^2 + 5x + 2$", answer: "$(2x + 1)(x + 2)$" },
    { prompt: "For $ax^2 + bx + c$, the pair multiplies to…", answer: "$ac$" },
    {
      prompt: "A garden's area is $3x^2 + 10x + 8$. Its sides?",
      answer: "$(3x + 4)$ and $(x + 2)$",
    },
  ],
};

const algebraicFractions: TeachPlan = {
  lesson: "gh-expressions/algebraic-fractions",
  preflight: [
    {
      prompt: "Simplify $\\frac{12}{18}$.",
      answer: "$\\frac23$",
      reteach: "Divide top and bottom by 6.",
    },
    {
      prompt: "Factorise $x^2 - 9$.",
      answer: "$(x - 3)(x + 3)$",
      reteach: "Difference of two squares.",
    },
    {
      prompt: "Factorise $x^2 + 5x + 6$.",
      answer: "$(x + 2)(x + 3)$",
      reteach: "Multiply to 6, add to 5.",
    },
  ],
  problem: {
    title: "Lawn and patio",
    context: "A lawn is $x^2 - 9$ m². A patio is $x^2 + 5x + 6$ m².",
    find: "The lawn as a fraction of the patio, as simply as possible.",
    steps: [
      { step: "Factorise top and bottom", result: "$\\frac{(x - 3)(x + 3)}{(x + 2)(x + 3)}$" },
      { step: "Cancel shared brackets", result: "$(x + 3)$" },
      { step: "What's left", result: "$\\frac{x - 3}{x + 2}$" },
    ],
    answer: "$\\frac{x - 3}{x + 2}$",
  },
  nonExample: {
    text: "$\\frac{x + 3}{x + 5}$",
    why: "Nothing to factorise or cancel: the x's are in sums, not factors.",
  },
  hinge: {
    prompt: "$\\frac{x^2 - 4}{x - 2}$ simplifies to…",
    options: [
      { text: "$\\frac{x - 4}{-2}$", means: "Cancelled terms, not factors." },
      { text: "$x + 2$", correct: true, means: "$\\frac{(x - 2)(x + 2)}{x - 2}$." },
      { text: "$x - 2$", means: "Wrong sign." },
    ],
  },
  faded: [
    {
      problem: "$\\frac{3x + 9}{3}$",
      steps: [
        { step: "Factorise", result: "$\\frac{3(x + 3)}{3}$" },
        { step: "Cancel", result: "$x + 3$" },
      ],
      answer: "$x + 3$",
    },
    {
      problem: "$\\frac{x^2 - 1}{x + 1}$",
      steps: [
        { step: "Factorise", result: "$\\frac{(x - 1)(x + 1)}{x + 1}$" },
        { step: "Cancel", result: "$x - 1$" },
      ],
      answer: "$x - 1$",
    },
    {
      problem: "$\\frac{1}{x} + \\frac{1}{2x}$",
      steps: [
        { step: "Common denominator", result: "$2x$" },
        { step: "Rewrite", result: "$\\frac{2}{2x} + \\frac{1}{2x}$" },
        { step: "Add", result: "$\\frac{3}{2x}$" },
      ],
      answer: "$\\frac{3}{2x}$",
    },
  ],
  youDo: {
    problem: "Simplify $\\frac{x^2 + 4x}{x^2 - 16}$.",
    steps: [
      { step: "Factorise top and bottom", result: "$\\frac{x(x + 4)}{(x - 4)(x + 4)}$" },
      { step: "Cancel shared brackets", result: "$(x + 4)$" },
      { step: "What's left", result: "$\\frac{x}{x - 4}$" },
    ],
    answer: "$\\frac{x}{x - 4}$",
  },
  change: [
    { prompt: "$\\frac{x^2 - 4}{x - 2}$", answer: "$x + 2$" },
    { prompt: "$\\frac{x^2 - 4}{x^2 - 2x}$", changed: "x bottom.", answer: "$\\frac{x + 2}{x}$" },
    {
      prompt: "$\\frac{x^2 - 4}{x^2 + 4x + 4}$",
      changed: "Square below.",
      answer: "$\\frac{x - 2}{x + 2}$",
    },
    { prompt: "$\\frac{1}{x} + \\frac{1}{3x}$", changed: "Add.", answer: "$\\frac{4}{3x}$" },
    { prompt: "$\\frac{2}{x} - \\frac{1}{3x}$", changed: "Subtract.", answer: "$\\frac{5}{3x}$" },
  ],
  unknown: [
    {
      prompt: "Why can't you cancel x in $\\frac{x + 3}{x}$?",
      answer: "x is a term on top, not a factor",
    },
    { prompt: "$\\frac{\\square}{x + 1} = x - 1$", answer: "$x^2 - 1$" },
    { prompt: "$\\frac{2x}{x^2}$", answer: "$\\frac2x$" },
    { prompt: "$\\frac{x}{2} + \\frac{x}{3}$", answer: "$\\frac{5x}{6}$" },
  ],
  contexts: [
    {
      problem: "Speed: $\\frac{x^2 + 3x}{x}$ km/h. Simplify.",
      steps: [
        { step: "Factorise", result: "$\\frac{x(x + 3)}{x}$" },
        { step: "Cancel", result: "$x + 3$" },
      ],
      answer: "$(x + 3)$ km/h",
    },
    {
      problem: "Two jobs take $\\frac{1}{x}$ and $\\frac{1}{4x}$ of a day. Together?",
      steps: [
        { step: "Common denominator", result: "$\\frac{4}{4x} + \\frac{1}{4x}$" },
        { step: "Add", result: "$\\frac{5}{4x}$" },
      ],
      answer: "$\\frac{5}{4x}$ of a day",
    },
  ],
  exit: [
    { prompt: "$\\frac{3x + 9}{3}$", answer: "$x + 3$" },
    { prompt: "$\\frac{x^2 - 1}{x + 1}$", answer: "$x - 1$" },
    {
      prompt: "A rectangle has area $x^2 + 7x + 12$ and width $x + 3$. Its length?",
      answer: "$x + 4$",
    },
  ],
};

const surdExpressions: TeachPlan = {
  lesson: "gh-expressions/surd-expressions",
  preflight: [
    {
      prompt: "$\\sqrt{27}$ simplified?",
      answer: "$3\\sqrt3$",
      reteach: "27 = 9 × 3: $\\sqrt9 = 3$.",
    },
    {
      prompt: "$(4 + \\sqrt3)(4 - \\sqrt3)$",
      answer: "13",
      reteach: "Difference of squares: $16 - 3$.",
    },
    {
      prompt: "$\\sqrt3 \\times \\sqrt3$",
      answer: "3",
      reteach: "A root times itself gives the number back.",
    },
  ],
  problem: {
    title: "The tile",
    context: "A square tile has sides of $(2 + \\sqrt3)$ cm.",
    find: "Its exact area.",
    steps: [
      { step: "Expand", result: "$(2 + \\sqrt3)(2 + \\sqrt3)$" },
      { step: "Multiply out", result: "$4 + 2\\sqrt3 + 2\\sqrt3 + 3$" },
      { step: "Collect", result: "$7 + 4\\sqrt3$" },
    ],
    answer: "$7 + 4\\sqrt3$ cm²",
  },
  nonExample: {
    text: "Area ≈ 13.93 cm².",
    why: "A decimal is rounded: not exact.",
  },
  hinge: {
    prompt: "$(3 - \\sqrt2)^2$ is…",
    options: [
      { text: "$5\\sqrt2$", means: "Combined unlike terms." },
      { text: "$11 - 6\\sqrt2$", correct: true, means: "$9 - 6\\sqrt2 + 2$." },
      { text: "$9 - 2$", means: "Squared each part." },
    ],
  },
  faded: [
    {
      problem: "$\\sqrt8 + \\sqrt{32}$",
      steps: [
        { step: "Simplify", result: "$2\\sqrt2 + 4\\sqrt2$" },
        { step: "Collect", result: "$6\\sqrt2$" },
      ],
      answer: "$6\\sqrt2$",
    },
    {
      problem: "$(1 + \\sqrt2)^2$",
      steps: [
        { step: "Expand", result: "$1 + 2\\sqrt2 + 2$" },
        { step: "Collect", result: "$3 + 2\\sqrt2$" },
      ],
      answer: "$3 + 2\\sqrt2$",
    },
    {
      problem: "$\\frac{(4 + \\sqrt3)(4 - \\sqrt3)}{\\sqrt{13}}$",
      steps: [
        { step: "Top", result: "13" },
        { step: "Rationalise", result: "$\\frac{13\\sqrt{13}}{13}$" },
        { step: "So", result: "$\\sqrt{13}$" },
      ],
      answer: "$\\sqrt{13}$",
    },
  ],
  youDo: {
    problem: "Expand $(\\sqrt5 + 1)(\\sqrt5 + 3)$ as $a + b\\sqrt5$.",
    steps: [
      { step: "Expand", result: "$5 + 3\\sqrt5 + \\sqrt5 + 3$" },
      { step: "Collect numbers", result: "8" },
      { step: "Collect surds", result: "$8 + 4\\sqrt5$" },
    ],
    answer: "$8 + 4\\sqrt5$",
  },
  change: [
    { prompt: "$(3 - \\sqrt2)^2$", answer: "$11 - 6\\sqrt2$" },
    { prompt: "$(3 + \\sqrt2)^2$", changed: "Plus.", answer: "$11 + 6\\sqrt2$" },
    { prompt: "$(3 + \\sqrt2)(3 - \\sqrt2)$", changed: "Conjugates.", answer: "7" },
    { prompt: "$(\\sqrt5 + 1)(\\sqrt5 + 3)$", changed: "√5.", answer: "$8 + 4\\sqrt5$" },
    { prompt: "$(\\sqrt5 + 1)(\\sqrt5 - 1)$", changed: "Conjugates.", answer: "4" },
  ],
  unknown: [
    { prompt: "$\\frac{6}{\\sqrt2}$", answer: "$3\\sqrt2$" },
    { prompt: "$(a + \\sqrt3)^2 = 7 + 4\\sqrt3$. a?", answer: "2" },
    { prompt: "$\\sqrt{50} - \\sqrt{18}$", answer: "$2\\sqrt2$" },
    { prompt: "Can $11 - 6\\sqrt2$ be simplified?", answer: "No: unlike terms" },
  ],
  contexts: [
    {
      problem: "A right triangle has legs $\\sqrt3$ and $\\sqrt6$. Its hypotenuse?",
      steps: [
        { step: "$3 + 6$", result: "9" },
        { step: "Root", result: "3" },
      ],
      answer: "3",
    },
    {
      problem: "A rectangle is $(2 + \\sqrt5)$ by $\\sqrt5$. Its area?",
      steps: [
        { step: "Expand", result: "$2\\sqrt5 + 5$" },
        { step: "So", result: "$5 + 2\\sqrt5$" },
      ],
      answer: "$5 + 2\\sqrt5$",
    },
  ],
  exit: [
    { prompt: "$\\sqrt8 + \\sqrt{32}$", answer: "$6\\sqrt2$" },
    { prompt: "$(1 + \\sqrt2)^2$", answer: "$3 + 2\\sqrt2$" },
    { prompt: "A square has side $(3 + \\sqrt5)$. Its exact area?", answer: "$14 + 6\\sqrt5$" },
  ],
};

export const ghExpressionsPlans: TeachPlan[] = [
  identities,
  proof,
  threeBinomials,
  factoriseAx2,
  algebraicFractions,
  surdExpressions,
];
