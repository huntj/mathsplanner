// Teacher plans for GCSE Foundation, Transformations: coordinates in four quadrants, problems on
// axes, rotations, reflections, translations and enlargements. Each opens with the pupil lesson's
// real-world problem.
import type { TeachPlan } from "./teach-plan.ts";
import { tn, fr, range, reject, draw, pt, col } from "./vary.ts";
import type { Picture, Point } from "./types.ts";

const v = (a: number, b: number) => `$\\begin{pmatrix} ${a} \\\\ ${b} \\end{pmatrix}$`;

/** A graph from −6 to 6 each way, with points marked. */
const grid = (points: Point[] = []): Picture => ({
  kind: "graph",
  range: { xMin: -6, xMax: 6, yMin: -6, yMax: 6 },
  points,
});

const coordinates: TeachPlan = {
  lesson: "gf-transformations/coordinates",
  preflight: [
    {
      prompt: "In $(5, 2)$, which number is x?",
      answer: "5",
      reteach: "Along the corridor, then up the stairs: x first.",
    },
    {
      prompt: "Which way is −3 on the x-axis?",
      answer: "Left",
      reteach: "Right of zero is positive; left of zero is negative.",
    },
    {
      prompt: "Which way is −3 on the y-axis?",
      answer: "Down",
      reteach: "Above zero is positive; below zero is negative.",
    },
  ],
  problem: {
    title: "The orienteering map",
    context: "An orienteering map puts its axes through the start. A checkpoint is at $(4, -5)$.",
    find: "Where it is.",
    picture: grid([{ x: 4, y: -5 }]),
    steps: [
      { step: "Start at $(0, 0)$", result: "the start" },
      { step: "Across: right +, left −", result: "4 right" },
      { step: "Then up +, or down −", result: "5 down" },
    ],
    answer: "4 right, 5 down",
  },
  nonExample: {
    text: "$(4, 5)$",
    why: "Both positive: right and up, in the top-right quadrant. No negatives to watch.",
  },
  hinge: {
    prompt: "A point is 4 left and 3 up. It is…",
    options: [
      { text: "$(3, -4)$", means: "Swapped x and y." },
      { text: "$(-4, 3)$", correct: true, means: "x first; left is negative." },
      { text: "$(4, -3)$", means: "Put the minus on the wrong number." },
    ],
  },
  faded: [
    {
      problem: "A point is 2 left and 5 down. Its coordinates?",
      steps: [
        { step: "Across", result: "$x = -2$" },
        { step: "Up or down", result: "$(-2, -5)$" },
      ],
      answer: "$(-2, -5)$",
    },
    {
      problem: "Which quadrant is $(4, -2)$ in?",
      steps: [
        { step: "x positive", result: "right" },
        { step: "y negative", result: "bottom right" },
      ],
      answer: "Bottom right",
    },
    {
      problem: "A point is on the y-axis, 3 below the origin.",
      steps: [
        { step: "On the y-axis", result: "$x = 0$" },
        { step: "3 below", result: "$y = -3$" },
        { step: "So", result: "$(0, -3)$" },
      ],
      answer: "$(0, -3)$",
    },
  ],
  youDo: {
    problem: "A treasure is 3 left and 4 up from the origin. Its coordinates?",
    steps: [
      { step: "Start at $(0, 0)$", result: "origin" },
      { step: "Across: right +, left −", result: "$x = -3$" },
      { step: "Then up +, or down −", result: "$y = 4$: $(-3, 4)$" },
    ],
    answer: "$(-3, 4)$",
  },
  change: [
    {
      prompt: "4 left, 3 up?",
      answer: "$(-4, 3)$",
      vary: (r) => {
        const [a, b] = draw(r, range(1, 9), 2);
        return { prompt: `${a} left, ${b} up?`, answer: `$(${-a}, ${b})$` };
      },
    },
    {
      prompt: "4 left, 3 down?",
      changed: "Down.",
      answer: "$(-4, -3)$",
      vary: (r) => {
        const [a, b] = draw(r, range(1, 9), 2);
        return { prompt: `${a} left, ${b} down?`, answer: `$(${-a}, ${-b})$` };
      },
    },
    {
      prompt: "4 right, 3 down?",
      changed: "Right.",
      answer: "$(4, -3)$",
      vary: (r) => {
        const [a, b] = draw(r, range(1, 9), 2);
        return { prompt: `${a} right, ${b} down?`, answer: `$(${a}, ${-b})$` };
      },
    },
    {
      prompt: "No across, 3 down?",
      changed: "On an axis.",
      answer: "$(0, -3)$",
      vary: (r) => {
        const b = r.int(1, 9);
        return { prompt: `No across, ${b} down?`, answer: `$(0, ${-b})$` };
      },
    },
    {
      prompt: "3 left, no up?",
      changed: "Other axis.",
      answer: "$(-3, 0)$",
      vary: (r) => {
        const a = r.int(1, 9);
        return { prompt: `${a} left, no up?`, answer: `$(${-a}, 0)$` };
      },
    },
  ],
  unknown: [
    { prompt: "A point on the y-axis has…", answer: "$x = 0$" },
    { prompt: "A point on the x-axis has…", answer: "$y = 0$" },
    { prompt: "Which quadrant has both negative?", answer: "Bottom left" },
    {
      prompt: "$(2, 3)$ moves 5 left. Where now?",
      answer: "$(-3, 3)$",
      vary: (r) => {
        const [x, y, k] = [r.int(1, 6), r.int(-6, 6), r.int(2, 9)];
        if (k <= x) reject();
        return {
          prompt: `$(${x}, ${y})$ moves ${k} left. Where now?`,
          answer: `$(${x - k}, ${y})$`,
        };
      },
    },
  ],
  contexts: [
    {
      problem:
        "A ship is 6 km west and 2 km south of port. Port is $(0, 0)$; east and north are +.",
      steps: [
        { step: "West", result: "$x = -6$" },
        { step: "South", result: "$y = -2$" },
      ],
      answer: "$(-6, -2)$",
    },
    {
      problem: "A drone at $(-1, 4)$ flies 5 right. Where now?",
      steps: [
        { step: "Add 5 to x", result: "4" },
        { step: "y stays", result: "$(4, 4)$" },
      ],
      answer: "$(4, 4)$",
    },
  ],
  exit: [
    { prompt: "3 left, 4 up?", answer: "$(-3, 4)$" },
    { prompt: "Which quadrant is $(4, -2)$?", answer: "Bottom right" },
    {
      prompt: "A buoy is 2 km east and 3 km south of a pier at $(0, 0)$. Coordinates?",
      answer: "$(2, -3)$",
    },
  ],
};

const problems: TeachPlan = {
  lesson: "gf-transformations/problems",
  preflight: [
    {
      prompt: "Halfway between 2 and 8?",
      answer: "5",
      reteach: "Add them and halve: $10 \\div 2 = 5$.",
    },
    {
      prompt: "How far from $x = 1$ to $x = 5$?",
      answer: "4",
      reteach: "Take the smaller from the bigger: $5 - 1$.",
    },
    {
      prompt: "Halfway between −2 and 4?",
      answer: "1",
      reteach: "Add them and halve: $2 \\div 2 = 1$.",
    },
  ],
  problem: {
    title: "The missing corner",
    context: "A rectangular field has corners at A(1, 1), B(5, 1) and C(5, 4).",
    find: "The fourth corner, D, and the middle of AC.",
    picture: grid([
      { x: 1, y: 1 },
      { x: 5, y: 1 },
      { x: 5, y: 4 },
    ]),
    steps: [
      {
        step: "Missing corner: copy the move along the opposite side",
        result: "AB is 4 right, so D is 4 left of C",
      },
      { step: "So", result: "D(1, 4)" },
      { step: "Midpoint: add and halve", result: "$(\\frac{1 + 5}{2}, \\frac{1 + 4}{2})$" },
    ],
    answer: "D(1, 4); midpoint $(3, 2.5)$",
  },
  nonExample: {
    text: "The length from $(1, 2)$ to $(4, 6)$.",
    why: "Neither flat nor upright: it's slanted. That needs Pythagoras, not subtraction.",
  },
  hinge: {
    prompt: "A is $(2, 1)$; the midpoint M is $(5, 4)$. B is…",
    options: [
      { text: "$(3.5, 2.5)$", means: "Found the midpoint of A and M." },
      { text: "$(8, 7)$", correct: true, means: "Go on from M by the same move." },
      { text: "$(5, 4)$", means: "Stopped at M." },
    ],
  },
  faded: [
    {
      problem: "The midpoint of $(0, 0)$ and $(8, 6)$.",
      steps: [
        { step: "xs", result: "4" },
        { step: "ys", result: "3" },
      ],
      answer: "$(4, 3)$",
    },
    {
      problem: "The length from $(1, -2)$ to $(1, 5)$.",
      steps: [
        { step: "Upright", result: "same x" },
        { step: "Take away", result: "$5 - (-2) = 7$" },
      ],
      answer: "7",
    },
    {
      problem: "The midpoint of $(-2, 5)$ and $(4, 1)$.",
      steps: [
        { step: "xs", result: "$\\frac{-2 + 4}{2} = 1$" },
        { step: "ys", result: "$\\frac{5 + 1}{2} = 3$" },
        { step: "So", result: "$(1, 3)$" },
      ],
      answer: "$(1, 3)$",
    },
  ],
  youDo: {
    problem: "A square has corners P(2, 1), Q(6, 1), R(6, 5). Find S and the middle of PR.",
    steps: [
      { step: "Missing corner: copy the move", result: "S is 4 left of R" },
      { step: "So", result: "S(2, 5)" },
      { step: "Midpoint: add and halve", result: "$(4, 3)$" },
    ],
    answer: "S(2, 5); $(4, 3)$",
  },
  change: [
    {
      prompt: "A(1, 2), M(3, 5). B?",
      answer: "$(5, 8)$",
      vary: (r) => {
        const [x, y, mx, my] = [r.int(0, 5), r.int(0, 5), r.int(1, 8), r.int(1, 8)];
        if (mx === x || my === y) reject();
        return {
          prompt: `A${pt(x, y)}, M${pt(mx, my)}. B?`,
          answer: `$(${2 * mx - x}, ${2 * my - y})$`,
        };
      },
    },
    {
      prompt: "A(1, 2), M(4, 5). B?",
      changed: "M moves right.",
      answer: "$(7, 8)$",
      vary: (r) => {
        const [x, y, mx, my] = [r.int(0, 5), r.int(0, 5), r.int(1, 8), r.int(1, 8)];
        if (mx === x || my === y) reject();
        return {
          prompt: `A${pt(x, y)}, M${pt(mx, my)}. B?`,
          answer: `$(${2 * mx - x}, ${2 * my - y})$`,
        };
      },
    },
    {
      prompt: "A(−1, 2), M(2, 5). B?",
      changed: "A negative.",
      answer: "$(5, 8)$",
      vary: (r) => {
        const [x, y, mx, my] = [r.int(-5, -1), r.int(-3, 5), r.int(1, 6), r.int(1, 6)];
        if (my === y) reject();
        return {
          prompt: `A${pt(x, y)}, M${pt(mx, my)}. B?`,
          answer: `$(${2 * mx - x}, ${2 * my - y})$`,
        };
      },
    },
    {
      prompt: "A(1, 2), M(1, 6). B?",
      changed: "Upright.",
      answer: "$(1, 10)$",
      vary: (r) => {
        const [x, y, my] = [r.int(-5, 5), r.int(0, 4), r.int(5, 9)];
        return { prompt: `A${pt(x, y)}, M${pt(x, my)}. B?`, answer: `$(${x}, ${2 * my - y})$` };
      },
    },
    {
      prompt: "A(1, 2), M(1, 2). B?",
      changed: "The same point.",
      answer: "$(1, 2)$",
      vary: (r) => {
        const [x, y] = [r.int(-5, 5), r.int(-5, 5)];
        return { prompt: `A${pt(x, y)}, M${pt(x, y)}. B?`, answer: `$(${x}, ${y})$` };
      },
    },
  ],
  unknown: [
    {
      prompt: "The midpoint of $(3, 7)$ and $(\\square, 7)$ is $(5, 7)$. Find □.",
      answer: "7",
      vary: (r) => {
        const [a, m, y] = [r.int(-5, 6), r.int(1, 9), r.int(1, 9)];
        if (a >= m) reject();
        return {
          prompt: `The midpoint of $(${a}, ${y})$ and $(\\square, ${y})$ is $(${m}, ${y})$. Find □.`,
          answer: tn(2 * m - a),
        };
      },
    },
    {
      prompt: "Length from $(-3, 2)$ to $(4, 2)$?",
      answer: "7",
      vary: (r) => {
        const [a, b, y] = [r.int(-9, -1), r.int(1, 9), r.int(-5, 5)];
        return { prompt: `Length from $(${a}, ${y})$ to $(${b}, ${y})$?`, answer: `${b - a}` };
      },
    },
    {
      prompt: "Two corners of a square: $(0, 0)$, $(3, 0)$. Name the other two above.",
      answer: "$(0, 3)$, $(3, 3)$",
      vary: (r) => {
        const s = r.int(2, 12);
        return {
          prompt: `Two corners of a square: $(0, 0)$, $(${s}, 0)$. Name the other two above.`,
          answer: `$(0, ${s})$, $(${s}, ${s})$`,
        };
      },
    },
    {
      prompt: "Midpoint of $(-4, -2)$ and $(4, 2)$?",
      answer: "$(0, 0)$",
      vary: (r) => {
        const [a, b] = draw(r, range(1, 9), 2);
        return { prompt: `Midpoint of $(${-a}, ${-b})$ and $(${a}, ${b})$?`, answer: "$(0, 0)$" };
      },
    },
  ],
  contexts: [
    {
      problem: "Two friends are at $(2, 9)$ and $(8, 3)$ on a map. They meet halfway. Where?",
      steps: [
        { step: "xs", result: "5" },
        { step: "ys", result: "6" },
      ],
      answer: "$(5, 6)$",
    },
    {
      problem: "A fence runs from $(-2, 4)$ to $(6, 4)$, in metres. How long is it?",
      steps: [
        { step: "Flat", result: "same y" },
        { step: "Take away", result: "$6 - (-2) = 8$" },
      ],
      answer: "8 m",
    },
  ],
  exit: [
    { prompt: "Midpoint of $(0, 0)$ and $(8, 6)$", answer: "$(4, 3)$" },
    { prompt: "Length from $(1, -2)$ to $(1, 5)$", answer: "7" },
    {
      prompt: "A bridge runs from $(-3, 1)$ to $(5, 7)$. Where is its middle?",
      answer: "$(1, 4)$",
    },
  ],
};

const rotate: TeachPlan = {
  lesson: "gf-transformations/rotate",
  preflight: [
    {
      prompt: "A quarter turn is…",
      answer: "90°",
      reteach: "A full turn is 360°; a quarter of it is 90°.",
    },
    {
      prompt: "Clockwise turns…",
      answer: "The way a clock's hands go",
      reteach: "Clockwise follows the clock; anticlockwise goes back.",
    },
    {
      prompt: "A half turn is…",
      answer: "180°",
      reteach: "Half of 360° is 180°: you end up facing back.",
    },
  ],
  problem: {
    title: "The game piece",
    context:
      "In a game, a piece turns from A to B about the origin: its corner $(3, 1)$ ends at $(-1, 3)$.",
    find: "An exact description of the turn.",
    steps: [
      { step: "Find the centre", result: "$(0, 0)$" },
      { step: "Find the angle", result: "a quarter turn: 90°" },
      { step: "Say the direction", result: "anticlockwise" },
    ],
    answer: "Rotation 90° anticlockwise, centre $(0, 0)$",
  },
  nonExample: {
    text: "A piece that slides 3 right.",
    why: "No turning: that's a translation, described by a vector.",
  },
  hinge: {
    prompt: "$(3, 2)$ rotated 180° about the origin goes to…",
    options: [
      { text: "$(-3, 2)$", means: "Changed only one sign." },
      { text: "$(-3, -2)$", correct: true, means: "Both signs change." },
      { text: "$(2, 3)$", means: "Swapped them." },
    ],
  },
  faded: [
    {
      problem: "$(4, 1)$ rotated 180° about the origin.",
      steps: [
        { step: "Half turn", result: "both signs change" },
        { step: "So", result: "$(-4, -1)$" },
      ],
      answer: "$(-4, -1)$",
    },
    {
      problem: "$(0, 3)$ rotated 180° about the origin.",
      steps: [
        { step: "Both signs change", result: "0 stays 0" },
        { step: "So", result: "$(0, -3)$" },
      ],
      answer: "$(0, -3)$",
    },
    {
      problem: "What three things describe a rotation?",
      steps: [
        { step: "How far", result: "angle" },
        { step: "Which way", result: "direction" },
        { step: "About what", result: "centre" },
      ],
      answer: "Angle, direction, centre",
    },
  ],
  youDo: {
    problem: "A point $(2, 5)$ ends at $(-2, -5)$. Describe the rotation about the origin.",
    steps: [
      { step: "Find the centre", result: "$(0, 0)$" },
      { step: "Find the angle", result: "both signs change: 180°" },
      { step: "Say the direction", result: "either way" },
    ],
    answer: "Rotation 180°, centre $(0, 0)$",
  },
  change: [
    {
      prompt: "$(4, 3)$, 180° about the origin?",
      answer: "$(-4, -3)$",
      vary: (r) => {
        const [x, y] = draw(r, range(1, 9), 2);
        return { prompt: `$(${x}, ${y})$, 180° about the origin?`, answer: `$(${-x}, ${-y})$` };
      },
    },
    {
      prompt: "$(4, -3)$?",
      changed: "y negative.",
      answer: "$(-4, 3)$",
      vary: (r) => {
        const [x, y] = draw(r, range(1, 9), 2);
        return { prompt: `$(${x}, ${-y})$, 180° about the origin?`, answer: `$(${-x}, ${y})$` };
      },
    },
    {
      prompt: "$(0, 3)$?",
      changed: "On an axis.",
      answer: "$(0, -3)$",
      vary: (r) => {
        const y = r.int(1, 9);
        return { prompt: `$(0, ${y})$, 180° about the origin?`, answer: `$(0, ${-y})$` };
      },
    },
    {
      prompt: "$(-4, -3)$?",
      changed: "Both negative.",
      answer: "$(4, 3)$",
      vary: (r) => {
        const [x, y] = draw(r, range(1, 9), 2);
        return { prompt: `$(${-x}, ${-y})$, 180° about the origin?`, answer: `$(${x}, ${y})$` };
      },
    },
    { prompt: "$(0, 0)$?", changed: "The centre.", answer: "$(0, 0)$" },
  ],
  unknown: [
    { prompt: "180° clockwise is the same as…", answer: "180° anticlockwise" },
    { prompt: "90° clockwise is the same as…", answer: "270° anticlockwise" },
    { prompt: "Which point doesn't move in a rotation?", answer: "The centre" },
    { prompt: "Does a rotation change a shape's size?", answer: "No" },
  ],
  contexts: [
    {
      problem: "A clock's minute hand goes from 12 to 3. Describe the turn.",
      steps: [
        { step: "How far", result: "a quarter: 90°" },
        { step: "Which way, about what", result: "clockwise, about the centre" },
      ],
      answer: "90° clockwise, about the centre",
    },
    {
      problem: "A tap turns from pointing right to pointing left. The angle?",
      steps: [
        { step: "Opposite", result: "a half turn" },
        { step: "So", result: "180°" },
      ],
      answer: "180°",
    },
  ],
  exit: [
    { prompt: "$(4, 1)$ rotated 180° about the origin", answer: "$(-4, -1)$" },
    { prompt: "Describe a rotation with…", answer: "Angle, direction, centre" },
    {
      prompt: "A steering wheel turns from 12 o'clock to 9 o'clock. Describe the turn.",
      answer: "90° anticlockwise",
    },
  ],
};

const reflect: TeachPlan = {
  lesson: "gf-transformations/reflect",
  preflight: [
    {
      prompt: "The line $x = 3$ is…",
      answer: "Upright, through 3 on the x-axis",
      reteach: "Every point on it has x = 3: a vertical line.",
    },
    {
      prompt: "The line $y = x$ goes through…",
      answer: "$(2, 2)$",
      reteach: "On $y = x$, both coordinates are the same.",
    },
    {
      prompt: "Halfway between 4 and −2?",
      answer: "1",
      reteach: "Add them and halve: $2 \\div 2 = 1$.",
    },
  ],
  problem: {
    title: "The logo",
    context: "A designer flips a logo from A to B. Its corner $(4, 1)$ ends at $(-2, 1)$.",
    find: "An exact description of the flip.",
    steps: [
      { step: "Find the mirror line: halfway between", result: "$x = 4$ and $x = -2$: $x = 1$" },
      { step: "Each corner goes straight across", result: "3 each side ✓" },
      { step: "Name it by its equation", result: "$x = 1$" },
    ],
    answer: "Reflection in the line $x = 1$",
  },
  nonExample: {
    text: "$(4, 1)$ to $(-4, -1)$.",
    why: "Both signs change: a half turn about the origin, not a flip.",
  },
  hinge: {
    prompt: "$(3, 2) \\to (3, -2)$. The mirror line is…",
    options: [
      { text: "The y-axis", means: "Up and down flips over the x-axis." },
      { text: "The x-axis", correct: true, means: "y changes sign." },
      { text: "$y = x$", means: "That swaps x and y." },
    ],
  },
  faded: [
    {
      problem: "Reflect $(4, 3)$ in the x-axis.",
      steps: [
        { step: "x-axis", result: "y changes sign" },
        { step: "So", result: "$(4, -3)$" },
      ],
      answer: "$(4, -3)$",
    },
    {
      problem: "Reflect $(1, 6)$ in $y = x$.",
      steps: [
        { step: "$y = x$", result: "swap them" },
        { step: "So", result: "$(6, 1)$" },
      ],
      answer: "$(6, 1)$",
    },
    {
      problem: "Reflect $(5, 1)$ in $x = 2$.",
      steps: [
        { step: "Distance to the line", result: "3 right of it" },
        { step: "Same distance past it", result: "3 left" },
        { step: "So", result: "$(-1, 1)$" },
      ],
      answer: "$(-1, 1)$",
    },
  ],
  youDo: {
    problem: "$(2, 5) \\to (2, -1)$. Describe the reflection.",
    steps: [
      { step: "Find the mirror line: halfway between", result: "$y = 5$ and $y = -1$: $y = 2$" },
      { step: "Each corner goes straight across", result: "3 each side ✓" },
      { step: "Name it by its equation", result: "$y = 2$" },
    ],
    answer: "Reflection in the line $y = 2$",
  },
  change: [
    {
      prompt: "$(5, 1) \\to (5, -1)$. Mirror?",
      answer: "The x-axis",
      vary: (r) => {
        const [x, y] = draw(r, range(1, 9), 2);
        return { prompt: `$(${x}, ${y}) \\to (${x}, ${-y})$. Mirror?`, answer: "The x-axis" };
      },
    },
    {
      prompt: "$(5, 1) \\to (-5, 1)$?",
      changed: "x flips.",
      answer: "The y-axis",
      vary: (r) => {
        const [x, y] = draw(r, range(1, 9), 2);
        return { prompt: `$(${x}, ${y}) \\to (${-x}, ${y})$. Mirror?`, answer: "The y-axis" };
      },
    },
    {
      prompt: "$(5, 1) \\to (1, 5)$?",
      changed: "Swapped.",
      answer: "$y = x$",
      vary: (r) => {
        const [x, y] = draw(r, range(1, 9), 2);
        return { prompt: `$(${x}, ${y}) \\to (${y}, ${x})$. Mirror?`, answer: "$y = x$" };
      },
    },
    {
      prompt: "$(5, 1) \\to (-1, 1)$?",
      changed: "Not the axis.",
      answer: "$x = 2$",
      vary: (r) => {
        const [m, d, y] = [r.int(1, 5), r.int(1, 4), r.int(-5, 5)];
        return {
          prompt: `$(${m + d}, ${y}) \\to (${m - d}, ${y})$. Mirror?`,
          answer: `$x = ${m}$`,
        };
      },
    },
    {
      prompt: "$(5, 1) \\to (5, 3)$?",
      changed: "Upwards.",
      answer: "$y = 2$",
      vary: (r) => {
        const [m, d, x] = [r.int(1, 5), r.int(1, 4), r.int(-5, 5)];
        return {
          prompt: `$(${x}, ${m - d}) \\to (${x}, ${m + d})$. Mirror?`,
          answer: `$y = ${m}$`,
        };
      },
    },
  ],
  unknown: [
    { prompt: "The x-axis is the line…", answer: "$y = 0$" },
    { prompt: "The y-axis is the line…", answer: "$x = 0$" },
    {
      prompt: "Reflect $(-3, 4)$ in the y-axis.",
      answer: "$(3, 4)$",
      vary: (r) => {
        const [x, y] = [r.int(-9, 9), r.int(-9, 9)];
        if (x === 0) reject();
        return { prompt: `Reflect $(${x}, ${y})$ in the y-axis.`, answer: `$(${-x}, ${y})$` };
      },
    },
    { prompt: "Which points don't move in a reflection?", answer: "Points on the mirror line" },
  ],
  contexts: [
    {
      problem:
        "A butterfly's wing tip is at $(4, 2)$. Its body lies along the y-axis. The other wing tip?",
      steps: [
        { step: "y-axis", result: "x changes sign" },
        { step: "So", result: "$(-4, 2)$" },
      ],
      answer: "$(-4, 2)$",
    },
    {
      problem: "A tree at $(3, 5)$ is reflected in a lake along $y = 1$. Where's its reflection?",
      steps: [
        { step: "Distance to the line", result: "4 above" },
        { step: "Same distance below", result: "$(3, -3)$" },
      ],
      answer: "$(3, -3)$",
    },
  ],
  exit: [
    { prompt: "$(4, 3)$ in the x-axis", answer: "$(4, -3)$" },
    { prompt: "$(1, 6)$ in $y = x$", answer: "$(6, 1)$" },
    { prompt: "A design's corner $(6, 2)$ flips to $(0, 2)$. The mirror line?", answer: "$x = 3$" },
  ],
};

const translate: TeachPlan = {
  lesson: "gf-transformations/translate",
  preflight: [
    {
      prompt: "From $(1, 1)$, go 3 right and 2 up.",
      answer: "$(4, 3)$",
      reteach: "Add 3 to x and 2 to y.",
    },
    {
      prompt: "From $(2, 3)$, go 4 left.",
      answer: "$(-2, 3)$",
      reteach: "Left takes from x: $2 - 4 = -2$.",
    },
    {
      prompt: "In a column vector, which number is across?",
      answer: "The top",
      reteach: "Across goes on top, like x comes first.",
    },
  ],
  problem: {
    title: "The game sprite",
    context:
      "In a computer game, a sprite slides from A to B. Its corner $(1, 1)$ ends at $(4, 3)$.",
    find: "An exact description of the slide.",
    steps: [
      { step: "Pick one corner of A and its match on B", result: "$(1, 1)$ to $(4, 3)$" },
      { step: "Count across: right is +", result: "+3" },
      { step: "Count up. Across on top", result: v(3, 2) },
    ],
    answer: `Translation by ${v(3, 2)}`,
  },
  nonExample: {
    text: "A sprite that flips as it moves.",
    why: "A translation only slides: the shape never turns or flips.",
  },
  hinge: {
    prompt: "2 left and 5 up is the vector…",
    options: [
      { text: v(5, -2), means: "Up went on top." },
      { text: v(-2, 5), correct: true, means: "Across on top; left is −." },
      { text: v(2, 5), means: "Lost the sign: left is −." },
    ],
  },
  faded: [
    {
      problem: "The vector for 4 right, 1 down.",
      steps: [
        { step: "Across", result: "4" },
        { step: "Down", result: v(4, -1) },
      ],
      answer: v(4, -1),
    },
    {
      problem: `Translate $(0, 5)$ by ${v(3, -4)}.`,
      steps: [
        { step: "Add to x", result: "3" },
        { step: "Add to y", result: "$(3, 1)$" },
      ],
      answer: "$(3, 1)$",
    },
    {
      problem: "$(1, 1)$ goes to $(-3, -2)$. The vector?",
      steps: [
        { step: "Across", result: "4 left: −4" },
        { step: "Up or down", result: "3 down: −3" },
        { step: "Across on top", result: v(-4, -3) },
      ],
      answer: v(-4, -3),
    },
  ],
  youDo: {
    problem: "A corner at $(5, -1)$ slides to $(2, 3)$. The vector?",
    steps: [
      { step: "Pick one corner of A and its match on B", result: "$(5, -1)$ to $(2, 3)$" },
      { step: "Count across: left is −", result: "−3" },
      { step: "Count up. Across on top", result: v(-3, 4) },
    ],
    answer: v(-3, 4),
  },
  change: [
    {
      prompt: "3 left, 4 up?",
      answer: v(-3, 4),
      vary: (r) => {
        const [a, b] = draw(r, range(1, 9), 2);
        return { prompt: `${a} left, ${b} up?`, answer: `$${col(-a, b)}$` };
      },
    },
    {
      prompt: "3 left, 4 down?",
      changed: "Down.",
      answer: v(-3, -4),
      vary: (r) => {
        const [a, b] = draw(r, range(1, 9), 2);
        return { prompt: `${a} left, ${b} down?`, answer: `$${col(-a, -b)}$` };
      },
    },
    {
      prompt: "4 left, none up?",
      changed: "Flat.",
      answer: v(-4, 0),
      vary: (r) => {
        const a = r.int(1, 9);
        return { prompt: `${a} left, none up?`, answer: `$${col(-a, 0)}$` };
      },
    },
    {
      prompt: "None across, 3 up?",
      changed: "Upright.",
      answer: v(0, 3),
      vary: (r) => {
        const b = r.int(1, 9);
        return { prompt: `None across, ${b} up?`, answer: `$${col(0, b)}$` };
      },
    },
    {
      prompt: "Undo 3 left, 4 up?",
      changed: "Backwards.",
      answer: v(3, -4),
      vary: (r) => {
        const [a, b] = draw(r, range(1, 9), 2);
        return { prompt: `Undo ${a} left, ${b} up?`, answer: `$${col(a, -b)}$` };
      },
    },
  ],
  unknown: [
    { prompt: "A translation changes a shape's…", answer: "Position only" },
    {
      prompt: `$(\\square, 2)$ moved by ${v(3, 1)} gives $(5, 3)$. Find □.`,
      answer: "2",
      vary: (r) => {
        const [x, y, p, q] = [r.int(-5, 9), r.int(-5, 9), r.int(-6, 6), r.int(-6, 6)];
        if (p === 0) reject();
        return {
          prompt: `$(\\square, ${y})$ moved by $${col(p, q)}$ gives $(${x + p}, ${y + q})$. Find □.`,
          answer: tn(x),
        };
      },
    },
    {
      prompt: `${v(2, 3)} then ${v(1, -5)}: one vector?`,
      answer: v(3, -2),
      vary: (r) => {
        const [a, b, c, d] = [r.int(-6, 6), r.int(-6, 6), r.int(-6, 6), r.int(-6, 6)];
        return {
          prompt: `$${col(a, b)}$ then $${col(c, d)}$: one vector?`,
          answer: `$${col(a + c, b + d)}$`,
        };
      },
    },
    {
      prompt: `The vector that undoes ${v(-2, 6)}?`,
      answer: v(2, -6),
      vary: (r) => {
        const [a, b] = [r.int(-9, 9), r.int(-9, 9)];
        if (a === 0 || b === 0) reject();
        return { prompt: `The vector that undoes $${col(a, b)}$?`, answer: `$${col(-a, -b)}$` };
      },
    },
  ],
  contexts: [
    {
      problem: "A chess rook moves from $(2, 1)$ to $(2, 7)$. Its vector?",
      steps: [
        { step: "Across", result: "0" },
        { step: "Up", result: v(0, 6) },
      ],
      answer: v(0, 6),
    },
    {
      problem: "A lift goes down 3 floors. As a vector?",
      steps: [
        { step: "Across", result: "0" },
        { step: "Down", result: v(0, -3) },
      ],
      answer: v(0, -3),
    },
  ],
  exit: [
    { prompt: "Vector for 4 right, 1 down", answer: v(4, -1) },
    { prompt: `$(0, 5)$ by ${v(3, -4)}`, answer: "$(3, 1)$" },
    { prompt: "A robot moves from $(1, 4)$ to $(6, 2)$. Its vector?", answer: v(5, -2) },
  ],
};

const enlarge: TeachPlan = {
  lesson: "gf-transformations/enlarge",
  preflight: [
    {
      prompt: "Work out $6 \\times \\frac12$.",
      answer: "3",
      reteach: "Times by a half means halve: 6 halved is 3.",
    },
    { prompt: "Work out $2 \\times 3$.", answer: "6", reteach: "Two lots of 3: $3 + 3 = 6$." },
    {
      prompt: "A 4 cm side becomes 12 cm. How many times bigger?",
      answer: "3",
      reteach: "Divide new by old: $12 \\div 4 = 3$.",
    },
  ],
  problem: {
    title: "The badge",
    context: "A photo is shrunk to half size for a badge, from the corner at $(0, 0)$.",
    find: "Where the point $(6, 2)$ goes.",
    steps: [
      { step: "Distance from the centre", result: "6 across, 2 up" },
      { step: "Times by the scale factor", result: "3 across, 1 up" },
      { step: "Plot from the centre", result: "$(3, 1)$" },
    ],
    answer: "$(3, 1)$",
  },
  nonExample: {
    text: "Sliding the photo 2 right.",
    why: "Its size doesn't change: that's a translation, not an enlargement.",
  },
  hinge: {
    prompt: "A 5 cm by 3 cm rectangle, scale factor 2, becomes…",
    options: [
      { text: "10 by 5", means: "Added 2 to one side." },
      { text: "10 by 6", correct: true, means: "Every length times 2." },
      { text: "7 by 5", means: "Added 2 to both." },
    ],
  },
  faded: [
    {
      problem: "Scale factor 3 on a 4 cm side.",
      steps: [
        { step: "Multiply", result: "$4 \\times 3$" },
        { step: "So", result: "12 cm" },
      ],
      answer: "12 cm",
    },
    {
      problem: "Enlarge $(4, 8)$ by scale factor $\\frac12$, centre the origin.",
      steps: [
        { step: "Distances", result: "4 across, 8 up" },
        { step: "Halve", result: "$(2, 4)$" },
      ],
      answer: "$(2, 4)$",
    },
    {
      problem: "4 cm becomes 10 cm. The scale factor?",
      steps: [
        { step: "New ÷ old", result: "$10 \\div 4$" },
        { step: "Work out", result: "2.5" },
        { step: "Bigger or smaller?", result: "bigger" },
      ],
      answer: "2.5",
    },
  ],
  youDo: {
    problem: "Enlarge the corners $(1, 2)$ and $(3, 1)$ by scale factor 3, centre $(0, 0)$.",
    steps: [
      { step: "Distance from the centre", result: "as given" },
      { step: "Times by the scale factor", result: "× 3" },
      { step: "Plot from the centre", result: "$(3, 6)$ and $(9, 3)$" },
    ],
    answer: "$(3, 6)$ and $(9, 3)$",
  },
  change: [
    {
      prompt: "4 cm becomes 12 cm. Scale factor?",
      answer: "3",
      vary: (r) => {
        const [a, k] = [r.int(2, 9), r.int(2, 5)];
        return { prompt: `${a} cm becomes ${a * k} cm. Scale factor?`, answer: `${k}` };
      },
    },
    {
      prompt: "4 cm becomes 10 cm?",
      changed: "Not whole.",
      answer: "2.5",
      vary: (r) => {
        const [a, k] = [2 * r.int(1, 6), r.pick([1.5, 2.5, 3.5])];
        return { prompt: `${a} cm becomes ${tn(a * k)} cm. Scale factor?`, answer: tn(k) };
      },
    },
    {
      prompt: "4 cm becomes 2 cm?",
      changed: "Smaller.",
      answer: "0.5",
      vary: (r) => {
        const a = 2 * r.int(1, 10);
        return { prompt: `${a} cm becomes ${a / 2} cm. Scale factor?`, answer: "0.5" };
      },
    },
    {
      prompt: "4 cm becomes 4 cm?",
      changed: "Same.",
      answer: "1",
      vary: (r) => {
        const a = r.int(2, 20);
        return { prompt: `${a} cm becomes ${a} cm. Scale factor?`, answer: "1" };
      },
    },
    {
      prompt: "4 cm becomes 1 cm?",
      changed: "Much smaller.",
      answer: "0.25",
      vary: (r) => {
        const [a, k] = [4 * r.int(1, 5), r.pick([0.25, 0.75])];
        return { prompt: `${a} cm becomes ${tn(a * k)} cm. Scale factor?`, answer: tn(k) };
      },
    },
  ],
  unknown: [
    {
      prompt: "Scale factor $\\frac14$ makes the image…",
      answer: "Smaller",
      vary: (r) => {
        const [p, q] = r.pick([
          [1, 4],
          [1, 2],
          [1, 3],
          [2, 3],
          [3, 2],
          [5, 2],
          [3, 4],
          [4, 3],
        ] as const);
        return {
          prompt: `Scale factor $${fr(p, q)}$ makes the image…`,
          answer: p < q ? "Smaller" : "Bigger",
        };
      },
    },
    { prompt: "Does an enlargement change the angles?", answer: "No" },
    {
      prompt: "A shape's sides double. Its scale factor?",
      answer: "2",
      vary: (r) => {
        const [what, k] = r.pick([
          ["double", "2"],
          ["treble", "3"],
          ["halve", "0.5"],
          ["quadruple", "4"],
        ] as const);
        return { prompt: `A shape's sides ${what}. Its scale factor?`, answer: k };
      },
    },
    {
      prompt: "$(2, 5) \\to (6, 15)$ from the origin. Scale factor?",
      answer: "3",
      vary: (r) => {
        const [x, y, k] = [r.int(1, 6), r.int(1, 6), r.int(2, 5)];
        return {
          prompt: `$(${x}, ${y}) \\to (${k * x}, ${k * y})$ from the origin. Scale factor?`,
          answer: `${k}`,
        };
      },
    },
  ],
  contexts: [
    {
      problem: "A 10 cm by 15 cm photo is enlarged by scale factor 3. Its new size?",
      steps: [
        { step: "Each side × 3", result: "30 and 45" },
        { step: "So", result: "30 cm by 45 cm" },
      ],
      answer: "30 cm by 45 cm",
    },
    {
      problem: "A model car is 20 cm; the real car is 4 m. The scale factor?",
      steps: [
        { step: "Same units", result: "400 cm" },
        { step: "Divide", result: "20" },
      ],
      answer: "20",
    },
  ],
  exit: [
    { prompt: "Scale factor 3 on a 4 cm side", answer: "12 cm" },
    { prompt: "$(4, 8)$, scale factor $\\frac12$, centre origin", answer: "$(2, 4)$" },
    { prompt: "A 6 cm logo is printed 18 cm wide. Scale factor?", answer: "3" },
  ],
};

export const gfTransformationsPlans: TeachPlan[] = [
  coordinates,
  problems,
  rotate,
  reflect,
  translate,
  enlarge,
];
