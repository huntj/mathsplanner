// Teacher plans for GCSE Foundation, Equations: one-sided equations, unknowns on both sides,
// brackets, and forming equations. Each opens with the pupil lesson's real-world problem.
import type { TeachPlan } from "./teach-plan.ts";
import { tn, ln, range, reject, draw, poly } from "./vary.ts";

const oneSide: TeachPlan = {
  lesson: "gf-equations/one-side",
  preflight: [
    { prompt: "Work out $23 + 7$.", answer: "30", reteach: "Count on 7 from 23: 24, 25, … 30." },
    {
      prompt: "Work out $30 \\div 5$.",
      answer: "6",
      reteach: "How many 5s make 30? Count in fives: 6.",
    },
    {
      prompt: "What undoes − 7?",
      answer: "+ 7",
      reteach: "Inverse operations undo each other: add undoes take away.",
    },
  ],
  problem: {
    title: "The taxi",
    context: "A taxi charges £5 a mile, minus a £7 discount. Your ride costs £23.",
    find: "How many miles it was.",
    steps: [
      { step: "Write it", result: "$5x - 7 = 23$" },
      { step: "Undo the − first, on both sides", result: "$5x = 30$" },
      { step: "Then undo the ×; check", result: "$x = 6$: $30 - 7 = 23$ ✓" },
    ],
    answer: "6 miles",
  },
  nonExample: {
    text: "$5 \\times 6 - 7$",
    why: "No unknown: just work it out. Nothing to undo.",
  },
  hinge: {
    prompt: "Solve $6x - 4 = 20$.",
    options: [
      { text: "$2\\frac23$", means: "Took 4 away instead of adding." },
      { text: "4", correct: true, means: "$6x = 24$." },
      { text: "24", means: "Stopped at $6x = 24$." },
    ],
  },
  faded: [
    {
      problem: "Solve $2x + 5 = 17$.",
      steps: [
        { step: "Undo + 5", result: "$2x = 12$" },
        { step: "Undo × 2", result: "$x = 6$" },
      ],
      answer: "6",
    },
    {
      problem: "Solve $\\frac{x}{5} = 4$.",
      steps: [
        { step: "Undo ÷ 5", result: "$x = 4 \\times 5$" },
        { step: "So", result: "20" },
      ],
      answer: "20",
    },
    {
      problem: "Solve $10 - 3x = 4$.",
      steps: [
        { step: "Take 10 from both sides", result: "$-3x = -6$" },
        { step: "Divide by −3", result: "$x = 2$" },
        { step: "Check", result: "$10 - 6 = 4$ ✓" },
      ],
      answer: "2",
    },
  ],
  youDo: {
    problem:
      "A gym charges £20 to join and £15 a month. Ana has paid £110. Write and solve an equation.",
    steps: [
      { step: "Write it", result: "$15m + 20 = 110$" },
      { step: "Undo the + first, on both sides", result: "$15m = 90$" },
      { step: "Then undo the ×; check", result: "$m = 6$: $90 + 20 = 110$ ✓" },
    ],
    answer: "6 months",
  },
  change: [
    {
      prompt: "$5x - 3 = 22$",
      answer: "5",
      vary: (r) => {
        const [a, x, b] = [r.int(2, 9), r.int(1, 12), r.int(1, 9)];
        return { prompt: `$${a}x - ${b} = ${ln(a * x - b)}$`, answer: `${x}` };
      },
    },
    {
      prompt: "$5x + 3 = 23$",
      changed: "Plus.",
      answer: "4",
      vary: (r) => {
        const [a, x, b] = [r.int(2, 9), r.int(1, 12), r.int(1, 9)];
        return { prompt: `$${a}x + ${b} = ${a * x + b}$`, answer: `${x}` };
      },
    },
    {
      prompt: "$\\frac{x}{5} - 3 = 2$",
      changed: "Divide.",
      answer: "25",
      vary: (r) => {
        const [a, q] = [r.int(2, 6), r.int(2, 10)];
        const b = r.int(1, q - 1);
        return { prompt: `$\\frac{x}{${a}} - ${b} = ${q - b}$`, answer: `${a * q}` };
      },
    },
    {
      prompt: "$3 - 5x = -22$",
      changed: "Minus 5x.",
      answer: "5",
      vary: (r) => {
        const [a, x, b] = [r.int(2, 9), r.int(2, 9), r.int(1, 9)];
        if (b - a * x >= 0) reject();
        return { prompt: `$${b} - ${a}x = ${ln(b - a * x)}$`, answer: `${x}` };
      },
    },
    {
      prompt: "$5x + 3 = -7$",
      changed: "Negative.",
      answer: "−2",
      vary: (r) => {
        const [a, x, b] = [r.int(2, 9), r.int(-6, -1), r.int(1, 9)];
        if (a * x + b >= 0) reject();
        return { prompt: `$${a}x + ${b} = ${ln(a * x + b)}$`, answer: tn(x) };
      },
    },
  ],
  unknown: [
    {
      prompt: "Write an equation with solution $x = 3$.",
      answer: "Such as $2x + 1 = 7$",
      vary: (r) => {
        const [x, a, c] = [r.int(2, 12), r.int(2, 5), r.int(1, 9)];
        return {
          prompt: `Write an equation with solution $x = ${x}$.`,
          answer: `Such as $${a}x + ${c} = ${a * x + c}$`,
        };
      },
    },
    {
      prompt: "$4x + \\square = 30$ has solution $x = 6$. Find □.",
      answer: "6",
      vary: (r) => {
        const [a, x, b] = [r.int(2, 9), r.int(2, 12), r.int(1, 12)];
        return {
          prompt: `$${a}x + \\square = ${a * x + b}$ has solution $x = ${x}$. Find □.`,
          answer: `${b}`,
        };
      },
    },
    {
      prompt: "$\\square x - 2 = 13$ has solution $x = 5$. Find □.",
      answer: "3",
      vary: (r) => {
        const [a, x, b] = [r.int(2, 9), r.int(2, 12), r.int(1, 9)];
        return {
          prompt: `$\\square x - ${b} = ${a * x - b}$ has solution $x = ${x}$. Find □.`,
          answer: `${a}`,
        };
      },
    },
    { prompt: "Why check by putting the answer back in?", answer: "To catch a slip" },
  ],
  contexts: [
    {
      problem: "Three cinema tickets and a £4 popcorn cost £31. One ticket?",
      steps: [
        { step: "Equation", result: "$3t + 4 = 31$" },
        { step: "Solve", result: "$t = 9$" },
      ],
      answer: "£9",
    },
    {
      problem: "A plumber's £40 call-out plus £25 an hour comes to £115. Hours?",
      steps: [
        { step: "Equation", result: "$25h + 40 = 115$" },
        { step: "Solve", result: "$h = 3$" },
      ],
      answer: "3 hours",
    },
  ],
  exit: [
    { prompt: "$2x + 5 = 17$", answer: "6" },
    { prompt: "$10 - 3x = 4$", answer: "2" },
    { prompt: "5 pens and a £2 ruler cost £9.50. One pen?", answer: "£1.50" },
  ],
};

const bothSides: TeachPlan = {
  lesson: "gf-equations/both-sides",
  preflight: [
    {
      prompt: "Simplify $5x - 2x$.",
      answer: "$3x$",
      reteach: "5 lots of x take away 2 lots leaves 3 lots.",
    },
    { prompt: "Solve $3x = 12$.", answer: "4", reteach: "Divide both sides by 3." },
    { prompt: "Solve $3x + 9 = 3$.", answer: "−2", reteach: "Take 9 from both sides: $3x = -6$." },
  ],
  problem: {
    title: "Two phone plans",
    context: "Plan A costs £5 plus £2 a GB. Plan B costs £17 plus 50p a GB.",
    find: "For how much data they cost the same.",
    steps: [
      { step: "Write it", result: "$5 + 2x = 17 + 0.5x$" },
      { step: "Take the smaller x term from both sides", result: "$5 + 1.5x = 17$" },
      { step: "Solve the one-sided equation", result: "$1.5x = 12$, $x = 8$" },
    ],
    answer: "8 GB",
  },
  nonExample: {
    text: "$5 + 2x = 21$",
    why: "x on one side only: solve it directly.",
  },
  hinge: {
    prompt: "Solve $4x + 9 = x + 3$.",
    options: [
      { text: "4", means: "Added 9 instead of subtracting." },
      { text: "−2", correct: true, means: "$3x = -6$." },
      { text: "−1.2", means: "Added the x terms: $5x = -6$." },
    ],
  },
  faded: [
    {
      problem: "Solve $5x + 1 = 3x + 9$.",
      steps: [
        { step: "Take 3x", result: "$2x + 1 = 9$" },
        { step: "Solve", result: "$x = 4$" },
      ],
      answer: "4",
    },
    {
      problem: "Solve $x + 12 = 4x$.",
      steps: [
        { step: "Take x", result: "$12 = 3x$" },
        { step: "Solve", result: "$x = 4$" },
      ],
      answer: "4",
    },
    {
      problem: "Solve $3x + 10 = 5x + 2$.",
      steps: [
        { step: "Smaller x term", result: "3x" },
        { step: "Take it", result: "$10 = 2x + 2$" },
        { step: "Solve", result: "$x = 4$" },
      ],
      answer: "4",
    },
  ],
  youDo: {
    problem: "Solve $6x - 5 = 2x + 11$.",
    steps: [
      { step: "Find the smaller x term", result: "2x" },
      { step: "Take it from both sides", result: "$4x - 5 = 11$" },
      { step: "Solve the one-sided equation", result: "$4x = 16$, $x = 4$" },
    ],
    answer: "4",
  },
  change: [
    {
      prompt: "$5x + 8 = x + 20$",
      answer: "3",
      vary: (r) => {
        const [[a, c], x, b] = [
          draw(r, range(1, 9), 2, (p, q) => p > q),
          r.int(1, 9),
          r.int(1, 12),
        ];
        return {
          prompt: `$${poly([a, "x"], [b, ""])} = ${poly([c, "x"], [(a - c) * x + b, ""])}$`,
          answer: `${x}`,
        };
      },
    },
    {
      prompt: "$5x + 8 = x + 4$",
      changed: "4.",
      answer: "−1",
      vary: (r) => {
        const [[a, c], x, b] = [
          draw(r, range(1, 9), 2, (p, q) => p > q),
          r.int(-5, -1),
          r.int(2, 20),
        ];
        const d = (a - c) * x + b;
        if (d <= 0) reject();
        return {
          prompt: `$${poly([a, "x"], [b, ""])} = ${poly([c, "x"], [d, ""])}$`,
          answer: tn(x),
        };
      },
    },
    {
      prompt: "$5x - 8 = x + 4$",
      changed: "Minus 8.",
      answer: "3",
      vary: (r) => {
        const [[a, c], x, b] = [
          draw(r, range(1, 9), 2, (p, q) => p > q),
          r.int(1, 9),
          r.int(1, 12),
        ];
        const d = (a - c) * x - b;
        if (d <= 0) reject();
        return {
          prompt: `$${poly([a, "x"], [-b, ""])} = ${poly([c, "x"], [d, ""])}$`,
          answer: `${x}`,
        };
      },
    },
    {
      prompt: "$x + 8 = 5x + 4$",
      changed: "Swapped.",
      answer: "1",
      vary: (r) => {
        const [[a, c], x, b] = [
          draw(r, range(1, 9), 2, (p, q) => p > q),
          r.int(1, 9),
          r.int(1, 12),
        ];
        return {
          prompt: `$${poly([c, "x"], [(a - c) * x + b, ""])} = ${poly([a, "x"], [b, ""])}$`,
          answer: `${x}`,
        };
      },
    },
    {
      prompt: "$x + 8 = 5x$",
      changed: "No 4.",
      answer: "2",
      vary: (r) => {
        const [a, x] = [r.int(2, 9), r.int(1, 9)];
        return { prompt: `$x + ${(a - 1) * x} = ${a}x$`, answer: `${x}` };
      },
    },
  ],
  unknown: [
    {
      prompt: "$3x + \\square = x + 10$ has solution 3. Find □.",
      answer: "4",
      vary: (r) => {
        const [[a, c], x, b] = [
          draw(r, range(1, 9), 2, (p, q) => p > q),
          r.int(1, 9),
          r.int(1, 12),
        ];
        return {
          prompt: `$${a}x + \\square = ${poly([c, "x"], [(a - c) * x + b, ""])}$ has solution ${x}. Find □.`,
          answer: `${b}`,
        };
      },
    },
    {
      prompt: "Which term do you take first in $2x + 7 = 9x$?",
      answer: "2x",
      vary: (r) => {
        const [[a, c], b] = [draw(r, range(2, 12), 2, (p, q) => p < q), r.int(1, 20)];
        return {
          prompt: `Which term do you take first in $${a}x + ${b} = ${c}x$?`,
          answer: `${a}x`,
        };
      },
    },
    { prompt: "Can the answer be negative?", answer: "Yes" },
    {
      prompt: "$7x = 7x + 1$: solutions?",
      answer: "None",
      vary: (r) => {
        const [a, b] = [r.int(2, 12), r.int(1, 9)];
        return { prompt: `$${a}x = ${a}x + ${b}$: solutions?`, answer: "None" };
      },
    },
  ],
  contexts: [
    {
      problem: "Gym A: £30 plus £5 a visit. Gym B: £10 a visit. When are they equal?",
      steps: [
        { step: "Equation", result: "$30 + 5v = 10v$" },
        { step: "Solve", result: "$v = 6$" },
      ],
      answer: "6 visits",
    },
    {
      problem: "Sam has £20 and saves £3 a week. Kit has £8 and saves £5 a week. When equal?",
      steps: [
        { step: "Equation", result: "$20 + 3w = 8 + 5w$" },
        { step: "Solve", result: "$w = 6$" },
      ],
      answer: "6 weeks",
    },
  ],
  exit: [
    { prompt: "$5x + 1 = 3x + 9$", answer: "4" },
    { prompt: "$x + 12 = 4x$", answer: "4" },
    {
      prompt: "Hire A: £20 + £4 an hour. Hire B: £8 an hour. Equal after how long?",
      answer: "5 hours",
    },
  ],
};

const brackets: TeachPlan = {
  lesson: "gf-equations/brackets",
  preflight: [
    { prompt: "Expand $4(t + 3)$.", answer: "$4t + 12$", reteach: "Times each term inside by 4." },
    { prompt: "Solve $4t = 56$.", answer: "14", reteach: "Divide both sides by 4." },
    {
      prompt: "Expand $-3(x - 4)$.",
      answer: "$-3x + 12$",
      reteach: "$-3 \\times -4$ is $+12$: two negatives.",
    },
  ],
  problem: {
    title: "Concert tickets",
    context: "Four friends each pay for a ticket plus a £3 booking fee. They pay £68 in all.",
    find: "The price of a ticket.",
    steps: [
      { step: "Write it", result: "$4(t + 3) = 68$" },
      { step: "Expand every bracket", result: "$4t + 12 = 68$" },
      { step: "Solve as usual", result: "$4t = 56$, $t = 14$" },
    ],
    answer: "£14",
  },
  nonExample: {
    text: "$4t + 3 = 68$",
    why: "Only one fee in all, not each: no bracket to expand.",
  },
  hinge: {
    prompt: "Solve $2(x + 5) = 18$.",
    options: [
      { text: "6.5", means: "Only multiplied the x." },
      { text: "4", correct: true, means: "$2x + 10 = 18$." },
      { text: "13", means: "Took 5 away, but forgot the 2." },
    ],
  },
  faded: [
    {
      problem: "Solve $2(x + 3) = 14$.",
      steps: [
        { step: "Expand", result: "$2x + 6 = 14$" },
        { step: "Solve", result: "$x = 4$" },
      ],
      answer: "4",
    },
    {
      problem: "Solve $3(2x + 1) = 27$.",
      steps: [
        { step: "Expand", result: "$6x + 3 = 27$" },
        { step: "Solve", result: "$x = 4$" },
      ],
      answer: "4",
    },
    {
      problem: "Solve $2(x + 4) = x + 11$.",
      steps: [
        { step: "Expand", result: "$2x + 8 = x + 11$" },
        { step: "Take x", result: "$x + 8 = 11$" },
        { step: "Solve", result: "$x = 3$" },
      ],
      answer: "3",
    },
  ],
  youDo: {
    problem: "Solve $5(x - 2) = 3(x + 4)$.",
    steps: [
      { step: "Expand every bracket", result: "$5x - 10 = 3x + 12$" },
      { step: "Collect like terms", result: "$2x = 22$" },
      { step: "Solve as usual", result: "$x = 11$" },
    ],
    answer: "11",
  },
  change: [
    {
      prompt: "$3(x + 4) = 27$",
      answer: "5",
      vary: (r) => {
        const [a, b, x] = [r.int(2, 9), r.int(1, 9), r.int(1, 12)];
        return { prompt: `$${a}(x + ${b}) = ${a * (x + b)}$`, answer: `${x}` };
      },
    },
    {
      prompt: "$-3(x - 4) = 3$",
      changed: "Negative.",
      answer: "3",
      vary: (r) => {
        const [a, x] = [r.int(2, 9), r.int(1, 8)];
        const b = r.int(x + 1, 12);
        return { prompt: `$-${a}(x - ${b}) = ${a * (b - x)}$`, answer: `${x}` };
      },
    },
    {
      prompt: "$3(x + 4) = x + 20$",
      changed: "x on the right.",
      answer: "4",
      vary: (r) => {
        const [a, b, x] = [r.int(2, 6), r.int(1, 9), r.int(1, 9)];
        return { prompt: `$${a}(x + ${b}) = x + ${a * (x + b) - x}$`, answer: `${x}` };
      },
    },
    {
      prompt: "$3(4 - x) = 6$",
      changed: "Minus x.",
      answer: "2",
      vary: (r) => {
        const [a, x] = [r.int(2, 9), r.int(1, 8)];
        const b = r.int(x + 1, 12);
        return { prompt: `$${a}(${b} - x) = ${a * (b - x)}$`, answer: `${x}` };
      },
    },
    {
      prompt: "$3(x + 4) = 0$",
      changed: "Zero.",
      answer: "−4",
      vary: (r) => {
        const [a, b] = [r.int(2, 9), r.int(1, 12)];
        return { prompt: `$${a}(x + ${b}) = 0$`, answer: tn(-b) };
      },
    },
  ],
  unknown: [
    {
      prompt: "$2(x + \\square) = 16$ has solution 5. Find □.",
      answer: "3",
      vary: (r) => {
        const [a, b, x] = [r.int(2, 9), r.int(1, 9), r.int(1, 12)];
        return {
          prompt: `$${a}(x + \\square) = ${a * (x + b)}$ has solution ${x}. Find □.`,
          answer: `${b}`,
        };
      },
    },
    {
      prompt: "$\\square(x - 1) = 12$ has solution 4. Find □.",
      answer: "4",
      vary: (r) => {
        const [a, b] = [r.int(2, 9), r.int(1, 6)];
        const x = r.int(b + 1, 12);
        return {
          prompt: `$\\square(x - ${b}) = ${a * (x - b)}$ has solution ${x}. Find □.`,
          answer: `${a}`,
        };
      },
    },
    {
      prompt: "Another first step for $4(t + 3) = 68$?",
      answer: "Divide by 4: $t + 3 = 17$",
      vary: (r) => {
        const [a, b, t] = [r.int(2, 9), r.int(1, 9), r.int(2, 15)];
        return {
          prompt: `Another first step for $${a}(t + ${b}) = ${a * (t + b)}$?`,
          answer: `Divide by ${a}: $t + ${b} = ${t + b}$`,
        };
      },
    },
    {
      prompt: "$2(x + 1) = 2x + 2$: solutions?",
      answer: "Every x: an identity",
      vary: (r) => {
        const [a, b] = [r.int(2, 9), r.int(1, 9)];
        return {
          prompt: `$${a}(x + ${b}) = ${a}x + ${a * b}$: solutions?`,
          answer: "Every x: an identity",
        };
      },
    },
  ],
  contexts: [
    {
      problem: "A rectangle is $(x + 3)$ by 5 cm. Its area is 45 cm². Find x.",
      steps: [
        { step: "Equation", result: "$5(x + 3) = 45$" },
        { step: "Solve", result: "$x = 6$" },
      ],
      answer: "6",
    },
    {
      problem: "3 bags each hold a box of n pens plus 2 loose. 36 pens in all. Find n.",
      steps: [
        { step: "Equation", result: "$3(n + 2) = 36$" },
        { step: "Solve", result: "$n = 10$" },
      ],
      answer: "10",
    },
  ],
  exit: [
    { prompt: "$2(x + 3) = 14$", answer: "4" },
    { prompt: "$3(2x + 1) = 27$", answer: "4" },
    {
      prompt: "6 friends pay for a meal plus a £2 tip each: £84 in all. The meal each?",
      answer: "£12",
    },
  ],
};

const form: TeachPlan = {
  lesson: "gf-equations/form",
  preflight: [
    {
      prompt: "Angles in a triangle add to…",
      answer: "180°",
      reteach: "Tear off the corners and they make a straight line.",
    },
    {
      prompt: "Simplify $x + 2x + 3x$.",
      answer: "$6x$",
      reteach: "1 lot, 2 lots and 3 lots of x make 6 lots.",
    },
    {
      prompt: "Angles in a quadrilateral add to…",
      answer: "360°",
      reteach: "Split it into two triangles: $2 \\times 180$.",
    },
  ],
  problem: {
    title: "The kite",
    context: "A triangle on a kite has angles x, 2x and $3x + 30$.",
    find: "The largest angle.",
    steps: [
      { step: "Find the fact", result: "angles add to 180°" },
      { step: "Write and solve", result: "$6x + 30 = 180$, $x = 25$" },
      { step: "Answer the question asked", result: "$3(25) + 30 = 105$" },
    ],
    answer: "105°",
  },
  nonExample: {
    text: "“Simplify $x + 2x + 3x$.”",
    why: "No fact to set it equal to: an expression, not an equation.",
  },
  hinge: {
    prompt: "Pen p pence; pencil 20p less. 2 pens and 3 pencils cost 240p. The equation is…",
    options: [
      { text: "$5p - 20 = 240$", means: "Only took 20 off once." },
      { text: "$5p - 60 = 240$", correct: true, means: "$3(p - 20)$." },
      { text: "$5p = 240$", means: "Forgot the 20p." },
    ],
  },
  faded: [
    {
      problem: "Angles x, x and 2x in a triangle. Find x.",
      steps: [
        { step: "Fact", result: "$4x = 180$" },
        { step: "Solve", result: "45°" },
      ],
      answer: "45°",
    },
    {
      problem: "A square's perimeter: $4(x + 2) = 36$. Find x.",
      steps: [
        { step: "Expand", result: "$4x + 8 = 36$" },
        { step: "Solve", result: "7" },
      ],
      answer: "7",
    },
    {
      problem: "A number × 3, − 4, = 26. The number?",
      steps: [
        { step: "Write", result: "$3n - 4 = 26$" },
        { step: "Solve", result: "$3n = 30$" },
        { step: "So", result: "10" },
      ],
      answer: "10",
    },
  ],
  youDo: {
    problem: "A rectangle is $(2x + 1)$ by $(x + 3)$ cm. Its perimeter is 32 cm. How long is it?",
    steps: [
      { step: "Find the fact", result: "perimeter: $2(2x + 1) + 2(x + 3) = 32$" },
      { step: "Write and solve", result: "$6x + 8 = 32$, $x = 4$" },
      { step: "Answer the question asked", result: "$2(4) + 1 = 9$" },
    ],
    answer: "9 cm",
  },
  change: [
    {
      prompt: "x, 2x, 3x + 30: largest?",
      answer: "105°",
      vary: (r) => {
        const [a, b, x] = [r.int(2, 3), r.int(3, 4), 5 * r.int(2, 6)];
        const c = 180 - (1 + a + b) * x;
        if (a >= b || c <= 0) reject();
        return { prompt: `x, ${a}x, ${b}x + ${c}: largest?`, answer: `${b * x + c}°` };
      },
    },
    {
      prompt: "x, 2x, 3x: largest?",
      changed: "No 30.",
      answer: "90°",
      vary: (r) => {
        const [a, b] = draw(r, range(2, 8), 2, (p, q) => p < q && 180 % (1 + p + q) === 0);
        return { prompt: `x, ${a}x, ${b}x: largest?`, answer: `${(180 / (1 + a + b)) * b}°` };
      },
    },
    {
      prompt: "x, 2x, 3x: smallest?",
      changed: "Smallest.",
      answer: "30°",
      vary: (r) => {
        const [a, b] = draw(r, range(2, 8), 2, (p, q) => p < q && 180 % (1 + p + q) === 0);
        return { prompt: `x, ${a}x, ${b}x: smallest?`, answer: `${180 / (1 + a + b)}°` };
      },
    },
    {
      prompt: "x, 2x, 3x: middle?",
      changed: "Middle.",
      answer: "60°",
      vary: (r) => {
        const [a, b] = draw(r, range(2, 8), 2, (p, q) => p < q && 180 % (1 + p + q) === 0);
        return { prompt: `x, ${a}x, ${b}x: middle?`, answer: `${(180 / (1 + a + b)) * a}°` };
      },
    },
    {
      prompt: "x, x, 3x: largest?",
      changed: "Two x.",
      answer: "108°",
      vary: (r) => {
        const k = r.pick([2, 3, 4, 7, 8, 10]);
        return { prompt: `x, x, ${k}x: largest?`, answer: `${(180 / (2 + k)) * k}°` };
      },
    },
  ],
  unknown: [
    {
      prompt: "Ages: Amy is x, Ben is 3 older. They total 25. Amy?",
      answer: "11",
      vary: (r) => {
        const [x, d] = [r.int(5, 20), r.int(1, 9)];
        return {
          prompt: `Ages: Amy is x, Ben is ${d} older. They total ${2 * x + d}. Amy?`,
          answer: `${x}`,
        };
      },
    },
    {
      prompt: "Two consecutive numbers add to 51. The smaller?",
      answer: "25",
      vary: (r) => {
        const n = r.int(5, 99);
        return {
          prompt: `Two consecutive numbers add to ${2 * n + 1}. The smaller?`,
          answer: `${n}`,
        };
      },
    },
    {
      prompt: "A rectangle is twice as long as wide; perimeter 36. Width?",
      answer: "6",
      vary: (r) => {
        const [[w, k], x] = [
          r.pick([
            ["twice", 2],
            ["three times", 3],
            ["four times", 4],
          ] as const),
          r.int(2, 12),
        ];
        return {
          prompt: `A rectangle is ${w} as long as wide; perimeter ${2 * (x + k * x)}. Width?`,
          answer: `${x}`,
        };
      },
    },
    { prompt: "What's the last step of forming and solving?", answer: "Answer the question asked" },
  ],
  contexts: [
    {
      problem: "Tom has 3 times as many stickers as Jo. Together 48. How many has Tom?",
      steps: [
        { step: "Equation", result: "$x + 3x = 48$" },
        { step: "Solve, answer", result: "$x = 12$; Tom 36" },
      ],
      answer: "36",
    },
    {
      problem: "Isosceles: base angles x, top $x + 30$. Find the top angle.",
      steps: [
        { step: "Equation", result: "$3x + 30 = 180$" },
        { step: "Solve, answer", result: "$x = 50$; top 80°" },
      ],
      answer: "80°",
    },
  ],
  exit: [
    { prompt: "Angles x, x, 2x in a triangle. x?", answer: "45°" },
    { prompt: "Number × 3, − 4, = 26. Number?", answer: "10" },
    { prompt: "A ticket and a £5 programme cost £23. Two tickets?", answer: "£36" },
  ],
};

export const gfEquationsPlans: TeachPlan[] = [oneSide, bothSides, brackets, form];
