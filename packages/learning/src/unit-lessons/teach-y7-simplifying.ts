// Teacher plans for Year 7, Simplifying and substituting: like terms, expanding a bracket,
// substituting, and formulae. See teach-plan.ts for the stages.
import type { TeachPlan } from "./teach-plan.ts";
import { ln, hcfOf, range, draw, term, VARS } from "./vary.ts";

const likeTerms: TeachPlan = {
  lesson: "y7-simplifying/like-terms",
  preflight: [
    {
      prompt: "3 apples and 4 more apples: how many apples?",
      answer: "7",
      reteach: "Same kind of thing, so just count them: 3 and 4 more make 7.",
    },
    {
      prompt: "Are 3 apples and 2 bananas the same as 5 apples?",
      answer: "No",
      reteach: "They are 5 pieces of fruit, but bananas aren't apples: keep them apart.",
    },
    {
      prompt: "What is $5 - 2 + 4$?",
      answer: "$7$",
      reteach: "+ and − left to right: $5 - 2 = 3$, then $3 + 4 = 7$.",
    },
  ],
  problem: {
    title: "A fruit order",
    context:
      "A shop orders 3 boxes of apples and 2 of bananas, then 4 more boxes of apples and 1 more of bananas. Write a for a box of apples and b for a box of bananas.",
    find: "The whole order, as simply as possible.",
    steps: [
      { step: "Write it all", result: "$3a + 2b + 4a + b$" },
      { step: "Find the like terms: add the a's", result: "$3a + 4a = 7a$" },
      { step: "Then the b's", result: "$2b + b = 3b$" },
      { step: "Unlike terms stay apart", result: "$7a + 3b$" },
    ],
    answer: "$7a + 3b$: 7 boxes of apples and 3 of bananas.",
  },
  nonExample: {
    text: "$3a + 2b$",
    why: "There are no like terms: a and b are different letters, so it can't be simplified.",
  },
  hinge: {
    prompt: "Simplify $5x + 3y - 2x$.",
    options: [
      { text: "$6xy$", means: "Collected unlike terms together." },
      { text: "$3x + 3y$", correct: true, means: "$5x - 2x = 3x$, and $3y$ stays apart." },
      { text: "$7x + 3y$", means: "Added the 2x instead of taking it away." },
      { text: "$6x$", means: "Treated $3y$ as $3x$." },
    ],
  },
  faded: [
    {
      problem: "Simplify $4m + 2m + 3n$.",
      steps: [
        { step: "Collect the m's", result: "$4m + 2m = 6m$" },
        { step: "Unlike terms stay apart", result: "$6m + 3n$" },
      ],
      answer: "$6m + 3n$",
    },
    {
      problem: "Simplify $7p - 3q - 2p + q$.",
      steps: [
        { step: "Collect the p's", result: "$7p - 2p = 5p$" },
        { step: "Collect the q's", result: "$-3q + q = -2q$" },
        { step: "Write them together", result: "$5p - 2q$" },
      ],
      answer: "$5p - 2q$",
    },
    {
      problem: "Simplify $2x^2 + 5x - x^2 + 3x$.",
      steps: [
        { step: "Collect the $x^2$ terms", result: "$2x^2 - x^2 = x^2$" },
        { step: "Collect the x terms", result: "$5x + 3x = 8x$" },
        { step: "Write them together", result: "$x^2 + 8x$" },
      ],
      answer: "$x^2 + 8x$",
    },
  ],
  youDo: {
    problem: "Simplify $6c + 2d - c + 4d$.",
    steps: [
      { step: "The c's", result: "$6c - c = 5c$" },
      { step: "The d's", result: "$2d + 4d = 6d$" },
      { step: "Unlike terms stay apart", result: "$5c + 6d$" },
    ],
    answer: "$5c + 6d$",
  },
  change: [
    {
      prompt: "Simplify $3a + 4a$.",
      answer: "$7a$",
      vary: (r) => {
        const [j, k, v] = [r.int(2, 12), r.int(2, 12), r.pick(VARS)];
        return { prompt: `Simplify $${j}${v} + ${k}${v}$.`, answer: `$${j + k}${v}$` };
      },
    },
    {
      prompt: "Simplify $3a - 4a$.",
      changed: "Take away.",
      answer: "$-a$",
      vary: (r) => {
        const j = r.int(2, 9);
        const k = r.int(j + 1, 12);
        const v = r.pick(VARS);
        return { prompt: `Simplify $${j}${v} - ${k}${v}$.`, answer: `$${term(j - k, v)}$` };
      },
    },
    {
      prompt: "Simplify $3a + 4b$.",
      changed: "Different letters.",
      answer: "$3a + 4b$: no like terms",
      vary: (r) => {
        const [j, k] = [r.int(2, 12), r.int(2, 12)];
        const [v, w] = draw(r, VARS, 2, (x, y) => x < y);
        const sign = r.pick(["+", "-"]);
        return {
          prompt: `Simplify $${j}${v} ${sign} ${k}${w}$.`,
          answer: `$${j}${v} ${sign} ${k}${w}$: no like terms`,
        };
      },
    },
    {
      prompt: "Simplify $3a + 4b + a$.",
      changed: "One more a.",
      answer: "$4a + 4b$",
      vary: (r) => {
        const [j, k, m] = [r.int(2, 9), r.int(2, 9), r.int(1, 5)];
        const [v, w] = draw(r, VARS, 2, (x, y) => x < y);
        return {
          prompt: `Simplify $${j}${v} + ${k}${w} + ${term(m, v)}$.`,
          answer: `$${j + m}${v} + ${k}${w}$`,
        };
      },
    },
    {
      prompt: "Simplify $3a^2 + 4a$.",
      changed: "One is squared.",
      answer: "$3a^2 + 4a$: not like terms",
      vary: (r) => {
        const [j, k, v] = [r.int(2, 9), r.int(2, 9), r.pick(VARS)];
        const sign = r.pick(["+", "-"]);
        return {
          prompt: `Simplify $${j}${v}^2 ${sign} ${k}${v}$.`,
          answer: `$${j}${v}^2 ${sign} ${k}${v}$: not like terms`,
        };
      },
    },
  ],
  unknown: [
    {
      prompt: "$5x + \\square = 8x$. What is in the box?",
      answer: "$3x$",
      vary: (r) => {
        const [j, k, v] = [r.int(2, 9), r.int(2, 9), r.pick(VARS)];
        return {
          prompt: `$${j}${v} + \\square = ${j + k}${v}$. What is in the box?`,
          answer: `$${k}${v}$`,
        };
      },
    },
    {
      prompt: "$\\square - 2y = 4y$. What is in the box?",
      answer: "$6y$",
      vary: (r) => {
        const [j, k, v] = [r.int(2, 9), r.int(2, 9), r.pick(VARS)];
        return {
          prompt: `$\\square - ${j}${v} = ${k}${v}$. What is in the box?`,
          answer: `$${j + k}${v}$`,
        };
      },
    },
    {
      prompt: "Write three terms that simplify to $6k$.",
      answer: "Such as $2k + 3k + k$",
      vary: (r) => {
        const [a, b, c] = [r.int(1, 6), r.int(1, 6), r.int(1, 6)];
        const v = r.pick(VARS);
        return {
          prompt: `Write three terms that simplify to $${a + b + c}${v}$.`,
          answer: `Such as $${term(a, v)} + ${term(b, v)} + ${term(c, v)}$`,
        };
      },
    },
    {
      prompt: "$4a + 3b + \\square = 4a + 7b$. What is in the box?",
      answer: "$4b$",
      vary: (r) => {
        const [j, k, m] = [r.int(2, 9), r.int(1, 9), r.int(2, 9)];
        const [v, w] = draw(r, VARS, 2, (x, y) => x < y);
        return {
          prompt: `$${j}${v} + ${term(k, w)} + \\square = ${j}${v} + ${k + m}${w}$. What is in the box?`,
          answer: `$${m}${w}$`,
        };
      },
    },
  ],
  contexts: [
    {
      problem: "A rectangle has sides of $3x$ cm and $2x$ cm. Write its perimeter simply.",
      steps: [
        { step: "Add all four sides", result: "$3x + 2x + 3x + 2x$" },
        { step: "Collect the x's", result: "$10x$" },
      ],
      answer: "$10x$ cm",
    },
    {
      problem: "Mo has p pounds. He earns 3p more, then spends p. Write how much he has now.",
      steps: [
        { step: "Write it all", result: "$p + 3p - p$" },
        { step: "Collect the p's", result: "$3p$" },
      ],
      answer: "$3p$ pounds",
    },
  ],
  exit: [
    { prompt: "Simplify $4a + 3b - a + 2b$.", answer: "$3a + 5b$" },
    { prompt: "$7m - \\square = 2m$. What is in the box?", answer: "$5m$" },
    { prompt: "A triangle has sides $2y$, $3y$ and $4y$. Write its perimeter.", answer: "$9y$" },
  ],
};

const expand: TeachPlan = {
  lesson: "y7-simplifying/expand",
  preflight: [
    { prompt: "What is $4 \\times 3$?", answer: "$12$", reteach: "Four lots of 3: 3, 6, 9, 12." },
    {
      prompt: "What is $3 \\times (10 + 2)$?",
      answer: "$36$",
      reteach: "Times each part: $3 \\times 10 = 30$ and $3 \\times 2 = 6$, so 36.",
    },
    {
      prompt: "What is $3 \\times 2y$?",
      answer: "$6y$",
      reteach: "Times the numbers, keep the letter: $3 \\times 2 = 6$, so $6y$.",
    },
  ],
  problem: {
    title: "Party bags",
    context: "Each of 4 party bags holds x sweets and 3 stickers.",
    find: "The total number of things, without brackets.",
    steps: [
      { step: "Write it with a bracket", result: "$4(x + 3)$" },
      { step: "Times the outside by the first term", result: "$4 \\times x = 4x$" },
      { step: "Times it by the next term, with its sign", result: "$4 \\times 3 = 12$" },
      { step: "Write the answers together", result: "$4x + 12$" },
    ],
    answer: "$4x + 12$: 4x sweets and 12 stickers.",
  },
  nonExample: {
    text: "$4 + (x + 3)$",
    why: "The 4 is added, not multiplied: there is nothing to times. It is just $x + 7$.",
  },
  hinge: {
    prompt: "Expand $3(2y - 5)$.",
    options: [
      { text: "$6y - 5$", means: "Timesed only the first term." },
      { text: "$6y - 15$", correct: true, means: "$3 \\times 2y$ and $3 \\times -5$." },
      { text: "$5y - 15$", means: "Added 3 to 2y." },
      { text: "$6y + 15$", means: "Lost the minus sign." },
    ],
  },
  faded: [
    {
      problem: "Expand $2(x + 5)$.",
      steps: [
        { step: "Times the first term", result: "$2 \\times x = 2x$" },
        { step: "Times the next term", result: "$2 \\times 5 = 10$" },
        { step: "Write them together", result: "$2x + 10$" },
      ],
      answer: "$2x + 10$",
    },
    {
      problem: "Expand $5(a - 3)$.",
      steps: [
        { step: "Times the first term", result: "$5 \\times a = 5a$" },
        { step: "Times the next term, with its sign", result: "$5 \\times -3 = -15$" },
        { step: "Write them together", result: "$5a - 15$" },
      ],
      answer: "$5a - 15$",
    },
    {
      problem: "Expand $4(3m + 2)$.",
      steps: [
        { step: "Times the first term", result: "$4 \\times 3m = 12m$" },
        { step: "Times the next term", result: "$4 \\times 2 = 8$" },
        { step: "Write them together", result: "$12m + 8$" },
      ],
      answer: "$12m + 8$",
    },
  ],
  youDo: {
    problem: "Expand $4(3k - 2)$.",
    steps: [
      { step: "Times the first term", result: "$4 \\times 3k = 12k$" },
      { step: "Times the next term, with its sign", result: "$4 \\times -2 = -8$" },
      { step: "Write them together", result: "$12k - 8$" },
    ],
    answer: "$12k - 8$",
  },
  change: [
    {
      prompt: "Expand $3(x + 2)$.",
      answer: "$3x + 6$",
      vary: (r) => {
        const [k, c, v] = [r.int(2, 9), r.int(1, 9), r.pick(VARS)];
        return { prompt: `Expand $${k}(${v} + ${c})$.`, answer: `$${k}${v} + ${k * c}$` };
      },
    },
    {
      prompt: "Expand $3(x - 2)$.",
      changed: "A minus inside.",
      answer: "$3x - 6$",
      vary: (r) => {
        const [k, c, v] = [r.int(2, 9), r.int(1, 9), r.pick(VARS)];
        return { prompt: `Expand $${k}(${v} - ${c})$.`, answer: `$${k}${v} - ${k * c}$` };
      },
    },
    {
      prompt: "Expand $3(2x - 2)$.",
      changed: "A number with the x.",
      answer: "$6x - 6$",
      vary: (r) => {
        const [k, j, c, v] = [r.int(2, 9), r.int(2, 6), r.int(1, 9), r.pick(VARS)];
        return { prompt: `Expand $${k}(${j}${v} - ${c})$.`, answer: `$${k * j}${v} - ${k * c}$` };
      },
    },
    {
      prompt: "Expand $x(x - 2)$.",
      changed: "A letter outside.",
      answer: "$x^2 - 2x$",
      vary: (r) => {
        const [c, v] = [r.int(1, 12), r.pick(VARS)];
        const sign = r.pick(["+", "-"]);
        return { prompt: `Expand $${v}(${v} ${sign} ${c})$.`, answer: `$${v}^2 ${sign} ${c}${v}$` };
      },
    },
    {
      prompt: "Expand $-3(x - 2)$.",
      changed: "A negative outside.",
      answer: "$-3x + 6$",
      vary: (r) => {
        const [k, c, v] = [r.int(2, 9), r.int(1, 9), r.pick(VARS)];
        return { prompt: `Expand $-${k}(${v} - ${c})$.`, answer: `$-${k}${v} + ${k * c}$` };
      },
    },
  ],
  unknown: [
    {
      prompt: "$\\square(x + 4) = 2x + 8$. What is in the box?",
      answer: "$2$",
      vary: (r) => {
        const [k, c, v] = [r.int(2, 9), r.int(1, 9), r.pick(VARS)];
        return {
          prompt: `$\\square(${v} + ${c}) = ${k}${v} + ${k * c}$. What is in the box?`,
          answer: `$${k}$`,
        };
      },
    },
    {
      prompt: "$5(\\square + 1) = 10y + 5$. What is in the box?",
      answer: "$2y$",
      vary: (r) => {
        const [k, j, c, v] = [r.int(2, 9), r.int(2, 5), r.int(1, 9), r.pick(VARS)];
        return {
          prompt: `$${k}(\\square + ${c}) = ${k * j}${v} + ${k * c}$. What is in the box?`,
          answer: `$${j}${v}$`,
        };
      },
    },
    {
      prompt: "$3(x - \\square) = 3x - 12$. What is in the box?",
      answer: "$4$",
      vary: (r) => {
        const [k, c, v] = [r.int(2, 9), r.int(2, 9), r.pick(VARS)];
        return {
          prompt: `$${k}(${v} - \\square) = ${k}${v} - ${k * c}$. What is in the box?`,
          answer: `$${c}$`,
        };
      },
    },
    {
      prompt: "Write $6x + 9$ with a bracket.",
      answer: "$3(2x + 3)$",
      vary: (r) => {
        const h = r.int(2, 6);
        const [a, b] = draw(r, range(2, 7), 2, (x, y) => hcfOf(x, y) === 1);
        const v = r.pick(VARS);
        return {
          prompt: `Write $${h * a}${v} + ${h * b}$ with a bracket.`,
          answer: `$${h}(${a}${v} + ${b})$`,
        };
      },
    },
  ],
  contexts: [
    {
      problem: "A rectangle is 5 cm wide and $(x + 4)$ cm long. Write its area without brackets.",
      steps: [
        { step: "Area is width times length", result: "$5(x + 4)$" },
        { step: "Times each term", result: "$5x + 20$" },
      ],
      answer: "$5x + 20$ cm²",
    },
    {
      problem:
        "6 friends each pay £y for a ticket, less a £2 discount. Write the total without brackets.",
      steps: [
        { step: "One friend pays", result: "$(y - 2)$" },
        { step: "Times each term by 6", result: "$6y - 12$" },
      ],
      answer: "$6y - 12$ pounds",
    },
  ],
  exit: [
    { prompt: "Expand $3(2y - 4)$.", answer: "$6y - 12$" },
    { prompt: "$\\square(a + 3) = 7a + 21$. What is in the box?", answer: "$7$" },
    {
      prompt: "A box holds n pens and 2 rubbers. Write what 5 boxes hold, without brackets.",
      answer: "$5n + 10$",
    },
  ],
};

const substitute: TeachPlan = {
  lesson: "y7-simplifying/substitute",
  preflight: [
    {
      prompt: "What is $5 \\times 12$?",
      answer: "$60$",
      reteach: "$5 \\times 10 = 50$ and $5 \\times 2 = 10$: 60.",
    },
    {
      prompt: "What is $3 + 4 \\times 2$?",
      answer: "$11$",
      reteach: "× before +: $4 \\times 2 = 8$, then $3 + 8$.",
    },
    {
      prompt: "What is $5 \\times (-2)$?",
      answer: "$-10$",
      reteach: "Different signs give a negative: $5 \\times 2 = 10$, so $-10$.",
    },
  ],
  problem: {
    title: "A phone bill",
    context:
      "A phone bill is $5m + 2t$ pence, where m is the minutes and t the texts. Lucy uses 12 minutes and sends 30 texts.",
    find: "Lucy's bill.",
    steps: [
      {
        step: "Write it out, with numbers for the letters",
        result: "$5 \\times 12 + 2 \\times 30$",
      },
      { step: "× first", result: "$60 + 60$" },
      { step: "Then +", result: "$120$" },
    ],
    answer: "120p, which is £1.20.",
  },
  nonExample: {
    text: "Simplify $5m + 2m$.",
    why: "No values are given: you collect terms, $7m$, instead of putting in numbers.",
  },
  hinge: {
    prompt: "If $a = 4$, what is $3a$?",
    options: [
      { text: "$34$", means: "Wrote the 4 next to the 3 instead of timesing." },
      { text: "$12$", correct: true, means: "$3a$ means $3 \\times 4$." },
      { text: "$7$", means: "Added: $3 + 4$." },
    ],
  },
  faded: [
    {
      problem: "If $x = 5$, work out $2x + 3$.",
      steps: [
        { step: "Write it out, with a ×", result: "$2 \\times 5 + 3$" },
        { step: "Work it out in order", result: "$10 + 3 = 13$" },
      ],
      answer: "$13$",
    },
    {
      problem: "If $y = -3$, work out $4y + 10$.",
      steps: [
        { step: "Write it out, with brackets round a negative", result: "$4 \\times (-3) + 10$" },
        { step: "Work it out in order", result: "$-12 + 10 = -2$" },
      ],
      answer: "$-2$",
    },
    {
      problem: "If $a = 3$ and $b = 2$, work out $a^2 + 5b$.",
      steps: [
        { step: "Write it out", result: "$3^2 + 5 \\times 2$" },
        { step: "Work it out in order", result: "$9 + 10 = 19$" },
      ],
      answer: "$19$",
    },
  ],
  youDo: {
    problem: "If $p = 5$ and $q = -3$, work out $2p + 4q$.",
    steps: [
      {
        step: "Write it out, with brackets round a negative",
        result: "$2 \\times 5 + 4 \\times (-3)$",
      },
      { step: "× first", result: "$10 + (-12)$" },
      { step: "Then +", result: "$-2$" },
    ],
    answer: "$-2$",
  },
  change: [
    {
      prompt: "If $n = 4$, what is $3n$?",
      answer: "$12$",
      vary: (r) => {
        const [k, n, v] = [r.int(2, 12), r.int(2, 12), r.pick(VARS)];
        return { prompt: `If $${v} = ${n}$, what is $${k}${v}$?`, answer: `$${k * n}$` };
      },
    },
    {
      prompt: "If $n = 4$, what is $3n + 2$?",
      changed: "Add 2.",
      answer: "$14$",
      vary: (r) => {
        const [k, n, c, v] = [r.int(2, 9), r.int(2, 9), r.int(1, 12), r.pick(VARS)];
        return { prompt: `If $${v} = ${n}$, what is $${k}${v} + ${c}$?`, answer: `$${k * n + c}$` };
      },
    },
    {
      prompt: "If $n = 4$, what is $3(n + 2)$?",
      changed: "Brackets.",
      answer: "$18$",
      vary: (r) => {
        const [k, n, c, v] = [r.int(2, 9), r.int(2, 9), r.int(1, 9), r.pick(VARS)];
        return {
          prompt: `If $${v} = ${n}$, what is $${k}(${v} + ${c})$?`,
          answer: `$${k * (n + c)}$`,
        };
      },
    },
    {
      prompt: "If $n = -4$, what is $3n + 2$?",
      changed: "A negative value.",
      answer: "$-10$",
      vary: (r) => {
        const [k, n, c, v] = [r.int(2, 9), r.int(1, 9), r.int(1, 12), r.pick(VARS)];
        return {
          prompt: `If $${v} = -${n}$, what is $${k}${v} + ${c}$?`,
          answer: `$${ln(c - k * n)}$`,
        };
      },
    },
    {
      prompt: "If $n = 4$, what is $3n^2$?",
      changed: "Squared.",
      answer: "$48$",
      vary: (r) => {
        const [k, n, v] = [r.int(2, 6), r.int(2, 9), r.pick(VARS)];
        return { prompt: `If $${v} = ${n}$, what is $${k}${v}^2$?`, answer: `$${k * n * n}$` };
      },
    },
  ],
  unknown: [
    {
      prompt: "$2x + 1 = 9$. What is x?",
      answer: "$4$",
      vary: (r) => {
        const [k, n, c, v] = [r.int(2, 9), r.int(1, 12), r.int(1, 12), r.pick(VARS)];
        return { prompt: `$${k}${v} + ${c} = ${k * n + c}$. What is ${v}?`, answer: `$${n}$` };
      },
    },
    {
      prompt: "If $a = 3$, $a + \\square = 10$. What is in the box?",
      answer: "$7$",
      vary: (r) => {
        const [n, t, v] = [r.int(2, 12), r.int(13, 30), r.pick(VARS)];
        return {
          prompt: `If $${v} = ${n}$, $${v} + \\square = ${t}$. What is in the box?`,
          answer: `$${t - n}$`,
        };
      },
    },
    {
      prompt: "Find a value of k that makes $5k$ bigger than 30.",
      answer: "Any above 6, such as 7",
      vary: (r) => {
        const [j, m, v] = [r.int(2, 9), r.int(2, 12), r.pick(VARS)];
        return {
          prompt: `Find a value of ${v} that makes $${j}${v}$ bigger than ${j * m}.`,
          answer: `Any above ${m}, such as ${m + 1}`,
        };
      },
    },
    {
      prompt: "If $x = 2$, which is bigger: $x^2$ or $2x$?",
      answer: "Neither: both are 4",
      vary: (r) => {
        const [n, k, v] = [r.int(1, 9), r.int(2, 9), r.pick(VARS)];
        const [sq, times] = [n * n, k * n];
        const answer =
          sq === times
            ? `Neither: both are ${sq}`
            : sq > times
              ? `$${v}^2$: ${sq} is more than ${times}`
              : `$${k}${v}$: ${times} is more than ${sq}`;
        return { prompt: `If $${v} = ${n}$, which is bigger: $${v}^2$ or $${k}${v}$?`, answer };
      },
    },
  ],
  contexts: [
    {
      problem: "A taxi costs $3 + 2m$ pounds for m miles. What does a 7-mile ride cost?",
      steps: [
        { step: "Write it out, with a ×", result: "$3 + 2 \\times 7$" },
        { step: "Work it out in order", result: "$3 + 14 = 17$" },
      ],
      answer: "£17",
    },
    {
      problem:
        "The temperature at the top of a hill is $t - 2h$ °C, where t is the temperature below and h is the height in hundreds of metres. Find it when $t = 8$ and $h = 5$.",
      steps: [
        { step: "Write it out, with a ×", result: "$8 - 2 \\times 5$" },
        { step: "Work it out in order", result: "$8 - 10 = -2$" },
      ],
      answer: "−2 °C",
    },
  ],
  exit: [
    { prompt: "If $a = 3$ and $b = -2$, work out $4a + 5b$.", answer: "$2$" },
    { prompt: "$3x - 2 = 13$. What is x?", answer: "$5$" },
    {
      prompt: "A hire bike costs $5 + 4h$ pounds for h hours. What do 3 hours cost?",
      answer: "£17",
    },
  ],
};

const formulae: TeachPlan = {
  lesson: "y7-simplifying/formulae",
  preflight: [
    {
      prompt: "What is $45 \\div 3$?",
      answer: "$15$",
      reteach: "How many 3s in 45? $3 \\times 15 = 45$.",
    },
    {
      prompt: "If $a = 4$, what is $2a + 1$?",
      answer: "$9$",
      reteach: "$2a$ means $2 \\times 4 = 8$, then add 1.",
    },
    {
      prompt: "A rectangle is 6 cm by 4 cm. What is its area?",
      answer: "24 cm²",
      reteach: "Area of a rectangle is length times width: $6 \\times 4 = 24$.",
    },
  ],
  problem: {
    title: "How fast?",
    context:
      "A cyclist rides 45 km in 3 hours. Speed is found with the formula $s = \\frac{d}{t}$.",
    find: "The cyclist's average speed.",
    steps: [
      { step: "Write the formula", result: "$s = \\frac{d}{t}$" },
      { step: "Put in the values you know", result: "$s = \\frac{45}{3}$" },
      { step: "Work it out, with units", result: "$s = 15$ km/h" },
    ],
    answer: "15 km/h",
  },
  nonExample: {
    text: "$2x + 3 = 11$",
    why: "That is an equation, true for one value of x. A formula links quantities and works for any values.",
  },
  hinge: {
    prompt: "$P = 2l + 2w$. Find P when $l = 5$ and $w = 3$.",
    options: [
      { text: "$16$", correct: true, means: "$10 + 6$." },
      { text: "$10$", means: "Worked out $2l$ only, and forgot the $2w$." },
      { text: "$30$", means: "Timesed l and w and doubled: $2 \\times 5 \\times 3$." },
      { text: "$8$", means: "Added l and w only." },
    ],
  },
  faded: [
    {
      problem: "$A = lw$. Find A when $l = 8$ and $w = 5$.",
      steps: [
        { step: "Put in the values", result: "$A = 8 \\times 5$" },
        { step: "Work it out, with units", result: "$A = 40$" },
      ],
      answer: "$40$",
    },
    {
      problem: "$v = u + at$. Find v when $u = 10$, $a = 2$ and $t = 4$.",
      steps: [
        { step: "Put in the values", result: "$v = 10 + 2 \\times 4$" },
        { step: "Work it out in order", result: "$v = 18$" },
      ],
      answer: "$18$",
    },
    {
      problem: "$C = \\frac{5(F - 32)}{9}$. Find C when $F = 50$.",
      steps: [
        { step: "Put in the value", result: "$C = \\frac{5(50 - 32)}{9}$" },
        { step: "Work it out in order", result: "$\\frac{5 \\times 18}{9} = 10$" },
      ],
      answer: "$10$",
    },
  ],
  youDo: {
    problem: "$F = ma$. Find F when $m = 6$ and $a = 4$.",
    steps: [
      { step: "Put in the values", result: "$F = 6 \\times 4$" },
      { step: "Work it out", result: "$F = 24$" },
    ],
    answer: "$24$",
  },
  change: [
    {
      prompt: "$A = lw$. Find A when $l = 4$ and $w = 3$.",
      answer: "$12$",
      vary: (r) => {
        const [l, w] = [r.int(2, 12), r.int(2, 12)];
        return { prompt: `$A = lw$. Find A when $l = ${l}$ and $w = ${w}$.`, answer: `$${l * w}$` };
      },
    },
    {
      prompt: "$A = lw$. Find A when $l = 8$ and $w = 3$.",
      changed: "The length doubles.",
      answer: "$24$",
      vary: (r) => {
        const [l, w] = [r.int(2, 12), r.int(2, 12)];
        return { prompt: `$A = lw$. Find A when $l = ${l}$ and $w = ${w}$.`, answer: `$${l * w}$` };
      },
    },
    {
      prompt: "$A = lw$. Find A when $l = 8$ and $w = 6$.",
      changed: "The width doubles too.",
      answer: "$48$",
      vary: (r) => {
        const [l, w] = [r.int(2, 12), r.int(2, 12)];
        return { prompt: `$A = lw$. Find A when $l = ${l}$ and $w = ${w}$.`, answer: `$${l * w}$` };
      },
    },
    {
      prompt: "$P = 2l + 2w$. Find P when $l = 8$ and $w = 6$.",
      changed: "Perimeter, not area.",
      answer: "$28$",
      vary: (r) => {
        const [l, w] = [r.int(2, 15), r.int(2, 15)];
        return {
          prompt: `$P = 2l + 2w$. Find P when $l = ${l}$ and $w = ${w}$.`,
          answer: `$${2 * l + 2 * w}$`,
        };
      },
    },
    {
      prompt: "$A = lw$. Find w when $A = 48$ and $l = 8$.",
      changed: "Now find the width.",
      answer: "$6$",
      vary: (r) => {
        const [l, w] = [r.int(2, 12), r.int(2, 12)];
        return { prompt: `$A = lw$. Find w when $A = ${l * w}$ and $l = ${l}$.`, answer: `$${w}$` };
      },
    },
  ],
  unknown: [
    {
      prompt: "$s = \\frac{d}{t}$. Find s when $d = 120$ and $t = 4$.",
      answer: "$30$",
      vary: (r) => {
        const [s, t] = [r.int(2, 12) * 5, r.int(2, 6)];
        return {
          prompt: `$s = \\frac{d}{t}$. Find s when $d = ${s * t}$ and $t = ${t}$.`,
          answer: `$${s}$`,
        };
      },
    },
    {
      prompt: "$s = \\frac{d}{t}$. Find d when $s = 30$ and $t = 2$.",
      answer: "$60$",
      vary: (r) => {
        const [s, t] = [r.int(2, 12) * 5, r.int(2, 6)];
        return {
          prompt: `$s = \\frac{d}{t}$. Find d when $s = ${s}$ and $t = ${t}$.`,
          answer: `$${s * t}$`,
        };
      },
    },
    {
      prompt: "$s = \\frac{d}{t}$. Find t when $s = 30$ and $d = 90$.",
      answer: "$3$",
      vary: (r) => {
        const [s, t] = [r.int(2, 12) * 5, r.int(2, 6)];
        return {
          prompt: `$s = \\frac{d}{t}$. Find t when $s = ${s}$ and $d = ${s * t}$.`,
          answer: `$${t}$`,
        };
      },
    },
    {
      prompt: "$A = lw$. A is 36 and l is 9. What is w?",
      answer: "$4$",
      vary: (r) => {
        const [l, w] = [r.int(2, 12), r.int(2, 12)];
        return { prompt: `$A = lw$. A is ${l * w} and l is ${l}. What is w?`, answer: `$${w}$` };
      },
    },
  ],
  contexts: [
    {
      problem:
        "The cost of a party is $C = 50 + 8n$ pounds for n guests. Find the cost for 20 guests.",
      steps: [
        { step: "Put in the value", result: "$C = 50 + 8 \\times 20$" },
        { step: "Work it out in order, with units", result: "$C = 210$" },
      ],
      answer: "£210",
    },
    {
      problem: "To cook a chicken: $T = 20m + 20$ minutes for m kg. How long for a 2 kg chicken?",
      steps: [
        { step: "Put in the value", result: "$T = 20 \\times 2 + 20$" },
        { step: "Work it out in order, with units", result: "$T = 60$" },
      ],
      answer: "60 minutes",
    },
  ],
  exit: [
    { prompt: "$F = ma$. Find F when $m = 5$ and $a = 3$.", answer: "$15$" },
    { prompt: "$s = \\frac{d}{t}$. Find d when $s = 20$ and $t = 3$.", answer: "$60$" },
    {
      prompt: "A plumber charges $C = 40 + 25h$ pounds for h hours. What do 2 hours cost?",
      answer: "£90",
    },
  ],
};

export const y7SimplifyingPlans: TeachPlan[] = [likeTerms, expand, substitute, formulae];
