// Teacher plans for Year 8, Transformations: translations, rotations and reflections, each
// described exactly. See teach-plan.ts for the stages.
import type { TeachPlan } from "./teach-plan.ts";
import { tn, ln, range, reject, draw, pt } from "./vary.ts";

const v = (a: number, b: number) => `$\\begin{pmatrix} ${a} \\\\ ${b} \\end{pmatrix}$`;

const translate: TeachPlan = {
  lesson: "y8-transformations/translate",
  preflight: [
    {
      prompt: "From (1, 1), go 3 right and 2 up. Where are you?",
      answer: "(4, 3)",
      reteach: "Add 3 to x and 2 to y.",
    },
    {
      prompt: "From (2, 3), go 4 left. Where are you?",
      answer: "(−2, 3)",
      reteach: "Left takes from x: $2 - 4 = -2$.",
    },
    {
      prompt: "In (5, −1), which number is across?",
      answer: "5",
      reteach: "x comes first, and it is across: 5.",
    },
  ],
  problem: {
    title: "The game piece",
    context:
      "In a computer game, a piece moves from A to B: its corner (1, 1) ends at (4, 3). The program needs the move as a vector.",
    find: "The vector.",
    steps: [
      { step: "Pick one corner of A and its match on B", result: "(1, 1) to (4, 3)" },
      { step: "Count across: right is +", result: "+3" },
      { step: "Count up: up is +. Across on top", result: v(3, 2) },
    ],
    answer: `Translation by ${v(3, 2)}`,
  },
  nonExample: {
    text: "A shape that turns as it moves.",
    why: "A translation only slides: every point moves the same way, and the shape never turns or flips.",
  },
  hinge: {
    prompt: "A slide of 2 left and 5 up. The vector is…",
    options: [
      { text: v(5, -2), means: "Put up on top." },
      { text: v(-2, 5), correct: true, means: "Across on top: −2; up: 5." },
      { text: v(2, 5), means: "Forgot left is negative." },
    ],
  },
  faded: [
    {
      problem: "(1, 1) goes to (−3, −2). The vector?",
      steps: [
        { step: "Across", result: "4 left: −4" },
        { step: "Up or down", result: v(-4, -3) },
      ],
      answer: v(-4, -3),
    },
    {
      problem: "(2, −1) goes to (5, 3). The vector?",
      steps: [
        { step: "Across", result: "3 right: +3" },
        { step: "Up or down", result: v(3, 4) },
      ],
      answer: v(3, 4),
    },
    {
      problem: `(3, 4) is translated by ${v(-1, 2)}. Where does it go?`,
      steps: [
        { step: "Across", result: "1 left: x = 2" },
        { step: "Up", result: "2 up: y = 6" },
        { step: "The image", result: "(2, 6)" },
      ],
      answer: "(2, 6)",
    },
  ],
  youDo: {
    problem: "A corner at (0, 2) goes to (−2, −3). Describe the translation.",
    steps: [
      { step: "Pick one corner and its match", result: "(0, 2) to (−2, −3)" },
      { step: "Count across: left is −", result: "−2" },
      { step: "Count down: −. Across on top", result: v(-2, -5) },
    ],
    answer: `Translation by ${v(-2, -5)}`,
  },
  change: [
    {
      prompt: "(1, 1) to (3, 5). Vector?",
      answer: v(2, 4),
      vary: (r) => {
        const [x, y, a, b] = [r.int(-3, 3), r.int(-3, 3), r.int(1, 5), r.int(1, 5)];
        return { prompt: `${pt(x, y)} to ${pt(x + a, y + b)}. Vector?`, answer: v(a, b) };
      },
    },
    {
      prompt: "(1, 1) to (−1, 5)?",
      changed: "Left, not right.",
      answer: v(-2, 4),
      vary: (r) => {
        const [x, y, a, b] = [r.int(-3, 3), r.int(-3, 3), r.int(1, 5), r.int(1, 5)];
        return { prompt: `${pt(x, y)} to ${pt(x - a, y + b)}?`, answer: v(-a, b) };
      },
    },
    {
      prompt: "(1, 1) to (−1, −3)?",
      changed: "Down, not up.",
      answer: v(-2, -4),
      vary: (r) => {
        const [x, y, a, b] = [r.int(-3, 3), r.int(-3, 3), r.int(1, 5), r.int(1, 5)];
        return { prompt: `${pt(x, y)} to ${pt(x - a, y - b)}?`, answer: v(-a, -b) };
      },
    },
    {
      prompt: "(1, 1) to (3, 1)?",
      changed: "No up or down.",
      answer: v(2, 0),
      vary: (r) => {
        const [x, y, a] = [r.int(-3, 3), r.int(-3, 3), r.int(-5, 5)];
        if (a === 0) reject();
        return { prompt: `${pt(x, y)} to ${pt(x + a, y)}?`, answer: v(a, 0) };
      },
    },
    {
      prompt: "(1, 1) to (1, −4)?",
      changed: "No across.",
      answer: v(0, -5),
      vary: (r) => {
        const [x, y, b] = [r.int(-3, 3), r.int(-3, 3), r.int(-6, 6)];
        if (b === 0) reject();
        return { prompt: `${pt(x, y)} to ${pt(x, y + b)}?`, answer: v(0, b) };
      },
    },
  ],
  unknown: [
    {
      prompt: `(2, 5) is translated by ${v(3, -1)}. Where does it go?`,
      answer: "(5, 4)",
      vary: (r) => {
        const [x, y, a, b] = [r.int(-4, 6), r.int(-4, 6), r.int(-5, 5), r.int(-5, 5)];
        if (a === 0 || b === 0) reject();
        return {
          prompt: `${pt(x, y)} is translated by ${v(a, b)}. Where does it go?`,
          answer: pt(x + a, y + b),
        };
      },
    },
    {
      prompt: `A point goes to (4, 4) after ${v(1, 2)}. Where did it start?`,
      answer: "(3, 2)",
      vary: (r) => {
        const [x, y, a, b] = [r.int(-4, 6), r.int(-4, 6), r.int(-5, 5), r.int(-5, 5)];
        if (a === 0 || b === 0) reject();
        return {
          prompt: `A point goes to ${pt(x, y)} after ${v(a, b)}. Where did it start?`,
          answer: pt(x - a, y - b),
        };
      },
    },
    {
      prompt: `Which vector undoes ${v(3, -2)}?`,
      answer: v(-3, 2),
      vary: (r) => {
        const [a, b] = [r.int(-6, 6), r.int(-6, 6)];
        if (a === 0 || b === 0) reject();
        return { prompt: `Which vector undoes ${v(a, b)}?`, answer: v(-a, -b) };
      },
    },
    {
      prompt: `In ${v(-2, 5)}, the −2 means…`,
      answer: "2 left",
      vary: (r) => {
        const [a, b] = [r.int(-6, 6), r.int(-6, 6)];
        if (a === 0 || b === 0) reject();
        return r.bool()
          ? {
              prompt: `In ${v(a, b)}, the ${tn(a)} means…`,
              answer: `${Math.abs(a)} ${a < 0 ? "left" : "right"}`,
            }
          : {
              prompt: `In ${v(a, b)}, the ${tn(b)} means…`,
              answer: `${Math.abs(b)} ${b < 0 ? "down" : "up"}`,
            };
      },
    },
  ],
  contexts: [
    {
      problem: "A robot moves from (2, 1) to (6, −2). Describe its move as a vector.",
      steps: [
        { step: "Across", result: "+4" },
        { step: "Down", result: v(4, -3) },
      ],
      answer: v(4, -3),
    },
    {
      problem: `A chess piece on (3, 3) moves by ${v(-2, 1)}. Where does it land?`,
      steps: [
        { step: "Across", result: "x = 1" },
        { step: "Up", result: "(1, 4)" },
      ],
      answer: "(1, 4)",
    },
  ],
  exit: [
    { prompt: "(2, 2) to (3, 5). The vector?", answer: v(1, 3) },
    { prompt: `A point goes to (0, 1) after ${v(-3, 4)}. Where did it start?`, answer: "(3, −3)" },
    { prompt: "A drone flies from (−1, 2) to (4, 0). Its vector?", answer: v(5, -2) },
  ],
};

const rotate: TeachPlan = {
  lesson: "y8-transformations/rotate",
  preflight: [
    {
      prompt: "A quarter turn is how many degrees?",
      answer: "90°",
      reteach: "A full turn is 360°; a quarter of it.",
    },
    {
      prompt: "Clockwise means turning…",
      answer: "the way a clock's hands go",
      reteach: "Anticlockwise is the other way.",
    },
    {
      prompt: "A half turn is how many degrees?",
      answer: "180°",
      reteach: "A full turn is 360°; half of it is 180°.",
    },
  ],
  problem: {
    title: "The sign",
    context:
      "A sign on a screen turns from A to B about the origin: its corner (2, 1) ends at (−1, 2).",
    find: "How to describe the turn exactly.",
    steps: [
      { step: "Find the centre: the point that doesn't move", result: "(0, 0)" },
      { step: "Find the angle", result: "a quarter turn: 90°" },
      { step: "Say the direction", result: "anticlockwise" },
    ],
    answer: "Rotation 90° anticlockwise about (0, 0)",
  },
  nonExample: {
    text: "'It turned.'",
    why: "A rotation needs three facts: the angle, the direction and the centre.",
  },
  hinge: {
    prompt: "(2, 1) is rotated 180° about (0, 0). It goes to…",
    options: [
      { text: "(−2, 1)", means: "Changed only one sign." },
      { text: "(−2, −1)", correct: true, means: "A half turn changes both signs." },
      { text: "(1, 2)", means: "Swapped them: that's a reflection in y = x." },
    ],
  },
  faded: [
    {
      problem: "B is A upside down, the other side of (0, 0). Describe the rotation.",
      steps: [
        { step: "Centre and angle", result: "(0, 0); 180°" },
        { step: "Direction", result: "either way for 180°" },
      ],
      answer: "Rotation 180° about (0, 0)",
    },
    {
      problem: "(3, 0) goes to (0, −3). Describe the rotation about (0, 0).",
      steps: [
        { step: "Angle", result: "90°" },
        { step: "Direction", result: "clockwise" },
      ],
      answer: "Rotation 90° clockwise about (0, 0)",
    },
    {
      problem: "(1, 2) is rotated 90° anticlockwise about (0, 0). Where does it go?",
      steps: [
        { step: "A quarter turn anticlockwise", result: "(x, y) → (−y, x)" },
        { step: "Put in (1, 2)", result: "(−2, 1)" },
        { step: "Check with tracing paper", result: "✓" },
      ],
      answer: "(−2, 1)",
    },
  ],
  youDo: {
    problem: "(4, 1) goes to (−4, −1). Describe the rotation.",
    steps: [
      { step: "Find the centre: the point that doesn't move", result: "(0, 0)" },
      { step: "Find the angle", result: "both signs change: 180°" },
      { step: "Say the direction", result: "either way for a half turn" },
    ],
    answer: "Rotation 180° about (0, 0)",
  },
  change: [
    {
      prompt: "(2, 1), 180° about (0, 0)?",
      answer: "(−2, −1)",
      vary: (r) => {
        const [x, y] = [r.int(1, 6), r.int(1, 6)];
        return { prompt: `${pt(x, y)}, 180° about (0, 0)?`, answer: pt(-x, -y) };
      },
    },
    {
      prompt: "(−2, 1), 180° about (0, 0)?",
      changed: "A different start.",
      answer: "(2, −1)",
      vary: (r) => {
        const [x, y] = [r.int(1, 6), r.int(1, 6)];
        return { prompt: `${pt(-x, y)}, 180° about (0, 0)?`, answer: pt(x, -y) };
      },
    },
    {
      prompt: "(2, 0), 180° about (0, 0)?",
      changed: "On an axis.",
      answer: "(−2, 0)",
      vary: (r) => {
        const a = r.int(-6, 6);
        if (a === 0) reject();
        return r.bool()
          ? { prompt: `${pt(a, 0)}, 180° about (0, 0)?`, answer: pt(-a, 0) }
          : { prompt: `${pt(0, a)}, 180° about (0, 0)?`, answer: pt(0, -a) };
      },
    },
    {
      prompt: "(2, 0), 90° anticlockwise about (0, 0)?",
      changed: "A quarter turn.",
      answer: "(0, 2)",
      vary: (r) => {
        const a = r.int(1, 6);
        const [x, y] = r.pick([
          [a, 0],
          [0, a],
          [-a, 0],
          [0, -a],
        ] as const);
        return { prompt: `${pt(x, y)}, 90° anticlockwise about (0, 0)?`, answer: pt(-y, x) };
      },
    },
    { prompt: "(0, 0), 90° about (0, 0)?", changed: "The centre itself.", answer: "(0, 0)" },
  ],
  unknown: [
    {
      prompt: "After 180° about (0, 0), a point is at (3, −5). Where was it?",
      answer: "(−3, 5)",
      vary: (r) => {
        const [x, y] = [r.int(-6, 6), r.int(-6, 6)];
        if (x === 0 || y === 0) reject();
        return {
          prompt: `After 180° about (0, 0), a point is at ${pt(x, y)}. Where was it?`,
          answer: pt(-x, -y),
        };
      },
    },
    { prompt: "Which point never moves in a rotation?", answer: "The centre" },
    {
      prompt: "90° clockwise is the same as how much anticlockwise?",
      answer: "270°",
      vary: (r) => {
        const a = r.pick([30, 45, 60, 120, 135, 180, 270, 300]);
        return r.bool()
          ? {
              prompt: `${a}° clockwise is the same as how much anticlockwise?`,
              answer: `${360 - a}°`,
            }
          : {
              prompt: `${a}° anticlockwise is the same as how much clockwise?`,
              answer: `${360 - a}°`,
            };
      },
    },
    { prompt: "To describe a rotation, give…", answer: "Angle, direction and centre" },
  ],
  contexts: [
    {
      problem: "A clock hand points to 12. It turns to 3. Describe the rotation about the centre.",
      steps: [
        { step: "Angle", result: "a quarter turn: 90°" },
        { step: "Direction", result: "clockwise" },
      ],
      answer: "90° clockwise about the centre",
    },
    {
      problem:
        "A phone screen turns from upright to upside down. Describe the rotation about its centre.",
      steps: [
        { step: "Angle", result: "180°" },
        { step: "Centre", result: "the screen's centre" },
      ],
      answer: "180° about the centre",
    },
  ],
  exit: [
    { prompt: "(3, 2) rotated 180° about (0, 0) goes to…", answer: "(−3, −2)" },
    { prompt: "After 180° about (0, 0), a point is at (−1, 4). Where was it?", answer: "(1, −4)" },
    {
      prompt:
        "A windmill sail turns from pointing right to pointing up. Describe it about the hub.",
      answer: "90° anticlockwise about the hub",
    },
  ],
};

const reflect: TeachPlan = {
  lesson: "y8-transformations/reflect",
  preflight: [
    {
      prompt: "In a mirror, your reflection is…",
      answer: "as far behind as you are in front",
      reteach: "The mirror is halfway between you and your image.",
    },
    {
      prompt: "The line $x = 2$ is…",
      answer: "upright, through 2 on the x-axis",
      reteach: "Every point on it has x = 2.",
    },
    {
      prompt: "The x-axis is the line…",
      answer: "$y = 0$",
      reteach: "Every point on it has y = 0.",
    },
  ],
  problem: {
    title: "The logo",
    context: "A designer flips a logo from A to B: its corner (2, 1) ends at (0, 1).",
    find: "How to describe the flip exactly.",
    steps: [
      { step: "Find the mirror line: halfway between A and B", result: "x = 1" },
      {
        step: "Each corner goes straight across, the same distance past it",
        result: "1 either side ✓",
      },
      { step: "Name it", result: "$x = 1$" },
    ],
    answer: "Reflection in the line $x = 1$",
  },
  nonExample: {
    text: "A shape moved 2 to the left, the same way round.",
    why: "It didn't flip: that's a translation. A reflection turns the shape over.",
  },
  hinge: {
    prompt: "(3, 2) goes to (3, −2). The mirror line is…",
    options: [
      { text: "The y-axis", means: "Mixed up which axis: it flipped up and down." },
      { text: "The x-axis", correct: true, means: "y changes sign: over y = 0." },
      { text: "$y = x$", means: "That swaps the coordinates." },
    ],
  },
  faded: [
    {
      problem: "(2, 1) goes to (0, 1). Describe the reflection.",
      steps: [
        { step: "Halfway", result: "x = 1" },
        { step: "Name it", result: "the line $x = 1$" },
      ],
      answer: "Reflection in $x = 1$",
    },
    {
      problem: "(4, 3) goes to (4, −1). Describe the reflection.",
      steps: [
        { step: "Halfway", result: "y = 1" },
        { step: "Name it", result: "the line $y = 1$" },
      ],
      answer: "Reflection in $y = 1$",
    },
    {
      problem: "(3, 2) goes to (2, 3). Describe the reflection.",
      steps: [
        { step: "The coordinates swap", result: "x and y change places" },
        { step: "Halfway", result: "on the diagonal" },
        { step: "Name it", result: "the line $y = x$" },
      ],
      answer: "Reflection in $y = x$",
    },
  ],
  youDo: {
    problem: "(−1, 4) goes to (5, 4). Describe the reflection.",
    steps: [
      { step: "Find the mirror line: halfway", result: "x = 2" },
      { step: "Check: the same distance each side", result: "3 either side ✓" },
      { step: "Name it", result: "$x = 2$" },
    ],
    answer: "Reflection in $x = 2$",
  },
  change: [
    {
      prompt: "(3, 2) to (3, −2). Mirror?",
      answer: "The x-axis",
      vary: (r) => {
        const [x, y] = [r.int(-6, 6), r.int(1, 6)];
        if (x === 0) reject();
        return { prompt: `${pt(x, y)} to ${pt(x, -y)}. Mirror?`, answer: "The x-axis" };
      },
    },
    {
      prompt: "(3, 2) to (−3, 2)?",
      changed: "x changes instead.",
      answer: "The y-axis",
      vary: (r) => {
        const [x, y] = [r.int(1, 6), r.int(-6, 6)];
        if (y === 0) reject();
        return { prompt: `${pt(x, y)} to ${pt(-x, y)}?`, answer: "The y-axis" };
      },
    },
    {
      prompt: "(3, 2) to (−1, 2)?",
      changed: "Not about 0.",
      answer: "$x = 1$",
      vary: (r) => {
        const [x, y, c] = [r.int(-4, 6), r.int(-5, 5), r.int(-3, 4)];
        if (x === c || c === 0) reject();
        return { prompt: `${pt(x, y)} to ${pt(2 * c - x, y)}?`, answer: `$x = ${ln(c)}$` };
      },
    },
    {
      prompt: "(3, 2) to (3, 4)?",
      changed: "Up and down, not about 0.",
      answer: "$y = 3$",
      vary: (r) => {
        const [x, y, c] = [r.int(-5, 5), r.int(-4, 6), r.int(-3, 4)];
        if (y === c || c === 0) reject();
        return { prompt: `${pt(x, y)} to ${pt(x, 2 * c - y)}?`, answer: `$y = ${ln(c)}$` };
      },
    },
    {
      prompt: "(3, 2) to (2, 3)?",
      changed: "They swap.",
      answer: "$y = x$",
      vary: (r) => {
        const [x, y] = draw(r, range(-6, 6), 2);
        return { prompt: `${pt(x, y)} to ${pt(y, x)}?`, answer: "$y = x$" };
      },
    },
  ],
  unknown: [
    {
      prompt: "(4, 3) reflected in the x-axis goes to…",
      answer: "(4, −3)",
      vary: (r) => {
        const [x, y] = [r.int(-6, 6), r.int(-6, 6)];
        if (x === 0 || y === 0) reject();
        return r.bool()
          ? { prompt: `${pt(x, y)} reflected in the x-axis goes to…`, answer: pt(x, -y) }
          : { prompt: `${pt(x, y)} reflected in the y-axis goes to…`, answer: pt(-x, y) };
      },
    },
    {
      prompt: "(2, 5) reflected in $y = x$ goes to…",
      answer: "(5, 2)",
      vary: (r) => {
        const [x, y] = draw(r, range(-6, 6), 2);
        return { prompt: `${pt(x, y)} reflected in $y = x$ goes to…`, answer: pt(y, x) };
      },
    },
    {
      prompt: "(1, 3) reflected in $x = 3$ goes to…",
      answer: "(5, 3)",
      vary: (r) => {
        const [x, y, c] = [r.int(-4, 6), r.int(-5, 5), r.int(-3, 4)];
        if (x === c || c === 0) reject();
        return r.bool()
          ? { prompt: `${pt(x, y)} reflected in $x = ${ln(c)}$ goes to…`, answer: pt(2 * c - x, y) }
          : {
              prompt: `${pt(y, x)} reflected in $y = ${ln(c)}$ goes to…`,
              answer: pt(y, 2 * c - x),
            };
      },
    },
    { prompt: "To describe a reflection, give…", answer: "The mirror line" },
  ],
  contexts: [
    {
      problem:
        "A butterfly's left wing tip is at (−3, 2) and its right at (3, 2). Its line of symmetry?",
      steps: [
        { step: "Halfway", result: "x = 0" },
        { step: "Name it", result: "the y-axis" },
      ],
      answer: "The y-axis",
    },
    {
      problem: "A lake reflects a tree top at (2, 6) as (2, −2). Where is the water line?",
      steps: [
        { step: "Halfway between 6 and −2", result: "y = 2" },
        { step: "Name it", result: "the line $y = 2$" },
      ],
      answer: "$y = 2$",
    },
  ],
  exit: [
    { prompt: "(4, 3) reflected in the x-axis goes to…", answer: "(4, −3)" },
    { prompt: "(5, 1) goes to (−1, 1). The mirror line?", answer: "$x = 2$" },
    { prompt: "A logo's corner (1, 4) flips to (1, 0). The mirror line?", answer: "$y = 2$" },
  ],
};

export const y8TransformationsPlans: TeachPlan[] = [translate, rotate, reflect];
