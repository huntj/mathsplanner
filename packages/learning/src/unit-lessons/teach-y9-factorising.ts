// Teacher plans for Year 9, Factorising and proof: factorising quadratics, with negatives, and
// proving with algebra. See teach-plan.ts for the stages.
import type { TeachPlan } from "./teach-plan.ts";
import { tn, hcfOf, range, draw, factors, list, poly, WORDS } from "./vary.ts";

const positive: TeachPlan = {
  lesson: "y9-factorising/positive",
  preflight: [
    {
      prompt: "Expand $(x + 2)(x + 3)$.",
      answer: "$x^2 + 5x + 6$",
      reteach: "Four boxes: $x^2$, $3x$, $2x$, 6; collect the x terms.",
    },
    {
      prompt: "Two numbers multiply to 10 and add to 7. What are they?",
      answer: "2 and 5",
      reteach: "List the pairs for 10: 1 and 10, 2 and 5. Which adds to 7?",
    },
    {
      prompt: "List the factor pairs of 18.",
      answer: "1 and 18, 2 and 9, 3 and 6",
      reteach: "Work up from 1: 1 × 18, 2 × 9, 3 × 6.",
    },
  ],
  problem: {
    title: "The missing sides",
    context: "A rectangular garden has an area of $x^2 + 9x + 20$ m².",
    find: "How long its sides are.",
    steps: [
      { step: "List the pairs that multiply to 20", result: "1 and 20, 2 and 10, 4 and 5" },
      { step: "Pick the pair that adds to 9", result: "4 and 5" },
      { step: "Write the brackets, and expand to check", result: "$(x + 4)(x + 5)$ ✓" },
    ],
    answer: "$(x + 4)$ m and $(x + 5)$ m",
  },
  nonExample: {
    text: "$x^2 + 9x$",
    why: "No number on its own: just take out the common x, $x(x + 9)$. No pair needed.",
  },
  hinge: {
    prompt: "Factorise $x^2 + 9x + 14$.",
    options: [
      { text: "$(x + 2)(x + 9)$", means: "Put the sum, 9, in a bracket." },
      { text: "$(x + 1)(x + 14)$", means: "Multiplies to 14 but adds to 15." },
      { text: "$(x + 2)(x + 7)$", correct: true, means: "2 × 7 = 14 and 2 + 7 = 9." },
    ],
  },
  faded: [
    {
      problem: "Factorise $x^2 + 7x + 10$.",
      steps: [
        { step: "The pair", result: "2 and 5" },
        { step: "The brackets", result: "$(x + 2)(x + 5)$" },
      ],
      answer: "$(x + 2)(x + 5)$",
    },
    {
      problem: "Factorise $x^2 + 11x + 30$.",
      steps: [
        { step: "The pair", result: "5 and 6" },
        { step: "The brackets", result: "$(x + 5)(x + 6)$" },
      ],
      answer: "$(x + 5)(x + 6)$",
    },
    {
      problem: "Factorise $x^2 + 13x + 12$.",
      steps: [
        { step: "Pairs for 12", result: "1, 12; 2, 6; 3, 4" },
        { step: "Adds to 13", result: "1 and 12" },
        { step: "The brackets", result: "$(x + 1)(x + 12)$" },
      ],
      answer: "$(x + 1)(x + 12)$",
    },
  ],
  youDo: {
    problem: "Factorise $x^2 + 8x + 15$.",
    steps: [
      { step: "List the pairs that multiply to 15", result: "1 and 15, 3 and 5" },
      { step: "Pick the pair that adds to 8", result: "3 and 5" },
      { step: "Write the brackets, and check", result: "$(x + 3)(x + 5)$" },
    ],
    answer: "$(x + 3)(x + 5)$",
  },
  change: [
    {
      prompt: "Factorise $x^2 + 11x + 18$.",
      answer: "$(x + 2)(x + 9)$",
      vary: (r) => {
        const [p, q] = draw(r, range(1, 12), 2, (a, b) => a < b);
        return {
          prompt: `Factorise $${poly([1, "x^2"], [p + q, "x"], [p * q, ""])}$.`,
          answer: `$(x + ${p})(x + ${q})$`,
        };
      },
    },
    {
      prompt: "Factorise $x^2 + 19x + 18$.",
      changed: "A bigger sum.",
      answer: "$(x + 1)(x + 18)$",
      vary: (r) => {
        const q = r.int(2, 20);
        return {
          prompt: `Factorise $${poly([1, "x^2"], [1 + q, "x"], [q, ""])}$.`,
          answer: `$(x + 1)(x + ${q})$`,
        };
      },
    },
    {
      prompt: "Factorise $x^2 + 9x + 18$.",
      changed: "A smaller sum.",
      answer: "$(x + 3)(x + 6)$",
      vary: (r) => {
        const [p, q] = draw(r, range(2, 12), 2, (a, b) => a < b);
        return {
          prompt: `Factorise $${poly([1, "x^2"], [p + q, "x"], [p * q, ""])}$.`,
          answer: `$(x + ${p})(x + ${q})$`,
        };
      },
    },
    {
      prompt: "Factorise $x^2 + 6x + 9$.",
      changed: "A square.",
      answer: "$(x + 3)^2$",
      vary: (r) => {
        const p = r.int(1, 12);
        return {
          prompt: `Factorise $${poly([1, "x^2"], [2 * p, "x"], [p * p, ""])}$.`,
          answer: `$(x + ${p})^2$`,
        };
      },
    },
    {
      prompt: "Factorise $x^2 + 10x$.",
      changed: "No number on its own.",
      answer: "$x(x + 10)$",
      vary: (r) => {
        const p = r.int(2, 20);
        return { prompt: `Factorise $x^2 + ${p}x$.`, answer: `$x(x + ${p})$` };
      },
    },
  ],
  unknown: [
    {
      prompt: "$x^2 + bx + 12 = (x + 3)(x + 4)$. Find b.",
      answer: "7",
      vary: (r) => {
        const [p, q] = draw(r, range(1, 12), 2, (a, b) => a < b);
        return {
          prompt: `$x^2 + bx + ${p * q} = (x + ${p})(x + ${q})$. Find b.`,
          answer: `${p + q}`,
        };
      },
    },
    {
      prompt: "$x^2 + 8x + c = (x + 2)(x + 6)$. Find c.",
      answer: "12",
      vary: (r) => {
        const [p, q] = draw(r, range(1, 12), 2, (a, b) => a < b);
        return {
          prompt: `$x^2 + ${p + q}x + c = (x + ${p})(x + ${q})$. Find c.`,
          answer: `${p * q}`,
        };
      },
    },
    {
      prompt: "$x^2 + 10x + 21 = (x + 3)(x + \\square)$. Find □.",
      answer: "7",
      vary: (r) => {
        const [p, q] = draw(r, range(1, 12), 2);
        return {
          prompt: `$${poly([1, "x^2"], [p + q, "x"], [p * q, ""])} = (x + ${p})(x + \\square)$. Find □.`,
          answer: `${q}`,
        };
      },
    },
    {
      prompt: "Give a b so that $x^2 + bx + 16$ factorises.",
      answer: "Such as 8, 10 or 17",
      vary: (r) => {
        const c = r.pick([12, 18, 20, 24, 30, 36, 40]);
        const sums = factors(c)
          .filter((f) => f * f <= c)
          .map((f) => f + c / f)
          .sort((a, b) => a - b);
        return {
          prompt: `Give a b so that $x^2 + bx + ${c}$ factorises.`,
          answer: `Such as ${list(sums.slice(0, 3))}`,
        };
      },
    },
  ],
  contexts: [
    {
      problem: "A rug has area $x^2 + 7x + 12$ m². Find its sides.",
      steps: [
        { step: "The pair", result: "3 and 4" },
        { step: "The brackets", result: "$(x + 3)(x + 4)$" },
      ],
      answer: "$(x + 3)$ m by $(x + 4)$ m",
    },
    {
      problem: "A photo is $x^2 + 5x + 6$ cm². If x = 4, how big is it, side by side?",
      steps: [
        { step: "Factorise", result: "$(x + 2)(x + 3)$" },
        { step: "Put in x = 4", result: "6 cm by 7 cm" },
      ],
      answer: "6 cm by 7 cm (42 cm²)",
    },
  ],
  exit: [
    { prompt: "Factorise $x^2 + 5x + 4$.", answer: "$(x + 1)(x + 4)$" },
    { prompt: "$x^2 + bx + 20 = (x + 4)(x + 5)$. Find b.", answer: "9" },
    {
      prompt: "A field has area $x^2 + 12x + 35$ m². Its sides?",
      answer: "$(x + 5)$ and $(x + 7)$ m",
    },
  ],
};

const negatives: TeachPlan = {
  lesson: "y9-factorising/negatives",
  preflight: [
    {
      prompt: "What is $-4 \\times 3$?",
      answer: "$-12$",
      reteach: "Different signs multiply to a negative.",
    },
    { prompt: "What is $-4 + 3$?", answer: "$-1$", reteach: "Start at −4, go up 3." },
    {
      prompt: "What is $-2 \\times -4$?",
      answer: "$8$",
      reteach: "Two negatives multiply to a positive.",
    },
  ],
  problem: {
    title: "A cropped photo",
    context: "A cropped photo has an area of $x^2 - 2x - 15$ cm².",
    find: "How long its sides are.",
    steps: [
      { step: "c is negative: different signs", result: "one +, one −" },
      { step: "Multiply to −15, add to −2", result: "−5 and 3" },
      { step: "Write the brackets; expand to check", result: "$(x - 5)(x + 3)$ ✓" },
    ],
    answer: "$(x - 5)$ cm and $(x + 3)$ cm",
  },
  nonExample: {
    text: "$x^2 - 15$",
    why: "15 isn't a square, so it isn't a difference of two squares, and there's no x term to match. It doesn't factorise neatly.",
  },
  hinge: {
    prompt: "Factorise $x^2 - 6x + 8$.",
    options: [
      { text: "$(x + 2)(x + 4)$", means: "Forgot the sum is −6: both are negative." },
      { text: "$(x - 2)(x + 4)$", means: "Multiplies to −8." },
      { text: "$(x - 2)(x - 4)$", correct: true, means: "−2 × −4 = 8 and −2 + −4 = −6." },
    ],
  },
  faded: [
    {
      problem: "Factorise $x^2 - x - 12$.",
      steps: [
        { step: "The pair: × −12, + −1", result: "−4 and 3" },
        { step: "The brackets", result: "$(x - 4)(x + 3)$" },
      ],
      answer: "$(x - 4)(x + 3)$",
    },
    {
      problem: "Factorise $x^2 - 5x + 6$.",
      steps: [
        { step: "The pair: × 6, + −5", result: "−2 and −3" },
        { step: "The brackets", result: "$(x - 2)(x - 3)$" },
      ],
      answer: "$(x - 2)(x - 3)$",
    },
    {
      problem: "Factorise $x^2 + x - 6$.",
      steps: [
        { step: "Signs: c negative", result: "different signs" },
        { step: "× −6, + 1", result: "3 and −2" },
        { step: "The brackets", result: "$(x + 3)(x - 2)$" },
      ],
      answer: "$(x + 3)(x - 2)$",
    },
  ],
  youDo: {
    problem: "Factorise $x^2 - 3x - 10$.",
    steps: [
      { step: "c negative: different signs", result: "one +, one −" },
      { step: "Multiply to −10, add to −3", result: "−5 and 2" },
      { step: "Write the brackets; check", result: "$(x - 5)(x + 2)$" },
    ],
    answer: "$(x - 5)(x + 2)$",
  },
  change: [
    {
      prompt: "Factorise $x^2 + 6x + 8$.",
      answer: "$(x + 2)(x + 4)$",
      vary: (r) => {
        const [p, q] = draw(r, range(1, 9), 2, (a, b) => a < b);
        return {
          prompt: `Factorise $${poly([1, "x^2"], [p + q, "x"], [p * q, ""])}$.`,
          answer: `$(x + ${p})(x + ${q})$`,
        };
      },
    },
    {
      prompt: "Factorise $x^2 - 6x + 8$.",
      changed: "b negative.",
      answer: "$(x - 2)(x - 4)$",
      vary: (r) => {
        const [p, q] = draw(r, range(1, 9), 2, (a, b) => a < b);
        return {
          prompt: `Factorise $${poly([1, "x^2"], [-(p + q), "x"], [p * q, ""])}$.`,
          answer: `$(x - ${p})(x - ${q})$`,
        };
      },
    },
    {
      prompt: "Factorise $x^2 + 2x - 8$.",
      changed: "c negative.",
      answer: "$(x + 4)(x - 2)$",
      vary: (r) => {
        const [q, p] = draw(r, range(1, 9), 2, (a, b) => a < b);
        return {
          prompt: `Factorise $${poly([1, "x^2"], [p - q, "x"], [-p * q, ""])}$.`,
          answer: `$(x + ${p})(x - ${q})$`,
        };
      },
    },
    {
      prompt: "Factorise $x^2 - 2x - 8$.",
      changed: "Both negative.",
      answer: "$(x - 4)(x + 2)$",
      vary: (r) => {
        const [q, p] = draw(r, range(1, 9), 2, (a, b) => a < b);
        return {
          prompt: `Factorise $${poly([1, "x^2"], [q - p, "x"], [-p * q, ""])}$.`,
          answer: `$(x - ${p})(x + ${q})$`,
        };
      },
    },
    {
      prompt: "Factorise $x^2 - 9$.",
      changed: "No x term.",
      answer: "$(x + 3)(x - 3)$",
      vary: (r) => {
        const p = r.int(1, 12);
        return { prompt: `Factorise $x^2 - ${p * p}$.`, answer: `$(x + ${p})(x - ${p})$` };
      },
    },
  ],
  unknown: [
    {
      prompt: "$x^2 + bx - 12 = (x - 6)(x + 2)$. Find b.",
      answer: "−4",
      vary: (r) => {
        const [q, p] = draw(r, range(1, 9), 2, (a, b) => a < b);
        return {
          prompt: `$x^2 + bx - ${p * q} = (x - ${p})(x + ${q})$. Find b.`,
          answer: tn(q - p),
        };
      },
    },
    {
      prompt: "$x^2 - 7x + c = (x - 3)(x - 4)$. Find c.",
      answer: "12",
      vary: (r) => {
        const [p, q] = draw(r, range(1, 9), 2, (a, b) => a < b);
        return {
          prompt: `$${poly([1, "x^2"], [-(p + q), "x"])} + c = (x - ${p})(x - ${q})$. Find c.`,
          answer: `${p * q}`,
        };
      },
    },
    {
      prompt: "$x^2 - x - 20 = (x - 5)(x + \\square)$. Find □.",
      answer: "4",
      vary: (r) => {
        const [q, p] = draw(r, range(1, 9), 2, (a, b) => a < b);
        return {
          prompt: `$${poly([1, "x^2"], [q - p, "x"], [-p * q, ""])} = (x - ${p})(x + \\square)$. Find □.`,
          answer: `${q}`,
        };
      },
    },
    {
      prompt: "c is positive and b is negative. The signs in the brackets?",
      answer: "Both minus",
      vary: (r) => {
        const [c, b, answer] = r.pick([
          ["positive", "negative", "Both minus"],
          ["positive", "positive", "Both plus"],
          ["negative", "positive", "One plus, one minus"],
          ["negative", "negative", "One plus, one minus"],
        ] as const);
        return { prompt: `c is ${c} and b is ${b}. The signs in the brackets?`, answer };
      },
    },
  ],
  contexts: [
    {
      problem: "A frame has area $x^2 - 4x - 21$ cm². Its sides?",
      steps: [
        { step: "× −21, + −4", result: "−7 and 3" },
        { step: "The brackets", result: "$(x - 7)(x + 3)$" },
      ],
      answer: "$(x - 7)$ and $(x + 3)$ cm",
    },
    {
      problem: "A cropped poster: $x^2 - 8x + 15$ cm². If x = 10, its sides?",
      steps: [
        { step: "Factorise", result: "$(x - 3)(x - 5)$" },
        { step: "Put in x = 10", result: "7 cm by 5 cm" },
      ],
      answer: "7 cm by 5 cm",
    },
  ],
  exit: [
    { prompt: "Factorise $x^2 - 5x + 6$.", answer: "$(x - 2)(x - 3)$" },
    { prompt: "$x^2 + bx - 15 = (x + 5)(x - 3)$. Find b.", answer: "2" },
    {
      prompt: "A cropped tile has area $x^2 - x - 6$ cm². Its sides?",
      answer: "$(x - 3)$ and $(x + 2)$ cm",
    },
  ],
};

const proof: TeachPlan = {
  lesson: "y9-factorising/proof",
  preflight: [
    {
      prompt: "Simplify $n + n + n$.",
      answer: "$3n$",
      reteach: "Three lots of n: n + n + n is 3n.",
    },
    { prompt: "Expand $2(n + 3)$.", answer: "$2n + 6$", reteach: "Multiply both terms by 2." },
    {
      prompt: "Factorise $3n + 6$.",
      answer: "$3(n + 2)$",
      reteach: "3 goes into both terms: take it outside.",
    },
  ],
  problem: {
    title: "A mind-reading trick",
    context: "Think of a number. Add 3, then double it. Take away 6, then halve it.",
    find: "Why you always get your number back.",
    steps: [
      { step: "Write the number in algebra", result: "n" },
      { step: "Add 3, double", result: "$2(n + 3) = 2n + 6$" },
      { step: "Take 6, halve", result: "$2n$, then $n$" },
    ],
    answer: "It always gives n: proved for every number at once",
  },
  nonExample: {
    text: "Trying the trick with 5, 8 and 20.",
    why: "Three examples don't prove it works for every number. The algebra does.",
  },
  hinge: {
    prompt: "Three whole numbers in a row are written as…",
    options: [
      { text: "$n$, $2n$, $3n$", means: "Those are multiples of n, not next numbers." },
      { text: "$n$, $n + 1$, $n + 2$", correct: true, means: "One more each time." },
      { text: "$1$, $2$, $3$", means: "Just one example." },
    ],
  },
  faded: [
    {
      problem: "Prove three whole numbers in a row add to a multiple of 3.",
      steps: [
        { step: "Write and simplify", result: "$n + (n + 1) + (n + 2) = 3n + 3$" },
        { step: "Show the form", result: "$3(n + 1)$" },
      ],
      answer: "$3(n + 1)$: a multiple of 3",
    },
    {
      problem: "Prove two odd numbers add to an even number.",
      steps: [
        { step: "Write and simplify", result: "$(2a + 1) + (2b + 1) = 2a + 2b + 2$" },
        { step: "Show the form", result: "$2(a + b + 1)$" },
      ],
      answer: "$2(a + b + 1)$: even",
    },
    {
      problem: "Prove an even number plus an odd number is odd.",
      steps: [
        { step: "Write them", result: "$2a$ and $2b + 1$" },
        { step: "Simplify", result: "$2a + 2b + 1$" },
        { step: "Show the form", result: "$2(a + b) + 1$" },
      ],
      answer: "$2(a + b) + 1$: odd",
    },
  ],
  youDo: {
    problem: "Prove the sum of two even numbers is even.",
    steps: [
      { step: "Write the numbers in algebra", result: "$2a$ and $2b$" },
      { step: "Simplify", result: "$2a + 2b$" },
      { step: "Show the form", result: "$2(a + b)$: even" },
    ],
    answer: "$2(a + b)$",
  },
  change: [
    {
      prompt: "$4n + 8$ is a multiple of 4 because it equals…",
      answer: "$4(n + 2)$",
      vary: (r) => {
        const [k, m] = [r.int(2, 9), r.int(1, 9)];
        return {
          prompt: `$${k}n + ${k * m}$ is a multiple of ${k} because it equals…`,
          answer: `$${k}(n + ${m})$`,
        };
      },
    },
    {
      prompt: "$6n + 9$ is a multiple of 3 because it equals…",
      changed: "A different factor.",
      answer: "$3(2n + 3)$",
      vary: (r) => {
        const k = r.int(2, 5);
        const [a, b] = draw(r, range(2, 7), 2, (x, y) => hcfOf(x, y) === 1);
        return {
          prompt: `$${k * a}n + ${k * b}$ is a multiple of ${k} because it equals…`,
          answer: `$${k}(${a}n + ${b})$`,
        };
      },
    },
    {
      prompt: "$2n + 2$ is always even because it equals…",
      changed: "Even.",
      answer: "$2(n + 1)$",
      vary: (r) => {
        const m = r.int(1, 12);
        return {
          prompt: `$2n + ${2 * m}$ is always even because it equals…`,
          answer: `$2(n + ${m})$`,
        };
      },
    },
    {
      prompt: "$2n + 3$ is always odd because it equals…",
      changed: "Odd.",
      answer: "$2(n + 1) + 1$",
      vary: (r) => {
        const m = r.int(1, 12);
        return {
          prompt: `$2n + ${2 * m + 1}$ is always odd because it equals…`,
          answer: `$2(n + ${m}) + 1$`,
        };
      },
    },
    {
      prompt: "$5n + 10$ is a multiple of 5 because it equals…",
      changed: "Fives.",
      answer: "$5(n + 2)$",
      vary: (r) => {
        const [k, m] = [r.int(2, 9), r.int(1, 9)];
        return {
          prompt: `$${k}n + ${k * m}$ is a multiple of ${k} because it equals…`,
          answer: `$${k}(n + ${m})$`,
        };
      },
    },
  ],
  unknown: [
    { prompt: "Which is any odd number: $2n$ or $2n + 1$?", answer: "$2n + 1$" },
    {
      prompt: "Prove $(n + 1)^2 - n^2$ is always odd.",
      answer: "It's $2n + 1$",
      vary: (r) => {
        const a = r.pick([1, 3, 5, 7, 9]);
        return {
          prompt: `Prove $(n + ${a})^2 - n^2$ is always odd.`,
          answer: `It's $${poly([2 * a, "n"], [a * a, ""])}$`,
        };
      },
    },
    {
      prompt: "Is 'n² + n is always even' true? Show why.",
      answer: "Yes: $n(n + 1)$, one of them even",
    },
    {
      prompt: "Write four numbers in a row in algebra.",
      answer: "$n$, $n + 1$, $n + 2$, $n + 3$",
      vary: (r) => {
        const k = r.int(2, 6);
        const terms = range(0, k - 1).map((i) => (i === 0 ? "$n$" : `$n + ${i}$`));
        return {
          prompt: `Write ${(WORDS[k] ?? "").toLowerCase()} numbers in a row in algebra.`,
          answer: terms.join(", "),
        };
      },
    },
  ],
  contexts: [
    {
      problem: "A card trick: think of n, times 4, add 8, divide by 4, take 2. Prove you get n.",
      steps: [
        { step: "Times 4, add 8", result: "$4n + 8$" },
        { step: "Divide by 4, take 2", result: "$n + 2 - 2 = n$" },
      ],
      answer: "Always n",
    },
    {
      problem:
        "Buy 3 items in a row of prices £n, £(n + 1), £(n + 2). Prove the total can split into 3 equal payments.",
      steps: [
        { step: "Total", result: "$3n + 3$" },
        { step: "Form", result: "$3(n + 1)$: each pays £(n + 1)" },
      ],
      answer: "Each pays £(n + 1)",
    },
  ],
  exit: [
    { prompt: "Which is any odd number?", answer: "$2n + 1$" },
    { prompt: "$3n + 6$ is a multiple of 3 because it equals…", answer: "$3(n + 2)$" },
    {
      prompt: "Think of n, add 5, double, take 10, halve. Prove you get n.",
      answer: "$\\frac{2(n + 5) - 10}{2} = n$",
    },
  ],
};

export const y9FactorisingPlans: TeachPlan[] = [positive, negatives, proof];
