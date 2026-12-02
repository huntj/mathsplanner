// Teacher plans for GCSE Foundation, Vectors: column vectors, adding and subtracting, multiplying
// by a number, and vectors in diagrams. Each opens with the pupil lesson's real-world problem.
import type { TeachPlan } from "./teach-plan.ts";

const v = (a: number | string, b: number | string) =>
  `$\\begin{pmatrix} ${a} \\\\ ${b} \\end{pmatrix}$`;
const A = "$\\mathbf{a}$";
const B = "$\\mathbf{b}$";
const C = "$\\mathbf{c}$";

const columnVectors: TeachPlan = {
  lesson: "gf-vectors/column-vectors",
  preflight: [
    {
      prompt: `In ${v(4, 3)}, how many squares right?`,
      answer: "4",
      reteach: "The top number is across: right if positive.",
    },
    {
      prompt: `In ${v(4, 3)}, how many up?`,
      answer: "3",
      reteach: "The bottom number is up: up if positive.",
    },
    { prompt: `${v(0, -2)} means…`, answer: "2 down", reteach: "Nothing across; −2 up is 2 down." },
  ],
  problem: {
    title: "The robot",
    context: `A robot moves from P by ${v(4, 3)}.`,
    find: "The move that takes it back.",
    steps: [
      { step: "Across: left is −", result: "4 left: −4" },
      { step: "Up: down is −", result: "3 down: −3" },
      { step: "Across on top", result: v(-4, -3) },
    ],
    answer: v(-4, -3),
  },
  nonExample: {
    text: "Turning the robot round on the spot.",
    why: "A turn isn't a move: no vector.",
  },
  hinge: {
    prompt: "From A(4, 1) to B(1, 3) is…",
    options: [
      { text: v(3, 2), means: "Took start from end the wrong way across." },
      { text: v(-3, 2), correct: true, means: "End minus start: −3 across." },
      { text: v(2, -3), means: "Swapped top and bottom." },
    ],
  },
  faded: [
    {
      problem: "From (0, 0) to (3, 4).",
      steps: [
        { step: "Across", result: "3" },
        { step: "Up", result: v(3, 4) },
      ],
      answer: v(3, 4),
    },
    {
      problem: `The reverse of ${v(1, -6)}.`,
      steps: [
        { step: "Flip both signs", result: "−1, 6" },
        { step: "So", result: v(-1, 6) },
      ],
      answer: v(-1, 6),
    },
    {
      problem: "From A(4, 1) to D(−1, −2).",
      steps: [
        { step: "Across", result: "$-1 - 4 = -5$" },
        { step: "Up", result: "$-2 - 1 = -3$" },
        { step: "So", result: v(-5, -3) },
      ],
      answer: v(-5, -3),
    },
  ],
  youDo: {
    problem: "A ferry sails from (2, 5) to (6, 1). Its vector, and the vector back?",
    steps: [
      { step: "Across: end − start", result: "4" },
      { step: "Up: end − start", result: "−4" },
      { step: "Back: flip both", result: `${v(4, -4)}; ${v(-4, 4)}` },
    ],
    answer: `${v(4, -4)} and ${v(-4, 4)}`,
  },
  change: [
    { prompt: "A(4, 1) to B(1, 3)?", answer: v(-3, 2) },
    { prompt: "B(1, 3) to A(4, 1)?", changed: "Reversed.", answer: v(3, -2) },
    { prompt: "A(4, 1) to C(4, 5)?", changed: "Straight up.", answer: v(0, 4) },
    { prompt: "A(4, 1) to D(−1, −2)?", changed: "Negatives.", answer: v(-5, -3) },
    { prompt: "A(4, 1) to A(4, 1)?", changed: "Same point.", answer: v(0, 0) },
  ],
  unknown: [
    { prompt: `(2, 3) moved by ${v(3, -1)}?`, answer: "(5, 2)" },
    { prompt: `□ moved by ${v(2, 2)} gives (5, 1).`, answer: "(3, −1)" },
    { prompt: "Across on top or below?", answer: "On top" },
    { prompt: "The vector for 5 left?", answer: v(-5, 0) },
  ],
  contexts: [
    {
      problem: "A lift goes up 4 floors and doesn't move across. Its vector?",
      steps: [
        { step: "Across", result: "0" },
        { step: "Up", result: v(0, 4) },
      ],
      answer: v(0, 4),
    },
    {
      problem: "A chess knight moves 2 right, 1 down. Its vector?",
      steps: [
        { step: "Across", result: "2" },
        { step: "Down", result: v(2, -1) },
      ],
      answer: v(2, -1),
    },
  ],
  exit: [
    { prompt: `${v(0, -2)} means…`, answer: "2 down" },
    { prompt: "From (0, 0) to (3, 4)?", answer: v(3, 4) },
    { prompt: `A drone flies ${v(-2, 5)}. The vector home?`, answer: v(2, -5) },
  ],
};

const addSubtract: TeachPlan = {
  lesson: "gf-vectors/add-subtract",
  preflight: [
    { prompt: "$3 + 3$", answer: "6", reteach: "Count on 3 from 3: 4, 5, 6." },
    { prompt: "$3 + (-3)$", answer: "0", reteach: "Up 3 and down 3 cancel out." },
    { prompt: "$2 - (-3)$", answer: "5", reteach: "Taking away a negative adds." },
  ],
  problem: {
    title: "The drone",
    context: `A drone flies ${v(3, 3)}, then ${v(3, -3)}.`,
    find: "The single move that does the same.",
    steps: [
      { step: "Line up the columns", result: "tops 3, 3; bottoms 3, −3" },
      { step: "Add the tops", result: "6" },
      { step: "Add the bottoms", result: `0: ${v(6, 0)}` },
    ],
    answer: v(6, 0),
  },
  nonExample: {
    text: `Adding 3 and ${v(3, 3)}.`,
    why: "A number and a vector can't be added: only vectors with vectors.",
  },
  hinge: {
    prompt: `${v(4, 1)} − ${v(2, -2)} is…`,
    options: [
      { text: v(2, -1), means: "$1 - (-2)$ is 3." },
      { text: v(2, 3), correct: true, means: "Watch the signs." },
      { text: v(6, -1), means: "Added the tops." },
    ],
  },
  faded: [
    {
      problem: `${v(1, 2)} + ${v(3, 4)}`,
      steps: [
        { step: "Tops", result: "4" },
        { step: "Bottoms", result: "6" },
      ],
      answer: v(4, 6),
    },
    {
      problem: `${v(5, 3)} − ${v(2, 1)}`,
      steps: [
        { step: "Tops", result: "3" },
        { step: "Bottoms", result: "2" },
      ],
      answer: v(3, 2),
    },
    {
      problem: `${v(2, -1)} − ${v(-3, 2)}`,
      steps: [
        { step: "Tops", result: "$2 - (-3) = 5$" },
        { step: "Bottoms", result: "$-1 - 2 = -3$" },
        { step: "So", result: v(5, -3) },
      ],
      answer: v(5, -3),
    },
  ],
  youDo: {
    problem: `A walker goes ${v(4, -1)}, then ${v(-1, 5)}. The single move?`,
    steps: [
      { step: "Line up the columns", result: "tops 4, −1; bottoms −1, 5" },
      { step: "Add the tops", result: "3" },
      { step: "Add the bottoms", result: `4: ${v(3, 4)}` },
    ],
    answer: v(3, 4),
  },
  change: [
    { prompt: `${v(4, 1)} − ${v(2, -2)}`, answer: v(2, 3) },
    { prompt: `${v(4, 1)} − ${v(2, 2)}`, changed: "Positive.", answer: v(2, -1) },
    { prompt: `${v(4, 1)} − ${v(-2, 2)}`, changed: "Negative top.", answer: v(6, -1) },
    { prompt: `${v(4, 1)} + ${v(-2, 2)}`, changed: "Add.", answer: v(2, 3) },
    { prompt: `${v(4, 1)} − ${v(4, 1)}`, changed: "Itself.", answer: v(0, 0) },
  ],
  unknown: [
    { prompt: `${v(2, 3)} + □ = ${v(5, 1)}`, answer: v(3, -2) },
    { prompt: `${A} + ${B} vs ${B} + ${A}?`, answer: "The same" },
    { prompt: `${A} − ${A}?`, answer: v(0, 0) },
    { prompt: "Does order matter when subtracting?", answer: "Yes" },
  ],
  contexts: [
    {
      problem: `A ship sails ${v(5, 2)}, then ${v(-2, 4)}. The single journey?`,
      steps: [
        { step: "Tops", result: "3" },
        { step: "Bottoms", result: "6" },
      ],
      answer: v(3, 6),
    },
    {
      problem: `The wind pushes a plane ${v(1, -1)} off its route ${v(6, 2)}. Where does it go?`,
      steps: [
        { step: "Add", result: "tops 7" },
        { step: "Bottoms", result: "1" },
      ],
      answer: v(7, 1),
    },
  ],
  exit: [
    { prompt: `${v(1, 2)} + ${v(3, 4)}`, answer: v(4, 6) },
    { prompt: `${v(5, 3)} − ${v(2, 1)}`, answer: v(3, 2) },
    { prompt: `A runner goes ${v(2, 5)} then ${v(3, -5)}. The single move?`, answer: v(5, 0) },
  ],
};

const scalar: TeachPlan = {
  lesson: "gf-vectors/scalar",
  preflight: [
    { prompt: "$3 \\times 2$", answer: "6", reteach: "Three lots of 2: count 2, 4, 6." },
    { prompt: "$-2 \\times -2$", answer: "4", reteach: "Two negatives multiply to a positive." },
    { prompt: "$2 \\times -3$", answer: "−6", reteach: "Different signs give a negative." },
  ],
  problem: {
    title: "The boat",
    context: `A boat makes 3 trips along ${A} and goes back 2 along ${B}. ${A} = ${v(2, 1)}, ${B} = ${v(1, -2)}.`,
    find: "Where it ends up.",
    steps: [
      { step: "Multiply the top and bottom", result: `3${A} = ${v(6, 3)}, 2${B} = ${v(2, -4)}` },
      { step: "Subtract", result: `${v(6, 3)} − ${v(2, -4)}` },
      { step: "Watch the signs", result: v(4, 7) },
    ],
    answer: v(4, 7),
  },
  nonExample: {
    text: `${A} + ${B} once each.`,
    why: "No numbers in front: just add the columns.",
  },
  hinge: {
    prompt: `${A} = ${v(1, 3)}, ${B} = ${v(4, -1)}. 2${A} + ${B} is…`,
    options: [
      { text: v(6, 2), means: "Only doubled the top of a." },
      { text: v(6, 5), correct: true, means: "2a = (2, 6)." },
      { text: v(5, 2), means: "Didn't double." },
    ],
  },
  faded: [
    {
      problem: `2 × ${v(3, 4)}`,
      steps: [
        { step: "Top", result: "6" },
        { step: "Bottom", result: "8" },
      ],
      answer: v(6, 8),
    },
    {
      problem: `2 × ${v(1, 1)} + ${v(0, 3)}`,
      steps: [
        { step: "Double", result: v(2, 2) },
        { step: "Add", result: v(2, 5) },
      ],
      answer: v(2, 5),
    },
    {
      problem: `−3 × ${v(2, -1)}`,
      steps: [
        { step: "Top", result: "−6" },
        { step: "Bottom", result: "3" },
        { step: "So", result: v(-6, 3) },
      ],
      answer: v(-6, 3),
    },
  ],
  youDo: {
    problem: `${A} = ${v(3, -1)}, ${B} = ${v(-2, 4)}. Find 2${A} + 3${B}.`,
    steps: [
      { step: "Multiply the top and bottom", result: `${v(6, -2)}; ${v(-6, 12)}` },
      { step: "Add the tops", result: "0" },
      { step: "Add the bottoms", result: `10: ${v(0, 10)}` },
    ],
    answer: v(0, 10),
  },
  change: [
    { prompt: `${A} = ${v(1, 3)}, ${B} = ${v(4, -1)}: 2${A} + ${B}`, answer: v(6, 5) },
    { prompt: `${A} + 2${B}`, changed: "Double b.", answer: v(9, 1) },
    { prompt: `2${A} − ${B}`, changed: "Minus.", answer: v(-2, 7) },
    { prompt: `−${A}`, changed: "Negative.", answer: v(-1, -3) },
    { prompt: `3${A}`, changed: "Triple.", answer: v(3, 9) },
  ],
  unknown: [
    { prompt: `−${A} is…`, answer: "The same length, opposite direction" },
    { prompt: `k × ${v(2, 3)} = ${v(8, 12)}. Find k.`, answer: "4" },
    { prompt: `Is ${v(4, 6)} parallel to ${v(2, 3)}?`, answer: "Yes: twice it" },
    { prompt: `½ × ${v(6, -4)}`, answer: v(3, -2) },
  ],
  contexts: [
    {
      problem: `A conveyor moves boxes ${v(2, 0)} each second. Where after 5 s?`,
      steps: [
        { step: "× 5", result: v(10, 0) },
        { step: "So", result: "10 across" },
      ],
      answer: v(10, 0),
    },
    {
      problem: `A walker takes 4 steps of ${v(1, 2)} then 2 back along ${v(1, 0)}. Total?`,
      steps: [
        { step: "4 steps", result: v(4, 8) },
        { step: "Minus 2", result: v(2, 8) },
      ],
      answer: v(2, 8),
    },
  ],
  exit: [
    { prompt: `2 × ${v(3, 4)}`, answer: v(6, 8) },
    { prompt: `−${A} is…`, answer: "The same length, opposite direction" },
    { prompt: `A kite drifts ${v(3, -1)} each minute. After 4 minutes?`, answer: v(12, -4) },
  ],
};

const diagrams: TeachPlan = {
  lesson: "gf-vectors/diagrams",
  preflight: [
    {
      prompt: "In a parallelogram, opposite sides are…",
      answer: "Equal and parallel",
      reteach: "So their vectors are the same.",
    },
    { prompt: `Going against ${A} is…`, answer: `−${A}`, reteach: "Reverse the arrow: negative." },
    {
      prompt: `Halfway along ${A} is…`,
      answer: `½${A}`,
      reteach: "Half the length, the same direction.",
    },
  ],
  problem: {
    title: "The park paths",
    context: `A park is a parallelogram OABC. One path goes O to A, ${A}; one goes O to C, ${C}.`,
    find: "The path from A to C.",
    steps: [
      { step: "Pick a route along known vectors", result: "A to O to C" },
      { step: "With an arrow: +; against: −", result: `−${A} + ${C}` },
      { step: "Simplify", result: `${C} − ${A}` },
    ],
    answer: `${C} − ${A}`,
  },
  nonExample: {
    text: "Measuring AC with a ruler.",
    why: "A length, not a vector: it says nothing about direction.",
  },
  hinge: {
    prompt: `M is the midpoint of CB. $\\overrightarrow{OM}$ is…`,
    options: [
      { text: `${C} + ${A}`, means: "That reaches B, not M." },
      { text: `${C} + ½${A}`, correct: true, means: "Half way along CB." },
      { text: `½${C} + ${A}`, means: "Halved the wrong vector." },
    ],
  },
  faded: [
    {
      problem: "$\\overrightarrow{OB}$",
      steps: [
        { step: "Route", result: "O to A to B" },
        { step: "So", result: `${A} + ${C}` },
      ],
      answer: `${A} + ${C}`,
    },
    {
      problem: "$\\overrightarrow{AB}$",
      steps: [
        { step: "Parallel to OC", result: "same vector" },
        { step: "So", result: C },
      ],
      answer: C,
    },
    {
      problem: "N is the midpoint of AB. $\\overrightarrow{ON}$?",
      steps: [
        { step: "O to A", result: A },
        { step: "Halfway along AB", result: `½${C}` },
        { step: "So", result: `${A} + ½${C}` },
      ],
      answer: `${A} + ½${C}`,
    },
  ],
  youDo: {
    problem: "M is the midpoint of OA. Find $\\overrightarrow{MB}$.",
    steps: [
      { step: "Pick a route", result: "M to A to B" },
      { step: "With the arrows", result: `½${A} + ${C}` },
      { step: "Simplify", result: `½${A} + ${C}` },
    ],
    answer: `½${A} + ${C}`,
  },
  change: [
    { prompt: "M midpoint of CB: $\\overrightarrow{OM}$?", answer: `${C} + ½${A}` },
    { prompt: "N midpoint of AB: $\\overrightarrow{ON}$?", changed: "AB.", answer: `${A} + ½${C}` },
    {
      prompt: "M midpoint of OA: $\\overrightarrow{MB}$?",
      changed: "From M.",
      answer: `½${A} + ${C}`,
    },
    {
      prompt: "X midpoint of OB: $\\overrightarrow{OX}$?",
      changed: "Diagonal.",
      answer: `½${A} + ½${C}`,
    },
    { prompt: "$\\overrightarrow{BO}$?", changed: "Backwards.", answer: `−${A} − ${C}` },
  ],
  unknown: [
    { prompt: `$\\overrightarrow{CA}$?`, answer: `${A} − ${C}` },
    { prompt: `$\\overrightarrow{CB}$?`, answer: A },
    {
      prompt: `If $\\overrightarrow{PQ} = 2${A}$ and $\\overrightarrow{RS} = ${A}$, then…`,
      answer: "PQ is parallel to RS, twice as long",
    },
    { prompt: "Does the route chosen change the answer?", answer: "No" },
  ],
  contexts: [
    {
      problem: `A square field OABC: $\\overrightarrow{OA} = ${A}$, $\\overrightarrow{OC} = ${C}$. A path from A to the middle of BC?`,
      steps: [
        { step: "A to B", result: C },
        { step: "B to middle of BC", result: `−½${A}` },
      ],
      answer: `${C} − ½${A}`,
    },
    {
      problem: `A crane arm goes ${A}, then twice ${B}. Its total?`,
      steps: [
        { step: "Add", result: `${A} + 2${B}` },
        { step: "So", result: `${A} + 2${B}` },
      ],
      answer: `${A} + 2${B}`,
    },
  ],
  exit: [
    { prompt: "$\\overrightarrow{OB}$?", answer: `${A} + ${C}` },
    { prompt: `Halfway along ${A} is…`, answer: `½${A}` },
    { prompt: "In the park, the path from C to A?", answer: `${A} − ${C}` },
  ],
};

export const gfVectorsPlans: TeachPlan[] = [columnVectors, addSubtract, scalar, diagrams];
