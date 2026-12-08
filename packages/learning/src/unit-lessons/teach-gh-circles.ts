// Teacher plans for GCSE Higher, Circles and vectors: the equation of a circle and its tangents,
// the circle theorems, and vector proofs. Each opens with the pupil lesson's real-world problem.
// The theorem diagrams come from the pupil lessons, drawn exactly from the numbers.
import { plain, tangent as tangentPic, triangleVectors } from "./gh-circles.ts";
import {
  alternate,
  bowtie,
  centre,
  cyclic,
  kite,
  semicircle,
} from "./redraft-gh-circle-theorems.ts";
import type { TeachPlan } from "./teach-plan.ts";
import { fr, range, reject, draw, poly, pt } from "./vary.ts";

const A = "$\\mathbf{a}$";
const B = "$\\mathbf{b}$";

const circleEquation: TeachPlan = {
  lesson: "gh-circles/circle-equation",
  preflight: [
    { prompt: "$3^2 + 4^2$", answer: "25", reteach: "Square each first: $9 + 16$." },
    { prompt: "$\\sqrt{25}$", answer: "5", reteach: "Five lots of five make 25." },
    { prompt: "$(-3)^2$", answer: "9", reteach: "A negative squared is positive." },
  ],
  problem: {
    title: "The pond",
    context: "On a map grid, a round pond's edge is $x^2 + y^2 = 25$. A frog sits at (3, 4).",
    find: "Whether it's on the edge.",
    picture: plain,
    steps: [
      { step: "Centre (0, 0): $x^2 + y^2 = r^2$", result: "$r = 5$" },
      { step: "Put the point in", result: "$9 + 16 = 25$" },
      { step: "Check", result: "equal: on the edge" },
    ],
    answer: "Yes",
  },
  nonExample: {
    text: "$(x - 2)^2 + y^2 = 25$",
    why: "The centre isn't (0, 0): it's moved to (2, 0).",
  },
  hinge: {
    prompt: "Is (1, 5) on $x^2 + y^2 = 25$? The working is…",
    options: [
      { text: "$1 + 5 = 6$: no", means: "Must square each." },
      { text: "$1 + 25 = 26$: no", correct: true, means: "Square, then add." },
      { text: "$1 + 25 = 26$: yes", means: "26 ≠ 25." },
    ],
  },
  faded: [
    {
      problem: "The radius of $x^2 + y^2 = 64$.",
      steps: [
        { step: "$r^2 = 64$", result: "root" },
        { step: "So", result: "8" },
      ],
      answer: "8",
    },
    {
      problem: "The circle with centre (0, 0) and radius 3.",
      steps: [
        { step: "$r^2$", result: "9" },
        { step: "So", result: "$x^2 + y^2 = 9$" },
      ],
      answer: "$x^2 + y^2 = 9$",
    },
    {
      problem: "Where does $x^2 + y^2 = 25$ cross the y-axis?",
      steps: [
        { step: "x = 0", result: "$y^2 = 25$" },
        { step: "Root", result: "±5" },
        { step: "So", result: "(0, 5) and (0, −5)" },
      ],
      answer: "(0, 5), (0, −5)",
    },
  ],
  youDo: {
    problem:
      "A sprinkler waters $x^2 + y^2 = 100$. Is a rose at (6, 8) watered at the edge? A tulip at (7, 7)?",
    steps: [
      { step: "Radius", result: "10" },
      { step: "Put each point in", result: "100; 98" },
      { step: "Check", result: "rose on the edge; tulip just inside" },
    ],
    answer: "Rose: on the edge; tulip: inside",
  },
  change: [
    {
      prompt: "(3, 4) on $x^2 + y^2 = 25$?",
      answer: "Yes",
      vary: (r) => {
        const [[a, b, c], k] = [
          r.pick([
            [3, 4, 5],
            [6, 8, 10],
            [9, 12, 15],
            [5, 12, 13],
            [8, 15, 17],
            [12, 16, 20],
            [7, 24, 25],
            [10, 24, 26],
          ] as const),
          1,
        ];
        return { prompt: `${pt(k * a, k * b)} on $x^2 + y^2 = ${(k * c) ** 2}$?`, answer: "Yes" };
      },
    },
    {
      prompt: "(4, 3)?",
      changed: "Swapped.",
      answer: "Yes",
      vary: (r) => {
        const [[a, b, c], k] = [
          r.pick([
            [3, 4, 5],
            [6, 8, 10],
            [9, 12, 15],
            [5, 12, 13],
            [8, 15, 17],
            [12, 16, 20],
            [7, 24, 25],
            [10, 24, 26],
          ] as const),
          1,
        ];
        return { prompt: `${pt(k * b, k * a)} on $x^2 + y^2 = ${(k * c) ** 2}$?`, answer: "Yes" };
      },
    },
    {
      prompt: "(−3, 4)?",
      changed: "Negative.",
      answer: "Yes",
      vary: (r) => {
        const [[a, b, c], k, s] = [
          r.pick([
            [3, 4, 5],
            [6, 8, 10],
            [9, 12, 15],
            [5, 12, 13],
            [8, 15, 17],
            [12, 16, 20],
            [7, 24, 25],
            [10, 24, 26],
          ] as const),
          1,
          r.int(0, 2),
        ];
        const [x, y] = [s === 1 ? k * a : -k * a, s === 0 ? k * b : -k * b];
        return { prompt: `${pt(x, y)} on $x^2 + y^2 = ${(k * c) ** 2}$?`, answer: "Yes" };
      },
    },
    {
      prompt: "(2, 4)?",
      changed: "2.",
      answer: "No: 20",
      vary: (r) => {
        const [x, y, r0] = [r.int(1, 9), r.int(1, 9), r.int(3, 12)];
        const n = x * x + y * y;
        if (n === r0 * r0) reject();
        return { prompt: `${pt(x, y)} on $x^2 + y^2 = ${r0 * r0}$?`, answer: `No: ${n}` };
      },
    },
    {
      prompt: "(5, 0)?",
      changed: "On an axis.",
      answer: "Yes",
      vary: (r) => {
        const [k, s] = [r.int(2, 12), r.int(0, 3)];
        const p = [pt(k, 0), pt(0, k), pt(-k, 0), pt(0, -k)][s] ?? pt(k, 0);
        return { prompt: `${p} on $x^2 + y^2 = ${k * k}$?`, answer: "Yes" };
      },
    },
  ],
  unknown: [
    {
      prompt: "Is (0, −6) on $x^2 + y^2 = 36$?",
      answer: "Yes",
      vary: (r) => {
        const [k, s] = [r.int(2, 12), r.int(0, 3)];
        const p = [pt(k, 0), pt(0, k), pt(-k, 0), pt(0, -k)][s] ?? pt(k, 0);
        return { prompt: `Is ${p} on $x^2 + y^2 = ${k * k}$?`, answer: "Yes" };
      },
    },
    {
      prompt: "$x^2 + y^2 = \\square$ passes through (5, 12).",
      answer: "169",
      vary: (r) => {
        const [x, y] = [r.int(-9, 12), r.int(-9, 12)];
        if (x === 0 || y === 0) reject();
        return {
          prompt: `$x^2 + y^2 = \\square$ passes through ${pt(x, y)}.`,
          answer: `${x * x + y * y}`,
        };
      },
    },
    {
      prompt: "Inside, on or outside: (1, 1) and $x^2 + y^2 = 4$?",
      answer: "Inside: 2 < 4",
      vary: (r) => {
        const [x, y, k] = [r.int(-6, 6), r.int(-6, 6), r.int(2, 8)];
        const [n, m] = [x * x + y * y, k * k];
        const answer =
          n < m ? `Inside: ${n} < ${m}` : n > m ? `Outside: ${n} > ${m}` : `On: ${n} = ${m}`;
        return { prompt: `Inside, on or outside: ${pt(x, y)} and $x^2 + y^2 = ${m}$?`, answer };
      },
    },
    {
      prompt: "The diameter of $x^2 + y^2 = 49$?",
      answer: "14",
      vary: (r) => {
        const k = r.int(2, 15);
        return { prompt: `The diameter of $x^2 + y^2 = ${k * k}$?`, answer: `${2 * k}` };
      },
    },
  ],
  contexts: [
    {
      problem: "A radar covers $x^2 + y^2 = 400$ (km). A plane at (12, 16): on the edge?",
      steps: [
        { step: "$144 + 256$", result: "400" },
        { step: "So", result: "on the edge" },
      ],
      answer: "Yes",
    },
    {
      problem: "A round table, radius 1.5 m, centred at (0, 0). Its equation?",
      steps: [
        { step: "$r^2$", result: "2.25" },
        { step: "So", result: "$x^2 + y^2 = 2.25$" },
      ],
      answer: "$x^2 + y^2 = 2.25$",
    },
  ],
  exit: [
    { prompt: "Radius of $x^2 + y^2 = 64$?", answer: "8" },
    { prompt: "Centre (0, 0), radius 3?", answer: "$x^2 + y^2 = 9$" },
    { prompt: "A lamp lights $x^2 + y^2 = 50$. Is (5, 5) on its edge?", answer: "Yes" },
  ],
};

const tangent: TeachPlan = {
  lesson: "gh-circles/tangent",
  preflight: [
    {
      prompt: "Gradient from (0, 0) to (3, 4)?",
      answer: "$\\frac43$",
      reteach: "Gradient is rise 4 over run 3.",
    },
    {
      prompt: "Perpendicular to $\\frac43$?",
      answer: "$-\\frac34$",
      reteach: "Flip it and change the sign.",
    },
    {
      prompt: "A tangent meets the radius at…",
      answer: "90°",
      reteach: "Radius and tangent are perpendicular.",
    },
  ],
  problem: {
    title: "The road by the pond",
    context: "A straight road just touches the pond $x^2 + y^2 = 25$ at (3, 4).",
    find: "The road's equation.",
    picture: tangentPic,
    steps: [
      { step: "Radius gradient", result: "$\\frac43$" },
      { step: "Tangent: negative reciprocal", result: "$-\\frac34$" },
      { step: "Find c", result: "$4 = -\\frac94 + c$: $3x + 4y = 25$" },
    ],
    answer: "$3x + 4y = 25$",
  },
  nonExample: {
    text: "A line through the centre and (3, 4).",
    why: "That's the radius, $y = \\frac43 x$, not the tangent.",
  },
  hinge: {
    prompt: "The tangent at (3, 4) has gradient…",
    options: [
      { text: "$-\\frac43$", means: "Changed the sign but didn't flip." },
      { text: "$-\\frac34$", correct: true, means: "Flip and change the sign." },
      { text: "$\\frac43$", means: "That's the radius." },
    ],
  },
  faded: [
    {
      problem: "Radius to (5, 0): the tangent?",
      steps: [
        { step: "Radius", result: "flat" },
        { step: "Tangent", result: "vertical: $x = 5$" },
      ],
      answer: "$x = 5$",
    },
    {
      problem: "Radius gradient 2: tangent gradient?",
      steps: [
        { step: "Flip", result: "$\\frac12$" },
        { step: "Change sign", result: "$-\\frac12$" },
      ],
      answer: "$-\\frac12$",
    },
    {
      problem: "The tangent to $x^2 + y^2 = 25$ at (4, 3).",
      steps: [
        { step: "Radius", result: "$\\frac34$" },
        { step: "Tangent", result: "$-\\frac43$" },
        { step: "c", result: "$y = -\\frac43 x + \\frac{25}{3}$" },
      ],
      answer: "$4x + 3y = 25$",
    },
  ],
  youDo: {
    problem: "Find the tangent to $x^2 + y^2 = 10$ at (1, 3).",
    steps: [
      { step: "Radius gradient", result: "3" },
      { step: "Tangent: negative reciprocal", result: "$-\\frac13$" },
      { step: "Find c", result: "$3 = -\\frac13 + c$: $y = -\\frac13 x + \\frac{10}{3}$" },
    ],
    answer: "$x + 3y = 10$",
  },
  change: [
    {
      prompt: "Tangent gradient at (3, 4)?",
      answer: "$-\\frac34$",
      vary: (r) => {
        const [[a, b], k] = [
          r.pick([
            [3, 4],
            [5, 12],
            [8, 15],
            [6, 8],
          ] as const),
          r.int(1, 2),
        ];
        return { prompt: `Tangent gradient at ${pt(k * a, k * b)}?`, answer: `$${fr(-a, b)}$` };
      },
    },
    {
      prompt: "At (4, 3)?",
      changed: "Swapped.",
      answer: "$-\\frac43$",
      vary: (r) => {
        const [[a, b], k] = [
          r.pick([
            [3, 4],
            [5, 12],
            [8, 15],
            [6, 8],
          ] as const),
          r.int(1, 2),
        ];
        return { prompt: `Tangent gradient at ${pt(k * b, k * a)}?`, answer: `$${fr(-b, a)}$` };
      },
    },
    {
      prompt: "At (4, −3)?",
      changed: "Below.",
      answer: "$\\frac43$",
      vary: (r) => {
        const [[a, b], k] = [
          r.pick([
            [3, 4],
            [5, 12],
            [8, 15],
            [6, 8],
          ] as const),
          r.int(1, 2),
        ];
        return { prompt: `Tangent gradient at ${pt(k * b, -k * a)}?`, answer: `$${fr(b, a)}$` };
      },
    },
    {
      prompt: "At (0, 5)?",
      changed: "Top.",
      answer: "0: flat",
      vary: (r) => {
        const [k, s] = [r.int(2, 12), r.bool()];
        return { prompt: `Tangent gradient at ${pt(0, s ? k : -k)}?`, answer: "0: flat" };
      },
    },
    {
      prompt: "At (−3, 4)?",
      changed: "Left.",
      answer: "$\\frac34$",
      vary: (r) => {
        const [[a, b], k] = [
          r.pick([
            [3, 4],
            [5, 12],
            [8, 15],
            [6, 8],
          ] as const),
          r.int(1, 2),
        ];
        return { prompt: `Tangent gradient at ${pt(-k * a, k * b)}?`, answer: `$${fr(a, b)}$` };
      },
    },
  ],
  unknown: [
    { prompt: "Tangent meets radius at…", answer: "90°" },
    { prompt: "Tangent at (a, b) to $x^2 + y^2 = r^2$?", answer: "$ax + by = r^2$" },
    {
      prompt: "Tangent at (0, −5) to $x^2 + y^2 = 25$?",
      answer: "$y = -5$",
      vary: (r) => {
        const [k, s] = [r.int(2, 12), r.int(0, 3)];
        const [p, line] = [
          [pt(k, 0), `x = ${k}`],
          [pt(0, k), `y = ${k}`],
          [pt(-k, 0), `x = -${k}`],
          [pt(0, -k), `y = -${k}`],
        ][s] ?? [pt(k, 0), `x = ${k}`];
        return { prompt: `Tangent at ${p} to $x^2 + y^2 = ${k * k}$?`, answer: `$${line}$` };
      },
    },
    { prompt: "Why the negative reciprocal?", answer: "Perpendicular gradients multiply to −1" },
  ],
  contexts: [
    {
      problem:
        "A ball rolls off a round table $x^2 + y^2 = 1$ at (0.6, 0.8), along the tangent. Its gradient?",
      steps: [
        { step: "Radius", result: "$\\frac43$" },
        { step: "Tangent", result: "$-\\frac34$" },
      ],
      answer: "$-\\frac34$",
    },
    {
      problem: "A cable touches a pipe $x^2 + y^2 = 13$ at (2, 3). Its equation?",
      steps: [
        { step: "Tangent gradient", result: "$-\\frac23$" },
        { step: "Equation", result: "$2x + 3y = 13$" },
      ],
      answer: "$2x + 3y = 13$",
    },
  ],
  exit: [
    { prompt: "Radius to (5, 0): tangent?", answer: "$x = 5$" },
    { prompt: "Radius gradient 2: tangent gradient?", answer: "$-\\frac12$" },
    { prompt: "Tangent to $x^2 + y^2 = 25$ at (−4, 3)?", answer: "$-4x + 3y = 25$" },
  ],
};

const centreAngle: TeachPlan = {
  lesson: "gh-circles/centre",
  preflight: [
    { prompt: "Half of 130?", answer: "65", reteach: "Half of 100 is 50; half of 30 is 15." },
    { prompt: "$360 - 100$", answer: "260", reteach: "A full turn take away 100." },
    {
      prompt: "OA and OB are both…",
      answer: "Radii",
      reteach: "Lines from the centre to the circle.",
    },
  ],
  problem: {
    title: "The stage",
    context: "In a round theatre, the stage runs from A to B. From the centre O it spans 100°.",
    find: "The angle it spans from seat C, on the edge.",
    picture: centre(100, ["100°", "?"]),
    steps: [
      { step: "Centre and circumference angles", result: "AOB, ACB" },
      { step: "Same arc?", result: "yes: AB" },
      { step: "Centre = 2 × circumference", result: "ACB = 50°" },
    ],
    answer: "50°",
  },
  nonExample: {
    text: "Two angles at the circumference on arc AB.",
    why: "Same segment: they're equal, not doubled.",
  },
  hinge: {
    prompt: "C sits on the minor arc, between A and B. AOB = 100°. ACB is…",
    picture: centre(100, ["100°", "?"], { c: 270 }),
    options: [
      { text: "50°", means: "C faces the reflex angle." },
      { text: "130°", correct: true, means: "Half of 260°." },
      { text: "200°", means: "Doubled instead of halving." },
    ],
  },
  faded: [
    {
      problem: "AOB = 150°. ACB?",
      picture: centre(150, ["150°", "?"]),
      steps: [
        { step: "Same arc", result: "halve" },
        { step: "So", result: "75°" },
      ],
      answer: "75°",
    },
    {
      problem: "ACB = 41°. AOB?",
      picture: centre(82, ["?", "41°"]),
      steps: [
        { step: "Centre is double", result: "× 2" },
        { step: "So", result: "82°" },
      ],
      answer: "82°",
    },
    {
      problem: "AOB = 5x, ACB = 60°. x?",
      picture: centre(120, ["5x", "60°"]),
      steps: [
        { step: "AOB = 120°", result: "$5x = 120$" },
        { step: "Solve", result: "24" },
        { step: "So", result: "x = 24" },
      ],
      answer: "24",
    },
  ],
  youDo: {
    problem:
      "A clock face: hands from centre O to 12 and 4 make 120°. From a point C on the rim, opposite, the angle?",
    picture: centre(120, ["120°", "?"]),
    steps: [
      { step: "Centre and circumference", result: "120° and ?" },
      { step: "Same arc?", result: "yes" },
      { step: "Halve", result: "60°" },
    ],
    answer: "60°",
  },
  change: [
    {
      prompt: "AOB = 100°: ACB (C opposite)?",
      answer: "50°",
      vary: (r) => {
        const a = 10 * r.int(4, 14);
        return { prompt: `AOB = ${a}°: ACB (C opposite)?`, answer: `${a / 2}°` };
      },
    },
    {
      prompt: "AOB = 160°?",
      changed: "Wider.",
      answer: "80°",
      vary: (r) => {
        const a = 2 * r.int(20, 85);
        return { prompt: `AOB = ${a}°: ACB (C opposite)?`, answer: `${a / 2}°` };
      },
    },
    {
      prompt: "C on the minor arc, AOB = 100°?",
      changed: "C moves.",
      answer: "130°",
      vary: (r) => {
        const a = 10 * r.int(4, 16);
        return { prompt: `C on the minor arc, AOB = ${a}°: ACB?`, answer: `${180 - a / 2}°` };
      },
    },
    { prompt: "AB a diameter?", changed: "180°.", answer: "90°" },
    {
      prompt: "ACB = 25°: AOB?",
      changed: "Backwards.",
      answer: "50°",
      vary: (r) => {
        const c = r.int(15, 85);
        return { prompt: `ACB = ${c}°: AOB?`, answer: `${2 * c}°` };
      },
    },
  ],
  unknown: [
    { prompt: "The angle at the centre is…", answer: "Twice the angle at the circumference" },
    {
      prompt: "AOB = 2y + 10, ACB = 30°. y?",
      answer: "25",
      vary: (r) => {
        const [p, y, q] = [r.int(2, 4), r.int(5, 30), 2 * r.int(1, 10)];
        const aob = p * y + q;
        if (aob % 2 !== 0 || aob >= 180) reject();
        return { prompt: `AOB = ${p}y + ${q}, ACB = ${aob / 2}°. y?`, answer: `${y}` };
      },
    },
    { prompt: "Why must both stand on the same arc?", answer: "Otherwise the rule doesn't apply" },
    { prompt: "Triangle AOB is…", answer: "Isosceles: OA = OB" },
  ],
  contexts: [
    {
      problem:
        "A Ferris wheel: two cars 90° apart at the hub. From a car opposite, the angle between them?",
      steps: [
        { step: "Halve", result: "45°" },
        { step: "So", result: "45°" },
      ],
      answer: "45°",
    },
    {
      problem: "A round table: from the centre, two guests are 140° apart. From a guest opposite?",
      steps: [
        { step: "Halve", result: "70°" },
        { step: "So", result: "70°" },
      ],
      answer: "70°",
    },
  ],
  exit: [
    { prompt: "AOB = 150°. ACB?", answer: "75°" },
    { prompt: "ACB = 41°. AOB?", answer: "82°" },
    { prompt: "A stage spans 110° from the centre. From a seat opposite?", answer: "55°" },
  ],
};

const semicircleAngle: TeachPlan = {
  lesson: "gh-circles/semicircle",
  preflight: [
    {
      prompt: "Angles in a triangle add to…",
      answer: "180°",
      reteach: "Tear off the corners: a straight line.",
    },
    { prompt: "$180 - 90 - 34$", answer: "56", reteach: "The right angle first: $90 - 34$." },
    {
      prompt: "A diameter goes…",
      answer: "Through the centre",
      reteach: "Edge to edge through O.",
    },
  ],
  problem: {
    title: "Finding a diameter",
    context:
      "A carpenter puts the corner of a set square on the edge of a round table. Its sides cross the edge at A and B.",
    find: "What AB is.",
    picture: semicircle(34, { C: "90°" }),
    steps: [
      { step: "Angle C is 90°", result: "the angle in a semicircle" },
      { step: "So", result: "AB faces 90°" },
      { step: "Therefore", result: "AB is a diameter" },
    ],
    answer: "A diameter",
  },
  nonExample: {
    text: "A chord AB that misses the centre.",
    why: "Not a diameter: the angle at C isn't 90°.",
  },
  hinge: {
    prompt: "AB is a diameter, angle CAB = 31°. Angle ABC is…",
    picture: semicircle(31, { A: "31°", B: "?" }),
    options: [
      { text: "121°", means: "Added 31 instead of subtracting." },
      { text: "59°", correct: true, means: "$180 - 90 - 31$." },
      { text: "31°", means: "Copied A." },
    ],
  },
  faded: [
    {
      problem: "CAB = 22°. ABC?",
      picture: semicircle(22, { A: "22°", B: "?" }),
      steps: [
        { step: "C = 90°", result: "semicircle" },
        { step: "$180 - 90 - 22$", result: "68°" },
      ],
      answer: "68°",
    },
    {
      problem: "ACB?",
      picture: semicircle(40, { C: "?" }),
      steps: [
        { step: "AB is a diameter", result: "semicircle" },
        { step: "So", result: "90°" },
      ],
      answer: "90°",
    },
    {
      problem: "CAB = 2x, ABC = x. x?",
      picture: semicircle(60, { A: "2x", B: "x" }),
      steps: [
        { step: "C = 90°", result: "$3x = 90$" },
        { step: "Solve", result: "30" },
        { step: "So", result: "x = 30" },
      ],
      answer: "30",
    },
  ],
  youDo: {
    problem:
      "A rope AB crosses a round pond through its centre. From a post C on the edge, CAB = 35°. ABC?",
    picture: semicircle(35, { A: "35°", B: "?" }),
    steps: [
      { step: "Angle C is 90°", result: "semicircle" },
      { step: "Add the two known", result: "125°" },
      { step: "From 180°", result: "55°" },
    ],
    answer: "55°",
  },
  change: [
    {
      prompt: "CAB = 34°: ABC?",
      answer: "56°",
      vary: (r) => {
        const a = r.int(10, 80);
        if (a === 45) reject();
        return { prompt: `CAB = ${a}°: ABC?`, answer: `${90 - a}°` };
      },
    },
    {
      prompt: "CAB = 60°?",
      changed: "60.",
      answer: "30°",
      vary: (r) => {
        const a = 5 * r.int(2, 16);
        return { prompt: `CAB = ${a}°: ABC?`, answer: `${90 - a}°` };
      },
    },
    { prompt: "CAB = 45°?", changed: "Isosceles.", answer: "45°" },
    {
      prompt: "CAB = x, ABC = 2x?",
      changed: "Algebra.",
      answer: "x = 30",
      vary: (r) => {
        const [p, q] = r.pick([
          [1, 2],
          [1, 4],
          [2, 3],
          [1, 5],
          [1, 8],
          [4, 5],
          [2, 7],
          [3, 7],
          [1, 9],
          [1, 1],
        ] as const);
        return {
          prompt: `CAB = ${p === 1 ? "" : p}x, ABC = ${q === 1 ? "" : q}x?`,
          answer: `x = ${90 / (p + q)}`,
        };
      },
    },
    { prompt: "ACB?", changed: "At C.", answer: "90°" },
  ],
  unknown: [
    { prompt: "The angle in a semicircle is…", answer: "90°" },
    { prompt: "If ACB = 90°, AB is…", answer: "A diameter" },
    {
      prompt: "CAB = 3x, ABC = 2x. x?",
      answer: "18",
      vary: (r) => {
        const [p, q] = r.pick([
          [3, 2],
          [4, 1],
          [5, 4],
          [7, 2],
          [7, 3],
          [8, 1],
          [5, 1],
          [2, 1],
        ] as const);
        return { prompt: `CAB = ${p}x, ABC = ${q === 1 ? "" : q}x. x?`, answer: `${90 / (p + q)}` };
      },
    },
    { prompt: "Name the reason to write.", answer: "The angle in a semicircle is 90°" },
  ],
  contexts: [
    {
      problem:
        "A satellite dish's rim: a beam AB through the centre. From C on the rim, CBA = 28°. CAB?",
      steps: [
        { step: "C = 90°", result: "semicircle" },
        { step: "$180 - 90 - 28$", result: "62°" },
      ],
      answer: "62°",
    },
    {
      problem: "How can a set square find a round plate's centre?",
      steps: [
        { step: "Corner on the edge", result: "mark a diameter" },
        { step: "Do it twice", result: "where they cross" },
      ],
      answer: "Two diameters cross at the centre",
    },
  ],
  exit: [
    { prompt: "CAB = 22°: ABC?", answer: "68°" },
    { prompt: "The angle in a semicircle is…", answer: "90°" },
    { prompt: "A wire AB passes through a ring's centre; CAB = 50°. ABC?", answer: "40°" },
  ],
};

const sameSegment: TeachPlan = {
  lesson: "gh-circles/same-segment",
  preflight: [
    {
      prompt: "A chord joins…",
      answer: "Two points on a circle",
      reteach: "A straight line inside the circle, edge to edge.",
    },
    {
      prompt: "AOB = 70°. ACB at the circumference?",
      answer: "35°",
      reteach: "The angle at the centre is twice the angle at the circumference.",
    },
    { prompt: "Half of 96?", answer: "48", reteach: "Half of 90 is 45; half of 6 is 3." },
  ],
  problem: {
    title: "Two photographers",
    context:
      "Two photographers stand at C and D on the edge of a round arena. Both aim at the goal AB. From C it spans 35°.",
    find: "The angle from D.",
    picture: bowtie(35, ["35°", "?"]),
    steps: [
      { step: "Two angles on chord AB", result: "ACB, ADB" },
      { step: "Same side?", result: "yes" },
      { step: "So equal", result: "35°" },
    ],
    answer: "35°",
  },
  nonExample: {
    text: "D on the other side of AB.",
    why: "Opposite segments: they add to 180°, not equal.",
  },
  hinge: {
    prompt: "ACB = 46°, same segment. ADB is…",
    picture: bowtie(46, ["46°", "?"]),
    options: [
      { text: "23°", means: "Halved: both are at the circumference." },
      { text: "46°", correct: true, means: "Same segment: equal." },
      { text: "92°", means: "That's at the centre." },
    ],
  },
  faded: [
    {
      problem: "ACB = 57°. ADB?",
      picture: bowtie(57, ["57°", "?"]),
      steps: [
        { step: "Same chord, same side", result: "equal" },
        { step: "So", result: "57°" },
      ],
      answer: "57°",
    },
    {
      problem: "ACB = 2x, ADB = 64°. x?",
      picture: bowtie(64, ["2x", "64°"]),
      steps: [
        { step: "Equal", result: "$2x = 64$" },
        { step: "So", result: "32" },
      ],
      answer: "32",
    },
    {
      problem: "ACB = 3x + 5, ADB = 50°. x?",
      picture: bowtie(50, ["3x + 5", "50°"]),
      steps: [
        { step: "Equal", result: "$3x + 5 = 50$" },
        { step: "Solve", result: "$3x = 45$" },
        { step: "So", result: "15" },
      ],
      answer: "15",
    },
  ],
  youDo: {
    problem:
      "Two spotlights at C and D on a round stage's rim both light the doorway AB. From C it's 42°. From D?",
    picture: bowtie(42, ["42°", "?"]),
    steps: [
      { step: "Two angles on chord AB", result: "ACB, ADB" },
      { step: "Same side?", result: "yes" },
      { step: "So equal", result: "42°" },
    ],
    answer: "42°",
  },
  change: [
    {
      prompt: "ACB = 35°: ADB?",
      answer: "35°",
      vary: (r) => {
        const c = r.int(15, 85);
        return { prompt: `ACB = ${c}°: ADB?`, answer: `${c}°` };
      },
    },
    {
      prompt: "ACB = 50°?",
      changed: "50.",
      answer: "50°",
      vary: (r) => {
        const c = 5 * r.int(3, 17);
        return { prompt: `ACB = ${c}°: ADB?`, answer: `${c}°` };
      },
    },
    {
      prompt: "ACB = x + 10, ADB = 28°?",
      changed: "Algebra.",
      answer: "x = 18",
      vary: (r) => {
        const [a, b] = [r.int(2, 30), r.int(35, 80)];
        return { prompt: `ACB = x + ${a}, ADB = ${b}°?`, answer: `x = ${b - a}` };
      },
    },
    {
      prompt: "D opposite C across AB?",
      changed: "Other side.",
      answer: "Not equal: 180° − 35° = 145°",
      vary: (r) => {
        const c = r.int(15, 85);
        return {
          prompt: `ACB = ${c}°, D opposite C across AB: ADB?`,
          answer: `Not equal: 180° − ${c}° = ${180 - c}°`,
        };
      },
    },
    {
      prompt: "AOB at the centre?",
      changed: "Centre.",
      answer: "70°",
      vary: (r) => {
        const c = r.int(15, 85);
        return { prompt: `ACB = ${c}°: AOB at the centre?`, answer: `${2 * c}°` };
      },
    },
  ],
  unknown: [
    { prompt: "Is ADB equal to ACB if D is across the chord?", answer: "No" },
    { prompt: "The reason to write?", answer: "Angles in the same segment are equal" },
    { prompt: "Why are they equal?", answer: "Both are half the same centre angle" },
    {
      prompt: "ACB = 5x − 10, ADB = 3x + 20. x?",
      answer: "15",
      vary: (r) => {
        const [p, s, x, t] = [r.int(4, 7), r.int(2, 3), r.int(5, 20), r.int(5, 30)];
        const q = (p - s) * x - t;
        if (q <= 0 || s * x + t >= 90) reject();
        return { prompt: `ACB = ${p}x − ${q}, ADB = ${s}x + ${t}. x?`, answer: `${x}` };
      },
    },
  ],
  contexts: [
    {
      problem: "Two fans on a stadium's rim watch the goal: one sees 28°. The other, same side?",
      steps: [
        { step: "Same segment", result: "equal" },
        { step: "So", result: "28°" },
      ],
      answer: "28°",
    },
    {
      problem:
        "A round window: chord AB is a bar. From C on the top arc, 40°. From D, also on top?",
      steps: [
        { step: "Same segment", result: "equal" },
        { step: "So", result: "40°" },
      ],
      answer: "40°",
    },
  ],
  exit: [
    { prompt: "ACB = 57°. ADB?", answer: "57°" },
    { prompt: "ACB = 2x, ADB = 64°. x?", answer: "32" },
    {
      prompt: "Two cameras on a round rim film the gap AB. One sees 33°. The other, same side?",
      answer: "33°",
    },
  ],
};

const cyclicQuad: TeachPlan = {
  lesson: "gh-circles/cyclic",
  preflight: [
    { prompt: "$180 - 64$", answer: "116", reteach: "Count on from 64 to 180." },
    {
      prompt: "Angles in a quadrilateral add to…",
      answer: "360°",
      reteach: "Two triangles: 2 × 180.",
    },
    {
      prompt: "Opposite DAB in ABCD is…",
      answer: "BCD",
      reteach: "Across the shape, two letters along.",
    },
  ],
  problem: {
    title: "The round lawn",
    context:
      "Four lamp posts A, B, C, D stand on the edge of a round lawn, joined by paths. The path turns 70° at A.",
    find: "The angle at C.",
    picture: cyclic(70, 95, { A: "70°", C: "?" }),
    steps: [
      { step: "All four on the circle?", result: "yes: cyclic" },
      { step: "Opposite A", result: "C" },
      { step: "From 180°", result: "110°" },
    ],
    answer: "110°",
  },
  nonExample: {
    text: "OBCD, with O at the centre.",
    why: "O isn't on the circle: not cyclic, so no 180° rule.",
  },
  hinge: {
    prompt: "DAB = 64° in a cyclic ABCD. BCD is…",
    picture: cyclic(64, 100, { A: "64°", C: "?" }),
    options: [
      { text: "64°", means: "Opposite angles add to 180°, not equal." },
      { text: "116°", correct: true, means: "$180 - 64$." },
      { text: "296°", means: "Took from 360°." },
    ],
  },
  faded: [
    {
      problem: "ABC = 100°. CDA?",
      picture: cyclic(85, 100, { B: "100°", D: "?" }),
      steps: [
        { step: "Opposite", result: "B and D" },
        { step: "From 180", result: "80°" },
      ],
      answer: "80°",
    },
    {
      problem: "DAB = 58°. BCD?",
      picture: cyclic(58, 95, { A: "58°", C: "?" }),
      steps: [
        { step: "Opposite", result: "A and C" },
        { step: "From 180", result: "122°" },
      ],
      answer: "122°",
    },
    {
      problem: "DAB = 3x, BCD = 6x. x?",
      picture: cyclic(60, 95, { A: "3x", C: "6x" }),
      steps: [
        { step: "Opposite add to 180", result: "$9x = 180$" },
        { step: "Solve", result: "20" },
        { step: "So", result: "x = 20" },
      ],
      answer: "20",
    },
  ],
  youDo: {
    problem: "A round garden has a cyclic path ABCD. The path turns 105° at B. At D?",
    picture: cyclic(80, 105, { B: "105°", D: "?" }),
    steps: [
      { step: "All four on the circle?", result: "yes" },
      { step: "Opposite B", result: "D" },
      { step: "From 180°", result: "75°" },
    ],
    answer: "75°",
  },
  change: [
    {
      prompt: "DAB = 70°: BCD?",
      answer: "110°",
      vary: (r) => {
        const a = r.int(40, 140);
        if (a === 90) reject();
        return { prompt: `DAB = ${a}°: BCD?`, answer: `${180 - a}°` };
      },
    },
    {
      prompt: "DAB = 120°?",
      changed: "Obtuse.",
      answer: "60°",
      vary: (r) => {
        const a = 5 * r.int(19, 30);
        return { prompt: `DAB = ${a}°: BCD?`, answer: `${180 - a}°` };
      },
    },
    {
      prompt: "DAB = x, BCD = 3x?",
      changed: "Algebra.",
      answer: "x = 45",
      vary: (r) => {
        const k = r.pick([2, 3, 4, 5, 8, 9, 11]);
        return { prompt: `DAB = x, BCD = ${k}x?`, answer: `x = ${180 / (1 + k)}` };
      },
    },
    {
      prompt: "DAB = 2x + 10, BCD = 4x + 20?",
      changed: "Harder.",
      answer: "x = 25",
      vary: (r) => {
        const [a, c, x, b] = [r.int(1, 4), r.int(2, 5), 5 * r.int(2, 8), 5 * r.int(1, 6)];
        const d = 180 - (a + c) * x - b;
        if (d <= 0 || a === c) reject();
        return {
          prompt: `DAB = ${a === 1 ? "" : a}x + ${b}, BCD = ${c}x + ${d}?`,
          answer: `x = ${x}`,
        };
      },
    },
    { prompt: "OBCD, O the centre?", changed: "Not cyclic.", answer: "Rule doesn't apply" },
  ],
  unknown: [
    { prompt: "Opposite angles of a cyclic quadrilateral…", answer: "Add to 180°" },
    {
      prompt: "Can a cyclic quadrilateral have angles 80°, 90°, 100°, 90°?",
      answer: "Yes: 80 + 100, 90 + 90",
    },
    { prompt: "Is every rectangle cyclic?", answer: "Yes" },
    { prompt: "Is every rhombus cyclic?", answer: "No: only a square" },
  ],
  contexts: [
    {
      problem:
        "A kite-shaped frame fits in a hoop with all corners on it. One corner is 72°; the opposite?",
      steps: [
        { step: "Cyclic", result: "add to 180" },
        { step: "So", result: "108°" },
      ],
      answer: "108°",
    },
    {
      problem: "Four posts on a round track: angles 85° and 95° at A and B. At C and D?",
      steps: [
        { step: "C opposite A", result: "95°" },
        { step: "D opposite B", result: "85°" },
      ],
      answer: "C 95°, D 85°",
    },
  ],
  exit: [
    { prompt: "DAB = 58°. BCD?", answer: "122°" },
    { prompt: "Opposite angles of a cyclic quadrilateral…", answer: "Add to 180°" },
    { prompt: "A cyclic sign: one corner 115°. The opposite corner?", answer: "65°" },
  ],
};

const tangents: TeachPlan = {
  lesson: "gh-circles/tangents",
  preflight: [
    {
      prompt: "A tangent meets the radius at…",
      answer: "90°",
      reteach: "They're always perpendicular.",
    },
    {
      prompt: "Angles in a quadrilateral add to…",
      answer: "360°",
      reteach: "Split it into two triangles.",
    },
    {
      prompt: "$360 - 90 - 90 - 50$",
      answer: "130",
      reteach: "Take the right angles first: 180, then 50.",
    },
  ],
  problem: {
    title: "The pond paths",
    context:
      "Two straight paths from a gate P just touch a round pond at A and B. They meet at 50°. O is the centre.",
    find: "Angle AOB.",
    picture: kite(50, { P: "50°", O: "?" }),
    steps: [
      { step: "Mark 90° at A and B", result: "radius ⊥ tangent" },
      { step: "Add the known angles", result: "$90 + 90 + 50 = 230$" },
      { step: "From 360°", result: "130°" },
    ],
    answer: "130°",
  },
  nonExample: {
    text: "Two chords from a point on the circle.",
    why: "Chords, not tangents: no right angles at the radii.",
  },
  hinge: {
    prompt: "APB = 64°. Angle AOB is…",
    picture: kite(64, { P: "64°", O: "?" }),
    options: [
      { text: "26°", means: "Used a triangle, not the quadrilateral." },
      { text: "116°", correct: true, means: "$360 - 90 - 90 - 64$." },
      { text: "64°", means: "Copied P." },
    ],
  },
  faded: [
    {
      problem: "APB = 48°. AOB?",
      picture: kite(48, { P: "48°", O: "?" }),
      steps: [
        { step: "Right angles", result: "180" },
        { step: "$360 - 180 - 48$", result: "132°" },
      ],
      answer: "132°",
    },
    {
      problem: "AOB = 140°. APB?",
      picture: kite(40, { O: "140°", P: "?" }),
      steps: [
        { step: "$360 - 90 - 90 - 140$", result: "40" },
        { step: "So", result: "40°" },
      ],
      answer: "40°",
    },
    {
      problem: "PA = 8 cm. PB?",
      picture: kite(60, { P: "60°" }),
      steps: [
        { step: "Tangents from one point", result: "equal length" },
        { step: "So", result: "8 cm" },
        { step: "Triangle PAB", result: "isosceles" },
      ],
      answer: "8 cm",
    },
  ],
  youDo: {
    problem:
      "Two ropes from a post P touch a round tank at A and B, meeting at 70°. Angle AOB at the tank's centre?",
    picture: kite(70, { P: "70°", O: "?" }),
    steps: [
      { step: "Mark 90° at A and B", result: "radius ⊥ tangent" },
      { step: "Add the known angles", result: "250" },
      { step: "From 360°", result: "110°" },
    ],
    answer: "110°",
  },
  change: [
    {
      prompt: "APB = 50°: AOB?",
      answer: "130°",
      vary: (r) => {
        const p = r.int(20, 120);
        return { prompt: `APB = ${p}°: AOB?`, answer: `${180 - p}°` };
      },
    },
    {
      prompt: "APB = 80°?",
      changed: "Wider.",
      answer: "100°",
      vary: (r) => {
        const p = 10 * r.int(2, 14);
        return { prompt: `APB = ${p}°: AOB?`, answer: `${180 - p}°` };
      },
    },
    {
      prompt: "AOB = 120°: APB?",
      changed: "Backwards.",
      answer: "60°",
      vary: (r) => {
        const a = r.int(60, 160);
        return { prompt: `AOB = ${a}°: APB?`, answer: `${180 - a}°` };
      },
    },
    {
      prompt: "APB = 50°: angle PAB?",
      changed: "Triangle.",
      answer: "65°",
      vary: (r) => {
        const p = 2 * r.int(10, 60);
        return { prompt: `APB = ${p}°: angle PAB?`, answer: `${(180 - p) / 2}°` };
      },
    },
    {
      prompt: "APB = 50°: angle AOP?",
      changed: "Half.",
      answer: "65°",
      vary: (r) => {
        const p = 2 * r.int(10, 60);
        return { prompt: `APB = ${p}°: angle AOP?`, answer: `${(180 - p) / 2}°` };
      },
    },
  ],
  unknown: [
    { prompt: "Tangents from one point are…", answer: "Equal in length" },
    {
      prompt: "OA = 5, PA = 12. OP?",
      answer: "13",
      vary: (r) => {
        const [[a, b, c], k] = [
          r.pick([
            ...[
              [3, 4, 5],
              [6, 8, 10],
              [9, 12, 15],
              [5, 12, 13],
              [8, 15, 17],
              [12, 16, 20],
              [7, 24, 25],
              [10, 24, 26],
            ],
            [4, 3, 5],
            [12, 5, 13],
          ] as const),
          1,
        ];
        return { prompt: `OA = ${k * a}, PA = ${k * b}. OP?`, answer: `${k * c}` };
      },
    },
    { prompt: "APB + AOB =", answer: "180°" },
    { prompt: "Name the reason for 90°.", answer: "Tangent ⊥ radius" },
  ],
  contexts: [
    {
      problem:
        "A belt wraps round a wheel from P; the two straight parts meet at 40°. Angle at the wheel's centre?",
      steps: [
        { step: "$360 - 180 - 40$", result: "140" },
        { step: "So", result: "140°" },
      ],
      answer: "140°",
    },
    {
      problem:
        "From a buoy 13 m from a round island's centre (radius 5 m), how long is each tangent path?",
      steps: [
        { step: "Pythagoras", result: "$\\sqrt{169 - 25}$" },
        { step: "So", result: "12 m" },
      ],
      answer: "12 m",
    },
  ],
  exit: [
    { prompt: "APB = 48°. AOB?", answer: "132°" },
    { prompt: "Tangents from one point are…", answer: "Equal in length" },
    { prompt: "Two paths touch a pond, meeting at 30°. Angle at the centre?", answer: "150°" },
  ],
};

const alternateSegment: TeachPlan = {
  lesson: "gh-circles/alternate-segment",
  preflight: [
    {
      prompt: "A tangent touches a circle…",
      answer: "Once",
      reteach: "It meets the circle at one point.",
    },
    {
      prompt: "A chord joins…",
      answer: "Two points on the circle",
      reteach: "Edge to edge, inside the circle.",
    },
    {
      prompt: "Angles on a straight line add to…",
      answer: "180°",
      reteach: "Half a full turn of 360°.",
    },
  ],
  problem: {
    title: "The roundabout",
    context:
      "A road touches a roundabout at T. A path TA crosses it at 50° to the road. A bench B is on the far edge.",
    find: "Angle TBA.",
    picture: alternate(50, { tangent: "50°", B: "?" }),
    steps: [
      { step: "Tangent and chord from T", result: "road and TA" },
      { step: "The angle between them", result: "50°" },
      { step: "Across the chord", result: "TBA = 50°" },
    ],
    answer: "50°",
  },
  nonExample: {
    text: "Treating TA as a radius.",
    why: "TA is a chord: only a radius makes 90° with the tangent.",
  },
  hinge: {
    prompt: "STA = 52°. TBA is…",
    picture: alternate(52, { tangent: "52°", B: "?" }),
    options: [
      { text: "38°", means: "Assumed a right angle at T." },
      { text: "52°", correct: true, means: "Alternate segment." },
      { text: "128°", means: "Took from 180°." },
    ],
  },
  faded: [
    {
      problem: "STA = 47°. TBA?",
      picture: alternate(47, { tangent: "47°", B: "?" }),
      steps: [
        { step: "Alternate segment", result: "equal" },
        { step: "So", result: "47°" },
      ],
      answer: "47°",
    },
    {
      problem: "TBA = 36°. STA?",
      picture: alternate(36, { B: "36°", tangent: "?" }),
      steps: [
        { step: "Alternate segment", result: "equal" },
        { step: "So", result: "36°" },
      ],
      answer: "36°",
    },
    {
      problem: "STA = 3x, TBA = 54°. x?",
      picture: alternate(54, { tangent: "3x", B: "54°" }),
      steps: [
        { step: "Equal", result: "$3x = 54$" },
        { step: "Solve", result: "18" },
        { step: "So", result: "x = 18" },
      ],
      answer: "18",
    },
  ],
  youDo: {
    problem:
      "A rope touches a round post at T and a guy line TA makes 58° with it. From a point B on the far side, angle TBA?",
    picture: alternate(58, { tangent: "58°", B: "?" }),
    steps: [
      { step: "Tangent and chord from T", result: "rope and TA" },
      { step: "The angle between them", result: "58°" },
      { step: "Across the chord", result: "TBA = 58°" },
    ],
    answer: "58°",
  },
  change: [
    {
      prompt: "STA = 50°: TBA?",
      answer: "50°",
      vary: (r) => {
        const s = r.int(20, 85);
        return { prompt: `STA = ${s}°: TBA?`, answer: `${s}°` };
      },
    },
    {
      prompt: "STA = 65°?",
      changed: "65.",
      answer: "65°",
      vary: (r) => {
        const s = 5 * r.int(4, 17);
        return { prompt: `STA = ${s}°: TBA?`, answer: `${s}°` };
      },
    },
    {
      prompt: "STA = 2x + 4, TBA = 40°?",
      changed: "Algebra.",
      answer: "x = 18",
      vary: (r) => {
        const [p, x, q] = [r.int(2, 5), r.int(5, 20), r.int(1, 20)];
        const c = p * x + q;
        if (c >= 90) reject();
        return { prompt: `STA = ${p}x + ${q}, TBA = ${c}°?`, answer: `x = ${x}` };
      },
    },
    {
      prompt: "STA = 50°: angle RTA (other side)?",
      changed: "Other side.",
      answer: "130°",
      vary: (r) => {
        const s = r.int(20, 85);
        return { prompt: `STA = ${s}°: angle RTA (other side)?`, answer: `${180 - s}°` };
      },
    },
    { prompt: "TA a diameter: STA?", changed: "Diameter.", answer: "90°" },
  ],
  unknown: [
    {
      prompt: "The angle between tangent and chord equals…",
      answer: "The angle in the alternate segment",
    },
    {
      prompt: "Is angle TCA always equal to STA?",
      answer: "No: only if C is in the alternate segment",
    },
    {
      prompt: "STA = x, TBA = 2x − 30. x?",
      answer: "30",
      vary: (r) => {
        const [k, x] = [r.int(2, 4), 5 * r.int(4, 16)];
        const q = (k - 1) * x;
        if (x >= 90) reject();
        return { prompt: `STA = x, TBA = ${k}x − ${q}. x?`, answer: `${x}` };
      },
    },
    { prompt: "Name the reason.", answer: "The alternate segment theorem" },
  ],
  contexts: [
    {
      problem:
        "A wheel touches the road at T. A spoke-chord TA makes 40° with the road. From B on the far rim?",
      steps: [
        { step: "Alternate segment", result: "equal" },
        { step: "So", result: "40°" },
      ],
      answer: "40°",
    },
    {
      problem:
        "A tangent path and a chord path meet at 72°. From a seat across the chord, the angle?",
      steps: [
        { step: "Alternate segment", result: "equal" },
        { step: "So", result: "72°" },
      ],
      answer: "72°",
    },
  ],
  exit: [
    { prompt: "STA = 47°. TBA?", answer: "47°" },
    { prompt: "TBA = 36°. STA?", answer: "36°" },
    {
      prompt: "A road touches a roundabout; a path makes 65° with it. From the far edge?",
      answer: "65°",
    },
  ],
};

const vectorProof: TeachPlan = {
  lesson: "gh-circles/vector-proof",
  preflight: [
    {
      prompt:
        "$\\overrightarrow{AB}$ from $\\overrightarrow{OA} = \\mathbf{a}$, $\\overrightarrow{OB} = \\mathbf{b}$?",
      answer: `${B} − ${A}`,
      reteach: "A to O is −a, then O to B is +b.",
    },
    {
      prompt: "$\\overrightarrow{OM}$, M the midpoint of OB?",
      answer: `½${B}`,
      reteach: "Halfway along b, the same direction.",
    },
    {
      prompt: `Is 2${A} parallel to ${A}?`,
      answer: "Yes",
      reteach: "A multiple points the same way.",
    },
  ],
  problem: {
    title: "The tent frame",
    context: "A tent's end is a triangle OAB. A bar joins M and N, the middles of OB and AB.",
    find: "Whether the bar is parallel to the ground, OA.",
    picture: triangleVectors,
    steps: [
      { step: "Route M to B to N", result: `½${B} + ½(${A} − ${B})` },
      { step: "Simplify", result: `½${A}` },
      { step: "A multiple of a", result: "MN ∥ OA" },
    ],
    answer: "Yes: $\\overrightarrow{MN} = \\frac12\\mathbf{a}$",
  },
  nonExample: {
    text: `${A} + ${B} and 2${A} + ${B}`,
    why: "Not a multiple of each other: not parallel.",
  },
  hinge: {
    prompt: "$\\overrightarrow{BN}$, N the midpoint of AB, is…",
    options: [
      { text: `½(${B} − ${A})`, means: "B to N goes towards A." },
      { text: `½(${A} − ${B})`, correct: true, means: "Half of BA." },
      { text: `½${A}`, means: "That's MN." },
    ],
  },
  faded: [
    {
      problem: `Is 4${A} + 2${B} parallel to 2${A} + ${B}?`,
      steps: [
        { step: "Factor", result: `2(2${A} + ${B})` },
        { step: "Multiple", result: "parallel" },
      ],
      answer: "Yes",
    },
    {
      problem: "Collinear means…",
      steps: [
        { step: "Parallel", result: "and" },
        { step: "A shared point", result: "on one straight line" },
      ],
      answer: "On one straight line",
    },
    {
      problem:
        "$\\overrightarrow{PQ} = \\mathbf{a} + \\mathbf{b}$, $\\overrightarrow{QR} = 2\\mathbf{a} + 2\\mathbf{b}$. P, Q, R?",
      steps: [
        { step: "QR = 2 PQ", result: "parallel" },
        { step: "Shared point", result: "Q" },
        { step: "So", result: "collinear" },
      ],
      answer: "Collinear",
    },
  ],
  youDo: {
    problem: `OAB: X divides AB so AX : XB = 1 : 2. Find $\\overrightarrow{OX}$.`,
    steps: [
      { step: "Route O to A to X", result: `${A} + ⅓(${B} − ${A})` },
      { step: "Simplify", result: `⅔${A} + ⅓${B}` },
    ],
    answer: `⅔${A} + ⅓${B}`,
  },
  change: [
    {
      prompt: "PQ = a + b, QR = 2a + 2b?",
      answer: "Collinear",
      vary: (r) => {
        const [p, q, k] = [r.int(1, 3), r.int(1, 3), r.int(2, 4)];
        const v = (x: number, y: number) => poly([x, "a"], [y, "b"]).replace(/ - /g, " − ");
        return { prompt: `PQ = ${v(p, q)}, QR = ${v(k * p, k * q)}?`, answer: "Collinear" };
      },
    },
    {
      prompt: "PQ = a + b, RS = 2a + 2b?",
      changed: "No shared point.",
      answer: "Parallel only",
      vary: (r) => {
        const [p, q, k] = [r.int(1, 3), r.int(1, 3), r.int(2, 4)];
        const v = (x: number, y: number) => poly([x, "a"], [y, "b"]).replace(/ - /g, " − ");
        return { prompt: `PQ = ${v(p, q)}, RS = ${v(k * p, k * q)}?`, answer: "Parallel only" };
      },
    },
    {
      prompt: "PQ = a + b, QR = 2a + b?",
      changed: "Not a multiple.",
      answer: "Not parallel",
      vary: (r) => {
        const [p, q, s, t] = [r.int(1, 3), r.int(1, 3), r.int(1, 4), r.int(1, 4)];
        if (p * t === q * s) reject();
        const v = (x: number, y: number) => poly([x, "a"], [y, "b"]).replace(/ - /g, " − ");
        return { prompt: `PQ = ${v(p, q)}, QR = ${v(s, t)}?`, answer: "Not parallel" };
      },
    },
    {
      prompt: "PQ = a − b, QR = 3b − 3a?",
      changed: "Negative multiple.",
      answer: "Collinear",
      vary: (r) => {
        const [p, q, k] = [r.int(1, 3), r.int(1, 3), r.int(2, 4)];
        const v = (x: number, y: number) => poly([x, "a"], [y, "b"]).replace(/ - /g, " − ");
        const w = poly([k * q, "b"], [-k * p, "a"]).replace(/ - /g, " − ");
        return { prompt: `PQ = ${v(p, -q)}, QR = ${w}?`, answer: "Collinear" };
      },
    },
    {
      prompt: "PQ = 2a, QR = 3a?",
      changed: "Along a.",
      answer: "Collinear",
      vary: (r) => {
        const [p, q] = draw(r, range(1, 6), 2);
        const [u, s] = [r.pick(["a", "b"]), r.pick([1, -1])];
        return {
          prompt: `PQ = ${p === 1 ? "" : p}${u}, QR = ${s < 0 ? "−" : ""}${q === 1 ? "" : q}${u}?`,
          answer: "Collinear",
        };
      },
    },
  ],
  unknown: [
    { prompt: "AB = b − a; midpoint M of AB from A?", answer: `½(${B} − ${A})` },
    { prompt: "OM to that midpoint?", answer: `½(${A} + ${B})` },
    {
      prompt: "k(a + 2b) = 3a + 6b. k?",
      answer: "3",
      vary: (r) => {
        const [p, q, k] = [r.int(1, 3), r.int(1, 4), r.int(2, 6)];
        const v = (x: number, y: number) => poly([x, "a"], [y, "b"]).replace(/ - /g, " − ");
        return { prompt: `k(${v(p, q)}) = ${v(k * p, k * q)}. k?`, answer: `${k}` };
      },
    },
    { prompt: "What does a vector proof end with?", answer: "A sentence: so they're parallel" },
  ],
  contexts: [
    {
      problem: "A kite frame OAB: P, Q are midpoints of OA and OB. Show PQ ∥ AB.",
      steps: [
        { step: "PQ", result: `½${B} − ½${A}` },
        { step: "= ½ AB", result: "parallel" },
      ],
      answer: "$\\overrightarrow{PQ} = \\frac12\\overrightarrow{AB}$",
    },
    {
      problem:
        "Three lamp posts: $\\overrightarrow{PQ} = 2\\mathbf{a}$, $\\overrightarrow{PR} = 5\\mathbf{a}$. In a line?",
      steps: [
        { step: "Multiples of a", result: "parallel" },
        { step: "Shared P", result: "collinear" },
      ],
      answer: "Yes",
    },
  ],
  exit: [
    { prompt: `4${A} + 2${B} is parallel to…`, answer: `2${A} + ${B}` },
    { prompt: "Collinear means…", answer: "On one straight line" },
    { prompt: "OAB: M, N midpoints of OA, OB. $\\overrightarrow{MN}$?", answer: `½${B} − ½${A}` },
  ],
};

export const ghCirclesPlans: TeachPlan[] = [
  circleEquation,
  tangent,
  centreAngle,
  semicircleAngle,
  sameSegment,
  cyclicQuad,
  tangents,
  alternateSegment,
  vectorProof,
];
