// Teacher plans for GCSE Foundation, Proof and identities: equations and identities, showing two
// expressions are equal, and algebra in an argument. Each opens with the pupil lesson's real-world
// problem.
import type { TeachPlan } from "./teach-plan.ts";
import { poly } from "./vary.ts";

const equationIdentity: TeachPlan = {
  lesson: "gf-proof/equation-identity",
  preflight: [
    { prompt: "Solve $3x + 2 = 11$.", answer: "3", reteach: "Take 2: $3x = 9$; then ÷ 3." },
    { prompt: "Expand $3(x + 2)$.", answer: "$3x + 6$", reteach: "Times each term inside by 3." },
    {
      prompt: "≡ means…",
      answer: "Identically equal",
      reteach: "True for every value of the letter.",
    },
  ],
  problem: {
    title: "Two price tags",
    context: "One shop's price is $3(x + 2)$; another's is $3x + 6$. A third says $3x + 2 = 11$.",
    find: "Which is always true.",
    steps: [
      { step: "Expand and simplify both sides", result: "$3(x + 2) = 3x + 6$" },
      { step: "The same? An identity", result: "$3(x + 2) \\equiv 3x + 6$" },
      { step: "Different? An equation", result: "$3x + 2 = 11$: only $x = 3$" },
    ],
    answer: "$3(x + 2) \\equiv 3x + 6$",
  },
  nonExample: {
    text: "$F = ma$",
    why: "A formula: it links quantities. Not an identity or an equation to solve.",
  },
  hinge: {
    prompt: "Is $(x + 1)^2 \\equiv x^2 + 1$?",
    options: [
      { text: "Yes: $x = 0$ works", means: "One value isn't enough." },
      { text: "No: it's $x^2 + 2x + 1$", correct: true, means: "$x = 1$ gives 4 and 2." },
      { text: "Yes: both have $x^2$", means: "The middle term is missing." },
    ],
  },
  faded: [
    {
      problem: "$a + b \\equiv b + a$ is…",
      steps: [
        { step: "Try any values", result: "always equal" },
        { step: "So", result: "an identity" },
      ],
      answer: "An identity",
    },
    {
      problem: "Is $x^2 + 2x \\equiv x(x + 2)$?",
      steps: [
        { step: "Expand the right", result: "$x^2 + 2x$" },
        { step: "Same", result: "yes" },
      ],
      answer: "Yes",
    },
    {
      problem: "Is $2(x - 3) \\equiv 2x - 3$?",
      steps: [
        { step: "Expand", result: "$2x - 6$" },
        { step: "Compare", result: "−6 vs −3" },
        { step: "So", result: "no: an equation with no solution" },
      ],
      answer: "No",
    },
  ],
  youDo: {
    problem: "Is $(x + 3)(x - 3) \\equiv x^2 - 9$? Show why.",
    steps: [
      { step: "Expand and simplify both sides", result: "$x^2 - 3x + 3x - 9$" },
      { step: "Collect", result: "$x^2 - 9$" },
      { step: "The same? An identity", result: "yes: ≡" },
    ],
    answer: "Yes: an identity",
  },
  change: [
    {
      prompt: "$(x + 1)^2 \\equiv x^2 + 1$?",
      answer: "No: it's $x^2 + 2x + 1$",
      vary: (r) => {
        const p = r.int(1, 9);
        return {
          prompt: `$(x + ${p})^2 \\equiv x^2 + ${p * p}$?`,
          answer: `No: it's $${poly([1, "x^2"], [2 * p, "x"], [p * p, ""])}$`,
        };
      },
    },
    {
      prompt: "$(x + 1)^2 \\equiv x^2 + 2x + 1$?",
      changed: "Middle term.",
      answer: "Yes",
      vary: (r) => {
        const p = r.int(1, 9);
        return {
          prompt: `$(x + ${p})^2 \\equiv ${poly([1, "x^2"], [2 * p, "x"], [p * p, ""])}$?`,
          answer: "Yes",
        };
      },
    },
    {
      prompt: "$(x - 1)^2 \\equiv x^2 - 2x + 1$?",
      changed: "Minus.",
      answer: "Yes",
      vary: (r) => {
        const p = r.int(1, 9);
        return {
          prompt: `$(x - ${p})^2 \\equiv ${poly([1, "x^2"], [-2 * p, "x"], [p * p, ""])}$?`,
          answer: "Yes",
        };
      },
    },
    {
      prompt: "$(x - 1)^2 \\equiv x^2 - 1$?",
      changed: "Missing term.",
      answer: "No: $x^2 - 2x + 1$",
      vary: (r) => {
        const p = r.int(1, 9);
        return {
          prompt: `$(x - ${p})^2 \\equiv x^2 - ${p * p}$?`,
          answer: `No: $${poly([1, "x^2"], [-2 * p, "x"], [p * p, ""])}$`,
        };
      },
    },
    {
      prompt: "$(x + 1)(x - 1) \\equiv x^2 - 1$?",
      changed: "One of each.",
      answer: "Yes",
      vary: (r) => {
        const p = r.int(1, 12);
        return { prompt: `$(x + ${p})(x - ${p}) \\equiv x^2 - ${p * p}$?`, answer: "Yes" };
      },
    },
  ],
  unknown: [
    {
      prompt: "$F = ma$ is…",
      answer: "A formula",
      vary: (r) => {
        const f = r.pick([
          "F = ma",
          "v = u + at",
          "A = lw",
          "V = IR",
          "C = \\pi d",
          "s = \\frac{d}{t}",
        ]);
        return { prompt: `$${f}$ is…`, answer: "A formula" };
      },
    },
    { prompt: "≡ means…", answer: "Identically equal" },
    {
      prompt: "$4(x + \\square) \\equiv 4x + 12$. Find □.",
      answer: "3",
      vary: (r) => {
        const [k, m] = [r.int(2, 9), r.int(1, 9)];
        return { prompt: `$${k}(x + \\square) \\equiv ${k}x + ${k * m}$. Find □.`, answer: `${m}` };
      },
    },
    {
      prompt: "Is $2x + 5 = 11$ an identity?",
      answer: "No: an equation",
      vary: (r) => {
        const [a, b, x] = [r.int(2, 9), r.int(1, 9), r.int(1, 9)];
        return {
          prompt: `Is $${a}x + ${b} = ${a * x + b}$ an identity?`,
          answer: "No: an equation",
        };
      },
    },
  ],
  contexts: [
    {
      problem: "Two quotes: £$(50 + 20h)$ and £$10(5 + 2h)$. Always the same?",
      steps: [
        { step: "Expand", result: "$50 + 20h$" },
        { step: "So", result: "yes: identical" },
      ],
      answer: "Yes",
    },
    {
      problem: "A recipe: “$2(n + 1)$ eggs” or “$2n + 1$ eggs”. Same?",
      steps: [
        { step: "Expand", result: "$2n + 2$" },
        { step: "Compare", result: "differs by 1" },
      ],
      answer: "No",
    },
  ],
  exit: [
    { prompt: "$a + b \\equiv b + a$ is…", answer: "An identity" },
    { prompt: "$F = ma$ is…", answer: "A formula" },
    { prompt: "Is $5(x - 2) \\equiv 5x - 10$?", answer: "Yes" },
  ],
};

const showEquivalent: TeachPlan = {
  lesson: "gf-proof/show-equivalent",
  preflight: [
    {
      prompt: "Expand $(x + 3)^2$.",
      answer: "$x^2 + 6x + 9$",
      reteach: "Write it as $(x + 3)(x + 3)$ and use a grid.",
    },
    { prompt: "Expand $x(x + 6)$.", answer: "$x^2 + 6x$", reteach: "Times each term inside by x." },
    {
      prompt: "Expand $(x - 2)^2$.",
      answer: "$x^2 - 4x + 4$",
      reteach: "$(x - 2)(x - 2)$: $-2 \\times -2 = +4$.",
    },
  ],
  problem: {
    title: "The garden path",
    context: "A square garden of side $x + 3$ has a 3 m square cut out: $(x + 3)^2 - 9$ m².",
    find: "Whether that's the same as $x(x + 6)$.",
    steps: [
      { step: "Start with the messier side", result: "$(x + 3)^2 - 9$" },
      { step: "Expand, one step a line", result: "$x^2 + 6x + 9 - 9 = x^2 + 6x$" },
      { step: "Stop when it matches", result: "$= x(x + 6)$ ✓" },
    ],
    answer: "Yes",
  },
  nonExample: {
    text: "Trying $x = 1$: both give 7.",
    why: "One example isn't a proof. Show it for every x.",
  },
  hinge: {
    prompt: "Show $(x - 2)^2 + 4x \\equiv x^2 + 4$. The first line is…",
    options: [
      { text: "$x^2 + 4 + 4x$", means: "Missed the $-4x$." },
      { text: "$x^2 - 4x + 4 + 4x$", correct: true, means: "Then it simplifies to $x^2 + 4$." },
      { text: "$x^2 - 4 + 4x$", means: "$-2 \\times -2 = +4$." },
    ],
  },
  faded: [
    {
      problem: "Simplify $2(x + 3) + 4$.",
      steps: [
        { step: "Expand", result: "$2x + 6 + 4$" },
        { step: "Collect", result: "$2x + 10$" },
      ],
      answer: "$2x + 10$",
    },
    {
      problem: "Show $(x + 1)^2 - 1 \\equiv x(x + 2)$.",
      steps: [
        { step: "Expand", result: "$x^2 + 2x + 1 - 1$" },
        { step: "Simplify", result: "$x^2 + 2x = x(x + 2)$" },
      ],
      answer: "$x(x + 2)$ ✓",
    },
    {
      problem: "Show $3(x + 4) - 2(x + 1) \\equiv x + 10$.",
      steps: [
        { step: "Expand", result: "$3x + 12 - 2x - 2$" },
        { step: "Collect", result: "$x + 10$" },
        { step: "Matches", result: "✓" },
      ],
      answer: "$x + 10$ ✓",
    },
  ],
  youDo: {
    problem: "Show that $(x + 5)^2 - 25 \\equiv x(x + 10)$.",
    steps: [
      { step: "Start with the messier side", result: "$(x + 5)^2 - 25$" },
      { step: "Expand, one step a line", result: "$x^2 + 10x + 25 - 25$" },
      { step: "Stop when it matches", result: "$x^2 + 10x = x(x + 10)$ ✓" },
    ],
    answer: "Shown",
  },
  change: [
    {
      prompt: "$(x - 2)^2$",
      answer: "$x^2 - 4x + 4$",
      vary: (r) => {
        const p = r.int(1, 12);
        return {
          prompt: `$(x - ${p})^2$`,
          answer: `$${poly([1, "x^2"], [-2 * p, "x"], [p * p, ""])}$`,
        };
      },
    },
    {
      prompt: "$(x + 2)^2$",
      changed: "Plus.",
      answer: "$x^2 + 4x + 4$",
      vary: (r) => {
        const p = r.int(1, 12);
        return {
          prompt: `$(x + ${p})^2$`,
          answer: `$${poly([1, "x^2"], [2 * p, "x"], [p * p, ""])}$`,
        };
      },
    },
    {
      prompt: "$(x + 3)^2$",
      changed: "3.",
      answer: "$x^2 + 6x + 9$",
      vary: (r) => {
        const p = r.int(1, 12);
        return {
          prompt: `$(x + ${p})^2$`,
          answer: `$${poly([1, "x^2"], [2 * p, "x"], [p * p, ""])}$`,
        };
      },
    },
    {
      prompt: "$(x + 3)^2 - 9$",
      changed: "Minus 9.",
      answer: "$x^2 + 6x$",
      vary: (r) => {
        const p = r.int(1, 12);
        return {
          prompt: `$(x + ${p})^2 - ${p * p}$`,
          answer: `$${poly([1, "x^2"], [2 * p, "x"])}$`,
        };
      },
    },
    {
      prompt: "$(x + 3)^2 - 6x$",
      changed: "Minus 6x.",
      answer: "$x^2 + 9$",
      vary: (r) => {
        const p = r.int(1, 12);
        return { prompt: `$(x + ${p})^2 - ${2 * p}x$`, answer: `$x^2 + ${p * p}$` };
      },
    },
  ],
  unknown: [
    { prompt: "In a “show that”, the marks are for…", answer: "The steps" },
    {
      prompt: "$(x + \\square)^2 \\equiv x^2 + 8x + 16$. Find □.",
      answer: "4",
      vary: (r) => {
        const p = r.int(1, 12);
        return {
          prompt: `$(x + \\square)^2 \\equiv ${poly([1, "x^2"], [2 * p, "x"], [p * p, ""])}$. Find □.`,
          answer: `${p}`,
        };
      },
    },
    { prompt: "Which side do you start from?", answer: "The messier one" },
    { prompt: "Can you work on both sides at once?", answer: "Better to go one side to the other" },
  ],
  contexts: [
    {
      problem: "A frame: outer square $(x + 2)$, inner square x. Show its area is $4x + 4$.",
      steps: [
        { step: "$(x + 2)^2 - x^2$", result: "$x^2 + 4x + 4 - x^2$" },
        { step: "Simplify", result: "$4x + 4$ ✓" },
      ],
      answer: "$4x + 4$",
    },
    {
      problem: "A rectangle $(x + 1)$ by $(x + 4)$. Show its area is $x^2 + 5x + 4$.",
      steps: [
        { step: "Grid", result: "$x^2 + 4x + x + 4$" },
        { step: "Collect", result: "$x^2 + 5x + 4$ ✓" },
      ],
      answer: "$x^2 + 5x + 4$",
    },
  ],
  exit: [
    { prompt: "$2(x + 3) + 4 \\equiv$", answer: "$2x + 10$" },
    { prompt: "$(x + 1)^2 - 1 \\equiv$", answer: "$x(x + 2)$" },
    { prompt: "Show $4(x + 2) - 3 \\equiv 4x + 5$: the first line?", answer: "$4x + 8 - 3$" },
  ],
};

const argument: TeachPlan = {
  lesson: "gf-proof/argument",
  preflight: [
    { prompt: "$4 + 5 + 6$", answer: "15", reteach: "Add in order: 9, then 15." },
    {
      prompt: "Simplify $n + (n + 1) + (n + 2)$.",
      answer: "$3n + 3$",
      reteach: "Three ns and the numbers 1 + 2.",
    },
    {
      prompt: "An even number can be written…",
      answer: "$2n$",
      reteach: "Even numbers are 2 times a whole number.",
    },
  ],
  problem: {
    title: "Three days' steps",
    context: "Lily walks a whole number of km on three days in a row: n, n + 1, then n + 2.",
    find: "Whether her total is always a multiple of 3.",
    steps: [
      { step: "Write the numbers with n", result: "$n + (n + 1) + (n + 2)$" },
      { step: "Simplify", result: "$3n + 3$" },
      { step: "Factorise to show it", result: "$3(n + 1)$: a multiple of 3" },
    ],
    answer: "Yes: $3(n + 1)$",
  },
  nonExample: {
    text: "Checking 4 + 5 + 6 = 15 and 10 + 11 + 12 = 33.",
    why: "Examples suggest a rule; they don't prove it for every n.",
  },
  hinge: {
    prompt: "To prove odd + odd is even, use…",
    options: [
      { text: "$2n + 1$ and $2n + 1$", means: "That's the same odd number twice." },
      { text: "$2a + 1$ and $2b + 1$", correct: true, means: "Any two odd numbers." },
      { text: "3 and 5", means: "Just one example." },
    ],
  },
  faded: [
    {
      problem: "An even number is…",
      steps: [
        { step: "2 times", result: "a whole number" },
        { step: "So", result: "$2n$" },
      ],
      answer: "$2n$",
    },
    {
      problem: "$2(3n + 2)$ is always…",
      steps: [
        { step: "2 times a whole number", result: "yes" },
        { step: "So", result: "even" },
      ],
      answer: "Even",
    },
    {
      problem: "Prove even + even is even.",
      steps: [
        { step: "Write", result: "$2a + 2b$" },
        { step: "Factorise", result: "$2(a + b)$" },
        { step: "So", result: "even" },
      ],
      answer: "$2(a + b)$: even",
    },
  ],
  youDo: {
    problem: "Prove that the sum of two consecutive odd numbers is a multiple of 4.",
    steps: [
      { step: "Write the numbers with n", result: "$2n + 1$ and $2n + 3$" },
      { step: "Simplify", result: "$4n + 4$" },
      { step: "Factorise to show it", result: "$4(n + 1)$: a multiple of 4" },
    ],
    answer: "$4(n + 1)$",
  },
  change: [
    {
      prompt: "$2(3n + 2)$ is always…",
      answer: "Even",
      vary: (r) => {
        const [b, c] = [r.int(2, 9), r.int(1, 9)];
        return { prompt: `$2(${b}n + ${c})$ is always…`, answer: "Even" };
      },
    },
    {
      prompt: "$2(3n + 2) + 1$?",
      changed: "Plus 1.",
      answer: "Odd",
      vary: (r) => {
        const [b, c] = [r.int(2, 9), r.int(1, 9)];
        return { prompt: `$2(${b}n + ${c}) + 1$?`, answer: "Odd" };
      },
    },
    {
      prompt: "$3(n + 1)$?",
      changed: "3 outside.",
      answer: "A multiple of 3",
      vary: (r) => {
        const [k, c] = [r.int(3, 9), r.int(1, 9)];
        return { prompt: `$${k}(n + ${c})$?`, answer: `A multiple of ${k}` };
      },
    },
    {
      prompt: "$6n + 4$?",
      changed: "Expanded.",
      answer: "Even",
      vary: (r) => {
        const [a, c] = [2 * r.int(2, 6), 2 * r.int(1, 6)];
        return { prompt: `$${a}n + ${c}$?`, answer: "Even" };
      },
    },
    {
      prompt: "$6n + 3$?",
      changed: "Plus 3.",
      answer: "Odd, and a multiple of 3",
      vary: (r) => {
        const [a, c] = [6 * r.int(1, 3), r.pick([3, 9, 15, 21])];
        return { prompt: `$${a}n + ${c}$?`, answer: "Odd, and a multiple of 3" };
      },
    },
  ],
  unknown: [
    { prompt: "Examples can…", answer: "Suggest a rule" },
    { prompt: "An odd number can be written…", answer: "$2n + 1$" },
    { prompt: "One counter-example can…", answer: "Disprove a claim" },
    { prompt: "Prove n(n + 1) is even: why?", answer: "One of n, n + 1 is even" },
  ],
  contexts: [
    {
      problem: "Sam says: “Square numbers are never odd.” Disprove it.",
      steps: [
        { step: "Try", result: "$3^2 = 9$" },
        { step: "9 is odd", result: "false" },
      ],
      answer: "9 is an odd square",
    },
    {
      problem: "Tickets come in pairs. Prove two pairs give an even number of tickets.",
      steps: [
        { step: "Pairs", result: "$2a + 2b$" },
        { step: "Factorise", result: "$2(a + b)$: even" },
      ],
      answer: "$2(a + b)$",
    },
  ],
  exit: [
    { prompt: "An even number:", answer: "$2n$" },
    { prompt: "$2(3n + 2)$ is always…", answer: "Even" },
    {
      prompt: "Prove the sum of five consecutive numbers is a multiple of 5: the key line?",
      answer: "$5n + 10 = 5(n + 2)$",
    },
  ],
};

export const gfProofPlans: TeachPlan[] = [equationIdentity, showEquivalent, argument];
