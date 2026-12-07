// Teacher plans for Year 8, Coordinates and straight-line graphs: all four quadrants, plotting
// from a table, sketching y = mx + c, what a line means, reading a graph, and where lines cross.
// See teach-plan.ts for the stages.
import type { TeachPlan } from "./teach-plan.ts";
import { tn, ln, range, reject, draw, poly, pt } from "./vary.ts";
import type { Picture, Point } from "./types.ts";

/** A graph from −5 to 5 each way, with points marked. */
const grid = (points: Point[] = []): Picture => ({
  kind: "graph",
  range: { xMin: -5, xMax: 5, yMin: -5, yMax: 5 },
  points,
});

/** Straight lines y = mx + c on a graph. */
const plot = (
  lines: { m: number; c: number }[],
  range = { xMin: -1, xMax: 6, yMin: -1, yMax: 12 },
): Picture => ({ kind: "graph", range, lines });

const coordinates: TeachPlan = {
  lesson: "y8-graphs/coordinates",
  preflight: [
    {
      prompt: "Which comes first in (3, 2): across or up?",
      answer: "Across",
      reteach: "Along the corridor, then up the stairs: x first.",
    },
    {
      prompt: "On a number line, where is −3?",
      answer: "3 left of 0",
      reteach: "Negatives are to the left of zero (or below it, going up and down).",
    },
    { prompt: "Read the x-coordinate of (4, 1).", answer: "4", reteach: "The first number is x." },
  ],
  problem: {
    title: "Find the treasure",
    context:
      "A treasure map has a grid with (0, 0) in the middle. The treasure is buried at (−3, −2).",
    picture: grid(),
    find: "Where to dig.",
    steps: [
      { step: "Start at (0, 0)", result: "the middle" },
      { step: "Go across: left for negative x", result: "3 left" },
      { step: "Then down for negative y", result: "2 down" },
    ],
    answer: "3 left and 2 down from the middle",
  },
  nonExample: {
    text: "(−3, −2) read as 3 down and 2 left.",
    why: "Across always comes first: x, then y. Swapping them finds a different point.",
  },
  hinge: {
    prompt: "A point is 3 left and 1 up from (0, 0). Its coordinates are…",
    options: [
      { text: "(1, −3)", means: "Wrote y first." },
      { text: "(3, 1)", means: "Forgot left is negative." },
      { text: "(−3, 1)", correct: true, means: "x = −3, y = 1." },
    ],
  },
  faded: [
    {
      problem: "Read the point 2 left and 4 down.",
      steps: [
        { step: "Across", result: "$x = -2$" },
        { step: "Down", result: "$(-2, -4)$" },
      ],
      answer: "$(-2, -4)$",
    },
    {
      problem: "Read the point 4 right and 3 down.",
      steps: [
        { step: "Across", result: "$x = 4$" },
        { step: "Down", result: "$(4, -3)$" },
      ],
      answer: "$(4, -3)$",
    },
    {
      problem: "Read the point 5 left and 2 up.",
      steps: [
        { step: "Start at (0, 0)", result: "the middle" },
        { step: "Across: left", result: "$x = -5$" },
        { step: "Up", result: "$(-5, 2)$" },
      ],
      answer: "$(-5, 2)$",
    },
  ],
  youDo: {
    problem: "Plot (−4, 3), and say which quadrant it is in.",
    picture: grid([{ x: -4, y: 3 }]),
    steps: [
      { step: "Start at (0, 0)", result: "the middle" },
      { step: "Go across: left for negative x", result: "4 left" },
      { step: "Then up for positive y", result: "3 up: top left" },
    ],
    answer: "Top left",
  },
  change: [
    {
      prompt: "Read the point 2 right, 3 down.",
      answer: "(2, −3)",
      vary: (r) => {
        const [a, b] = [r.int(1, 8), r.int(1, 8)];
        return { prompt: `Read the point ${a} right, ${b} down.`, answer: pt(a, -b) };
      },
    },
    {
      prompt: "Read the point 2 left, 3 down.",
      changed: "Left, not right.",
      answer: "(−2, −3)",
      vary: (r) => {
        const [a, b] = [r.int(1, 8), r.int(1, 8)];
        return { prompt: `Read the point ${a} left, ${b} down.`, answer: pt(-a, -b) };
      },
    },
    {
      prompt: "Read the point 2 left, 3 up.",
      changed: "Up, not down.",
      answer: "(−2, 3)",
      vary: (r) => {
        const [a, b] = [r.int(1, 8), r.int(1, 8)];
        return { prompt: `Read the point ${a} left, ${b} up.`, answer: pt(-a, b) };
      },
    },
    {
      prompt: "Read the point 3 right, 2 down.",
      changed: "The numbers swap.",
      answer: "(3, −2)",
      vary: (r) => {
        const [a, b] = [r.int(1, 8), r.int(1, 8)];
        return { prompt: `Read the point ${a} right, ${b} down.`, answer: pt(a, -b) };
      },
    },
    {
      prompt: "Read the point 0 across, 4 down.",
      changed: "On an axis.",
      answer: "(0, −4)",
      vary: (r) => {
        const b = r.int(1, 9);
        return r.bool()
          ? { prompt: `Read the point 0 across, ${b} down.`, answer: pt(0, -b) }
          : { prompt: `Read the point ${b} left, 0 up.`, answer: pt(-b, 0) };
      },
    },
  ],
  unknown: [
    { prompt: "A point on the y-axis. Its x is…", answer: "0" },
    {
      prompt: "A square has corners (1, 1), (1, −2) and (−2, −2). The fourth?",
      answer: "(−2, 1)",
      vary: (r) => {
        const [x, y, s] = [r.int(-2, 4), r.int(-1, 4), r.int(2, 5)];
        return {
          prompt: `A square has corners ${pt(x, y)}, ${pt(x, y - s)} and ${pt(x - s, y - s)}. The fourth?`,
          answer: pt(x - s, y),
        };
      },
    },
    {
      prompt: "The midpoint of (−4, 2) and (2, 2)?",
      answer: "(−1, 2)",
      vary: (r) => {
        const [a, b] = draw(r, range(-8, 8), 2, (p, q) => p < 0 && q > 0 && (p + q) % 2 === 0);
        const y = r.int(-5, 5);
        return {
          prompt: `The midpoint of ${pt(a, y)} and ${pt(b, y)}?`,
          answer: pt((a + b) / 2, y),
        };
      },
    },
    { prompt: "Which quadrant has both coordinates negative?", answer: "Bottom left" },
  ],
  contexts: [
    {
      problem: "A ship is 3 km west and 4 km south of port, at the origin. Its coordinates?",
      steps: [
        { step: "West is negative x", result: "$x = -3$" },
        { step: "South is negative y", result: "$(-3, -4)$" },
      ],
      answer: "$(-3, -4)$",
    },
    {
      problem: "In a game, a character moves from (2, −1) to 5 left. Where does it end?",
      steps: [
        { step: "x goes down by 5", result: "$2 - 5 = -3$" },
        { step: "y stays", result: "$(-3, -1)$" },
      ],
      answer: "$(-3, -1)$",
    },
  ],
  exit: [
    { prompt: "Write the point 4 left and 3 up.", answer: "(−4, 3)" },
    {
      prompt: "Three corners of a rectangle: (−1, 2), (3, 2), (3, −1). The fourth?",
      answer: "(−1, −1)",
    },
    {
      prompt: "A treasure is 2 left and 5 down from the middle. Its coordinates?",
      answer: "(−2, −5)",
    },
  ],
};

const fromATable: TeachPlan = {
  lesson: "y8-graphs/from-a-table",
  preflight: [
    {
      prompt: "$y = 2x + 1$. Find y when $x = 3$.",
      answer: "$7$",
      reteach: "$2 \\times 3 = 6$, then add 1.",
    },
    {
      prompt: "$y = 2x + 1$. Find y when $x = -1$.",
      answer: "$-1$",
      reteach: "$2 \\times -1 = -2$, then $-2 + 1 = -1$.",
    },
    {
      prompt: "Plot (2, 5).",
      answer: "2 across, 5 up",
      reteach: "Across first, along the x-axis: 2. Then up: 5.",
    },
  ],
  problem: {
    title: "Taxi fares",
    context: "A taxi costs £1, plus £2 a mile: $y = 2x + 1$ pounds for x miles.",
    picture: plot([{ m: 2, c: 1 }]),
    find: "The graph, and the fare for 5 miles.",
    steps: [
      { step: "Pick some x values", result: "0, 1, 2, 3" },
      { step: "Work out y for each with the rule", result: "1, 3, 5, 7" },
      { step: "Plot each (x, y) and join them with a ruler", result: "a straight line" },
      { step: "Follow it to x = 5", result: "(5, 11)" },
    ],
    answer: "A straight line; 5 miles cost £11",
  },
  nonExample: {
    text: "$y = x^2$",
    why: "Its points don't lie on a straight line: it curves. Don't join them with a ruler.",
  },
  hinge: {
    prompt: "$y = 2x + 1$. When $x = -2$, y is…",
    options: [
      { text: "5", means: "Treated −2 as 2." },
      { text: "−3", correct: true, means: "$-4 + 1$." },
      { text: "−5", means: "Took 1 instead of adding." },
    ],
  },
  faded: [
    {
      problem: "Make a table for $y = 3x - 2$, from $x = 0$ to 3.",
      steps: [
        { step: "x = 0, 1", result: "−2, 1" },
        { step: "x = 2, 3", result: "4, 7" },
      ],
      answer: "−2, 1, 4, 7",
    },
    {
      problem: "Make a table for $y = x + 4$, from $x = -2$ to 1.",
      steps: [
        { step: "x = −2, −1", result: "2, 3" },
        { step: "x = 0, 1", result: "4, 5" },
      ],
      answer: "2, 3, 4, 5",
    },
    {
      problem: "Make a table for $y = 2x - 3$, from $x = -1$ to 2.",
      steps: [
        { step: "x = −1", result: "−5" },
        { step: "x = 0, 1", result: "−3, −1" },
        { step: "x = 2", result: "1" },
      ],
      answer: "−5, −3, −1, 1",
    },
  ],
  youDo: {
    problem: "Make a table for $y = 4x + 1$ from $x = 0$ to 3, and plot it.",
    steps: [
      { step: "Pick some x values", result: "0, 1, 2, 3" },
      { step: "Work out y for each", result: "1, 5, 9, 13" },
      { step: "Plot and join with a ruler", result: "(0, 1), (1, 5), (2, 9), (3, 13)" },
    ],
    answer: "1, 5, 9, 13",
  },
  change: [
    {
      prompt: "$y = 2x + 1$. y when $x = 2$?",
      answer: "5",
      vary: (r) => {
        const [m, c, x] = [r.int(2, 6), r.int(1, 9), r.int(2, 6)];
        return { prompt: `$y = ${m}x + ${c}$. y when $x = ${x}$?`, answer: tn(m * x + c) };
      },
    },
    {
      prompt: "$y = 2x + 1$. y when $x = -2$?",
      changed: "A negative x.",
      answer: "−3",
      vary: (r) => {
        const [m, c, x] = [r.int(2, 6), r.int(1, 9), r.int(1, 6)];
        return { prompt: `$y = ${m}x + ${c}$. y when $x = -${x}$?`, answer: tn(c - m * x) };
      },
    },
    {
      prompt: "$y = 2x + 1$. y when $x = 0$?",
      changed: "Zero.",
      answer: "1",
      vary: (r) => {
        const [m, c] = [r.int(2, 9), r.int(1, 12)];
        return { prompt: `$y = ${m}x + ${c}$. y when $x = 0$?`, answer: tn(c) };
      },
    },
    {
      prompt: "$y = 2x + 1$. y when $x = 10$?",
      changed: "Off the grid.",
      answer: "21",
      vary: (r) => {
        const [m, c, x] = [r.int(2, 6), r.int(1, 9), r.pick([10, 20, 50, 100])];
        return { prompt: `$y = ${m}x + ${c}$. y when $x = ${x}$?`, answer: tn(m * x + c) };
      },
    },
    {
      prompt: "$y = 2x - 1$. y when $x = 2$?",
      changed: "Minus, not plus.",
      answer: "3",
      vary: (r) => {
        const [m, c, x] = [r.int(2, 6), r.int(1, 9), r.int(2, 6)];
        return { prompt: `$y = ${m}x - ${c}$. y when $x = ${x}$?`, answer: tn(m * x - c) };
      },
    },
  ],
  unknown: [
    {
      prompt: "$y = 2x + 1$. Find x when $y = 9$.",
      answer: "4",
      vary: (r) => {
        const [m, c, x] = [r.int(2, 6), r.int(1, 9), r.int(2, 9)];
        return { prompt: `$y = ${m}x + ${c}$. Find x when $y = ${m * x + c}$.`, answer: tn(x) };
      },
    },
    {
      prompt: "Is (3, 10) on $y = 3x + 1$?",
      answer: "Yes",
      vary: (r) => {
        const [m, c, x] = [r.int(2, 6), r.int(1, 9), r.int(1, 6)];
        const on = r.bool();
        const y = m * x + c + (on ? 0 : r.pick([-1, 1, 2]));
        return { prompt: `Is ${pt(x, y)} on $y = ${m}x + ${c}$?`, answer: on ? "Yes" : "No" };
      },
    },
    {
      prompt: "Which point is on $y = x + 5$: (2, 7) or (7, 2)?",
      answer: "(2, 7)",
      vary: (r) => {
        const [c, a] = [r.int(2, 9), r.int(1, 9)];
        const [p, q] = [pt(a, a + c), pt(a + c, a)];
        const [first, second] = r.bool() ? [p, q] : [q, p];
        return { prompt: `Which point is on $y = x + ${c}$: ${first} or ${second}?`, answer: p };
      },
    },
    {
      prompt: "A line goes through (0, 1), (1, 3), (2, 5). Its rule?",
      answer: "$y = 2x + 1$",
      vary: (r) => {
        const [m, c] = [r.int(2, 6), r.int(1, 9)];
        return {
          prompt: `A line goes through ${pt(0, c)}, ${pt(1, m + c)}, ${pt(2, 2 * m + c)}. Its rule?`,
          answer: `$y = ${m}x + ${c}$`,
        };
      },
    },
  ],
  contexts: [
    {
      problem:
        "A plumber charges £20 plus £10 an hour: $y = 10x + 20$. Make a table for 0 to 3 hours.",
      steps: [
        { step: "x = 0, 1", result: "20, 30" },
        { step: "x = 2, 3", result: "40, 50" },
      ],
      answer: "£20, £30, £40, £50",
    },
    {
      problem: "A candle is $y = 10 - 2x$ cm after x hours. Make a table for 0 to 3 hours.",
      steps: [
        { step: "x = 0, 1", result: "10, 8" },
        { step: "x = 2, 3", result: "6, 4" },
      ],
      answer: "10, 8, 6, 4 cm",
    },
  ],
  exit: [
    { prompt: "$y = 3x + 2$. y when $x = 2$?", answer: "8" },
    { prompt: "$y = 2x - 3$. Find x when $y = 5$.", answer: "4" },
    { prompt: "A taxi: $y = 2x + 3$. The fare for 4 miles?", answer: "£11" },
  ],
};

const sketch: TeachPlan = {
  lesson: "y8-graphs/sketch",
  preflight: [
    {
      prompt: "In $y = 2x + 1$, the number multiplying x is…",
      answer: "2",
      reteach: "The number multiplying x, in front of it: 2.",
    },
    {
      prompt: "$y = 2x + 1$. Find y when $x = 0$.",
      answer: "1",
      reteach: "Put in x = 0: $2 \\times 0 = 0$, then add 1.",
    },
    {
      prompt: "From (0, 1), go 1 across and 2 up. Where are you?",
      answer: "(1, 3)",
      reteach: "Across 1 adds 1 to x; up 2 adds 2 to y: (1, 3).",
    },
  ],
  problem: {
    title: "The water tank",
    context:
      "A tank holds 4 litres. It drains 2 litres a minute, so $y = -2x + 4$ litres after x minutes.",
    picture: plot([{ m: -2, c: 4 }], { xMin: -1, xMax: 4, yMin: -1, yMax: 6 }),
    find: "Its graph, without a table.",
    steps: [
      { step: "Read c: start at (0, c)", result: "(0, 4)" },
      { step: "Read m: 1 across, m up (down if negative)", result: "1 across, 2 down" },
      { step: "Repeat the step, then join", result: "(1, 2), (2, 0)" },
    ],
    answer: "A line from (0, 4) falling 2 for each 1 across: empty after 2 minutes",
  },
  nonExample: {
    text: "$y = x^2 + 1$",
    why: "There's no single gradient: it isn't $y = mx + c$, so the 'step' method doesn't work.",
  },
  hinge: {
    prompt: "To sketch $y = 4x + 1$, from (0, 1) you go…",
    options: [
      { text: "4 across, 1 up", means: "Swapped across and up." },
      { text: "1 across, 4 up", correct: true, means: "Gradient 4: 4 up for each 1 across." },
      { text: "1 across, 1 up", means: "Used c as the gradient." },
    ],
  },
  faded: [
    {
      problem: "Sketch $y = 3x - 2$.",
      steps: [
        { step: "Start", result: "(0, −2)" },
        { step: "Step: 1 across, 3 up", result: "(1, 1), (2, 4)" },
      ],
      answer: "Through (0, −2), (1, 1), (2, 4)",
    },
    {
      problem: "Sketch $y = 2x + 3$.",
      steps: [
        { step: "Start", result: "(0, 3)" },
        { step: "Step: 1 across, 2 up", result: "(1, 5), (2, 7)" },
      ],
      answer: "Through (0, 3), (1, 5), (2, 7)",
    },
    {
      problem: "Sketch $y = 5 - x$.",
      steps: [
        { step: "m and c", result: "$m = -1$, $c = 5$" },
        { step: "Start", result: "(0, 5)" },
        { step: "Step: 1 across, 1 down", result: "(1, 4), (2, 3)" },
      ],
      answer: "Through (0, 5), (1, 4), (2, 3)",
    },
  ],
  youDo: {
    problem: "Sketch $y = -3x + 6$.",
    steps: [
      { step: "Read c: start at (0, c)", result: "(0, 6)" },
      { step: "Read m: 1 across, 3 down", result: "(1, 3)" },
      { step: "Repeat, then join", result: "(2, 0)" },
    ],
    answer: "Through (0, 6), (1, 3), (2, 0)",
  },
  change: [
    {
      prompt: "The gradient and intercept of $y = 2x + 1$?",
      answer: "2 and 1",
      vary: (r) => {
        const [m, c] = [r.int(2, 9), r.int(1, 9)];
        return {
          prompt: `The gradient and intercept of $y = ${m}x + ${c}$?`,
          answer: `${m} and ${c}`,
        };
      },
    },
    {
      prompt: "Of $y = 2x - 3$?",
      changed: "A negative intercept.",
      answer: "2 and −3",
      vary: (r) => {
        const [m, c] = [r.int(2, 9), r.int(1, 9)];
        return { prompt: `Of $y = ${m}x - ${c}$?`, answer: `${m} and ${tn(-c)}` };
      },
    },
    {
      prompt: "Of $y = -2x + 1$?",
      changed: "A negative gradient.",
      answer: "−2 and 1",
      vary: (r) => {
        const [m, c] = [r.int(2, 9), r.int(1, 9)];
        return { prompt: `Of $y = -${m}x + ${c}$?`, answer: `${tn(-m)} and ${c}` };
      },
    },
    {
      prompt: "Of $y = 5 - 2x$?",
      changed: "Written the other way round.",
      answer: "−2 and 5",
      vary: (r) => {
        const [m, c] = [r.int(2, 9), r.int(1, 12)];
        return { prompt: `Of $y = ${c} - ${m}x$?`, answer: `${tn(-m)} and ${c}` };
      },
    },
    {
      prompt: "Of $y = -2x$?",
      changed: "No number on its own.",
      answer: "−2 and 0",
      vary: (r) => {
        const m = r.int(2, 12);
        return { prompt: `Of $y = -${m}x$?`, answer: `${tn(-m)} and 0` };
      },
    },
  ],
  unknown: [
    {
      prompt: "A line crosses at (0, 4) and rises 3 for each 1 across. Its equation?",
      answer: "$y = 3x + 4$",
      vary: (r) => {
        const [m, c] = [r.int(2, 9), r.int(1, 9)];
        return {
          prompt: `A line crosses at ${pt(0, c)} and rises ${m} for each 1 across. Its equation?`,
          answer: `$y = ${m}x + ${c}$`,
        };
      },
    },
    {
      prompt: "A line goes through (0, −1) and (1, 1). Its equation?",
      answer: "$y = 2x - 1$",
      vary: (r) => {
        const [m, c] = [r.int(2, 6), r.int(-6, 6)];
        return {
          prompt: `A line goes through ${pt(0, c)} and ${pt(1, m + c)}. Its equation?`,
          answer: `$y = ${poly([m, "x"], [c, ""])}$`,
        };
      },
    },
    {
      prompt: "Which is steeper: $y = 3x$ or $y = 5x$?",
      answer: "$y = 5x$",
      vary: (r) => {
        const [a, b] = draw(r, range(2, 12), 2);
        return {
          prompt: `Which is steeper: $y = ${a}x$ or $y = ${b}x$?`,
          answer: `$y = ${Math.max(a, b)}x$`,
        };
      },
    },
    {
      prompt: "A line is flat, through (0, 2). Its equation?",
      answer: "$y = 2$",
      vary: (r) => {
        const c = r.int(-9, 9);
        if (c === 0) reject();
        return {
          prompt: `A line is flat, through ${pt(0, c)}. Its equation?`,
          answer: `$y = ${ln(c)}$`,
        };
      },
    },
  ],
  contexts: [
    {
      problem:
        "A phone starts at 100% and loses 10% an hour: $y = 100 - 10x$. Where does the line start, and how steeply does it fall?",
      steps: [
        { step: "c", result: "starts at (0, 100)" },
        { step: "m", result: "down 10 for each hour" },
      ],
      answer: "Starts at 100; falls 10 an hour",
    },
    {
      problem:
        "A plant is 3 cm tall and grows 2 cm a week: $y = 2x + 3$. Sketch it for 0 to 3 weeks.",
      steps: [
        { step: "Start", result: "(0, 3)" },
        { step: "Step: 1 across, 2 up", result: "(1, 5), (2, 7), (3, 9)" },
      ],
      answer: "Through (0, 3), (1, 5), (2, 7), (3, 9)",
    },
  ],
  exit: [
    { prompt: "The gradient of $y = 4x - 3$?", answer: "4" },
    {
      prompt: "A line through (0, 2) rising 3 for each 1 across. Its equation?",
      answer: "$y = 3x + 2$",
    },
    {
      prompt: "A tank holds 9 litres and drains 3 a minute. Write its line.",
      answer: "$y = 9 - 3x$",
    },
  ],
};

const interpret: TeachPlan = {
  lesson: "y8-graphs/interpret",
  preflight: [
    {
      prompt: "$h = 12 - 2t$. Find h when $t = 3$.",
      answer: "$6$",
      reteach: "$2 \\times 3 = 6$; $12 - 6 = 6$.",
    },
    {
      prompt: "A graph slopes down from left to right. As x grows, y…",
      answer: "gets smaller",
      reteach: "Downhill to the right: a negative gradient.",
    },
    {
      prompt: "Solve $12 - 2t = 0$.",
      answer: "$t = 6$",
      reteach: "Add 2t to both sides: $2t = 12$, so $t = 6$.",
    },
  ],
  problem: {
    title: "The candle",
    context: "A candle is 12 cm tall. It burns 2 cm an hour, so $h = 12 - 2t$.",
    find: "What the 12 and the 2 mean, and when it burns out.",
    steps: [
      { step: "The number on its own is the start", result: "12 cm at $t = 0$" },
      { step: "The number with t is the rate", result: "−2: down 2 cm each hour" },
      { step: "Burns out when h = 0", result: "$12 - 2t = 0$, so $t = 6$" },
    ],
    answer: "Starts 12 cm, burns 2 cm an hour, out after 6 hours",
  },
  nonExample: {
    text: "A line through (0, 0).",
    why: "Its start is 0: nothing at the beginning. Don't read a fixed charge where there isn't one.",
  },
  hinge: {
    prompt: "A plumber: $C = 30h + 50$ pounds for h hours. The 50 is…",
    options: [
      { text: "£50 for each hour", means: "Mixed up the rate and the start." },
      { text: "£50 to call out, once", correct: true, means: "The number on its own." },
      { text: "The total for 1 hour", means: "That would be £80." },
    ],
  },
  faded: [
    {
      problem: "A taxi: $C = 2m + 3$. What do the 2 and 3 mean?",
      steps: [
        { step: "The rate", result: "£2 a mile" },
        { step: "The start", result: "£3 before you move" },
      ],
      answer: "£2 a mile; £3 to start",
    },
    {
      problem: "A bath drains: $W = 120 - 8t$ litres. What do the numbers mean?",
      steps: [
        { step: "The rate", result: "loses 8 litres a minute" },
        { step: "The start", result: "120 litres at first" },
      ],
      answer: "120 litres; loses 8 a minute",
    },
    {
      problem: "A gym: $C = 25m + 40$. What do they mean, and what do 6 months cost?",
      steps: [
        { step: "The rate", result: "£25 a month" },
        { step: "The start", result: "£40 to join" },
        { step: "6 months", result: "$150 + 40 = £190$" },
      ],
      answer: "£25 a month, £40 to join; £190",
    },
  ],
  youDo: {
    problem:
      "A phone battery: $B = 100 - 5t$ % after t hours. What do the numbers mean? When is it empty?",
    steps: [
      { step: "The number on its own is the start", result: "100% at first" },
      { step: "The number with t is the rate", result: "loses 5% an hour" },
      { step: "Empty when B = 0", result: "$t = 20$ hours" },
    ],
    answer: "100% at first, down 5% an hour, empty after 20 hours",
  },
  change: [
    {
      prompt: "$h = 12 - 2t$: the rate?",
      answer: "2 cm an hour, down",
      vary: (r) => {
        const [s, k] = [r.int(10, 40), r.int(2, 5)];
        return { prompt: `$h = ${s} - ${k}t$: the rate?`, answer: `${k} cm an hour, down` };
      },
    },
    {
      prompt: "$h = 12 - 3t$: the rate?",
      changed: "Burns faster.",
      answer: "3 cm an hour, down",
      vary: (r) => {
        const [s, k] = [r.int(10, 40), r.int(2, 5)];
        return { prompt: `$h = ${s} - ${k}t$: the rate?`, answer: `${k} cm an hour, down` };
      },
    },
    {
      prompt: "$h = 20 - 2t$: the start?",
      changed: "A taller candle.",
      answer: "20 cm",
      vary: (r) => {
        const [s, k] = [r.int(10, 40), r.int(2, 5)];
        return { prompt: `$h = ${s} - ${k}t$: the start?`, answer: `${s} cm` };
      },
    },
    {
      prompt: "$h = 12$: the rate?",
      changed: "No t.",
      answer: "0: nothing changes",
      vary: (r) => {
        const s = r.int(5, 40);
        return { prompt: `$h = ${s}$: the rate?`, answer: "0: nothing changes" };
      },
    },
    {
      prompt: "$h = 2t + 12$: what's happening?",
      changed: "Plus, not minus.",
      answer: "Growing 2 cm an hour",
      vary: (r) => {
        const [s, k] = [r.int(5, 40), r.int(2, 6)];
        return {
          prompt: `$h = ${k}t + ${s}$: what's happening?`,
          answer: `Growing ${k} cm an hour`,
        };
      },
    },
  ],
  unknown: [
    {
      prompt: "A taxi starts at £4 and charges £3 a mile. Its formula?",
      answer: "$C = 3m + 4$",
      vary: (r) => {
        const [s, k] = draw(r, range(2, 9), 2);
        return {
          prompt: `A taxi starts at £${s} and charges £${k} a mile. Its formula?`,
          answer: `$C = ${k}m + ${s}$`,
        };
      },
    },
    {
      prompt: "A candle is 15 cm and burns 3 cm an hour. When is it out?",
      answer: "After 5 hours",
      vary: (r) => {
        const [k, t] = [r.int(2, 5), r.int(3, 9)];
        return {
          prompt: `A candle is ${k * t} cm and burns ${k} cm an hour. When is it out?`,
          answer: `After ${t} hours`,
        };
      },
    },
    { prompt: "A line has gradient 0. In a story, that means…", answer: "Nothing changes" },
    {
      prompt: "$C = 5n + 2$ and C = 27. Find n.",
      answer: "5",
      vary: (r) => {
        const [k, c, n] = [r.int(2, 9), r.int(1, 9), r.int(2, 12)];
        return { prompt: `$C = ${k}n + ${c}$ and C = ${k * n + c}. Find n.`, answer: `${n}` };
      },
    },
  ],
  contexts: [
    {
      problem: "A bike hire is $C = 6h + 10$. What does each number mean?",
      steps: [
        { step: "The rate", result: "£6 an hour" },
        { step: "The start", result: "£10 to hire" },
      ],
      answer: "£6 an hour, £10 fee",
    },
    {
      problem: "A car's fuel is $F = 50 - 4t$ litres after t hours. When is it empty?",
      steps: [
        { step: "Set F = 0", result: "$50 - 4t = 0$" },
        { step: "Solve", result: "$t = 12.5$" },
      ],
      answer: "After 12.5 hours",
    },
  ],
  exit: [
    { prompt: "A gym: $C = 25m + 40$. The joining fee?", answer: "£40" },
    { prompt: "A candle is $h = 18 - 3t$. When does it burn out?", answer: "After 6 hours" },
    {
      prompt: "A plumber charges £35 an hour plus £45 call-out. Write the formula.",
      answer: "$C = 35h + 45$",
    },
  ],
};

const read: TeachPlan = {
  lesson: "y8-graphs/read",
  preflight: [
    {
      prompt: "Read the coordinates of the point 4 across, 3 up.",
      answer: "(4, 3)",
      reteach: "Across first, then up: the point is (4, 3).",
    },
    {
      prompt: "What is halfway between 6 and 8?",
      answer: "7",
      reteach: "Add and halve: $14 \\div 2$.",
    },
    {
      prompt: "A scale goes 0, 2, 4, 6. What does each small square stand for?",
      answer: "2",
      reteach: "Count the jump between labels.",
    },
  ],
  problem: {
    title: "Miles and km",
    context:
      "A sign in France says 12 km. Your car shows miles. A conversion graph turns one into the other: 5 miles is 8 km.",
    picture: plot([{ m: 1.6, c: 0 }], { xMin: 0, xMax: 10, yMin: 0, yMax: 16 }),
    find: "What 12 km is in miles.",
    steps: [
      { step: "Find the value you know on its axis", result: "12 on the km axis (up)" },
      { step: "Go to the line: across from y", result: "across to the line" },
      { step: "Then down to the other axis, checking the scale", result: "7.5" },
    ],
    answer: "About 7.5 miles",
  },
  nonExample: {
    text: "Reading 12 km as 12 on the miles axis.",
    why: "Each axis has its own quantity. Start on the axis of what you know.",
  },
  hinge: {
    prompt: "On the conversion graph, 10 miles is…",
    options: [
      { text: "About 6 km", means: "Started on the km axis." },
      { text: "16 km", correct: true, means: "Up from 10 miles to the line, across." },
      { text: "10 km", means: "Thinks miles and km are the same." },
    ],
  },
  faded: [
    {
      problem: "On $y = 2x + 1$, find x when $y = 6$.",
      steps: [
        { step: "Across from 6 to the line", result: "the line" },
        { step: "Down to the x-axis", result: "$x = 2.5$" },
      ],
      answer: "2.5",
    },
    {
      problem: "On $y = 2x$, read y when $x = 3$.",
      steps: [
        { step: "Up from 3 to the line", result: "the line" },
        { step: "Across to the y-axis", result: "$y = 6$" },
      ],
      answer: "6",
    },
    {
      problem: "On $y = x + 2$, find x when $y = 5.5$.",
      steps: [
        { step: "Find 5.5 on the y-axis", result: "between 5 and 6" },
        { step: "Across to the line", result: "the line" },
        { step: "Down to the x-axis", result: "$x = 3.5$" },
      ],
      answer: "3.5",
    },
  ],
  youDo: {
    problem: "On the conversion graph, change 5 miles to km.",
    steps: [
      { step: "Find the value you know on its axis", result: "5 on the miles axis" },
      { step: "Go to the line: up from x", result: "up to the line" },
      { step: "Then across to the other axis", result: "8 km" },
    ],
    answer: "8 km",
  },
  change: [
    {
      prompt: "On $y = 2x$, y when $x = 3$?",
      answer: "6",
      vary: (r) => {
        const [m, x] = [r.int(2, 5), r.int(2, 9)];
        return { prompt: `On $y = ${m}x$, y when $x = ${x}$?`, answer: `${m * x}` };
      },
    },
    {
      prompt: "On $y = 2x$, x when $y = 6$?",
      changed: "Work backwards.",
      answer: "3",
      vary: (r) => {
        const [m, x] = [r.int(2, 5), r.int(2, 9)];
        return { prompt: `On $y = ${m}x$, x when $y = ${m * x}$?`, answer: `${x}` };
      },
    },
    {
      prompt: "On $y = 2x$, y when $x = 4.5$?",
      changed: "Between grid lines.",
      answer: "9",
      vary: (r) => {
        const [m, x] = [r.pick([2, 4, 6]), r.int(1, 8) + 0.5];
        return { prompt: `On $y = ${m}x$, y when $x = ${ln(x)}$?`, answer: tn(m * x) };
      },
    },
    {
      prompt: "On $y = 2x$, y when $x = 0$?",
      changed: "At the origin.",
      answer: "0",
      vary: (r) => {
        const m = r.int(3, 12);
        return { prompt: `On $y = ${m}x$, y when $x = 0$?`, answer: "0" };
      },
    },
    {
      prompt: "On $y = 2x$, x when $y = 7$?",
      changed: "Between grid lines.",
      answer: "3.5",
      vary: (r) => {
        const [m, x] = [r.pick([2, 4]), r.int(1, 8) + 0.5];
        return { prompt: `On $y = ${m}x$, x when $y = ${m * x}$?`, answer: tn(x) };
      },
    },
  ],
  unknown: [
    { prompt: "To find y for a given x, you go…", answer: "Up to the line, then across" },
    { prompt: "To find x for a given y, you go…", answer: "Across to the line, then down" },
    {
      prompt: "If 5 miles is 8 km, what is 20 miles?",
      answer: "32 km",
      vary: (r) => {
        const k = r.pick([2, 3, 4, 5, 6, 7, 8, 10, 12, 20]);
        return { prompt: `If 5 miles is 8 km, what is ${5 * k} miles?`, answer: `${8 * k} km` };
      },
    },
    {
      prompt: "The graph stops at 10 miles. How could you change 50 miles?",
      answer: "Read 10, then times by 5: 80 km",
      vary: (r) => {
        const k = r.pick([2, 3, 4, 6, 7, 8, 10, 20]);
        return {
          prompt: `The graph stops at 10 miles. How could you change ${10 * k} miles?`,
          answer: `Read 10, then times by ${k}: ${16 * k} km`,
        };
      },
    },
  ],
  contexts: [
    {
      problem: "A graph changes £ to €. Read €46 at £40, then find £20.",
      steps: [
        { step: "Up from £20 to the line", result: "the line" },
        { step: "Across", result: "€23" },
      ],
      answer: "€23",
    },
    {
      problem: "A °C–°F graph: 20 °C is 68 °F. Read 68 °F back to °C.",
      steps: [
        { step: "Across from 68 °F", result: "the line" },
        { step: "Down", result: "20 °C" },
      ],
      answer: "20 °C",
    },
  ],
  exit: [
    { prompt: "On $y = x + 2$, y when $x = 3$?", answer: "5" },
    { prompt: "On $y = 2x$, x when $y = 7$?", answer: "3.5" },
    { prompt: "If 5 miles is 8 km, about how many miles is 24 km?", answer: "15 miles" },
  ],
};

const simultaneous: TeachPlan = {
  lesson: "y8-graphs/simultaneous",
  preflight: [
    { prompt: "Is (3, 7) on $y = x + 4$?", answer: "Yes", reteach: "Put in x = 3: $3 + 4 = 7$ ✓." },
    {
      prompt: "Is (3, 7) on $y = 2x + 1$?",
      answer: "Yes",
      reteach: "Put in x = 3: $6 + 1 = 7$ ✓.",
    },
    {
      prompt: "Sketch $y = 2x$: where does it start?",
      answer: "(0, 0)",
      reteach: "c is 0, so through the origin.",
    },
  ],
  problem: {
    title: "The taxis",
    context: "Taxi A costs $y = x + 4$ pounds for x miles. Taxi B costs $y = 2x + 1$.",
    picture: plot([
      { m: 1, c: 4 },
      { m: 2, c: 1 },
    ]),
    find: "When they cost the same.",
    steps: [
      { step: "Draw both lines", result: "two straight lines" },
      { step: "Find where they cross", result: "(3, 7)" },
      { step: "Read x and y, then check in both", result: "$3 + 4 = 7$ and $6 + 1 = 7$ ✓" },
    ],
    answer: "At 3 miles: both £7",
  },
  nonExample: {
    text: "$y = x + 3$ and $y = x + 1$",
    why: "Same gradient: the lines are parallel and never cross. There's no solution.",
  },
  hinge: {
    prompt: "Two lines cross at (3, 6). The solution is…",
    options: [
      { text: "$x = 6$, $y = 3$", means: "Swapped x and y." },
      { text: "$x = 3$, $y = 6$", correct: true, means: "Across first: x = 3." },
      { text: "$x = 9$", means: "Added them." },
    ],
  },
  faded: [
    {
      problem: "Solve $y = 2x$ and $y = x + 2$ with graphs.",
      steps: [
        { step: "Where they cross", result: "(2, 4)" },
        { step: "Read and check", result: "$x = 2$, $y = 4$" },
      ],
      answer: "$x = 2$, $y = 4$",
    },
    {
      problem: "Solve $y = x + 3$ and $y = 3x - 1$ with graphs.",
      steps: [
        { step: "Where they cross", result: "(2, 5)" },
        { step: "Read and check", result: "$x = 2$, $y = 5$" },
      ],
      answer: "$x = 2$, $y = 5$",
    },
    {
      problem: "Solve $y = x + 3$ and $y = 1 - x$ with graphs.",
      steps: [
        { step: "Draw both lines", result: "one up, one down" },
        { step: "Where they cross", result: "(−1, 2)" },
        { step: "Read and check", result: "$-1 + 3 = 2$ and $1 + 1 = 2$ ✓" },
      ],
      answer: "$x = -1$, $y = 2$",
    },
  ],
  youDo: {
    problem: "Solve $y = x + 3$ and $y = 2x$ with graphs.",
    picture: plot([
      { m: 1, c: 3 },
      { m: 2, c: 0 },
    ]),
    steps: [
      { step: "Draw both lines", result: "two lines" },
      { step: "Find where they cross", result: "(3, 6)" },
      { step: "Read x and y, then check in both", result: "$3 + 3 = 6$ and $2 \\times 3 = 6$ ✓" },
    ],
    answer: "$x = 3$, $y = 6$",
  },
  change: [
    {
      prompt: "Solve $y = x + 3$ and $y = 2x$.",
      answer: "$x = 3$, $y = 6$",
      vary: (r) => {
        const [m, x] = [r.int(2, 4), r.int(1, 6)];
        const c = (m - 1) * x;
        return {
          prompt: `Solve $y = x + ${c}$ and $y = ${m}x$.`,
          answer: `$x = ${x}$, $y = ${m * x}$`,
        };
      },
    },
    {
      prompt: "Solve $y = x + 3$ and $y = 3x - 1$.",
      changed: "A steeper second line.",
      answer: "$x = 2$, $y = 5$",
      vary: (r) => {
        const [x, y, m] = [r.int(1, 6), r.int(2, 12), r.int(2, 5)];
        const [c, d] = [y - x, m * x - y];
        if (c <= 0 || d <= 0) reject();
        return {
          prompt: `Solve $y = x + ${c}$ and $y = ${m}x - ${d}$.`,
          answer: `$x = ${x}$, $y = ${y}$`,
        };
      },
    },
    {
      prompt: "Solve $y = x + 3$ and $y = 1 - x$.",
      changed: "A falling line.",
      answer: "$x = -1$, $y = 2$",
      vary: (r) => {
        const [x, y] = [r.int(-4, 4), r.int(1, 8)];
        const [c, d] = [y - x, y + x];
        if (c <= 0 || d <= 0 || x === 0) reject();
        return {
          prompt: `Solve $y = x + ${c}$ and $y = ${d} - x$.`,
          answer: `$x = ${ln(x)}$, $y = ${y}$`,
        };
      },
    },
    {
      prompt: "Solve $y = x$ and $y = 6 - x$.",
      changed: "Through the origin.",
      answer: "$x = 3$, $y = 3$",
      vary: (r) => {
        const a = r.int(2, 12);
        return {
          prompt: `Solve $y = x$ and $y = ${2 * a} - x$.`,
          answer: `$x = ${a}$, $y = ${a}$`,
        };
      },
    },
    {
      prompt: "Solve $y = x + 3$ and $y = x + 1$.",
      changed: "Parallel lines.",
      answer: "No solution: they never cross",
      vary: (r) => {
        const m = r.int(1, 5);
        const [a, b] = draw(r, range(1, 9), 2);
        return {
          prompt: `Solve $y = ${poly([m, "x"], [a, ""])}$ and $y = ${poly([m, "x"], [b, ""])}$.`,
          answer: "No solution: they never cross",
        };
      },
    },
  ],
  unknown: [
    {
      prompt: "Does (2, 5) solve $y = 2x + 1$ and $y = x + 3$?",
      answer: "Yes",
      vary: (r) => {
        const [x, m] = [r.int(1, 5), r.int(2, 4)];
        const c = r.int(1, 6);
        const y = m * x + c;
        const k = y - x;
        const fits = r.bool();
        const ty = fits ? y : y + r.pick([-1, 1]);
        return {
          prompt: `Does ${pt(x, ty)} solve $y = ${m}x + ${c}$ and $y = x + ${k}$?`,
          answer: fits ? "Yes" : "No: it misses both lines",
        };
      },
    },
    {
      prompt: "Two lines cross at (−1, 4). The solution?",
      answer: "$x = -1$, $y = 4$",
      vary: (r) => {
        const [x, y] = [r.int(-6, 6), r.int(-6, 6)];
        return {
          prompt: `Two lines cross at ${pt(x, y)}. The solution?`,
          answer: `$x = ${ln(x)}$, $y = ${ln(y)}$`,
        };
      },
    },
    {
      prompt: "$y = 2x + 1$ and $y = x + c$ cross at x = 3. Find c.",
      answer: "4",
      vary: (r) => {
        const [m, b, k] = [r.int(2, 5), r.int(1, 9), r.int(1, 6)];
        return {
          prompt: `$y = ${m}x + ${b}$ and $y = x + c$ cross at x = ${k}. Find c.`,
          answer: `${m * k + b - k}`,
        };
      },
    },
    { prompt: "How many solutions do two different straight lines have, at most?", answer: "One" },
  ],
  contexts: [
    {
      problem: "Gym A: $y = 5x + 30$. Gym B: $y = 8x$. Read where the graphs cross.",
      steps: [
        { step: "Where they cross", result: "(10, 80)" },
        { step: "In context", result: "10 visits, £80 each" },
      ],
      answer: "After 10 visits, both £80",
    },
    {
      problem: "Ali has $y = 10 + 2x$ pounds after x weeks; Ben has $y = 4x$. When are they equal?",
      steps: [
        { step: "Where they cross", result: "(5, 20)" },
        { step: "In context", result: "after 5 weeks, £20 each" },
      ],
      answer: "After 5 weeks, £20 each",
    },
  ],
  exit: [
    { prompt: "Solve $y = x$ and $y = 6 - x$ from their graphs.", answer: "$x = 3$, $y = 3$" },
    { prompt: "Does (2, 5) solve $y = 2x + 1$ and $y = x + 3$?", answer: "Yes" },
    {
      prompt: "Taxi A: $y = x + 5$. Taxi B: $y = 3x + 1$. When do they cost the same?",
      answer: "At 2 miles, both £7",
    },
  ],
};

export const y8GraphsPlans: TeachPlan[] = [
  coordinates,
  fromATable,
  sketch,
  interpret,
  read,
  simultaneous,
];
