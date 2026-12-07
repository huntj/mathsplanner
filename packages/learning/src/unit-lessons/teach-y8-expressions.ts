// Teacher plans for Year 8, Expressions and sequences: two brackets, brackets with negatives,
// writing formulae from words, and the nth term. See teach-plan.ts for the stages.
import type { TeachPlan } from "./teach-plan.ts";
import { tn, ln, range, DIGITS, reject, draw, poly, ordinal } from "./vary.ts";

const twoBrackets: TeachPlan = {
  lesson: "y8-expressions/two-brackets",
  preflight: [
    {
      prompt: "Expand $3(x + 2)$.",
      answer: "$3x + 6$",
      reteach: "Multiply both terms by 3: $3 \\times x$ and $3 \\times 2$.",
    },
    {
      prompt: "What is $x \\times x$?",
      answer: "$x^2$",
      reteach: "x times itself is x squared. $x + x$ is $2x$.",
    },
    {
      prompt: "Simplify $2x + 3x$.",
      answer: "$5x$",
      reteach: "Like terms: 2 lots of x and 3 lots of x make 5 lots.",
    },
  ],
  problem: {
    title: "The garden",
    context: "A garden is $(x + 3)$ m long and $(x + 2)$ m wide.",
    find: "Its area, without brackets.",
    steps: [
      { step: "Draw a grid: one bracket down the side, one along the top", result: "four boxes" },
      { step: "Multiply to fill all four boxes", result: "$x^2$, $2x$, $3x$, $6$" },
      { step: "Add them up: collect the x terms", result: "$x^2 + 5x + 6$" },
    ],
    answer: "$x^2 + 5x + 6$ m²",
  },
  nonExample: {
    text: "$(x + 3) + (x + 2)$",
    why: "That's adding brackets, not multiplying them: just $2x + 5$. No grid needed.",
  },
  hinge: {
    prompt: "Expand $(x + 4)(x + 3)$.",
    options: [
      { text: "$x^2 + 12$", means: "Multiplied the firsts and lasts only." },
      { text: "$x^2 + 7x + 12$", correct: true, means: "All four boxes, then collected." },
      { text: "$x^2 + 12x + 7$", means: "Swapped the sum and the product." },
      { text: "$2x + 7$", means: "Added the brackets." },
    ],
  },
  faded: [
    {
      problem: "Expand $(x + 6)(x + 1)$.",
      steps: [
        { step: "The four boxes", result: "$x^2$, $x$, $6x$, $6$" },
        { step: "Collect the x terms", result: "$x^2 + 7x + 6$" },
      ],
      answer: "$x^2 + 7x + 6$",
    },
    {
      problem: "Expand $(x + 5)(x + 2)$.",
      steps: [
        { step: "The four boxes", result: "$x^2$, $2x$, $5x$, $10$" },
        { step: "Collect the x terms", result: "$x^2 + 7x + 10$" },
      ],
      answer: "$x^2 + 7x + 10$",
    },
    {
      problem: "Expand $(x + 3)^2$.",
      steps: [
        { step: "Write it as two brackets", result: "$(x + 3)(x + 3)$" },
        { step: "The four boxes", result: "$x^2$, $3x$, $3x$, $9$" },
        { step: "Collect the x terms", result: "$x^2 + 6x + 9$" },
      ],
      answer: "$x^2 + 6x + 9$",
    },
  ],
  youDo: {
    problem: "Expand $(x + 2)(x + 7)$.",
    steps: [
      { step: "Draw a grid: one bracket down the side, one along the top", result: "four boxes" },
      { step: "Multiply to fill all four boxes", result: "$x^2$, $7x$, $2x$, $14$" },
      { step: "Add them up: collect the x terms", result: "$x^2 + 9x + 14$" },
    ],
    answer: "$x^2 + 9x + 14$",
  },
  change: [
    {
      prompt: "Expand $(x + 1)(x + 1)$.",
      answer: "$x^2 + 2x + 1$",
      vary: (r) => {
        const a = r.int(1, 9);
        return {
          prompt: `Expand $(x + ${a})(x + ${a})$.`,
          answer: `$${poly([1, "x^2"], [2 * a, "x"], [a * a, ""])}$`,
        };
      },
    },
    {
      prompt: "Expand $(x + 1)(x + 2)$.",
      changed: "One number goes up.",
      answer: "$x^2 + 3x + 2$",
      vary: (r) => {
        const [a, b] = draw(r, DIGITS, 2, (x, y) => x < y);
        return {
          prompt: `Expand $(x + ${a})(x + ${b})$.`,
          answer: `$${poly([1, "x^2"], [a + b, "x"], [a * b, ""])}$`,
        };
      },
    },
    {
      prompt: "Expand $(x + 1)(x + 10)$.",
      changed: "A bigger number.",
      answer: "$x^2 + 11x + 10$",
      vary: (r) => {
        const a = r.int(1, 4);
        const b = r.int(10, 15);
        return {
          prompt: `Expand $(x + ${a})(x + ${b})$.`,
          answer: `$${poly([1, "x^2"], [a + b, "x"], [a * b, ""])}$`,
        };
      },
    },
    {
      prompt: "Expand $(x + 6)^2$.",
      changed: "A square.",
      answer: "$x^2 + 12x + 36$",
      vary: (r) => {
        const a = r.int(2, 12);
        return {
          prompt: `Expand $(x + ${a})^2$.`,
          answer: `$${poly([1, "x^2"], [2 * a, "x"], [a * a, ""])}$`,
        };
      },
    },
    {
      prompt: "Expand $(2x + 1)(x + 3)$.",
      changed: "A number in front of x.",
      answer: "$2x^2 + 7x + 3$",
      vary: (r) => {
        const p = r.int(2, 5);
        const [a, b] = [r.int(1, 9), r.int(1, 9)];
        return {
          prompt: `Expand $(${p}x + ${a})(x + ${b})$.`,
          answer: `$${poly([p, "x^2"], [p * b + a, "x"], [a * b, ""])}$`,
        };
      },
    },
  ],
  unknown: [
    {
      prompt: "$(x + 2)(x + \\square ) = x^2 + 7x + 10$. What is □?",
      answer: "5",
      vary: (r) => {
        const [a, b] = draw(r, DIGITS, 2);
        return {
          prompt: `$(x + ${a})(x + \\square ) = ${poly([1, "x^2"], [a + b, "x"], [a * b, ""])}$. What is □?`,
          answer: `${b}`,
        };
      },
    },
    {
      prompt: "$(x + \\square )^2 = x^2 + 8x + 16$. What is □?",
      answer: "4",
      vary: (r) => {
        const a = r.int(2, 12);
        return {
          prompt: `$(x + \\square )^2 = ${poly([1, "x^2"], [2 * a, "x"], [a * a, ""])}$. What is □?`,
          answer: `${a}`,
        };
      },
    },
    {
      prompt: "Two brackets give $x^2 + 6x + 8$. What are they?",
      answer: "$(x + 2)(x + 4)$",
      vary: (r) => {
        const [a, b] = draw(r, DIGITS, 2, (x, y) => x < y);
        return {
          prompt: `Two brackets give $${poly([1, "x^2"], [a + b, "x"], [a * b, ""])}$. What are they?`,
          answer: `$(x + ${a})(x + ${b})$`,
        };
      },
    },
    {
      prompt: "Which expands to $x^2 + 5x + 4$: $(x + 1)(x + 4)$ or $(x + 2)(x + 2)$?",
      answer: "$(x + 1)(x + 4)$",
      vary: (r) => {
        const c = r.pick([4, 6, 8, 9, 10, 12, 16, 18, 20, 24, 30, 36]);
        const pairs = range(1, Math.floor(Math.sqrt(c)))
          .filter((f) => c % f === 0)
          .map((f) => [f, c / f] as const);
        const [right, wrong] = draw(r, pairs, 2);
        const [first, second] = r.bool() ? [right, wrong] : [wrong, right];
        const b = (p: readonly [number, number]) => `$(x + ${p[0]})(x + ${p[1]})$`;
        return {
          prompt: `Which expands to $${poly([1, "x^2"], [right[0] + right[1], "x"], [c, ""])}$: ${b(first)} or ${b(second)}?`,
          answer: b(right),
        };
      },
    },
  ],
  contexts: [
    {
      problem: "A photo is $(x + 5)$ cm by $(x + 1)$ cm. Find its area, without brackets.",
      steps: [
        { step: "The four boxes", result: "$x^2$, $x$, $5x$, $5$" },
        { step: "Collect the x terms", result: "$x^2 + 6x + 5$" },
      ],
      answer: "$x^2 + 6x + 5$ cm²",
    },
    {
      problem: "A square patio has sides of $(x + 4)$ m. Find its area, without brackets.",
      steps: [
        { step: "Two brackets", result: "$(x + 4)(x + 4)$" },
        { step: "Four boxes, collected", result: "$x^2 + 8x + 16$" },
      ],
      answer: "$x^2 + 8x + 16$ m²",
    },
  ],
  exit: [
    { prompt: "Expand $(x + 1)(x + 4)$.", answer: "$x^2 + 5x + 4$" },
    { prompt: "$(x + 3)(x + \\square ) = x^2 + 8x + 15$. What is □?", answer: "5" },
    {
      prompt: "A rug is $(x + 2)$ m by $(x + 6)$ m. Find its area, without brackets.",
      answer: "$x^2 + 8x + 12$ m²",
    },
  ],
};

const negatives: TeachPlan = {
  lesson: "y8-expressions/negatives",
  preflight: [
    {
      prompt: "Work out $-4 \\times 3$.",
      answer: "$-12$",
      reteach: "A negative times a positive is negative: 4 × 3 is 12, so −12.",
    },
    {
      prompt: "Work out $-5 \\times -2$.",
      answer: "$10$",
      reteach: "Two negatives multiply to a positive: $5 \\times 2 = 10$.",
    },
    {
      prompt: "Collect $3x - 4x$.",
      answer: "$-x$",
      reteach: "3 take away 4 is −1, so $-1x$, written $-x$.",
    },
  ],
  problem: {
    title: "The photo",
    context: "A photo is $(x - 4)$ cm wide and $(x + 3)$ cm tall.",
    find: "Its area, without brackets.",
    steps: [
      {
        step: "Keep each sign with its number in the grid",
        result: "$x$, $-4$ down; $x$, $+3$ along",
      },
      { step: "Multiply with the sign rules", result: "$x^2$, $3x$, $-4x$, $-12$" },
      { step: "Collect the x terms, signs and all", result: "$x^2 - x - 12$" },
    ],
    answer: "$x^2 - x - 12$ cm²",
  },
  nonExample: {
    text: "$(x - 4) - (x + 3)$",
    why: "That's taking away, not multiplying: $x - 4 - x - 3 = -7$. No grid.",
  },
  hinge: {
    prompt: "Expand $(x - 6)(x - 1)$.",
    options: [
      {
        text: "$x^2 - 7x - 6$",
        means: "Got $-6 \\times -1$ wrong: two negatives make a positive.",
      },
      { text: "$x^2 - 7x + 6$", correct: true, means: "Signs kept, and $-6 \\times -1 = 6$." },
      { text: "$x^2 + 7x + 6$", means: "Lost the minus signs on the x terms." },
      { text: "$x^2 + 6$", means: "Left out the two x terms." },
    ],
  },
  faded: [
    {
      problem: "Expand $(x - 4)(x + 3)$.",
      steps: [
        { step: "The four boxes", result: "$x^2$, $3x$, $-4x$, $-12$" },
        { step: "Collect the x terms", result: "$x^2 - x - 12$" },
      ],
      answer: "$x^2 - x - 12$",
    },
    {
      problem: "Expand $(x + 5)(x - 2)$.",
      steps: [
        { step: "The four boxes", result: "$x^2$, $-2x$, $5x$, $-10$" },
        { step: "Collect the x terms", result: "$x^2 + 3x - 10$" },
      ],
      answer: "$x^2 + 3x - 10$",
    },
    {
      problem: "Expand $(x - 3)^2$.",
      steps: [
        { step: "Two brackets", result: "$(x - 3)(x - 3)$" },
        { step: "The four boxes", result: "$x^2$, $-3x$, $-3x$, $9$" },
        { step: "Collect the x terms", result: "$x^2 - 6x + 9$" },
      ],
      answer: "$x^2 - 6x + 9$",
    },
  ],
  youDo: {
    problem: "Expand $(x - 5)(x - 2)$.",
    steps: [
      { step: "Keep each sign with its number in the grid", result: "$x$, $-5$ and $x$, $-2$" },
      { step: "Multiply with the sign rules", result: "$x^2$, $-2x$, $-5x$, $+10$" },
      { step: "Collect the x terms, signs and all", result: "$x^2 - 7x + 10$" },
    ],
    answer: "$x^2 - 7x + 10$",
  },
  change: [
    {
      prompt: "Expand $(x + 3)(x + 3)$.",
      answer: "$x^2 + 6x + 9$",
      vary: (r) => {
        const a = r.int(2, 12);
        return {
          prompt: `Expand $(x + ${a})(x + ${a})$.`,
          answer: `$${poly([1, "x^2"], [2 * a, "x"], [a * a, ""])}$`,
        };
      },
    },
    {
      prompt: "Expand $(x - 3)(x + 3)$.",
      changed: "One minus.",
      answer: "$x^2 - 9$",
      vary: (r) => {
        const a = r.int(2, 12);
        return { prompt: `Expand $(x - ${a})(x + ${a})$.`, answer: `$x^2 - ${a * a}$` };
      },
    },
    {
      prompt: "Expand $(x - 3)(x - 3)$.",
      changed: "Two minuses.",
      answer: "$x^2 - 6x + 9$",
      vary: (r) => {
        const a = r.int(2, 12);
        return {
          prompt: `Expand $(x - ${a})(x - ${a})$.`,
          answer: `$${poly([1, "x^2"], [-2 * a, "x"], [a * a, ""])}$`,
        };
      },
    },
    {
      prompt: "Expand $(x - 3)(x + 5)$.",
      changed: "Different numbers.",
      answer: "$x^2 + 2x - 15$",
      vary: (r) => {
        const [a, b] = draw(r, DIGITS, 2);
        return {
          prompt: `Expand $(x - ${a})(x + ${b})$.`,
          answer: `$${poly([1, "x^2"], [b - a, "x"], [-a * b, ""])}$`,
        };
      },
    },
    {
      prompt: "Expand $(2x - 1)(x + 3)$.",
      changed: "A number in front of x.",
      answer: "$2x^2 + 5x - 3$",
      vary: (r) => {
        const p = r.int(2, 5);
        const [a, b] = [r.int(1, 9), r.int(1, 9)];
        if (p * b === a) reject();
        return {
          prompt: `Expand $(${p}x - ${a})(x + ${b})$.`,
          answer: `$${poly([p, "x^2"], [p * b - a, "x"], [-a * b, ""])}$`,
        };
      },
    },
  ],
  unknown: [
    {
      prompt: "$(x - 2)(x + \\square ) = x^2 + 3x - 10$. What is □?",
      answer: "5",
      vary: (r) => {
        const [a, b] = draw(r, DIGITS, 2);
        return {
          prompt: `$(x - ${a})(x + \\square ) = ${poly([1, "x^2"], [b - a, "x"], [-a * b, ""])}$. What is □?`,
          answer: `${b}`,
        };
      },
    },
    {
      prompt: "$(x - \\square )^2 = x^2 - 10x + 25$. What is □?",
      answer: "5",
      vary: (r) => {
        const a = r.int(2, 12);
        return {
          prompt: `$(x - \\square )^2 = ${poly([1, "x^2"], [-2 * a, "x"], [a * a, ""])}$. What is □?`,
          answer: `${a}`,
        };
      },
    },
    {
      prompt: "Two brackets give $x^2 - 16$. What are they?",
      answer: "$(x + 4)(x - 4)$",
      vary: (r) => {
        const a = r.int(2, 12);
        return {
          prompt: `Two brackets give $x^2 - ${a * a}$. What are they?`,
          answer: `$(x + ${a})(x - ${a})$`,
        };
      },
    },
    {
      prompt: "Why has $(x + 7)(x - 7)$ no x term?",
      answer: "$7x - 7x = 0$",
      vary: (r) => {
        const a = r.int(2, 12);
        return {
          prompt: `Why has $(x + ${a})(x - ${a})$ no x term?`,
          answer: `$${a}x - ${a}x = 0$`,
        };
      },
    },
  ],
  contexts: [
    {
      problem:
        "A square tile, x cm wide, has a 2 cm strip cut from two sides: $(x - 2)$ by $(x - 2)$. Its area?",
      steps: [
        { step: "The four boxes", result: "$x^2$, $-2x$, $-2x$, $4$" },
        { step: "Collect", result: "$x^2 - 4x + 4$" },
      ],
      answer: "$x^2 - 4x + 4$ cm²",
    },
    {
      problem: "A field is made 5 m longer and 5 m narrower: $(x + 5)(x - 5)$. Its area?",
      steps: [
        { step: "The four boxes", result: "$x^2$, $-5x$, $5x$, $-25$" },
        { step: "Collect: the x terms cancel", result: "$x^2 - 25$" },
      ],
      answer: "$x^2 - 25$ m²",
    },
  ],
  exit: [
    { prompt: "Expand $(x - 2)(x + 5)$.", answer: "$x^2 + 3x - 10$" },
    { prompt: "$(x - 4)(x - \\square ) = x^2 - 9x + 20$. What is □?", answer: "5" },
    {
      prompt: "A frame is $(x - 1)$ by $(x - 6)$ cm. Its area, without brackets?",
      answer: "$x^2 - 7x + 6$ cm²",
    },
  ],
};

const model: TeachPlan = {
  lesson: "y8-expressions/model",
  preflight: [
    {
      prompt: "A taxi: £3, plus £2 a mile. What do 4 miles cost?",
      answer: "£11",
      reteach: "£2 for each mile: $2 \\times 4 = 8$. Then add the £3 once: 11.",
    },
    {
      prompt: "Pens cost 40p each. What do 5 pens cost?",
      answer: "200p",
      reteach: "Five lots of 40p: $5 \\times 40 = 200$p, which is £2.",
    },
    {
      prompt: "If $n = 4$, what is $8n + 5$?",
      answer: "$37$",
      reteach: "$8n$ means $8 \\times 4 = 32$; then add 5.",
    },
  ],
  problem: {
    title: "The taxi",
    context: "A taxi costs £3, plus £2 a mile.",
    find: "A formula for the cost of m miles, and the cost of 10 miles.",
    steps: [
      { step: "Give a letter to what changes", result: "m miles" },
      { step: "Times it by the cost of each one", result: "$2m$" },
      { step: "Add anything paid once", result: "$C = 2m + 3$" },
      { step: "Use it for 10 miles", result: "$2 \\times 10 + 3 = 23$" },
    ],
    answer: "$C = 2m + 3$; 10 miles cost £23",
  },
  nonExample: {
    text: "A shop sells a laptop for £400.",
    why: "Nothing changes: there's no letter to give. A formula is for when something varies.",
  },
  hinge: {
    prompt: "Gym: £20 to join, then £15 a month. The cost for m months is…",
    options: [
      { text: "$C = 20m + 15$", means: "Put the m on the one-off fee." },
      { text: "$C = 35m$", means: "Added both fees every month." },
      { text: "$C = 15m + 20$", correct: true, means: "£15 every month; £20 once." },
    ],
  },
  faded: [
    {
      problem:
        "Tickets cost £8 each, and one popcorn costs £5. Write the cost of n tickets and a popcorn.",
      steps: [
        { step: "What changes, times its cost", result: "$8n$" },
        { step: "Add anything paid once", result: "$C = 8n + 5$" },
      ],
      answer: "$C = 8n + 5$",
    },
    {
      problem: "A phone: £10 a month, plus £60 for the handset. Write the cost of m months.",
      steps: [
        { step: "What changes, times its cost", result: "$10m$" },
        { step: "Add anything paid once", result: "$C = 10m + 60$" },
      ],
      answer: "$C = 10m + 60$",
    },
    {
      problem: "A bike hire: £12 a day, plus a £5 helmet. Write the cost of d days.",
      steps: [
        { step: "Give a letter to what changes", result: "d days" },
        { step: "Times it by the cost of each one", result: "$12d$" },
        { step: "Add anything paid once", result: "$C = 12d + 5$" },
      ],
      answer: "$C = 12d + 5$",
    },
  ],
  youDo: {
    problem: "A plumber charges £40 to call out, plus £25 an hour. Write the cost of h hours.",
    steps: [
      { step: "Give a letter to what changes", result: "h hours" },
      { step: "Times it by the cost of each one", result: "$25h$" },
      { step: "Add anything paid once", result: "$C = 25h + 40$" },
    ],
    answer: "$C = 25h + 40$",
  },
  change: [
    {
      prompt: "Tickets £8 each. The cost of n tickets?",
      answer: "$8n$",
      vary: (r) => {
        const p = r.int(3, 15);
        return { prompt: `Tickets £${p} each. The cost of n tickets?`, answer: `$${p}n$` };
      },
    },
    {
      prompt: "Tickets £8 each, one popcorn £5. The cost?",
      changed: "Something paid once.",
      answer: "$8n + 5$",
      vary: (r) => {
        const [p, q] = draw(r, range(3, 15), 2);
        return {
          prompt: `Tickets £${p} each, one popcorn £${q}. The cost?`,
          answer: `$${p}n + ${q}$`,
        };
      },
    },
    {
      prompt: "Tickets £8 each, a popcorn with each. The cost?",
      changed: "The popcorn now comes with each ticket.",
      answer: "$13n$",
      vary: (r) => {
        const [p, q] = draw(r, range(3, 12), 2);
        return {
          prompt: `Tickets £${p} each, a £${q} popcorn with each. The cost?`,
          answer: `$${p + q}n$`,
        };
      },
    },
    {
      prompt: "Tickets £8 each, minus a £5 voucher. The cost?",
      changed: "Money taken off once.",
      answer: "$8n - 5$",
      vary: (r) => {
        const [p, q] = draw(r, range(3, 15), 2);
        return {
          prompt: `Tickets £${p} each, minus a £${q} voucher. The cost?`,
          answer: `$${p}n - ${q}$`,
        };
      },
    },
    {
      prompt: "£5 a month plus 2p a text. In pence, for t texts?",
      changed: "Mixed units.",
      answer: "$2t + 500$",
      vary: (r) => {
        const a = r.int(3, 15);
        const b = r.int(1, 9);
        return {
          prompt: `£${a} a month plus ${b}p a text. In pence, for t texts?`,
          answer: `$${b}t + ${ln(a * 100)}$`,
        };
      },
    },
  ],
  unknown: [
    {
      prompt: "$C = 2m + 3$ and the ride costs £15. How many miles?",
      answer: "6",
      vary: (r) => {
        const [a, b] = [r.int(2, 5), r.int(2, 6)];
        const m = r.int(3, 12);
        return {
          prompt: `$C = ${a}m + ${b}$ and the ride costs £${a * m + b}. How many miles?`,
          answer: `${m}`,
        };
      },
    },
    {
      prompt: "$C = 8n + 5$. What does the 5 mean?",
      answer: "A one-off cost, such as a popcorn",
      vary: (r) => {
        const [p, q] = draw(r, range(2, 15), 2);
        return {
          prompt: `$C = ${p}n + ${q}$. What does the ${q} mean?`,
          answer: "A one-off cost, such as a popcorn",
        };
      },
    },
    {
      prompt: "A cost formula is $C = 4n + 10$. Write a story for it.",
      answer: "Such as £10 entry, then £4 a ride",
      vary: (r) => {
        const [a, b] = draw(r, range(2, 20), 2);
        return {
          prompt: `A cost formula is $C = ${a}n + ${b}$. Write a story for it.`,
          answer: `Such as £${b} entry, then £${a} a ride`,
        };
      },
    },
    {
      prompt: "Sam is s years old; his sister is 3 years younger. Their ages together?",
      answer: "$2s - 3$",
      vary: (r) => {
        const d = r.int(2, 9);
        const [name, them] = r.pick([
          ["Sam", "his"],
          ["Ava", "her"],
          ["Leo", "his"],
          ["Mia", "her"],
        ] as const);
        return {
          prompt: `${name} is s years old; ${them} sister is ${d} years younger. Their ages together?`,
          answer: `$2s - ${d}$`,
        };
      },
    },
  ],
  contexts: [
    {
      problem: "A taxi costs £3 plus £2 a mile. Use the formula to cost 10 miles.",
      steps: [
        { step: "The formula", result: "$C = 2m + 3$" },
        { step: "Put in $m = 10$", result: "$2 \\times 10 + 3 = 23$" },
      ],
      answer: "£23",
    },
    {
      problem:
        "A swimming pool charges £30 a year, plus £2 a swim. Write the cost of s swims, and cost 20 swims.",
      steps: [
        { step: "The formula", result: "$C = 2s + 30$" },
        { step: "Put in $s = 20$", result: "$40 + 30 = 70$" },
      ],
      answer: "$C = 2s + 30$; £70",
    },
  ],
  exit: [
    { prompt: "Apples 30p each, plus a 10p bag. The cost of a apples?", answer: "$30a + 10$" },
    { prompt: "$C = 5n + 2$. Find n when $C = 27$.", answer: "5" },
    {
      prompt: "A gym: £25 to join, £18 a month. Write the cost of m months.",
      answer: "$C = 18m + 25$",
    },
  ],
};

const nthTerm: TeachPlan = {
  lesson: "y8-expressions/nth-term",
  preflight: [
    {
      prompt: "What comes next? 5, 9, 13, 17, …",
      answer: "$21$",
      reteach: "It goes up 4 each time: 17 + 4 = 21.",
    },
    {
      prompt: "Work out $4 \\times 10 + 1$.",
      answer: "$41$",
      reteach: "Multiply first: 40, then add 1.",
    },
    {
      prompt: "What comes next? 30, 26, 22, 18, …",
      answer: "$14$",
      reteach: "It goes down 4 each time: 18 − 4 = 14.",
    },
  ],
  problem: {
    title: "The pentagons",
    context: "A row of pentagons made from matchsticks needs 5, 9, 13, … matchsticks.",
    find: "How many matchsticks make 100 pentagons.",
    steps: [
      { step: "Find the difference: the times table", result: "+4, so the 4 times table" },
      { step: "Write that times table under the sequence", result: "$4n$: 4, 8, 12" },
      { step: "Add or take the gap: that's the nth term", result: "each is 1 more: $4n + 1$" },
      { step: "Put in n = 100", result: "$4 \\times 100 + 1 = 401$" },
    ],
    answer: "401 matchsticks",
  },
  nonExample: {
    text: "1, 4, 9, 16, …",
    why: "The differences are 3, 5, 7: not the same each time, so it has no linear nth term like $an + b$.",
  },
  hinge: {
    prompt: "The nth term of 6, 8, 10, 12, … is…",
    options: [
      { text: "$4n + 2$", means: "Put the gap in front of n, not the difference." },
      { text: "$n + 2$", means: "Thinks the difference is 1." },
      { text: "$2n + 4$", correct: true, means: "Difference 2; each term is 4 more than 2n." },
      { text: "$2n + 6$", means: "Added the first term, not the gap." },
    ],
  },
  faded: [
    {
      problem: "Find the nth term of 7, 12, 17, 22, …",
      steps: [
        { step: "The difference", result: "+5: $5n$ is 5, 10, 15" },
        { step: "The gap", result: "$5n + 2$" },
      ],
      answer: "$5n + 2$",
    },
    {
      problem: "Find the nth term of 1, 4, 7, 10, …",
      steps: [
        { step: "The difference", result: "+3: $3n$ is 3, 6, 9" },
        { step: "The gap", result: "$3n - 2$" },
      ],
      answer: "$3n - 2$",
    },
    {
      problem: "Find the nth term of 30, 26, 22, 18, …",
      steps: [
        { step: "The difference", result: "−4: $-4n$ is −4, −8, −12" },
        { step: "The gap", result: "each is 34 more" },
        { step: "The nth term", result: "$34 - 4n$" },
      ],
      answer: "$34 - 4n$",
    },
  ],
  youDo: {
    problem: "Find the nth term of 7, 10, 13, 16, …",
    steps: [
      { step: "Find the difference: the times table", result: "+3" },
      { step: "Write that times table under the sequence", result: "$3n$: 3, 6, 9, 12" },
      { step: "Add or take the gap", result: "$3n + 4$" },
    ],
    answer: "$3n + 4$",
  },
  change: [
    {
      prompt: "The nth term of 4, 8, 12, …",
      answer: "$4n$",
      vary: (r) => {
        const d = r.int(2, 12);
        return { prompt: `The nth term of ${d}, ${2 * d}, ${3 * d}, …`, answer: `$${d}n$` };
      },
    },
    {
      prompt: "The nth term of 5, 9, 13, …",
      changed: "Each term 1 more.",
      answer: "$4n + 1$",
      vary: (r) => {
        const d = r.int(2, 9);
        const c = r.int(1, 9);
        return {
          prompt: `The nth term of ${d + c}, ${2 * d + c}, ${3 * d + c}, …`,
          answer: `$${d}n + ${c}$`,
        };
      },
    },
    {
      prompt: "The nth term of 6, 10, 14, …",
      changed: "Each term 2 more.",
      answer: "$4n + 2$",
      vary: (r) => {
        const d = r.int(2, 9);
        const c = r.int(1, 9);
        return {
          prompt: `The nth term of ${d + c}, ${2 * d + c}, ${3 * d + c}, …`,
          answer: `$${d}n + ${c}$`,
        };
      },
    },
    {
      prompt: "The nth term of 6, 11, 16, …",
      changed: "A different difference.",
      answer: "$5n + 1$",
      vary: (r) => {
        const d = r.int(2, 9);
        const c = r.int(1, 9);
        return {
          prompt: `The nth term of ${d + c}, ${2 * d + c}, ${3 * d + c}, …`,
          answer: `$${d}n + ${c}$`,
        };
      },
    },
    {
      prompt: "The nth term of 30, 26, 22, …",
      changed: "Going down.",
      answer: "$34 - 4n$",
      vary: (r) => {
        const d = r.int(2, 9);
        const a = r.int(3 * d, 60);
        return {
          prompt: `The nth term of ${a}, ${a - d}, ${a - 2 * d}, …`,
          answer: `$${a + d} - ${d}n$`,
        };
      },
    },
  ],
  unknown: [
    {
      prompt: "The nth term is $2n + 7$. Find the 20th term.",
      answer: "47",
      vary: (r) => {
        const [a, b] = [r.int(2, 9), r.int(1, 12)];
        const k = r.pick([10, 12, 15, 20, 25, 30, 50, 100]);
        return {
          prompt: `The nth term is $${a}n + ${b}$. Find the ${ordinal(k)} term.`,
          answer: tn(a * k + b),
        };
      },
    },
    {
      prompt: "The nth term is $3n + 1$. Which term is 100?",
      answer: "The 33rd",
      vary: (r) => {
        const [a, b] = [r.int(2, 9), r.int(1, 9)];
        const k = r.int(8, 40);
        return {
          prompt: `The nth term is $${a}n + ${b}$. Which term is ${a * k + b}?`,
          answer: `The ${ordinal(k)}`,
        };
      },
    },
    {
      prompt: "Is 50 in the sequence $4n + 1$?",
      answer: "No: $4n = 49$ isn't whole",
      vary: (r) => {
        const [a, b] = [r.int(3, 9), r.int(1, 9)];
        const v = r.int(30, 120);
        const n = (v - b) / a;
        return {
          prompt: `Is ${v} in the sequence $${a}n + ${b}$?`,
          answer: Number.isInteger(n)
            ? `Yes: the ${ordinal(n)} term`
            : `No: $${a}n = ${v - b}$ isn't whole`,
        };
      },
    },
    {
      prompt: "A sequence has nth term $5n + \\square $ and first term 8. What is □?",
      answer: "3",
      vary: (r) => {
        const [a, b] = [r.int(2, 9), r.int(1, 12)];
        return {
          prompt: `A sequence has nth term $${a}n + \\square $ and first term ${a + b}. What is □?`,
          answer: `${b}`,
        };
      },
    },
  ],
  contexts: [
    {
      problem: "Tables in a row seat 6, 10, 14, … people. How many seats at 50 tables?",
      steps: [
        { step: "The nth term", result: "$4n + 2$" },
        { step: "Put in n = 50", result: "$200 + 2 = 202$" },
      ],
      answer: "202 seats",
    },
    {
      problem: "A taxi meter reads £5, £7, £9, … after 1, 2, 3 miles. What after 20 miles?",
      steps: [
        { step: "The nth term", result: "$2n + 3$" },
        { step: "Put in n = 20", result: "$40 + 3 = 43$" },
      ],
      answer: "£43",
    },
  ],
  exit: [
    { prompt: "Find the nth term of 3, 5, 7, 9, …", answer: "$2n + 1$" },
    { prompt: "The nth term is $3n - 2$. Which term is 61?", answer: "The 21st" },
    { prompt: "Fence panels need 4, 7, 10, … posts. How many for 30 panels?", answer: "91" },
  ],
};

export const y8ExpressionsPlans: TeachPlan[] = [twoBrackets, negatives, model, nthTerm];
