// Teacher plans for Year 9, Simultaneous equations and inequalities: elimination, substitution,
// and solving inequalities. See teach-plan.ts for the stages.
import type { TeachPlan } from "./teach-plan.ts";

const elimination: TeachPlan = {
  lesson: "y9-simultaneous/elimination",
  preflight: [
    { prompt: "Solve $x + 4 = 9$.", answer: "$x = 5$", reteach: "Take 4 from both sides." },
    {
      prompt: "$(3x + y) - (x + y) =$",
      answer: "$2x$",
      reteach: "Take the x's from the x's and the y's from the y's: the y's go.",
    },
    {
      prompt: "$(2x - y) + (x + y) =$",
      answer: "$3x$",
      reteach: "Add the x's, and −y and +y make 0: 3x.",
    },
  ],
  problem: {
    title: "Cinema tickets",
    context: "Two adults and a child pay £26 for the cinema. An adult and a child pay £17.",
    find: "What each ticket costs.",
    steps: [
      { step: "Write both clues", result: "$2a + c = 26$, $a + c = 17$" },
      { step: "Same signs on c: take away", result: "$a = 9$" },
      { step: "Put it back to find the other", result: "$9 + c = 17$, so $c = 8$" },
    ],
    answer: "Adult £9, child £8",
  },
  nonExample: {
    text: "$2a + c = 26$ on its own.",
    why: "One clue with two unknowns has many answers. You need a second clue.",
  },
  hinge: {
    prompt: "Solve $3x + 2y = 16$ and $x + 2y = 8$. y is…",
    options: [
      { text: "6", means: "Took 4 from 8 but didn't halve." },
      { text: "2", correct: true, means: "$x = 4$, then $2y = 4$." },
      { text: "4", means: "Gave x, not y." },
    ],
  },
  faded: [
    {
      problem: "Solve $3x + y = 11$ and $x + y = 5$.",
      steps: [
        { step: "Take away", result: "$2x = 6$, so $x = 3$" },
        { step: "Put it back", result: "$y = 2$" },
      ],
      answer: "$x = 3$, $y = 2$",
    },
    {
      problem: "Solve $x + y = 9$ and $x - y = 3$.",
      steps: [
        { step: "Different signs: add", result: "$2x = 12$, so $x = 6$" },
        { step: "Put it back", result: "$y = 3$" },
      ],
      answer: "$x = 6$, $y = 3$",
    },
    {
      problem: "Solve $2x + 3y = 13$ and $x + y = 5$.",
      steps: [
        { step: "Match x: double the second", result: "$2x + 2y = 10$" },
        { step: "Take away", result: "$y = 3$" },
        { step: "Put it back", result: "$x = 2$" },
      ],
      answer: "$x = 2$, $y = 3$",
    },
  ],
  youDo: {
    problem: "Solve $2x + y = 11$ and $x + y = 7$.",
    steps: [
      { step: "Make one letter's numbers match", result: "y matches" },
      { step: "Same signs: take away", result: "$x = 4$" },
      { step: "Put it back", result: "$4 + y = 7$, so $y = 3$" },
    ],
    answer: "$x = 4$, $y = 3$",
  },
  change: [
    { prompt: "$x + y = 10$ and $x - y = 2$.", answer: "$x = 6$, $y = 4$" },
    {
      prompt: "$x + y = 10$ and $x - y = 4$.",
      changed: "A bigger difference.",
      answer: "$x = 7$, $y = 3$",
    },
    { prompt: "$2x + y = 10$ and $x - y = 2$.", changed: "2x.", answer: "$x = 4$, $y = 2$" },
    {
      prompt: "$x + 2y = 10$ and $x + y = 7$.",
      changed: "Take away instead.",
      answer: "$x = 4$, $y = 3$",
    },
    {
      prompt: "$3x + 2y = 12$ and $x + y = 5$.",
      changed: "Match first.",
      answer: "$x = 2$, $y = 3$",
    },
  ],
  unknown: [
    { prompt: "To get rid of y in $4x + 3y = 18$ and $2x - 3y = 0$, you…", answer: "Add them" },
    { prompt: "$x = 3$ solves $2x + y = 10$. Find y.", answer: "4" },
    { prompt: "Two numbers add to 20 and differ by 6. Find them.", answer: "13 and 7" },
    { prompt: "Check $x = 4$, $y = 3$ in $2x + y = 11$.", answer: "$8 + 3 = 11$ ✓" },
  ],
  contexts: [
    {
      problem: "3 coffees and 2 teas cost £10.50. 3 coffees and 1 tea cost £9. Find each price.",
      steps: [
        { step: "Take away", result: "tea = £1.50" },
        { step: "Put it back", result: "$3c + 1.5 = 9$, so coffee = £2.50" },
      ],
      answer: "Coffee £2.50, tea £1.50",
    },
    {
      problem: "2 pens and 3 pencils cost £1.30. 2 pens and 1 pencil cost 90p. Find each price.",
      steps: [
        { step: "Take away", result: "2 pencils = 40p, so 20p each" },
        { step: "Put it back", result: "2 pens = 70p, so 35p each" },
      ],
      answer: "Pen 35p, pencil 20p",
    },
  ],
  exit: [
    { prompt: "$x + y = 9$ and $x - y = 3$. Find x.", answer: "6" },
    { prompt: "$2x + y = 11$ and $x + y = 7$. Find y.", answer: "3" },
    {
      prompt: "2 adults and 3 children pay £36; 2 adults and 1 child pay £24. A child's ticket?",
      answer: "£6",
    },
  ],
};

const substitution: TeachPlan = {
  lesson: "y9-simultaneous/substitution",
  preflight: [
    {
      prompt: "$y = 2x + 1$. Find y when $x = 3$.",
      answer: "7",
      reteach: "$2 \\times 3 = 6$, plus 1.",
    },
    {
      prompt: "Simplify $3x + (2x + 1)$.",
      answer: "$5x + 1$",
      reteach: "Collect the x's: 3x + 2x.",
    },
    { prompt: "Solve $5x + 1 = 16$.", answer: "$x = 3$", reteach: "Take 1, then divide by 5." },
  ],
  problem: {
    title: "A phone and its case",
    context: "A phone and its case cost £130. The phone costs £100 more than the case.",
    find: "What the case costs.",
    steps: [
      { step: "Find the equation that says p =", result: "$p = c + 100$" },
      { step: "Swap it into the other, in a bracket", result: "$(c + 100) + c = 130$" },
      { step: "Solve, then put it back", result: "$2c = 30$, $c = 15$; $p = 115$" },
    ],
    answer: "The case is £15 (and the phone £115)",
  },
  nonExample: {
    text: "$3x + y = 11$ and $x + y = 5$.",
    why: "Neither says y = …: elimination is quicker here.",
  },
  hinge: {
    prompt: "$y = x + 3$ and $2x + y = 15$. x is…",
    options: [
      { text: "6", means: "Added 3 instead of taking it away." },
      { text: "4", correct: true, means: "$3x + 3 = 15$." },
      { text: "7.5", means: "Left out the y." },
    ],
  },
  faded: [
    {
      problem: "Solve $y = 2x + 1$ and $3x + y = 16$.",
      steps: [
        { step: "Swap in", result: "$5x + 1 = 16$" },
        { step: "Solve and put back", result: "$x = 3$, $y = 7$" },
      ],
      answer: "$x = 3$, $y = 7$",
    },
    {
      problem: "Solve $y = 2x$ and $x + y = 9$.",
      steps: [
        { step: "Swap in", result: "$3x = 9$" },
        { step: "Solve and put back", result: "$x = 3$, $y = 6$" },
      ],
      answer: "$x = 3$, $y = 6$",
    },
    {
      problem: "Solve $y = x + 4$ and $2x + y = 13$.",
      steps: [
        { step: "Swap in, with a bracket", result: "$2x + (x + 4) = 13$" },
        { step: "Solve", result: "$3x = 9$, so $x = 3$" },
        { step: "Put back", result: "$y = 7$" },
      ],
      answer: "$x = 3$, $y = 7$",
    },
  ],
  youDo: {
    problem: "Solve $y = 3x - 2$ and $x + y = 10$.",
    steps: [
      { step: "Find the equation that says y =", result: "$y = 3x - 2$" },
      { step: "Swap it into the other, in a bracket", result: "$x + (3x - 2) = 10$" },
      { step: "Solve, then put x back", result: "$x = 3$, $y = 7$" },
    ],
    answer: "$x = 3$, $y = 7$",
  },
  change: [
    { prompt: "$y = x + 1$ and $4x - y = 8$?", answer: "$x = 3$, $y = 4$" },
    {
      prompt: "$y = x + 1$ and $x + y = 9$?",
      changed: "Add, not take.",
      answer: "$x = 4$, $y = 5$",
    },
    { prompt: "$y = x + 1$ and $2x + y = 13$?", changed: "2x.", answer: "$x = 4$, $y = 5$" },
    {
      prompt: "$y = 2x - 1$ and $x + y = 11$?",
      changed: "y = 2x − 1.",
      answer: "$x = 4$, $y = 7$",
    },
    { prompt: "$y = 9$ and $y = 2x + 1$?", changed: "y is a number.", answer: "$x = 4$" },
  ],
  unknown: [
    { prompt: "On a graph, the solution is…", answer: "Where the lines cross" },
    { prompt: "$x = 2y$ and $x + y = 12$. Find y.", answer: "4" },
    { prompt: "Amy is 4 years older than Ben; together 30. How old is Ben?", answer: "13" },
    { prompt: "Check $x = 3$, $y = 7$ in $y = 2x + 1$.", answer: "$6 + 1 = 7$ ✓" },
  ],
  contexts: [
    {
      problem: "A bat and a ball cost £11. The bat costs £10 more than the ball. The ball?",
      steps: [
        { step: "Swap in", result: "$(b + 10) + b = 11$" },
        { step: "Solve", result: "$b = 0.5$" },
      ],
      answer: "50p",
    },
    {
      problem: "A rectangle's length is twice its width; its perimeter is 36 cm. Its sides?",
      steps: [
        { step: "Swap in", result: "$2(2w) + 2w = 36$" },
        { step: "Solve", result: "$w = 6$, $l = 12$" },
      ],
      answer: "6 cm by 12 cm",
    },
  ],
  exit: [
    { prompt: "$y = 2x$ and $x + y = 9$. Find x.", answer: "3" },
    { prompt: "$y = x + 4$ and $2x + y = 13$. Find y.", answer: "7" },
    { prompt: "A meal costs £20 more than a drink; together £26. The drink?", answer: "£3" },
  ],
};

const inequalities: TeachPlan = {
  lesson: "y9-simultaneous/inequalities",
  preflight: [
    { prompt: "Solve $3x - 2 = 10$.", answer: "$x = 4$", reteach: "Add 2, then divide by 3." },
    {
      prompt: "Which is true: $5 > 3$ or $5 < 3$?",
      answer: "$5 > 3$",
      reteach: "The open end faces the bigger number.",
    },
    {
      prompt: "Is 4 a solution of $x \\le 4$?",
      answer: "Yes",
      reteach: "≤ means less than or equal to: 4 counts.",
    },
  ],
  problem: {
    title: "How many boxes?",
    context: "A lift carries 600 kg at most. The driver is 75 kg, and each box is 25 kg.",
    find: "How many boxes can go in.",
    steps: [
      { step: "Write it", result: "$75 + 25b \\le 600$" },
      { step: "Solve it like an equation, sign the same way", result: "$25b \\le 525$" },
      { step: "Divide", result: "$b \\le 21$" },
    ],
    answer: "At most 21 boxes",
  },
  nonExample: {
    text: "$75 + 25b = 600$",
    why: "That's an equation: one answer. An inequality gives a range: any number up to 21.",
  },
  hinge: {
    prompt: "$2x + 3 \\le 9$ on a number line: the circle at 3 is…",
    options: [
      { text: "Open", means: "Open is for < and >." },
      { text: "Filled", correct: true, means: "≤ includes 3." },
      { text: "Not needed", means: "Forgot to mark the end." },
    ],
  },
  faded: [
    {
      problem: "Solve $3x - 2 < 10$, and draw it.",
      steps: [
        { step: "Solve", result: "$x < 4$" },
        { step: "Draw", result: "open circle at 4, arrow left" },
      ],
      answer: "$x < 4$",
    },
    {
      problem: "Solve $3x \\ge 12$, and draw it.",
      steps: [
        { step: "Solve", result: "$x \\ge 4$" },
        { step: "Draw", result: "filled circle at 4, arrow right" },
      ],
      answer: "$x \\ge 4$",
    },
    {
      problem: "Solve $5x + 1 > 16$, and draw it.",
      steps: [
        { step: "Take 1", result: "$5x > 15$" },
        { step: "Divide", result: "$x > 3$" },
        { step: "Draw", result: "open circle at 3, arrow right" },
      ],
      answer: "$x > 3$",
    },
  ],
  youDo: {
    problem: "Solve $4x - 5 \\le 11$, and draw it.",
    steps: [
      { step: "Solve it like an equation", result: "$4x \\le 16$, $x \\le 4$" },
      { step: "Keep the sign the same way", result: "≤" },
      { step: "Draw it", result: "filled circle at 4, arrow left" },
    ],
    answer: "$x \\le 4$",
  },
  change: [
    { prompt: "$2x + 3 \\le 9$. The circle?", answer: "Filled, at 3" },
    { prompt: "$2x + 3 < 9$?", changed: "Strictly less.", answer: "Open, at 3" },
    { prompt: "$2x + 3 \\ge 9$. The arrow?", changed: "Greater.", answer: "Points right" },
    { prompt: "$2x + 3 > 9$. Is 3 a solution?", changed: "Is the end in?", answer: "No" },
    {
      prompt: "$2x + 3 > 9$, x a whole number. The smallest?",
      changed: "Whole numbers.",
      answer: "4",
    },
  ],
  unknown: [
    { prompt: "Which is drawn with a filled circle: $x > 2$ or $x \\ge 2$?", answer: "$x \\ge 2$" },
    { prompt: "List the whole numbers with $1 < x \\le 4$.", answer: "2, 3, 4" },
    { prompt: "Write the inequality: open circle at −1, arrow right.", answer: "$x > -1$" },
    { prompt: "$x + 4 > 9$. Solve.", answer: "$x > 5$" },
  ],
  contexts: [
    {
      problem:
        "You have £20. The bus is £3.50 and tickets are £4. How many tickets can you afford?",
      steps: [
        { step: "Write it", result: "$4t + 3.5 \\le 20$" },
        { step: "Solve", result: "$t \\le 4.125$, so 4" },
      ],
      answer: "4 tickets",
    },
    {
      problem: "A taxi costs £3 plus £2 a mile. You have at most £15. How far can you go?",
      steps: [
        { step: "Write it", result: "$3 + 2m \\le 15$" },
        { step: "Solve", result: "$m \\le 6$" },
      ],
      answer: "Up to 6 miles",
    },
  ],
  exit: [
    { prompt: "Solve $x + 4 > 9$.", answer: "$x > 5$" },
    { prompt: "Which has a filled circle: $x \\ge 2$ or $x > 2$?", answer: "$x \\ge 2$" },
    {
      prompt:
        "A van holds 1000 kg; the driver is 80 kg; crates are 40 kg. How many crates at most?",
      answer: "23",
    },
  ],
};

export const y9SimultaneousPlans: TeachPlan[] = [elimination, substitution, inequalities];
