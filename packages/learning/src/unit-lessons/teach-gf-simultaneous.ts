// Teacher plans for GCSE Foundation, Simultaneous equations and inequalities: elimination,
// substitution, solving with graphs and solving inequalities. Each opens with the pupil lesson's
// real-world problem.
import type { TeachPlan } from "./teach-plan.ts";
import { tn, ln, range, reject, draw, poly, pt } from "./vary.ts";
import type { Picture } from "./types.ts";

/** Straight lines y = mx + c on a graph. */
const plot = (
  lines: { m: number; c: number }[],
  range = { xMin: -1, xMax: 6, yMin: -1, yMax: 12 },
): Picture => ({ kind: "graph", range, lines });

const elimination: TeachPlan = {
  lesson: "gf-simultaneous/elimination",
  preflight: [
    { prompt: "$10.50 - 9$", answer: "1.5", reteach: "Count on from 9 to 10.50: £1.50." },
    {
      prompt: "Solve $3c + 1.5 = 9$.",
      answer: "2.5",
      reteach: "Take 1.5 from both sides: $3c = 7.5$; then ÷ 3.",
    },
    { prompt: "$(x + y) + (x - y)$", answer: "$2x$", reteach: "The y and −y cancel: two xs left." },
  ],
  problem: {
    title: "Café prices",
    context: "3 coffees and 2 teas cost £10.50. 3 coffees and 1 tea cost £9.",
    find: "What a coffee and a tea cost.",
    steps: [
      { step: "Line up the equations", result: "$3c + 2t = 10.5$; $3c + t = 9$" },
      { step: "Same signs: subtract", result: "$t = 1.5$" },
      { step: "Substitute back", result: "$3c + 1.5 = 9$, $c = 2.5$" },
    ],
    answer: "Coffee £2.50, tea £1.50",
  },
  nonExample: {
    text: "$c + t = 4$ on its own.",
    why: "One equation, two unknowns: many answers. You need two equations.",
  },
  hinge: {
    prompt: "$x + y = 9$, $x - y = 3$. After adding, $x = 6$. Then y is…",
    options: [
      { text: "15", means: "Added 6 instead of subtracting." },
      { text: "3", correct: true, means: "$6 + y = 9$." },
      { text: "−3", means: "Used the second equation wrongly." },
    ],
  },
  faded: [
    {
      problem: "$x + y = 10$, $x - y = 2$.",
      steps: [
        { step: "Opposite signs: add", result: "$2x = 12$, $x = 6$" },
        { step: "Back", result: "$y = 4$" },
      ],
      answer: "$x = 6$, $y = 4$",
    },
    {
      problem: "$3a + b = 14$, $a + b = 6$.",
      steps: [
        { step: "Same signs: subtract", result: "$2a = 8$, $a = 4$" },
        { step: "Back", result: "$b = 2$" },
      ],
      answer: "$a = 4$, $b = 2$",
    },
    {
      problem: "$2x + 3y = 13$, $2x + y = 7$.",
      steps: [
        { step: "Subtract", result: "$2y = 6$" },
        { step: "So", result: "$y = 3$" },
        { step: "Back", result: "$2x = 4$, $x = 2$" },
      ],
      answer: "$x = 2$, $y = 3$",
    },
  ],
  youDo: {
    problem: "2 adult and 3 child tickets cost £27. 2 adult and 1 child cost £19. Find each price.",
    steps: [
      { step: "Line up the equations", result: "$2a + 3c = 27$; $2a + c = 19$" },
      { step: "Same signs: subtract", result: "$2c = 8$, $c = 4$" },
      { step: "Substitute back", result: "$2a + 4 = 19$, $a = 7.5$" },
    ],
    answer: "Adult £7.50, child £4",
  },
  change: [
    {
      prompt: "$x + y = 11$, $x - y = 5$",
      answer: "$x = 8$, $y = 3$",
      vary: (r) => {
        const [y, x] = draw(r, range(1, 12), 2, (a, b) => b - a >= 2);
        return {
          prompt: `$x + y = ${x + y}$, $x - y = ${x - y}$`,
          answer: `$x = ${x}$, $y = ${y}$`,
        };
      },
    },
    {
      prompt: "$x + y = 11$, $x - y = 1$",
      changed: "1.",
      answer: "$x = 6$, $y = 5$",
      vary: (r) => {
        const y = r.int(1, 12);
        return {
          prompt: `$x + y = ${2 * y + 1}$, $x - y = 1$`,
          answer: `$x = ${y + 1}$, $y = ${y}$`,
        };
      },
    },
    {
      prompt: "$x + y = 11$, $x - y = -3$",
      changed: "Negative.",
      answer: "$x = 4$, $y = 7$",
      vary: (r) => {
        const [x, y] = draw(r, range(1, 12), 2, (a, b) => a < b);
        return {
          prompt: `$x + y = ${x + y}$, $x - y = ${x - y}$`,
          answer: `$x = ${x}$, $y = ${y}$`,
        };
      },
    },
    {
      prompt: "$2x + y = 11$, $2x - y = 5$",
      changed: "2x.",
      answer: "$x = 4$, $y = 3$",
      vary: (r) => {
        const [a, x, y] = [r.int(2, 5), r.int(1, 9), r.int(1, 9)];
        return {
          prompt: `$${a}x + y = ${a * x + y}$, $${a}x - y = ${a * x - y}$`,
          answer: `$x = ${x}$, $y = ${y}$`,
        };
      },
    },
    {
      prompt: "$x + 2y = 11$, $x - 2y = -1$",
      changed: "2y.",
      answer: "$x = 5$, $y = 3$",
      vary: (r) => {
        const [b, x, y] = [r.int(2, 5), r.int(1, 9), r.int(1, 9)];
        return {
          prompt: `$x + ${b}y = ${x + b * y}$, $x - ${b}y = ${x - b * y}$`,
          answer: `$x = ${x}$, $y = ${y}$`,
        };
      },
    },
  ],
  unknown: [
    { prompt: "Same signs, same coefficient:", answer: "Subtract" },
    { prompt: "Opposite signs, same coefficient:", answer: "Add" },
    {
      prompt: "Two numbers add to 20 and differ by 6. Find them.",
      answer: "13 and 7",
      vary: (r) => {
        const [b, a] = draw(r, range(1, 30), 2, (p, q) => p < q);
        return {
          prompt: `Two numbers add to ${a + b} and differ by ${a - b}. Find them.`,
          answer: `${a} and ${b}`,
        };
      },
    },
    { prompt: "How do you check?", answer: "Put both values in both equations" },
  ],
  contexts: [
    {
      problem: "2 pens and a ruler cost £3.20. 2 pens and 3 rulers cost £5.60. A ruler?",
      steps: [
        { step: "Subtract", result: "2 rulers = £2.40" },
        { step: "So", result: "£1.20" },
      ],
      answer: "£1.20",
    },
    {
      problem: "A burger and chips: £6. A burger and 2 chips: £8. Chips?",
      steps: [
        { step: "Subtract", result: "1 chips = £2" },
        { step: "Burger", result: "£4" },
      ],
      answer: "Chips £2, burger £4",
    },
  ],
  exit: [
    { prompt: "$x + y = 10$, $x - y = 2$", answer: "$x = 6$, $y = 4$" },
    { prompt: "$3a + b = 14$, $a + b = 6$", answer: "$a = 4$, $b = 2$" },
    {
      prompt: "4 apples and a melon cost £3. 2 apples and a melon cost £2.20. An apple?",
      answer: "40p",
    },
  ],
};

const substitution: TeachPlan = {
  lesson: "gf-simultaneous/substitution",
  preflight: [
    { prompt: "Solve $2b + 4 = 30$.", answer: "13", reteach: "Take 4: $2b = 26$; then halve." },
    { prompt: "If $b = 13$, $b + 4 =$", answer: "17", reteach: "Swap b for 13: $13 + 4$." },
    { prompt: "Simplify $x + (x - 1)$.", answer: "$2x - 1$", reteach: "Two xs, and the −1 stays." },
  ],
  problem: {
    title: "Ages",
    context: "Amy is 4 years older than Ben. Their ages add up to 30.",
    find: "How old each is.",
    steps: [
      { step: "The letter on its own", result: "$a = b + 4$" },
      { step: "Swap it in, in brackets", result: "$(b + 4) + b = 30$" },
      { step: "Solve, then the other", result: "$b = 13$, $a = 17$" },
    ],
    answer: "Ben 13, Amy 17",
  },
  nonExample: {
    text: "$2x + 3y = 13$, $2x + y = 7$",
    why: "No letter on its own, but matching 2x: elimination is quicker.",
  },
  hinge: {
    prompt: "$y = x - 1$, $x + y = 9$. Then x is…",
    options: [
      { text: "4", means: "Took 1 instead of adding: $2x = 8$." },
      { text: "5", correct: true, means: "$2x - 1 = 9$, $2x = 10$." },
      { text: "10", means: "Forgot to halve." },
    ],
  },
  faded: [
    {
      problem: "$y = 2x$, $x + y = 9$.",
      steps: [
        { step: "Swap in", result: "$3x = 9$, $x = 3$" },
        { step: "y", result: "6" },
      ],
      answer: "$x = 3$, $y = 6$",
    },
    {
      problem: "$y = x + 5$, $2x + y = 20$.",
      steps: [
        { step: "Swap in", result: "$3x + 5 = 20$, $x = 5$" },
        { step: "y", result: "10" },
      ],
      answer: "$x = 5$, $y = 10$",
    },
    {
      problem: "$y = 2x - 3$, $5x - y = 12$.",
      steps: [
        { step: "Swap in, in brackets", result: "$5x - (2x - 3) = 12$" },
        { step: "Expand", result: "$3x + 3 = 12$, $x = 3$" },
        { step: "y", result: "3" },
      ],
      answer: "$x = 3$, $y = 3$",
    },
  ],
  youDo: {
    problem: "A rectangle's length is twice its width. Its perimeter is 36 cm. Find both.",
    steps: [
      { step: "The letter on its own", result: "$l = 2w$" },
      { step: "Swap it in", result: "$2(2w) + 2w = 36$" },
      { step: "Solve, then the other", result: "$w = 6$, $l = 12$" },
    ],
    answer: "Width 6 cm, length 12 cm",
  },
  change: [
    {
      prompt: "$y = 2x - 3$, $5x - y = 12$",
      answer: "$x = 3$, $y = 3$",
      vary: (r) => {
        const [a, c, b, x] = [r.int(2, 3), r.int(4, 7), r.int(1, 9), r.int(1, 6)];
        const y = a * x - b;
        return {
          prompt: `$y = ${a}x - ${b}$, $${c}x - y = ${c * x - y}$`,
          answer: `$x = ${x}$, $y = ${y}$`,
        };
      },
    },
    {
      prompt: "$y = 2x - 3$, $5x + y = 11$",
      changed: "Plus y.",
      answer: "$x = 2$, $y = 1$",
      vary: (r) => {
        const [a, c, b, x] = [r.int(2, 3), r.int(2, 7), r.int(1, 9), r.int(1, 6)];
        const y = a * x - b;
        return {
          prompt: `$y = ${a}x - ${b}$, $${c}x + y = ${c * x + y}$`,
          answer: `$x = ${x}$, $y = ${y}$`,
        };
      },
    },
    {
      prompt: "$y = 2x + 3$, $5x - y = 6$",
      changed: "Plus 3.",
      answer: "$x = 3$, $y = 9$",
      vary: (r) => {
        const [a, c, b, x] = [r.int(2, 3), r.int(4, 7), r.int(1, 9), r.int(1, 6)];
        const y = a * x + b;
        return {
          prompt: `$y = ${a}x + ${b}$, $${c}x - y = ${c * x - y}$`,
          answer: `$x = ${x}$, $y = ${y}$`,
        };
      },
    },
    {
      prompt: "$y = 3 - 2x$, $5x - y = 18$",
      changed: "Minus 2x.",
      answer: "$x = 3$, $y = -3$",
      vary: (r) => {
        const [a, c, b, x] = [r.int(2, 3), r.int(2, 7), r.int(1, 9), r.int(1, 6)];
        const y = b - a * x;
        return {
          prompt: `$y = ${b} - ${a}x$, $${c}x - y = ${c * x - y}$`,
          answer: `$x = ${x}$, $y = ${y}$`,
        };
      },
    },
    {
      prompt: "$y = 2x$, $5x - y = 12$",
      changed: "No 3.",
      answer: "$x = 4$, $y = 8$",
      vary: (r) => {
        const [a, c, x] = [r.int(2, 3), r.int(4, 7), r.int(1, 9)];
        return {
          prompt: `$y = ${a}x$, $${c}x - y = ${(c - a) * x}$`,
          answer: `$x = ${x}$, $y = ${a * x}$`,
        };
      },
    },
  ],
  unknown: [
    { prompt: "Substitution suits equations with…", answer: "A letter on its own" },
    { prompt: "Why brackets when swapping in?", answer: "So the sign multiplies every term" },
    {
      prompt: "$x = 3y$, $x + y = 20$. y?",
      answer: "5",
      vary: (r) => {
        const [k, y] = [r.int(2, 9), r.int(1, 12)];
        return { prompt: `$x = ${k}y$, $x + y = ${(k + 1) * y}$. y?`, answer: `${y}` };
      },
    },
    {
      prompt: "$a = b - 2$, $a + b = 10$. a?",
      answer: "4",
      vary: (r) => {
        const [d, a] = [r.int(1, 9), r.int(1, 12)];
        return { prompt: `$a = b - ${d}$, $a + b = ${2 * a + d}$. a?`, answer: `${a}` };
      },
    },
  ],
  contexts: [
    {
      problem: "A pen costs 30p more than a pencil. Together: £1.10. The pencil?",
      steps: [
        { step: "$p + (p + 30) = 110$", result: "$2p = 80$" },
        { step: "So", result: "40p" },
      ],
      answer: "40p",
    },
    {
      problem: "There are 3 times as many girls as boys in a club of 28. Boys?",
      steps: [
        { step: "$b + 3b = 28$", result: "$4b = 28$" },
        { step: "So", result: "7" },
      ],
      answer: "7",
    },
  ],
  exit: [
    { prompt: "$y = 2x$, $x + y = 9$", answer: "$x = 3$, $y = 6$" },
    { prompt: "$y = x + 5$, $2x + y = 20$", answer: "$x = 5$, $y = 10$" },
    { prompt: "A cup costs £2 more than a plate. Together £8. The plate?", answer: "£3" },
  ],
};

const graphs: TeachPlan = {
  lesson: "gf-simultaneous/graphs",
  preflight: [
    {
      prompt: "Is (3, 7) on $y = x + 4$?",
      answer: "Yes",
      reteach: "Put in $x = 3$: $3 + 4 = 7$ ✓.",
    },
    {
      prompt: "Is (3, 7) on $y = 2x + 1$?",
      answer: "Yes",
      reteach: "Put in $x = 3$: $6 + 1 = 7$ ✓.",
    },
    { prompt: "In (3, 7), which is x?", answer: "3", reteach: "x comes first: along, then up." },
  ],
  problem: {
    title: "Two taxis",
    context: "Taxi A costs $y = x + 4$ pounds for x miles. Taxi B costs $y = 2x + 1$.",
    find: "When they cost the same.",
    picture: plot([
      { m: 1, c: 4 },
      { m: 2, c: 1 },
    ]),
    steps: [
      { step: "Draw both lines", result: "A and B" },
      { step: "Find where they cross", result: "(3, 7)" },
      { step: "Read x and y; check in both", result: "$3 + 4 = 7$ ✓, $6 + 1 = 7$ ✓" },
    ],
    answer: "At 3 miles, both £7",
  },
  nonExample: {
    text: "$y = 2x + 1$ and $y = 2x + 5$",
    why: "Parallel: they never cross, so there's no solution.",
  },
  hinge: {
    prompt: "$y = x + 3$ and $y = 2x$ cross at (3, 6). The solution is…",
    options: [
      { text: "$x = 6$, $y = 3$", means: "Swapped x and y." },
      { text: "$x = 3$, $y = 6$", correct: true, means: "x first." },
      { text: "$x = 3$, $y = 3$", means: "Read x twice." },
    ],
  },
  faded: [
    {
      problem: "Lines cross at (−1, 4). The solution?",
      steps: [
        { step: "x", result: "−1" },
        { step: "y", result: "4" },
      ],
      answer: "$x = -1$, $y = 4$",
    },
    {
      problem: "Solve $y = x + 2$ and $y = 8 - x$ from the graph.",
      picture: plot([
        { m: 1, c: 2 },
        { m: -1, c: 8 },
      ]),
      steps: [
        { step: "Crossing", result: "(3, 5)" },
        { step: "Check", result: "$3 + 2 = 5$; $8 - 3 = 5$ ✓" },
      ],
      answer: "$x = 3$, $y = 5$",
    },
    {
      problem: "Solve $y = 3x - 2$ and $y = x + 4$ from the graph.",
      picture: plot([
        { m: 3, c: -2 },
        { m: 1, c: 4 },
      ]),
      steps: [
        { step: "Draw both", result: "two lines" },
        { step: "Crossing", result: "(3, 7)" },
        { step: "Check", result: "$9 - 2 = 7$; $3 + 4 = 7$ ✓" },
      ],
      answer: "$x = 3$, $y = 7$",
    },
  ],
  youDo: {
    problem: "Gym A: $y = 5x + 10$. Gym B: $y = 10x$ (x visits). When do they cost the same?",
    steps: [
      { step: "Draw both lines", result: "A and B" },
      { step: "Find where they cross", result: "(2, 20)" },
      { step: "Read x and y; check in both", result: "$10 + 10 = 20$ ✓, $20$ ✓" },
    ],
    answer: "At 2 visits, both £20",
  },
  change: [
    {
      prompt: "$y = x + 3$, $y = 2x$",
      answer: "$x = 3$, $y = 6$",
      vary: (r) => {
        const [m, x] = [r.int(2, 4), r.int(1, 6)];
        return {
          prompt: `$y = x + ${(m - 1) * x}$, $y = ${m}x$`,
          answer: `$x = ${x}$, $y = ${m * x}$`,
        };
      },
    },
    {
      prompt: "$y = x + 3$, $y = 4x - 3$",
      changed: "Steeper.",
      answer: "$x = 2$, $y = 5$",
      vary: (r) => {
        const [m, x, c] = [r.int(2, 5), r.int(1, 6), r.int(1, 9)];
        const k = (m - 1) * x - c;
        if (k <= 0) reject();
        return {
          prompt: `$y = x + ${c}$, $y = ${m}x - ${k}$`,
          answer: `$x = ${x}$, $y = ${x + c}$`,
        };
      },
    },
    {
      prompt: "$y = x + 3$, $y = 2x - 1$",
      changed: "Minus 1.",
      answer: "$x = 4$, $y = 7$",
      vary: (r) => {
        const [m, x, c] = [r.int(2, 5), r.int(1, 6), r.int(1, 9)];
        const k = (m - 1) * x - c;
        if (k <= 0) reject();
        return {
          prompt: `$y = x + ${c}$, $y = ${m}x - ${k}$`,
          answer: `$x = ${x}$, $y = ${x + c}$`,
        };
      },
    },
    {
      prompt: "$y = x + 3$, $y = x + 1$",
      changed: "Parallel.",
      answer: "No solution",
      vary: (r) => {
        const [m, [c, d]] = [r.int(1, 5), draw(r, range(-9, 9), 2)];
        return {
          prompt: `$y = ${poly([m, "x"], [c, ""])}$, $y = ${poly([m, "x"], [d, ""])}$`,
          answer: "No solution",
        };
      },
    },
    {
      prompt: "$y = x + 3$, $y = 3$",
      changed: "Flat.",
      answer: "$x = 0$, $y = 3$",
      vary: (r) => {
        const [c, k] = [r.int(1, 9), r.int(-9, 12)];
        return { prompt: `$y = x + ${c}$, $y = ${k}$`, answer: `$x = ${k - c}$, $y = ${k}$` };
      },
    },
  ],
  unknown: [
    { prompt: "The crossing point gives…", answer: "The solution" },
    { prompt: "Lines with the same gradient:", answer: "Never cross: no solution" },
    {
      prompt: "$y = 2x + c$ passes through (3, 7). Find c.",
      answer: "1",
      vary: (r) => {
        const [m, x, c] = [r.int(2, 5), r.int(1, 6), r.int(-9, 9)];
        return {
          prompt: `$y = ${m}x + c$ passes through ${pt(x, m * x + c)}. Find c.`,
          answer: tn(c),
        };
      },
    },
    { prompt: "Why check in both equations?", answer: "Graphs can be misread" },
  ],
  contexts: [
    {
      problem: "Phone A: £20 + £5 a GB. Phone B: £10 a GB. Same cost when?",
      steps: [
        { step: "Lines", result: "$y = 5x + 20$, $y = 10x$" },
        { step: "Cross", result: "(4, 40)" },
      ],
      answer: "4 GB, £40",
    },
    {
      problem: "Ann has £10 and saves £2 a week. Bo has £4 and saves £5 a week. Equal when?",
      steps: [
        { step: "Lines", result: "$y = 2x + 10$, $y = 5x + 4$" },
        { step: "Cross", result: "(2, 14)" },
      ],
      answer: "Week 2, £14",
    },
  ],
  exit: [
    { prompt: "Lines cross at (−1, 4). Solution?", answer: "$x = -1$, $y = 4$" },
    { prompt: "The crossing point gives…", answer: "The solution" },
    { prompt: "Hire A: $y = 3x + 6$. Hire B: $y = 5x$. Same cost at?", answer: "3 hours, £15" },
  ],
};

const inequalities: TeachPlan = {
  lesson: "gf-simultaneous/inequalities",
  preflight: [
    {
      prompt: "Solve $4t + 3.5 = 20$.",
      answer: "4.125",
      reteach: "Take 3.5: $4t = 16.5$; then ÷ 4.",
    },
    {
      prompt: "$x > 3$: is 3 included?",
      answer: "No",
      reteach: "> means strictly more: 3 itself is out.",
    },
    { prompt: "Is $-2 < 3$?", answer: "Yes", reteach: "−2 is to the left of 3 on a number line." },
  ],
  problem: {
    title: "The budget",
    context: "You have £20. The bus is £3.50, and cinema tickets are £4 each.",
    find: "How many tickets you can afford.",
    steps: [
      { step: "Write it", result: "$4t + 3.5 \\le 20$" },
      { step: "Do the same to both sides", result: "$4t \\le 16.5$, $t \\le 4.125$" },
      { step: "Whole tickets", result: "at most 4" },
    ],
    answer: "At most 4",
  },
  nonExample: {
    text: "$4t + 3.5 = 19.5$",
    why: "An equation: one exact answer, $t = 4$. No range.",
  },
  hinge: {
    prompt: "Integers with $1 \\le x < 4$ are…",
    options: [
      { text: "1, 2, 3, 4", means: "4 isn't less than 4." },
      { text: "1, 2, 3", correct: true, means: "1 in, 4 out." },
      { text: "2, 3", means: "Left out 1: ≤ includes it." },
    ],
  },
  faded: [
    {
      problem: "Solve $2x + 1 < 9$.",
      steps: [
        { step: "Take 1", result: "$2x < 8$" },
        { step: "÷ 2", result: "$x < 4$" },
      ],
      answer: "$x < 4$",
    },
    {
      problem: "Solve $-x > 3$.",
      steps: [
        { step: "× −1", result: "flip the sign" },
        { step: "So", result: "$x < -3$" },
      ],
      answer: "$x < -3$",
    },
    {
      problem: "Integers with $-2 \\le n < 1$.",
      steps: [
        { step: "−2", result: "in" },
        { step: "1", result: "out" },
        { step: "List", result: "−2, −1, 0" },
      ],
      answer: "−2, −1, 0",
    },
  ],
  youDo: {
    problem: "Solve $5 - 2x \\ge 11$. Show it on a number line.",
    steps: [
      { step: "Take 5 from both sides", result: "$-2x \\ge 6$" },
      { step: "÷ −2: flip the sign", result: "$x \\le -3$" },
      { step: "Show it", result: "filled circle at −3, arrow left" },
    ],
    answer: "$x \\le -3$",
  },
  change: [
    {
      prompt: "Integers: $1 \\le x < 4$",
      answer: "1, 2, 3",
      vary: (r) => {
        const [a, n] = [r.int(-3, 9), r.int(2, 5)];
        return {
          prompt: `Integers: $${a} \\le x < ${a + n}$`,
          answer: range(a, a + n - 1)
            .map(tn)
            .join(", "),
        };
      },
    },
    {
      prompt: "$1 < x \\le 4$",
      changed: "Ends swap.",
      answer: "2, 3, 4",
      vary: (r) => {
        const [a, n] = [r.int(-3, 9), r.int(2, 5)];
        return {
          prompt: `Integers: $${a} < x \\le ${a + n}$`,
          answer: range(a + 1, a + n)
            .map(tn)
            .join(", "),
        };
      },
    },
    {
      prompt: "$-2 \\le x < 1$",
      changed: "Negatives.",
      answer: "−2, −1, 0",
      vary: (r) => {
        const [a, n] = [r.int(-6, -1), r.int(2, 5)];
        return {
          prompt: `Integers: $${a} \\le x < ${a + n}$`,
          answer: range(a, a + n - 1)
            .map(tn)
            .join(", "),
        };
      },
    },
    {
      prompt: "$-2 < x \\le 1$",
      changed: "Ends swap.",
      answer: "−1, 0, 1",
      vary: (r) => {
        const [a, n] = [r.int(-6, -1), r.int(2, 5)];
        return {
          prompt: `Integers: $${a} < x \\le ${a + n}$`,
          answer: range(a + 1, a + n)
            .map(tn)
            .join(", "),
        };
      },
    },
    {
      prompt: "$-2 < x < 1$",
      changed: "Both open.",
      answer: "−1, 0",
      vary: (r) => {
        const [a, n] = [r.int(-6, -1), r.int(3, 6)];
        return {
          prompt: `Integers: $${a} < x < ${a + n}$`,
          answer: range(a + 1, a + n - 1)
            .map(tn)
            .join(", "),
        };
      },
    },
  ],
  unknown: [
    { prompt: "When does the sign flip?", answer: "× or ÷ by a negative" },
    { prompt: "Filled circle means…", answer: "≤ or ≥: included" },
    {
      prompt: "Solve $3x - 2 \\ge 10$.",
      answer: "$x \\ge 4$",
      vary: (r) => {
        const [a, b, x] = [r.int(2, 9), r.int(1, 9), r.int(1, 9)];
        return { prompt: `Solve $${a}x - ${b} \\ge ${a * x - b}$.`, answer: `$x \\ge ${x}$` };
      },
    },
    {
      prompt: "The largest integer with $x < 5.5$?",
      answer: "5",
      vary: (r) => {
        const [n, d] = [r.int(-5, 20), r.pick([0.2, 0.5, 0.8])];
        return { prompt: `The largest integer with $x < ${ln(n + d)}$?`, answer: tn(n) };
      },
    },
  ],
  contexts: [
    {
      problem: "A lift holds up to 600 kg. A 75 kg person plus boxes of 25 kg. How many boxes?",
      steps: [
        { step: "Inequality", result: "$75 + 25b \\le 600$" },
        { step: "Solve", result: "$b \\le 21$" },
      ],
      answer: "At most 21",
    },
    {
      problem: "To pass, 3 tests at 60 each plus a final must total over 250. The final?",
      steps: [
        { step: "Inequality", result: "$180 + f > 250$" },
        { step: "Solve", result: "$f > 70$" },
      ],
      answer: "More than 70",
    },
  ],
  exit: [
    { prompt: "Solve $2x + 1 < 9$.", answer: "$x < 4$" },
    { prompt: "Solve $-x > 3$.", answer: "$x < -3$" },
    { prompt: "£15 to spend; a £3 drink, then £2 snacks. Most snacks?", answer: "6" },
  ],
};

export const gfSimultaneousPlans: TeachPlan[] = [elimination, substitution, graphs, inequalities];
