// Teacher plans for GCSE Foundation, Graphs of functions: lines and parabolas, cubics, the
// reciprocal graph, distance–time graphs and other real-life graphs. Each opens with the pupil
// lesson's real-world problem.
import type { TeachPlan } from "./teach-plan.ts";
import { tn, reject, poly, pt, gbp, draw, range } from "./vary.ts";
import type { Picture } from "./types.ts";

const RANGE = { xMin: -4, xMax: 4, yMin: -5, yMax: 5 };
const quad = (a: number, c: number): Picture => ({
  kind: "graph",
  range: RANGE,
  curves: [{ kind: "quadratic", a, b: 0, c }],
});
const recip = (k: number): Picture => ({
  kind: "graph",
  range: RANGE,
  curves: [{ kind: "inverse", k }],
});

const linearQuadratic: TeachPlan = {
  lesson: "gf-graphs/linear-quadratic",
  preflight: [
    {
      prompt: "$y = 2x + 1$ is…",
      answer: "A straight line",
      reteach: "The highest power of x is 1: a line.",
    },
    {
      prompt: "$y = x^2$ when $x = -2$?",
      answer: "4",
      reteach: "$(-2) \\times (-2) = 4$: squares are never negative.",
    },
    {
      prompt: "$y = -x^2 + 4$ when $x = 0$?",
      answer: "4",
      reteach: "$x^2 = 0$, so only the 4 is left.",
    },
  ],
  problem: {
    title: "The fountain",
    context: "A fountain's water follows $y = -x^2 + 4$.",
    find: "The shape of its graph.",
    picture: quad(-1, 4),
    steps: [
      { step: "Highest power of x", result: "2" },
      { step: "Power 2: a parabola", result: "a curve" },
      { step: "Sign of $x^2$", result: "−: ∩, top at (0, 4)" },
    ],
    answer: "A ∩ with its top at (0, 4)",
  },
  nonExample: {
    text: "$y = 4 - x$",
    why: "Power 1: a straight line, not a curve.",
  },
  hinge: {
    prompt: "$y = x^2$ at $x = -2$ is…",
    options: [
      { text: "−4", means: "A square is never negative." },
      { text: "4", correct: true, means: "$(-2)^2 = 4$." },
      { text: "−2", means: "Didn't square." },
    ],
  },
  faded: [
    {
      problem: "$y = 7 - x$ is…",
      steps: [
        { step: "Highest power", result: "1" },
        { step: "So", result: "a straight line" },
      ],
      answer: "A straight line",
    },
    {
      problem: "$y = -2x^2$ opens…",
      steps: [
        { step: "Sign of $x^2$", result: "−" },
        { step: "So", result: "downwards: ∩" },
      ],
      answer: "Downwards",
    },
    {
      problem: "$y = x^2 + 5$: shape and y-intercept.",
      steps: [
        { step: "Power 2, +", result: "∪" },
        { step: "$x = 0$", result: "5" },
        { step: "So", result: "∪ through (0, 5)" },
      ],
      answer: "∪, (0, 5)",
    },
  ],
  youDo: {
    problem: "A bridge's arch follows $y = -x^2 + 9$. Its shape and top?",
    steps: [
      { step: "Highest power of x", result: "2: a parabola" },
      { step: "Sign of $x^2$", result: "−: ∩" },
      { step: "Top", result: "(0, 9)" },
    ],
    answer: "∩, top at (0, 9)",
  },
  change: [
    {
      prompt: "$y = x^2$?",
      answer: "∪ through (0, 0)",
      vary: (r) => {
        const c = r.int(-9, 9);
        return { prompt: `$y = ${poly([1, "x^2"], [c, ""])}$?`, answer: `∪ through ${pt(0, c)}` };
      },
    },
    {
      prompt: "$y = x^2 + 2$?",
      changed: "+ 2.",
      answer: "∪ through (0, 2)",
      vary: (r) => {
        const c = r.int(-9, 9);
        return { prompt: `$y = ${poly([1, "x^2"], [c, ""])}$?`, answer: `∪ through ${pt(0, c)}` };
      },
    },
    {
      prompt: "$y = -x^2 + 2$?",
      changed: "Negative.",
      answer: "∩ through (0, 2)",
      vary: (r) => {
        const c = r.int(-9, 9);
        return { prompt: `$y = ${poly([-1, "x^2"], [c, ""])}$?`, answer: `∩ through ${pt(0, c)}` };
      },
    },
    {
      prompt: "$y = 2 - x$?",
      changed: "No square.",
      answer: "A line sloping down",
      vary: (r) => {
        const [c, k, up] = [r.int(1, 9), r.int(1, 5), r.bool()];
        return {
          prompt: `$y = ${poly([c, ""], [up ? k : -k, "x"])}$?`,
          answer: `A line sloping ${up ? "up" : "down"}`,
        };
      },
    },
    {
      prompt: "$y = 2$?",
      changed: "No x.",
      answer: "A flat line",
      vary: (r) => {
        const c = r.int(-9, 9);
        return { prompt: `$y = ${c}$?`, answer: "A flat line" };
      },
    },
  ],
  unknown: [
    {
      prompt: "$y = x^2 + 5$: y-intercept?",
      answer: "(0, 5)",
      vary: (r) => {
        const c = r.int(-12, 12);
        return { prompt: `$y = ${poly([1, "x^2"], [c, ""])}$: y-intercept?`, answer: pt(0, c) };
      },
    },
    {
      prompt: "Lowest point of $y = x^2 - 3$?",
      answer: "(0, −3)",
      vary: (r) => {
        const c = r.int(-12, 12);
        return { prompt: `Lowest point of $y = ${poly([1, "x^2"], [c, ""])}$?`, answer: pt(0, c) };
      },
    },
    {
      prompt: "Is $y = 3x$ a parabola?",
      answer: "No: a line",
      vary: (r) => {
        const [k, sq] = [r.int(2, 9), r.bool()];
        return {
          prompt: `Is $y = ${k}x${sq ? "^2" : ""}$ a parabola?`,
          answer: sq ? "Yes" : "No: a line",
        };
      },
    },
    {
      prompt: "Which way does $y = -x^2$ open?",
      answer: "Down",
      vary: (r) => {
        const [k, c, up] = [r.int(1, 5), r.int(-9, 9), r.bool()];
        return {
          prompt: `Which way does $y = ${poly([up ? k : -k, "x^2"], [c, ""])}$ open?`,
          answer: up ? "Up" : "Down",
        };
      },
    },
  ],
  contexts: [
    {
      problem: "A ball thrown up: $y = -x^2 + 16$. Its highest point?",
      steps: [
        { step: "∩", result: "top at $x = 0$" },
        { step: "So", result: "(0, 16)" },
      ],
      answer: "16 m",
    },
    {
      problem: "A taxi: $y = 2x + 3$. Line or curve?",
      steps: [
        { step: "Power 1", result: "line" },
        { step: "So", result: "straight" },
      ],
      answer: "A straight line",
    },
  ],
  exit: [
    { prompt: "$y = 7 - x$ is…", answer: "A straight line" },
    { prompt: "$y = -2x^2$ opens…", answer: "Downwards" },
    { prompt: "A dish's cross-section is $y = x^2 - 4$. Its lowest point?", answer: "(0, −4)" },
  ],
};

const cubic: TeachPlan = {
  lesson: "gf-graphs/cubic",
  preflight: [
    { prompt: "$2^3$", answer: "8", reteach: "$2 \\times 2 \\times 2$." },
    { prompt: "$(-2)^3$", answer: "−8", reteach: "Three negatives multiply to a negative." },
    { prompt: "$0^3$", answer: "0", reteach: "Zero times anything is zero." },
  ],
  problem: {
    title: "The cube tanks",
    context: "A cube tank with sides x m holds $y = x^3$ m³ of water.",
    find: "The shape of the graph of $y = x^3$.",
    steps: [
      { step: "Cube each x, keeping its sign", result: "−8, −1, 0, 1, 8" },
      { step: "Plot the points", result: "from −2 to 2" },
      { step: "Join smoothly", result: "an S shape through (0, 0)" },
    ],
    answer: "An S-shaped curve through the origin",
  },
  nonExample: {
    text: "$y = x^2$",
    why: "Power 2: a ∪, not an S.",
  },
  hinge: {
    prompt: "$y = x^3$ at $x = -3$ is…",
    options: [
      { text: "27", means: "Lost the sign." },
      { text: "−27", correct: true, means: "Three negatives: negative." },
      { text: "−9", means: "Squared, not cubed." },
    ],
  },
  faded: [
    {
      problem: "$y = x^3$ at $x = 3$.",
      steps: [
        { step: "Cube", result: "27" },
        { step: "So", result: "27" },
      ],
      answer: "27",
    },
    {
      problem: "$y = x^3$ goes through…",
      steps: [
        { step: "$x = 0$", result: "$y = 0$" },
        { step: "So", result: "the origin" },
      ],
      answer: "The origin",
    },
    {
      problem: "Table for $y = x^3 + 1$ at $x = -1, 0, 1$.",
      steps: [
        { step: "Cubes", result: "−1, 0, 1" },
        { step: "+ 1", result: "0, 1, 2" },
        { step: "Shift", result: "S shape, up 1" },
      ],
      answer: "0, 1, 2",
    },
  ],
  youDo: {
    problem: "Complete $y = x^3 - 2$ for $x = -2$ to 2, and describe the graph.",
    steps: [
      { step: "Cube each x, keeping its sign", result: "−8, −1, 0, 1, 8" },
      { step: "Subtract 2", result: "−10, −3, −2, −1, 6" },
      { step: "Join smoothly", result: "an S through (0, −2)" },
    ],
    answer: "−10, −3, −2, −1, 6",
  },
  change: [
    {
      prompt: "$y = x^3$: its shape?",
      answer: "Bottom left to top right",
      vary: (r) => {
        const [c, up] = [r.int(-9, 9), r.bool()];
        return {
          prompt: `$y = ${poly([up ? 1 : -1, "x^3"], [c, ""])}$: its shape?`,
          answer: up ? "Bottom left to top right" : "Top left to bottom right",
        };
      },
    },
    {
      prompt: "$y = -x^3$?",
      changed: "Negative.",
      answer: "Top left to bottom right",
      vary: (r) => {
        const c = r.int(-9, 9);
        return {
          prompt: `$y = ${poly([-1, "x^3"], [c, ""])}$: its shape?`,
          answer: "Top left to bottom right",
        };
      },
    },
    {
      prompt: "$y = x^2$?",
      changed: "Square.",
      answer: "∪",
      vary: (r) => {
        const c = r.int(-9, 9);
        return { prompt: `$y = ${poly([1, "x^2"], [c, ""])}$: its shape?`, answer: "∪" };
      },
    },
    {
      prompt: "$y = \\frac1x$?",
      changed: "Reciprocal.",
      answer: "Two separate curves",
      vary: (r) => {
        const k = r.int(1, 12);
        return { prompt: `$y = \\frac{${k}}{x}$: its shape?`, answer: "Two separate curves" };
      },
    },
    {
      prompt: "$y = x^3 + 4$?",
      changed: "+ 4.",
      answer: "S through (0, 4)",
      vary: (r) => {
        const c = r.int(-9, 9);
        return { prompt: `$y = ${poly([1, "x^3"], [c, ""])}$?`, answer: `S through ${pt(0, c)}` };
      },
    },
  ],
  unknown: [
    { prompt: "Cubic graphs have an S-like shape:", answer: "True" },
    {
      prompt: "$x^3 = 64$. x?",
      answer: "4",
      vary: (r) => {
        const n = r.int(2, 10);
        return { prompt: `$x^3 = ${n ** 3}$. x?`, answer: `${n}` };
      },
    },
    {
      prompt: "$x^3 = -1$. x?",
      answer: "−1",
      vary: (r) => {
        const n = r.int(-6, -1);
        return { prompt: `$x^3 = ${n ** 3}$. x?`, answer: tn(n) };
      },
    },
    {
      prompt: "How many times can $y = x^3$ cross y = 5?",
      answer: "Once",
      vary: (r) => {
        const c = r.int(-20, 20);
        return { prompt: `How many times can $y = x^3$ cross y = ${tn(c)}?`, answer: "Once" };
      },
    },
  ],
  contexts: [
    {
      problem: "A cube tank holds 27 m³. Side length, from $y = x^3$?",
      steps: [
        { step: "Cube root", result: "3" },
        { step: "So", result: "3 m" },
      ],
      answer: "3 m",
    },
    {
      problem: "A 2 m cube box. Volume from $y = x^3$?",
      steps: [
        { step: "Cube", result: "8" },
        { step: "So", result: "8 m³" },
      ],
      answer: "8 m³",
    },
  ],
  exit: [
    { prompt: "$y = x^3$ at $x = 3$", answer: "27" },
    { prompt: "$y = x^3$ goes through…", answer: "The origin" },
    { prompt: "A cube dice holds 125 cm³. Its side?", answer: "5 cm" },
  ],
};

const reciprocal: TeachPlan = {
  lesson: "gf-graphs/reciprocal",
  preflight: [
    { prompt: "$\\frac{1}{0.5}$", answer: "2", reteach: "How many halves in 1? Two." },
    { prompt: "$\\frac{1}{-2}$", answer: "−0.5", reteach: "One shared by −2: negative half." },
    { prompt: "$1000 \\div 4$", answer: "250", reteach: "Halve twice: 500, then 250." },
  ],
  problem: {
    title: "Sharing a prize",
    context: "£1000 is shared by x people, so each gets $\\frac{1000}{x}$ pounds.",
    find: "What happens as more and more people share it.",
    picture: recip(4),
    steps: [
      { step: "Work out $\\frac{k}{x}$", result: "500, 250, 100, 10…" },
      { step: "Positive x: top right", result: "falling curve" },
      { step: "Never touches the axes", result: "closer to 0, never 0" },
    ],
    answer: "Each share gets closer to £0 but never reaches it",
  },
  nonExample: {
    text: "$y = 1000 - x$",
    why: "Subtracting: a straight line that does reach 0.",
  },
  hinge: {
    prompt: "As x grows, $y = \\frac1x$…",
    options: [
      { text: "Reaches 0 and crosses", means: "It never reaches 0." },
      { text: "Gets closer to 0, never 0", correct: true, means: "An asymptote." },
      { text: "Grows too", means: "It shrinks." },
    ],
  },
  faded: [
    {
      problem: "$y = \\frac1x$ at $x = 5$.",
      steps: [
        { step: "Divide", result: "$1 \\div 5$" },
        { step: "So", result: "0.2" },
      ],
      answer: "0.2",
    },
    {
      problem: "$y = \\frac1x$ for $x = 0.5, 1, 2, 4$.",
      steps: [
        { step: "Values", result: "2, 1, 0.5, 0.25" },
        { step: "Pattern", result: "x doubles, y halves" },
      ],
      answer: "2, 1, 0.5, 0.25",
    },
    {
      problem: "$y = \\frac1x$ at $x = -4$.",
      steps: [
        { step: "Divide", result: "$1 \\div -4$" },
        { step: "So", result: "−0.25" },
        { step: "Where", result: "bottom left" },
      ],
      answer: "−0.25",
    },
  ],
  youDo: {
    problem:
      "A journey of 120 km takes $t = \\frac{120}{s}$ hours at s km/h. Times at 30, 60, 120 km/h?",
    steps: [
      { step: "Work out $\\frac{k}{x}$", result: "4, 2, 1" },
      { step: "Pattern", result: "speed doubles, time halves" },
      { step: "Never touches the axes", result: "time never reaches 0" },
    ],
    answer: "4 h, 2 h, 1 h",
  },
  change: [
    {
      prompt: "$y = \\frac1x$?",
      answer: "Top right and bottom left",
      vary: (r) => {
        const k = r.int(1, 12);
        return { prompt: `$y = \\frac{${k}}{x}$?`, answer: "Top right and bottom left" };
      },
    },
    {
      prompt: "$y = -\\frac1x$?",
      changed: "Negative.",
      answer: "Top left and bottom right",
      vary: (r) => {
        const k = r.int(1, 12);
        return { prompt: `$y = -\\frac{${k}}{x}$?`, answer: "Top left and bottom right" };
      },
    },
    { prompt: "$y = x^2$?", changed: "Square.", answer: "∪" },
    { prompt: "$y = x^3$?", changed: "Cube.", answer: "S" },
    {
      prompt: "$y = \\frac4x$?",
      changed: "k = 4.",
      answer: "Same shape, further out",
      vary: (r) => {
        const k = r.int(2, 12);
        return {
          prompt: `$y = \\frac{${k}}{x}$, next to $y = \\frac1x$?`,
          answer: "Same shape, further out",
        };
      },
    },
  ],
  unknown: [
    {
      prompt: "$y = \\frac1x$ crosses the axes…",
      answer: "Never",
      vary: (r) => {
        const k = r.int(1, 12);
        return { prompt: `$y = \\frac{${k}}{x}$ crosses the axes…`, answer: "Never" };
      },
    },
    { prompt: "Why no value at $x = 0$?", answer: "You can't divide by 0" },
    {
      prompt: "$y = \\frac{k}{x}$ through (2, 3). k?",
      answer: "6",
      vary: (r) => {
        const [a, b] = draw(r, range(1, 9), 2);
        return { prompt: `$y = \\frac{k}{x}$ through ${pt(a, b)}. k?`, answer: `${a * b}` };
      },
    },
    { prompt: "Which graph has asymptotes on both axes?", answer: "$y = \\frac1x$" },
  ],
  contexts: [
    {
      problem: "A pizza is shared by x people: each gets $\\frac{8}{x}$ slices. For 16 people?",
      steps: [
        { step: "Divide", result: "$8 \\div 16$" },
        { step: "So", result: "0.5" },
      ],
      answer: "Half a slice",
    },
    {
      problem: "Painters: a job takes $\\frac{24}{n}$ hours with n painters. With 6?",
      steps: [
        { step: "Divide", result: "$24 \\div 6$" },
        { step: "So", result: "4" },
      ],
      answer: "4 hours",
    },
  ],
  exit: [
    { prompt: "$y = \\frac1x$ at $x = 5$", answer: "0.2" },
    { prompt: "$y = \\frac1x$ crosses the axes…", answer: "Never" },
    { prompt: "£600 shared by x friends. Each gets what for 8 friends?", answer: "£75" },
  ],
};

const distanceTime: TeachPlan = {
  lesson: "gf-graphs/distance-time",
  preflight: [
    {
      prompt: "20 minutes as a fraction of an hour?",
      answer: "$\\frac13$",
      reteach: "$\\frac{20}{60}$: divide top and bottom by 20.",
    },
    { prompt: "$2 \\div \\frac13$", answer: "6", reteach: "How many thirds in 2? Six." },
    {
      prompt: "A flat line on a distance–time graph means…",
      answer: "Stopped",
      reteach: "Time passes but the distance doesn't change.",
    },
  ],
  problem: {
    title: "The walk to the shop",
    context: "Sam walks 2 km to a shop in 20 minutes, stays 10 minutes, then walks home.",
    find: "Sam's speed on the way there.",
    steps: [
      { step: "Read one part", result: "2 km in 20 min" },
      { step: "Minutes to hours", result: "$\\frac13$ h" },
      { step: "Speed = distance ÷ time", result: "$2 \\div \\frac13 = 6$" },
    ],
    answer: "6 km/h",
  },
  nonExample: {
    text: "The 10 minutes in the shop.",
    why: "Flat: no distance, so speed 0. Nothing to divide.",
  },
  hinge: {
    prompt: "2 km home in 30 minutes. Speed?",
    options: [
      { text: "0.067 km/h", means: "That's km per minute." },
      { text: "4 km/h", correct: true, means: "$2 \\div 0.5$." },
      { text: "15 km/h", means: "Divided 30 by 2." },
    ],
  },
  faded: [
    {
      problem: "A flat section means…",
      steps: [
        { step: "Distance", result: "unchanged" },
        { step: "So", result: "stopped" },
      ],
      answer: "Stopped",
    },
    {
      problem: "6 km in 30 min. Speed?",
      steps: [
        { step: "Hours", result: "0.5" },
        { step: "Divide", result: "12 km/h" },
      ],
      answer: "12 km/h",
    },
    {
      problem: "3 km in 45 min. Speed?",
      steps: [
        { step: "Hours", result: "0.75" },
        { step: "Divide", result: "$3 \\div 0.75$" },
        { step: "So", result: "4 km/h" },
      ],
      answer: "4 km/h",
    },
  ],
  youDo: {
    problem: "A cyclist rides 9 km in 36 minutes, rests, then returns. Speed on the way out?",
    steps: [
      { step: "Read one part", result: "9 km in 36 min" },
      { step: "Minutes to hours", result: "0.6 h" },
      { step: "Speed = distance ÷ time", result: "$9 \\div 0.6 = 15$" },
    ],
    answer: "15 km/h",
  },
  change: [
    {
      prompt: "2 km in 30 min?",
      answer: "4 km/h",
      vary: (r) => {
        const d = r.int(1, 12);
        return { prompt: `${d} km in 30 min?`, answer: `${2 * d} km/h` };
      },
    },
    {
      prompt: "3 km in 30 min?",
      changed: "Further.",
      answer: "6 km/h",
      vary: (r) => {
        const d = r.int(1, 12);
        return { prompt: `${d} km in 30 min?`, answer: `${2 * d} km/h` };
      },
    },
    {
      prompt: "3 km in 15 min?",
      changed: "Quicker.",
      answer: "12 km/h",
      vary: (r) => {
        const d = r.int(1, 10);
        return { prompt: `${d} km in 15 min?`, answer: `${4 * d} km/h` };
      },
    },
    {
      prompt: "3 km in 45 min?",
      changed: "Slower.",
      answer: "4 km/h",
      vary: (r) => {
        const d = 3 * r.int(1, 8);
        return { prompt: `${d} km in 45 min?`, answer: `${(4 * d) / 3} km/h` };
      },
    },
    {
      prompt: "0 km in 10 min?",
      changed: "Flat.",
      answer: "0: stopped",
      vary: (r) => {
        const m = 5 * r.int(1, 12);
        return { prompt: `0 km in ${m} min?`, answer: "0: stopped" };
      },
    },
  ],
  unknown: [
    { prompt: "The gradient of a distance–time graph is…", answer: "Speed" },
    { prompt: "The steeper part means…", answer: "Faster" },
    { prompt: "A line sloping down means…", answer: "Coming back" },
    {
      prompt: "□ km in 20 min at 9 km/h.",
      answer: "3",
      vary: (r) => {
        const [m, s] = [r.pick([10, 15, 20, 30, 40, 45]), r.int(2, 24)];
        if ((s * m) % 60 !== 0) reject();
        return { prompt: `□ km in ${m} min at ${s} km/h.`, answer: `${(s * m) / 60}` };
      },
    },
  ],
  contexts: [
    {
      problem: "A bus goes 12 km in 15 minutes. Speed in km/h?",
      steps: [
        { step: "Hours", result: "0.25" },
        { step: "Divide", result: "48" },
      ],
      answer: "48 km/h",
    },
    {
      problem: "A runner's graph is flat for 5 minutes. What happened?",
      steps: [
        { step: "Distance", result: "no change" },
        { step: "So", result: "stopped" },
      ],
      answer: "The runner stopped for 5 minutes",
    },
  ],
  exit: [
    { prompt: "A flat section means…", answer: "Stopped" },
    { prompt: "6 km in 30 min", answer: "12 km/h" },
    { prompt: "A dog runs 1 km in 4 minutes. Speed in km/h?", answer: "15 km/h" },
  ],
};

const realLife: TeachPlan = {
  lesson: "gf-graphs/real-life",
  preflight: [
    {
      prompt: "£1 = €1.2. Euros for £5?",
      answer: "€6",
      reteach: "Each pound is €1.20: $5 \\times 1.2$.",
    },
    {
      prompt: "A steep part of a graph shows…",
      answer: "A fast change",
      reteach: "y changes a lot for a little x.",
    },
    {
      prompt: "A steady rate gives a straight line when…",
      answer: "The container is the same width all the way",
      reteach: "Same width: the depth rises the same each second.",
    },
  ],
  problem: {
    title: "Filling the vase",
    context:
      "Water pours into a vase at a steady rate. It's narrow at the bottom and wide at the top.",
    find: "How the depth rises.",
    steps: [
      { step: "Read the axes", result: "depth against time" },
      { step: "Narrow bottom", result: "rises fast: steep" },
      { step: "Wide top", result: "rises slowly: less steep" },
    ],
    answer: "Steep at first, getting less steep",
  },
  nonExample: {
    text: "A straight-sided tank.",
    why: "Same width: the depth rises steadily, a straight line.",
  },
  hinge: {
    prompt: "A vase is wide at the bottom, narrow at the top. Its graph…",
    options: [
      { text: "Gets shallower", means: "The narrow top fills fast." },
      { text: "Gets steeper", correct: true, means: "Narrow at the top: fast rise." },
      { text: "Is straight", means: "Only for straight sides." },
    ],
  },
  faded: [
    {
      problem: "£1 = €1.1. Euros for £20?",
      steps: [
        { step: "Up to the line", result: "at 20" },
        { step: "Across", result: "€22" },
      ],
      answer: "€22",
    },
    {
      problem: "A narrow part of a container fills…",
      steps: [
        { step: "Less to fill", result: "per cm of depth" },
        { step: "So", result: "fast" },
      ],
      answer: "Fast",
    },
    {
      problem: "Use $y = 1.2x$ (£ to €) to convert £7.50.",
      steps: [
        { step: "Up from 7.50", result: "to the line" },
        { step: "Across", result: "9" },
        { step: "So", result: "€9" },
      ],
      answer: "€9",
    },
  ],
  youDo: {
    problem:
      "A phone bill: £10 a month plus 5p a minute. Describe the graph of cost against minutes.",
    steps: [
      { step: "Read the axes", result: "cost against minutes" },
      { step: "Start", result: "£10 at 0 minutes" },
      { step: "Shape", result: "a straight line, rising 5p a minute" },
    ],
    answer: "A straight line from (0, 10), gradient 0.05",
  },
  change: [
    {
      prompt: "£10 in euros (£1 = €1.2)?",
      answer: "€12",
      vary: (r) => {
        const [x, e] = [5 * r.int(1, 20), r.pick([1.1, 1.2, 1.3, 1.4])];
        return {
          prompt: `£${x} in euros (£1 = €${tn(e)})?`,
          answer: gbp(x * e * 100).replace("£", "€"),
        };
      },
    },
    {
      prompt: "£25?",
      changed: "More.",
      answer: "€30",
      vary: (r) => {
        const [x, e] = [5 * r.int(1, 20), r.pick([1.1, 1.2, 1.3, 1.4])];
        return {
          prompt: `£${x} in euros (£1 = €${tn(e)})?`,
          answer: gbp(x * e * 100).replace("£", "€"),
        };
      },
    },
    {
      prompt: "€12 in pounds?",
      changed: "Back.",
      answer: "£10",
      vary: (r) => {
        const [x, e] = [5 * r.int(1, 20), r.pick([1.1, 1.2, 1.3, 1.4])];
        return {
          prompt: `${gbp(x * e * 100).replace("£", "€")} in pounds (£1 = €${tn(e)})?`,
          answer: `£${x}`,
        };
      },
    },
    {
      prompt: "€30 in pounds?",
      changed: "More back.",
      answer: "£25",
      vary: (r) => {
        const [x, e] = [5 * r.int(1, 20), r.pick([1.1, 1.2, 1.3, 1.4])];
        return {
          prompt: `${gbp(x * e * 100).replace("£", "€")} in pounds (£1 = €${tn(e)})?`,
          answer: `£${x}`,
        };
      },
    },
    {
      prompt: "£0?",
      changed: "Nothing.",
      answer: "€0",
      vary: (r) => {
        const e = r.pick([1.1, 1.15, 1.2, 1.25, 1.3, 1.4]);
        return { prompt: `£0 in euros (£1 = €${tn(e)})?`, answer: "€0" };
      },
    },
  ],
  unknown: [
    { prompt: "A flat section on a real-life graph means…", answer: "No change" },
    { prompt: "Does a conversion graph go through (0, 0)?", answer: "Yes" },
    { prompt: "A cylinder fills steadily: the graph is…", answer: "Straight" },
    { prompt: "Which axis is time usually on?", answer: "The horizontal" },
  ],
  contexts: [
    {
      problem: "A bath fills, then someone gets in, then it drains. Describe the graph.",
      steps: [
        { step: "Fills", result: "rising" },
        { step: "Gets in; drains", result: "jump up, then falling" },
      ],
      answer: "Up, a jump, then down",
    },
    {
      problem: "Miles to km: 5 miles = 8 km. 20 miles?",
      steps: [
        { step: "× 4", result: "32" },
        { step: "So", result: "32 km" },
      ],
      answer: "32 km",
    },
  ],
  exit: [
    { prompt: "£1 = €1.1. Euros for £20?", answer: "€22" },
    { prompt: "A narrow part of a container fills…", answer: "Fast" },
    {
      prompt: "A round-bottomed flask, wide then narrow at the neck. Depth graph?",
      answer: "Shallow, then steeper",
    },
  ],
};

export const gfGraphsPlans: TeachPlan[] = [
  linearQuadratic,
  cubic,
  reciprocal,
  distanceTime,
  realLife,
];
