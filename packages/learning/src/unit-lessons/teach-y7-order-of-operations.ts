// Teacher plans for Year 7, Order of operations: brackets, powers and roots, reciprocals, and using
// a calculator well. See teach-plan.ts for the stages.
import type { TeachPlan } from "./teach-plan.ts";
import { ln, dec, fr, hcfOf, range, reject, draw } from "./vary.ts";

const brackets: TeachPlan = {
  lesson: "y7-order-of-operations/brackets",
  preflight: [
    {
      prompt: "What is $3 \\times 4$?",
      answer: "$12$",
      reteach: "Three lots of 4: 4, 8, 12. Use the times tables square.",
    },
    {
      prompt: "What is $5 + 12$?",
      answer: "$17$",
      reteach: "Count on from 12: 13, 14, 15, 16, 17.",
    },
    {
      prompt: "What is $12 \\div 4$?",
      answer: "$3$",
      reteach: "How many 4s make 12? $3 \\times 4 = 12$, so 3.",
    },
  ],
  problem: {
    title: "At the stationer's",
    context:
      "A ruler costs £2 and pens cost £4 each. Ana buys a ruler and three pens. Tom works it out as $2 + 3 \\times 4 = 20$.",
    find: "What Ana really pays, and what Tom did wrong.",
    steps: [
      { step: "Brackets first", result: "there are none" },
      { step: "Then × and ÷", result: "$3 \\times 4 = 12$" },
      { step: "Then + and −", result: "$2 + 12 = 14$" },
    ],
    answer: "£14. Tom added first, as if it were $(2 + 3) \\times 4$.",
  },
  nonExample: {
    text: "$4 + 9$, or $6 \\times 5$",
    why: "Only one operation: there is no order to decide.",
  },
  hinge: {
    prompt: "Work out $10 - 2 \\times 3 + 1$.",
    options: [
      { text: "$25$", means: "Worked left to right: $(10 - 2) \\times 3 + 1$." },
      { text: "$3$", means: "Did + before −: $10 - (6 + 1)$." },
      { text: "$5$", correct: true, means: "× first: $10 - 6 + 1$, then left to right." },
    ],
  },
  faded: [
    {
      problem: "Work out $7 + 3 \\times 5$.",
      steps: [
        { step: "× first", result: "$3 \\times 5 = 15$" },
        { step: "Then +", result: "$7 + 15 = 22$" },
      ],
      answer: "$22$",
    },
    {
      problem: "Work out $(8 - 2) \\times 4$.",
      steps: [
        { step: "Brackets first", result: "$8 - 2 = 6$" },
        { step: "Then ×", result: "$6 \\times 4 = 24$" },
      ],
      answer: "$24$",
    },
    {
      problem: "Work out $18 \\div 3 + 2 \\times 4$.",
      steps: [
        { step: "× and ÷ first", result: "$18 \\div 3 = 6$ and $2 \\times 4 = 8$" },
        { step: "Then +", result: "$6 + 8 = 14$" },
      ],
      answer: "$14$",
    },
  ],
  youDo: {
    problem: "Work out $30 - 4 \\times 5 + 3$.",
    steps: [
      { step: "× first", result: "$4 \\times 5 = 20$" },
      { step: "Write what's left", result: "$30 - 20 + 3$" },
      { step: "+ and −, left to right", result: "$10 + 3 = 13$" },
    ],
    answer: "$13$",
  },
  change: [
    {
      prompt: "Work out $2 + 3 \\times 4$.",
      answer: "$14$",
      vary: (r) => {
        const [a, b, c] = [r.int(2, 12), r.int(2, 9), r.int(2, 9)];
        return { prompt: `Work out $${a} + ${b} \\times ${c}$.`, answer: `$${a + b * c}$` };
      },
    },
    {
      prompt: "Work out $(2 + 3) \\times 4$.",
      changed: "Brackets round the +.",
      answer: "$20$",
      vary: (r) => {
        const [a, b, c] = [r.int(2, 12), r.int(2, 9), r.int(2, 9)];
        return { prompt: `Work out $(${a} + ${b}) \\times ${c}$.`, answer: `$${(a + b) * c}$` };
      },
    },
    {
      prompt: "Work out $2 \\times 3 + 4$.",
      changed: "The × moves to the front.",
      answer: "$10$",
      vary: (r) => {
        const [a, b, c] = [r.int(2, 9), r.int(2, 9), r.int(2, 12)];
        return { prompt: `Work out $${a} \\times ${b} + ${c}$.`, answer: `$${a * b + c}$` };
      },
    },
    {
      prompt: "Work out $2 \\times (3 + 4)$.",
      changed: "Brackets again.",
      answer: "$14$",
      vary: (r) => {
        const [a, b, c] = [r.int(2, 9), r.int(2, 9), r.int(2, 9)];
        return { prompt: `Work out $${a} \\times (${b} + ${c})$.`, answer: `$${a * (b + c)}$` };
      },
    },
    {
      prompt: "Work out $2 + 3 - 4$.",
      changed: "Only + and −.",
      answer: "$1$",
      vary: (r) => {
        const [a, b] = [r.int(2, 12), r.int(2, 12)];
        const c = r.int(2, a + b - 1);
        return { prompt: `Work out $${a} + ${b} - ${c}$.`, answer: `$${a + b - c}$` };
      },
    },
  ],
  unknown: [
    {
      prompt: "$5 + \\square \\times 2 = 17$. What is in the box?",
      answer: "$6$",
      vary: (r) => {
        const [a, x, c] = [r.int(2, 12), r.int(2, 9), r.int(2, 9)];
        return {
          prompt: `$${a} + \\square \\times ${c} = ${a + x * c}$. What is in the box?`,
          answer: `$${x}$`,
        };
      },
    },
    {
      prompt: "$(\\square + 3) \\times 4 = 28$. What is in the box?",
      answer: "$4$",
      vary: (r) => {
        const [x, a, c] = [r.int(1, 9), r.int(2, 9), r.int(2, 9)];
        return {
          prompt: `$(\\square + ${a}) \\times ${c} = ${(x + a) * c}$. What is in the box?`,
          answer: `$${x}$`,
        };
      },
    },
    {
      prompt: "Put brackets in $3 + 5 \\times 2$ to make 16.",
      answer: "$(3 + 5) \\times 2$",
      vary: (r) => {
        const [a, b, c] = [r.int(2, 9), r.int(2, 9), r.int(2, 6)];
        return {
          prompt: `Put brackets in $${a} + ${b} \\times ${c}$ to make ${(a + b) * c}.`,
          answer: `$(${a} + ${b}) \\times ${c}$`,
        };
      },
    },
    {
      prompt: "Put + and × in $4 \\; \\square \\; 3 \\; \\square \\; 2$ to make 10.",
      answer: "$4 + 3 \\times 2$",
      vary: (r) => {
        const [a, b, c] = [r.int(2, 9), r.int(2, 9), r.int(2, 9)];
        if (a * b + c === a + b * c) reject();
        return {
          prompt: `Put + and × in $${a} \\; \\square \\; ${b} \\; \\square \\; ${c}$ to make ${a + b * c}.`,
          answer: `$${a} + ${b} \\times ${c}$`,
        };
      },
    },
  ],
  contexts: [
    {
      problem: "Cinema tickets: 2 adults at £9 and 3 children at £6. What is the total?",
      steps: [
        { step: "× first", result: "$2 \\times 9 = 18$ and $3 \\times 6 = 18$" },
        { step: "Then +", result: "$18 + 18 = 36$" },
      ],
      answer: "£36",
    },
    {
      problem: "Zoe has £20. She buys 4 drinks at £1.50 each. How much does she have left?",
      steps: [
        { step: "× first", result: "$4 \\times 1.50 = 6$" },
        { step: "Then −", result: "$20 - 6 = 14$" },
      ],
      answer: "£14",
    },
  ],
  exit: [
    { prompt: "Work out $4 + 5 \\times 3$.", answer: "$19$" },
    { prompt: "$(\\square - 3) \\times 2 = 12$. What is in the box?", answer: "$9$" },
    { prompt: "A pizza costs £8 and 3 sides cost £2 each. What is the total?", answer: "£14" },
  ],
};

const powers: TeachPlan = {
  lesson: "y7-order-of-operations/powers",
  preflight: [
    {
      prompt: "What is $5^2$?",
      answer: "$25$",
      reteach: "Squared means times by itself: $5 \\times 5 = 25$, not $5 \\times 2$.",
    },
    {
      prompt: "What is $\\sqrt{49}$?",
      answer: "$7$",
      reteach: "Which number times itself makes 49? $7 \\times 7 = 49$.",
    },
    {
      prompt: "Work out $2 + 3 \\times 4$.",
      answer: "$14$",
      reteach: "× comes before +: $3 \\times 4 = 12$, then $2 + 12$.",
    },
  ],
  problem: {
    title: "A square patio",
    context:
      "A square patio is 3 m by 3 m. A square flower bed, 2 m by 2 m, is cut out of it. Ella works out $(3 - 2)^2 = 1$ m².",
    find: "The area of patio that is left.",
    steps: [
      { step: "Powers before take away", result: "$3^2 = 9$ and $2^2 = 4$" },
      { step: "Then −", result: "$9 - 4 = 5$" },
    ],
    answer: "5 m². Ella took away before squaring.",
  },
  nonExample: {
    text: "$(3 - 2)^2$",
    why: "Brackets come before powers here: $3 - 2 = 1$ first, then $1^2 = 1$.",
  },
  hinge: {
    prompt: "Work out $2 \\times 3^2$.",
    options: [
      { text: "$36$", means: "Timesed first, then squared: $6^2$." },
      { text: "$12$", means: "Thinks $3^2$ means $3 \\times 2$." },
      { text: "$18$", correct: true, means: "Power first: $3^2 = 9$, then $2 \\times 9$." },
    ],
  },
  faded: [
    {
      problem: "Work out $1 + 4^2$.",
      steps: [
        { step: "Powers first", result: "$4^2 = 16$" },
        { step: "Then +", result: "$1 + 16 = 17$" },
      ],
      answer: "$17$",
    },
    {
      problem: "Work out $3 \\times 2^3$.",
      steps: [
        { step: "Powers first", result: "$2^3 = 8$" },
        { step: "Then ×", result: "$3 \\times 8 = 24$" },
      ],
      answer: "$24$",
    },
    {
      problem: "Work out $(5 - 1)^2 \\div 2$.",
      steps: [
        { step: "Brackets first", result: "$5 - 1 = 4$" },
        { step: "Then powers", result: "$4^2 = 16$" },
        { step: "Then ÷", result: "$16 \\div 2 = 8$" },
      ],
      answer: "$8$",
    },
  ],
  youDo: {
    problem: "Work out $5 + 3 \\times 4^2$.",
    steps: [
      { step: "Powers first", result: "$4^2 = 16$" },
      { step: "Then ×", result: "$3 \\times 16 = 48$" },
      { step: "Then +", result: "$5 + 48 = 53$" },
    ],
    answer: "$53$",
  },
  change: [
    {
      prompt: "Work out $3^2 + 2^2$.",
      answer: "$13$",
      vary: (r) => {
        const [a, c] = [r.int(2, 9), r.int(2, 9)];
        return { prompt: `Work out $${a}^2 + ${c}^2$.`, answer: `$${a * a + c * c}$` };
      },
    },
    {
      prompt: "Work out $3^2 - 2^2$.",
      changed: "Take away.",
      answer: "$5$",
      vary: (r) => {
        const [c, a] = draw(r, range(2, 10), 2, (x, y) => x < y);
        return { prompt: `Work out $${a}^2 - ${c}^2$.`, answer: `$${a * a - c * c}$` };
      },
    },
    {
      prompt: "Work out $(3 - 2)^2$.",
      changed: "Brackets round the −.",
      answer: "$1$",
      vary: (r) => {
        const [c, a] = draw(r, range(1, 12), 2, (x, y) => x < y);
        return { prompt: `Work out $(${a} - ${c})^2$.`, answer: `$${(a - c) ** 2}$` };
      },
    },
    {
      prompt: "Work out $4 \\times 3^2$.",
      changed: "A × in front.",
      answer: "$36$",
      vary: (r) => {
        const [k, a] = [r.int(2, 6), r.int(2, 6)];
        return { prompt: `Work out $${k} \\times ${a}^2$.`, answer: `$${k * a * a}$` };
      },
    },
    {
      prompt: "Work out $(4 \\times 3)^2$.",
      changed: "Brackets round the ×.",
      answer: "$144$",
      vary: (r) => {
        const [k, a] = [r.int(2, 6), r.int(2, 5)];
        return { prompt: `Work out $(${k} \\times ${a})^2$.`, answer: `$${(k * a) ** 2}$` };
      },
    },
  ],
  unknown: [
    {
      prompt: "$\\square^2 + 1 = 26$. What is in the box?",
      answer: "$5$",
      vary: (r) => {
        const [x, c] = [r.int(2, 12), r.int(1, 20)];
        return {
          prompt: `$\\square^2 + ${c} = ${x * x + c}$. What is in the box?`,
          answer: `$${x}$`,
        };
      },
    },
    {
      prompt: "$2 \\times \\square^2 = 50$. What is in the box?",
      answer: "$5$",
      vary: (r) => {
        const [k, x] = [r.int(2, 5), r.int(2, 10)];
        return {
          prompt: `$${k} \\times \\square^2 = ${k * x * x}$. What is in the box?`,
          answer: `$${x}$`,
        };
      },
    },
    {
      prompt: "$\\sqrt{\\square} + 3 = 7$. What is in the box?",
      answer: "$16$",
      vary: (r) => {
        const [x, c] = [r.int(2, 12), r.int(1, 9)];
        return {
          prompt: `$\\sqrt{\\square} + ${c} = ${x + c}$. What is in the box?`,
          answer: `$${x * x}$`,
        };
      },
    },
    {
      prompt: "$10 - \\square^2 = 1$. What is in the box?",
      answer: "$3$",
      vary: (r) => {
        const x = r.int(2, 9);
        const c = r.int(1, 15);
        return {
          prompt: `$${x * x + c} - \\square^2 = ${c}$. What is in the box?`,
          answer: `$${x}$`,
        };
      },
    },
  ],
  contexts: [
    {
      problem:
        "A square lawn is 6 m wide. Grass seed costs £2 for each m². What does it cost to seed it?",
      steps: [
        { step: "Powers first", result: "$6^2 = 36$" },
        { step: "Then ×", result: "$2 \\times 36 = 72$" },
      ],
      answer: "£72",
    },
    {
      problem: "Two square tiles have sides 4 cm and 3 cm. What is their total area?",
      steps: [
        { step: "Powers first", result: "$4^2 = 16$ and $3^2 = 9$" },
        { step: "Then +", result: "$16 + 9 = 25$" },
      ],
      answer: "25 cm²",
    },
  ],
  exit: [
    { prompt: "Work out $3 + 4^2$.", answer: "$19$" },
    { prompt: "$\\square^2 - 4 = 21$. What is in the box?", answer: "$5$" },
    {
      prompt: "A square rug 3 m wide lies on a floor of 25 m². How much floor is uncovered?",
      answer: "16 m²",
    },
  ],
};

const reciprocals: TeachPlan = {
  lesson: "y7-order-of-operations/reciprocals",
  preflight: [
    {
      prompt: "What is $\\frac12$ of 10?",
      answer: "$5$",
      reteach: "Half of means divide by 2: $10 \\div 2 = 5$.",
    },
    {
      prompt: "What is $10 \\div 2$?",
      answer: "$5$",
      reteach: "Share 10 into 2 equal groups: 5 in each.",
    },
    {
      prompt: "What is $\\frac23 \\times 3$?",
      answer: "$2$",
      reteach: "Three lots of 2 thirds is 6 thirds, which is 2.",
    },
  ],
  problem: {
    title: "Ribbon pieces",
    context: "A 6 m ribbon is cut into pieces $\\frac25$ m long.",
    find: "How many pieces there are.",
    steps: [
      {
        step: "For a fraction, turn it upside down",
        result: "the reciprocal of $\\frac25$ is $\\frac52$",
      },
      {
        step: "To divide, times by the reciprocal",
        result: "$6 \\times \\frac52 = \\frac{30}{2}$",
      },
      { step: "Simplify", result: "$15$" },
    ],
    answer: "15 pieces.",
  },
  nonExample: {
    text: "Is −5 the reciprocal of 5?",
    why: "No. A number times its reciprocal makes 1, but $5 \\times -5 = -25$. The reciprocal is $\\frac15$.",
  },
  hinge: {
    prompt: "What is $4 \\div \\frac12$?",
    options: [
      { text: "$2$", means: "Halved 4: divided by 2 instead of by a half." },
      { text: "$8$", correct: true, means: "Times by the reciprocal: $4 \\times 2 = 8$." },
      { text: "$\\frac18$", means: "Turned the 4 upside down instead of the $\\frac12$." },
    ],
  },
  faded: [
    {
      problem: "Work out $3 \\div \\frac14$.",
      steps: [
        { step: "The reciprocal of $\\frac14$", result: "$4$" },
        { step: "Times by the reciprocal", result: "$3 \\times 4 = 12$" },
      ],
      answer: "$12$",
    },
    {
      problem: "Work out $\\frac23 \\div \\frac12$.",
      steps: [
        { step: "The reciprocal of $\\frac12$", result: "$2$" },
        { step: "Times by the reciprocal", result: "$\\frac23 \\times 2 = \\frac43$" },
        { step: "As a mixed number", result: "$1\\frac13$" },
      ],
      answer: "$1\\frac13$",
    },
    {
      problem: "Work out $5 \\div \\frac56$.",
      steps: [
        { step: "The reciprocal of $\\frac56$", result: "$\\frac65$" },
        { step: "Times by the reciprocal", result: "$5 \\times \\frac65 = \\frac{30}{5}$" },
        { step: "Simplify", result: "$6$" },
      ],
      answer: "$6$",
    },
  ],
  youDo: {
    problem: "Find the reciprocal of $\\frac35$, and check it.",
    steps: [
      { step: "Turn it upside down", result: "$\\frac53$" },
      { step: "Check: times them", result: "$\\frac35 \\times \\frac53 = \\frac{15}{15} = 1$" },
    ],
    answer: "$\\frac53$",
  },
  change: [
    {
      prompt: "What is the reciprocal of 5?",
      answer: "$\\frac15$",
      vary: (r) => {
        const n = r.int(2, 20);
        return { prompt: `What is the reciprocal of ${n}?`, answer: `$${fr(1, n)}$` };
      },
    },
    {
      prompt: "What is the reciprocal of $\\frac15$?",
      changed: "Now the other way round.",
      answer: "$5$",
      vary: (r) => {
        const n = r.int(2, 20);
        return { prompt: `What is the reciprocal of $${fr(1, n)}$?`, answer: `$${n}$` };
      },
    },
    {
      prompt: "What is the reciprocal of $\\frac23$?",
      changed: "A top that isn't 1.",
      answer: "$\\frac32$",
      vary: (r) => {
        const [p, q] = draw(r, range(2, 11), 2, (x, y) => hcfOf(x, y) === 1);
        return { prompt: `What is the reciprocal of $${fr(p, q)}$?`, answer: `$${fr(q, p)}$` };
      },
    },
    {
      prompt: "What is the reciprocal of 0.5?",
      changed: "A decimal.",
      answer: "$2$",
      vary: (r) => {
        const [x, back] = r.pick([
          ["0.5", "2"],
          ["0.25", "4"],
          ["0.2", "5"],
          ["0.1", "10"],
          ["0.125", "8"],
          ["0.4", "\\frac{5}{2}"],
          ["0.75", "\\frac{4}{3}"],
          ["0.05", "20"],
          ["0.01", "100"],
          ["0.02", "50"],
          ["0.6", "\\frac{5}{3}"],
        ] as const);
        return { prompt: `What is the reciprocal of ${x}?`, answer: `$${back}$` };
      },
    },
    { prompt: "What is the reciprocal of 1?", changed: "1 itself.", answer: "$1$" },
  ],
  unknown: [
    {
      prompt: "$\\square \\times \\frac38 = 1$. What is in the box?",
      answer: "$\\frac83$",
      vary: (r) => {
        const [p, q] = draw(r, range(2, 12), 2, (x, y) => hcfOf(x, y) === 1);
        return {
          prompt: `$\\square \\times ${fr(p, q)} = 1$. What is in the box?`,
          answer: `$${fr(q, p)}$`,
        };
      },
    },
    {
      prompt: "The reciprocal of a number is $\\frac14$. What is the number?",
      answer: "$4$",
      vary: (r) => {
        const n = r.int(2, 20);
        return {
          prompt: `The reciprocal of a number is $${fr(1, n)}$. What is the number?`,
          answer: `$${n}$`,
        };
      },
    },
    {
      prompt: "$6 \\div \\square = 12$. What is in the box?",
      answer: "$\\frac12$",
      vary: (r) => {
        const [a, k] = [r.int(2, 12), r.int(2, 5)];
        return {
          prompt: `$${a} \\div \\square = ${a * k}$. What is in the box?`,
          answer: `$${fr(1, k)}$`,
        };
      },
    },
    {
      prompt: "$\\frac12 \\div \\square = 2$. What is in the box?",
      answer: "$\\frac14$",
      vary: (r) => {
        const [a, k] = [r.int(2, 6), r.int(2, 6)];
        return {
          prompt: `$${fr(1, a)} \\div \\square = ${k}$. What is in the box?`,
          answer: `$${fr(1, a * k)}$`,
        };
      },
    },
  ],
  contexts: [
    {
      problem: "How many $\\frac34$-litre glasses can be filled from a 6-litre bottle?",
      steps: [
        { step: "The reciprocal of $\\frac34$", result: "$\\frac43$" },
        { step: "Times by the reciprocal", result: "$6 \\times \\frac43 = 8$" },
      ],
      answer: "8 glasses.",
    },
    {
      problem: "A lap of the track is $\\frac13$ km. How many laps make 5 km?",
      steps: [
        { step: "The reciprocal of $\\frac13$", result: "$3$" },
        { step: "Times by the reciprocal", result: "$5 \\times 3 = 15$" },
      ],
      answer: "15 laps.",
    },
  ],
  exit: [
    { prompt: "What is the reciprocal of 4?", answer: "$\\frac14$" },
    { prompt: "$\\square \\times \\frac25 = 1$. What is in the box?", answer: "$\\frac52$" },
    { prompt: "How many half-hour lessons fit into 3 hours?", answer: "6" },
  ],
};

const calculator: TeachPlan = {
  lesson: "y7-order-of-operations/calculator",
  preflight: [
    {
      prompt: "Round 387 to the nearest hundred.",
      answer: "$400$",
      reteach: "387 is between 300 and 400. The tens digit, 8, is 5 or more, so round up.",
    },
    {
      prompt: "Work out $(4 + 6) \\div 2$.",
      answer: "$5$",
      reteach: "Brackets first: $4 + 6 = 10$, then $10 \\div 2$.",
    },
    {
      prompt: "Work out $20 + 10 \\div 5$.",
      answer: "$22$",
      reteach: "÷ before +: $10 \\div 5 = 2$, then $20 + 2$.",
    },
  ],
  problem: {
    title: "Sharing the cost",
    context:
      "A coach costs £385, and 28 tickets cost £12.50 each. The 28 pupils share the cost equally. Mia keys in $385 + 12.5 \\times 28 \\div 28$.",
    find: "What each pupil should pay.",
    steps: [
      { step: "Estimate first", result: "$\\frac{400 + 300}{30} \\approx 23$" },
      {
        step: "Key it in, with brackets round the top",
        result: "$(385 + 12.5 \\times 28) \\div 28$",
      },
      { step: "The calculator gives", result: "$735 \\div 28 = 26.25$" },
      { step: "Check it against the estimate", result: "£26.25 is close to £23" },
    ],
    answer: "£26.25 each. Mia's £397.50 is nowhere near the estimate.",
  },
  nonExample: {
    text: "$6 \\times 7$",
    why: "A times table fact: quicker and safer in your head than on a calculator.",
  },
  hinge: {
    prompt: "Which keys work out $\\frac{20 + 30}{5}$?",
    options: [
      { text: "$20 + 30 \\div 5$", means: "No brackets: the calculator divides the 30 first." },
      { text: "$(20 + 30) \\div 5$", correct: true, means: "Brackets round the top, then divide." },
      { text: "$20 + (30 \\div 5)$", means: "Brackets round the wrong part." },
    ],
  },
  faded: [
    {
      problem: "Work out $\\frac{48 + 36}{12}$.",
      steps: [
        { step: "Estimate first", result: "$\\frac{50 + 40}{10} = 9$" },
        { step: "Key it in, with brackets round the top", result: "$(48 + 36) \\div 12 = 7$" },
      ],
      answer: "$7$",
    },
    {
      problem: "Share £100 equally between 3 people.",
      steps: [
        { step: "Key it in", result: "$100 \\div 3 = 33.333\\ldots$" },
        { step: "Make sense of it: money has 2 decimal places", result: "£33.33" },
      ],
      answer: "£33.33 each, near enough",
    },
    {
      problem: "Minibuses hold 16 pupils. How many are needed for 90 pupils?",
      steps: [
        { step: "Key it in", result: "$90 \\div 16 = 5.625$" },
        { step: "Make sense of it: everyone needs a seat", result: "round up to 6" },
      ],
      answer: "6 minibuses",
    },
  ],
  youDo: {
    problem: "Share £80 equally between 3 people.",
    steps: [
      { step: "Key it in", result: "$80 \\div 3 = 26.666\\ldots$" },
      { step: "Make sense of it: money has 2 decimal places", result: "£26.67" },
      { step: "Check", result: "$3 \\times 26.67 = 80.01$" },
    ],
    answer: "£26.67 each, near enough",
  },
  change: [
    {
      prompt: "Work out $\\frac{20 + 30}{2}$.",
      answer: "$25$",
      vary: (r) => {
        const [a, b] = [r.int(1, 9) * 10, r.int(1, 9) * 10];
        const c = r.pick([2, 4, 5, 10].filter((x) => (a + b) % x === 0));
        return { prompt: `Work out $\\frac{${a} + ${b}}{${c}}$.`, answer: `$${(a + b) / c}$` };
      },
    },
    {
      prompt: "Work out $20 + \\frac{30}{2}$.",
      changed: "Only the 30 is divided.",
      answer: "$35$",
      vary: (r) => {
        const [a, c] = [r.int(1, 9) * 10, r.pick([2, 3, 5, 10])];
        const b = c * r.int(2, 9);
        return { prompt: `Work out $${a} + \\frac{${b}}{${c}}$.`, answer: `$${a + b / c}$` };
      },
    },
    {
      prompt: "Work out $\\frac{20 + 30}{2 + 3}$.",
      changed: "A sum on the bottom too.",
      answer: "$10$",
      vary: (r) => {
        const [c, d] = [r.int(1, 6), r.int(1, 6)];
        const total = (c + d) * r.int(2, 12);
        const a = r.int(1, total - 1);
        return {
          prompt: `Work out $\\frac{${a} + ${total - a}}{${c} + ${d}}$.`,
          answer: `$${total / (c + d)}$`,
        };
      },
    },
    {
      prompt: "Work out $20 + \\frac{30}{2 + 3}$.",
      changed: "Only the 30 is divided again.",
      answer: "$26$",
      vary: (r) => {
        const [a, c, d] = [r.int(2, 30), r.int(1, 6), r.int(1, 6)];
        const b = (c + d) * r.int(2, 9);
        return {
          prompt: `Work out $${a} + \\frac{${b}}{${c} + ${d}}$.`,
          answer: `$${a + b / (c + d)}$`,
        };
      },
    },
    {
      prompt: "Work out $\\frac{20 \\times 30}{2 \\times 3}$.",
      changed: "Times now.",
      answer: "$100$",
      vary: (r) => {
        const [c, d] = [r.int(2, 6), r.int(2, 6)];
        const [a, b] = [c * r.pick([5, 10, 20]), d * r.pick([5, 10, 20])];
        return {
          prompt: `Work out $\\frac{${a} \\times ${b}}{${c} \\times ${d}}$.`,
          answer: `$${(a * b) / (c * d)}$`,
        };
      },
    },
  ],
  unknown: [
    {
      prompt: "$\\frac{\\square + 20}{5} = 9$. What is in the box?",
      answer: "$25$",
      vary: (r) => {
        const [a, c, y] = [r.int(1, 9) * 5, r.int(2, 9), r.int(3, 12)];
        if (c * y <= a) reject();
        return {
          prompt: `$\\frac{\\square + ${a}}{${c}} = ${y}$. What is in the box?`,
          answer: `$${c * y - a}$`,
        };
      },
    },
    {
      prompt: "$\\frac{60}{\\square} = 2.5$. What is in the box?",
      answer: "$24$",
      vary: (r) => {
        const q = r.pick([0.5, 1.5, 2.5, 1.25, 0.75, 3.5, 1.2, 0.4]);
        const x = r.int(2, 40);
        const a = Number((x * q).toFixed(6));
        if (!Number.isInteger(a) || a < 2) reject();
        return {
          prompt: `$\\frac{${a}}{\\square} = ${ln(q)}$. What is in the box?`,
          answer: `$${x}$`,
        };
      },
    },
    {
      prompt: "Eggs come in boxes of 6. How many boxes hold 50 eggs?",
      answer: "9 boxes",
      vary: (r) => {
        const [things, box, size] = r.pick([
          ["Eggs", "boxes", r.pick([6, 12])],
          ["Cakes", "trays", r.pick([8, 9, 12])],
          ["Tennis balls", "tubes", r.pick([3, 4])],
          ["Pencils", "packs", r.pick([10, 12])],
          ["Biscuits", "tins", r.pick([15, 20])],
        ] as const);
        const n = size * r.int(3, 12) + r.int(1, size - 1);
        return {
          prompt: `${things} come in ${box} of ${size}. How many ${box} hold ${n} ${things.toLowerCase()}?`,
          answer: `${Math.ceil(n / size)} ${box}`,
        };
      },
    },
    {
      prompt: "Which is the best estimate of $\\frac{39.6 \\times 5.2}{1.9}$: 10, 100 or 1000?",
      answer: "100",
      vary: (r) => {
        const a = r.int(1, 9) * r.pick([10, 100]);
        const [b, c] = [r.int(2, 9), r.int(2, 9)];
        const answer = (a * b) / c;
        if (![10, 100, 1000].includes(answer)) reject();
        // Within 8% either way, so each still rounds to the same 1 significant figure.
        const close = (x: number) =>
          dec(x * 10 + r.pick([-1, 1]) * r.int(1, Math.max(1, Math.round(x * 0.8))), 1);
        return {
          prompt: `Which is the best estimate of $\\frac{${ln(close(a))} \\times ${ln(close(b))}}{${ln(close(c))}}$: 10, 100 or 1000?`,
          answer: `${answer}`,
        };
      },
    },
  ],
  contexts: [
    {
      problem:
        "A trip: a £245 coach, plus £8.50 a ticket for 30 pupils, shared by the 30 pupils. What does each pay?",
      steps: [
        { step: "Estimate first", result: "$\\frac{250 + 270}{30} \\approx 17$" },
        {
          step: "Key it in, with brackets round the top",
          result: "$(245 + 8.5 \\times 30) \\div 30 = 16.666\\ldots$",
        },
        { step: "Make sense of it", result: "£16.67" },
      ],
      answer: "£16.67 each.",
    },
    {
      problem: "One tin of paint covers 12 m². A wall is 50 m². How many tins are needed?",
      steps: [
        { step: "Key it in", result: "$50 \\div 12 = 4.166\\ldots$" },
        { step: "Make sense of it: 4 tins is not enough", result: "round up to 5" },
      ],
      answer: "5 tins.",
    },
  ],
  exit: [
    { prompt: "Work out $\\frac{25 + 15}{8}$.", answer: "$5$" },
    { prompt: "$\\frac{\\square}{4} + 3 = 10$. What is in the box?", answer: "$28$" },
    { prompt: "100 pupils go on a trip. Minibuses hold 15. How many minibuses?", answer: "7" },
  ],
};

export const y7OrderOfOperationsPlans: TeachPlan[] = [brackets, powers, reciprocals, calculator];
