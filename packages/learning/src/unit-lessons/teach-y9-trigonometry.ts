// Teacher plans for Year 9, Pythagoras and trigonometry: the longest side, a shorter side, and
// sine, cosine and tangent, then back to an angle. Each triangle is drawn as the pupil lessons
// draw them: the right angle at the bottom right, the angle θ at the bottom left.
// See teach-plan.ts for the stages.
import type { TeachPlan } from "./teach-plan.ts";
import { tn, ln, round, fixed, range, reject, draw, an, An } from "./vary.ts";
import type { ShapePic } from "./types.ts";

type Label = string | null;

/**
 * A right-angled triangle: base along the bottom, height up the right, hypotenuse back down to the
 * left, with the angle at the bottom left. Drawn `deg` steep, or 37° if not given.
 */
function rt(base: Label, height: Label, hyp: Label, angle: Label = null, deg = 37): ShapePic {
  const h = 6 * Math.tan((deg * Math.PI) / 180);
  return {
    kind: "shape",
    points: [
      { x: 0, y: 0 },
      { x: 6, y: 0 },
      { x: 6, y: h },
    ],
    sides: [base, height, hyp],
    angles: [angle, null, null],
    square: [1],
  };
}

const longestSide: TeachPlan = {
  lesson: "y9-trigonometry/longest-side",
  preflight: [
    {
      prompt: "What is $7^2$?",
      answer: "49",
      reteach: "7 squared is $7 \\times 7$, not $7 \\times 2$.",
    },
    {
      prompt: "What is $\\sqrt{144}$?",
      answer: "12",
      reteach: "Which number times itself is 144? $12 \\times 12$.",
    },
    {
      prompt: "Which side is the hypotenuse?",
      answer: "The longest, opposite the right angle",
      reteach: "It faces the square corner.",
    },
  ],
  problem: {
    title: "Cutting the corner",
    context:
      "A field is 40 m by 30 m. Ali walks straight across, corner to corner, not round the edge.",
    picture: rt("40 m", "30 m", "?"),
    find: "How much shorter his walk is.",
    steps: [
      { step: "Square the two shorter sides", result: "1600 and 900" },
      { step: "Add them: that's c²", result: "2500" },
      { step: "Square root to find c", result: "50 m" },
      { step: "Compare with 40 + 30", result: "$70 - 50 = 20$" },
    ],
    answer: "20 m shorter",
  },
  nonExample: {
    text: "A triangle with angles 50°, 60° and 70°.",
    why: "No right angle: Pythagoras only works in right-angled triangles.",
  },
  hinge: {
    prompt: "The shorter sides are 6 cm and 8 cm. The hypotenuse is…",
    picture: rt("8 cm", "6 cm", "c"),
    options: [
      { text: "5.3 cm", means: "Doubled instead of squaring." },
      { text: "14 cm", means: "Added the sides." },
      { text: "10 cm", correct: true, means: "$\\sqrt{36 + 64}$." },
    ],
  },
  faded: [
    {
      problem: "Shorter sides 5 cm and 12 cm. Find c.",
      picture: rt("12 cm", "5 cm", "c"),
      steps: [
        { step: "Square and add", result: "$25 + 144 = 169$" },
        { step: "Square root", result: "13 cm" },
      ],
      answer: "13 cm",
    },
    {
      problem: "Shorter sides 9 cm and 12 cm. Find c.",
      picture: rt("12 cm", "9 cm", "c"),
      steps: [
        { step: "Square and add", result: "$81 + 144 = 225$" },
        { step: "Square root", result: "15 cm" },
      ],
      answer: "15 cm",
    },
    {
      problem: "Shorter sides 4 cm and 7 cm. Find c, to 1 d.p.",
      picture: rt("7 cm", "4 cm", "c"),
      steps: [
        { step: "Square", result: "16 and 49" },
        { step: "Add", result: "65" },
        { step: "Square root", result: "8.1 cm" },
      ],
      answer: "8.1 cm",
    },
  ],
  youDo: {
    problem: "Shorter sides 3 cm and 10 cm. Find c, to 1 d.p.",
    picture: rt("10 cm", "3 cm", "c"),
    steps: [
      { step: "Square the two shorter sides", result: "9 and 100" },
      { step: "Add them: that's c²", result: "109" },
      { step: "Square root to find c", result: "10.4 cm" },
    ],
    answer: "10.4 cm",
  },
  change: [
    {
      prompt: "Shorter sides 3 and 4. c?",
      answer: "5",
      vary: (r) => {
        const [a, b, c] = r.pick([
          [3, 4, 5],
          [5, 12, 13],
          [8, 15, 17],
          [7, 24, 25],
        ] as const);
        const k = r.int(1, 4);
        return { prompt: `Shorter sides ${a * k} and ${b * k}. c?`, answer: `${c * k}` };
      },
    },
    {
      prompt: "Shorter sides 6 and 8?",
      changed: "Doubled.",
      answer: "10",
      vary: (r) => {
        const [a, b, c] = r.pick([
          [3, 4, 5],
          [5, 12, 13],
          [8, 15, 17],
          [7, 24, 25],
        ] as const);
        const k = r.int(1, 4);
        return { prompt: `Shorter sides ${a * k} and ${b * k}?`, answer: `${c * k}` };
      },
    },
    {
      prompt: "Shorter sides 1.5 and 2?",
      changed: "Halved.",
      answer: "2.5",
      vary: (r) => {
        const [a, b, c] = r.pick([
          [3, 4, 5],
          [5, 12, 13],
          [8, 15, 17],
        ] as const);
        const k = r.pick([0.5, 1.5, 2.5, 0.1, 0.2]);
        return { prompt: `Shorter sides ${tn(a * k)} and ${tn(b * k)}?`, answer: tn(c * k) };
      },
    },
    {
      prompt: "Shorter sides 5 and 5?",
      changed: "Equal sides.",
      answer: "7.1",
      vary: (r) => {
        const a = r.int(2, 15);
        return { prompt: `Shorter sides ${a} and ${a}?`, answer: tn(round(a * Math.SQRT2, 1)) };
      },
    },
    {
      prompt: "Shorter sides 8 and 15?",
      changed: "A new triple.",
      answer: "17",
      vary: (r) => {
        const [a, b, c] = r.pick([
          [3, 4, 5],
          [5, 12, 13],
          [8, 15, 17],
          [7, 24, 25],
          [20, 21, 29],
          [9, 40, 41],
        ] as const);
        const k = r.int(1, 3);
        return { prompt: `Shorter sides ${a * k} and ${b * k}?`, answer: `${c * k}` };
      },
    },
  ],
  unknown: [
    {
      prompt: "Is a 7, 24, 25 triangle right-angled?",
      answer: "Yes: $49 + 576 = 625$",
      vary: (r) => {
        const [a, b, c] = r.pick([
          [3, 4, 5],
          [5, 12, 13],
          [8, 15, 17],
          [7, 24, 25],
          [20, 21, 29],
        ] as const);
        const k = r.int(1, 3);
        const [x, y, z] = [a * k, b * k, c * k];
        return {
          prompt: `Is ${an(x)} ${x}, ${y}, ${z} triangle right-angled?`,
          answer: `Yes: $${ln(x * x)} + ${ln(y * y)} = ${ln(z * z)}$`,
        };
      },
    },
    {
      prompt: "Is a 5, 6, 8 triangle right-angled?",
      answer: "No: $25 + 36 \\ne 64$",
      vary: (r) => {
        const [a, b] = draw(r, range(3, 12), 2, (x, y) => x < y);
        const c = r.int(b + 1, a + b - 1);
        if (a * a + b * b === c * c) reject();
        return {
          prompt: `Is ${an(a)} ${a}, ${b}, ${c} triangle right-angled?`,
          answer: `No: $${a * a} + ${b * b} \\ne ${c * c}$`,
        };
      },
    },
    {
      prompt: "The diagonal of a 1 m square?",
      answer: "1.41 m",
      vary: (r) => {
        const s = r.int(1, 9);
        return {
          prompt: `The diagonal of ${an(s)} ${s} m square?`,
          answer: `${tn(round(s * Math.SQRT2, 2))} m`,
        };
      },
    },
    {
      prompt: "c² is 50. About how long is c?",
      answer: "7.1",
      vary: (r) => {
        const n = r.int(10, 150);
        if (Number.isInteger(Math.sqrt(n))) reject();
        return { prompt: `c² is ${n}. About how long is c?`, answer: tn(round(Math.sqrt(n), 1)) };
      },
    },
  ],
  contexts: [
    {
      problem: "A TV screen is 80 cm wide and 45 cm tall. Its diagonal, to the nearest cm?",
      steps: [
        { step: "Square and add", result: "$6400 + 2025 = 8425$" },
        { step: "Square root", result: "91.8" },
      ],
      answer: "92 cm",
    },
    {
      problem: "A boat sails 6 km east and 8 km north. How far is it from the start?",
      steps: [
        { step: "Square and add", result: "$36 + 64 = 100$" },
        { step: "Square root", result: "10 km" },
      ],
      answer: "10 km",
    },
  ],
  exit: [
    { prompt: "Shorter sides 6 cm and 8 cm. The hypotenuse?", answer: "10 cm" },
    { prompt: "Is a 9, 12, 15 triangle right-angled?", answer: "Yes" },
    { prompt: "A park is 60 m by 80 m. How long is the path corner to corner?", answer: "100 m" },
  ],
};

const shorterSide: TeachPlan = {
  lesson: "y9-trigonometry/shorter-side",
  preflight: [
    {
      prompt: "Sides 3 cm and 4 cm. The hypotenuse?",
      answer: "5 cm",
      reteach: "$9 + 16 = 25$, and $\\sqrt{25} = 5$.",
    },
    {
      prompt: "What is $13^2 - 5^2$?",
      answer: "144",
      reteach: "Square each: 169 and 25. Take away: 144.",
    },
    {
      prompt: "Which is longer: the hypotenuse or another side?",
      answer: "The hypotenuse",
      reteach: "It's always the longest side.",
    },
  ],
  problem: {
    title: "Will the ladder reach?",
    context: "A 5 m ladder leans on a wall, with its foot 1.4 m out. The window ledge is 4.5 m up.",
    picture: rt("1.4 m", "?", "5 m", null, 74),
    find: "Whether the ladder reaches it.",
    steps: [
      { step: "Square the hypotenuse and the side you know", result: "25 and 1.96" },
      { step: "Take them away: that's a²", result: "23.04" },
      { step: "Square root to find a", result: "4.8 m" },
    ],
    answer: "Yes: it reaches 4.8 m, above the 4.5 m ledge",
  },
  nonExample: {
    text: "Both shorter sides are known.",
    why: "Then you're finding the hypotenuse: add the squares, don't take away.",
  },
  hinge: {
    prompt: "Hypotenuse 15 cm, one side 9 cm. The other side is…",
    picture: rt("9 cm", "a", "15 cm", null, 53),
    options: [
      { text: "17.5 cm", means: "Added: longer than the hypotenuse." },
      { text: "6 cm", means: "Took away the sides, not their squares." },
      { text: "12 cm", correct: true, means: "$\\sqrt{225 - 81}$." },
    ],
  },
  faded: [
    {
      problem: "Hypotenuse 13 cm, one side 5 cm. Find a.",
      steps: [
        { step: "Square and take away", result: "$169 - 25 = 144$" },
        { step: "Square root", result: "12 cm" },
      ],
      answer: "12 cm",
    },
    {
      problem: "Hypotenuse 25 cm, one side 7 cm. Find a.",
      steps: [
        { step: "Square and take away", result: "$625 - 49 = 576$" },
        { step: "Square root", result: "24 cm" },
      ],
      answer: "24 cm",
    },
    {
      problem: "Hypotenuse 12 cm, one side 5 cm. Find a, to 1 d.p.",
      steps: [
        { step: "Square", result: "144 and 25" },
        { step: "Take away", result: "119" },
        { step: "Square root", result: "10.9 cm" },
      ],
      answer: "10.9 cm",
    },
  ],
  youDo: {
    problem: "Hypotenuse 10 cm, one side 6 cm. Find a.",
    picture: rt("6 cm", "a", "10 cm", null, 53),
    steps: [
      { step: "Square the hypotenuse and the side you know", result: "100 and 36" },
      { step: "Take them away: that's a²", result: "64" },
      { step: "Square root to find a", result: "8 cm" },
    ],
    answer: "8 cm",
  },
  change: [
    {
      prompt: "Hypotenuse 13, side 5. a?",
      answer: "12",
      vary: (r) => {
        const [a, b, c] = r.pick([
          [3, 4, 5],
          [5, 12, 13],
          [8, 15, 17],
          [7, 24, 25],
        ] as const);
        const k = r.int(1, 3);
        return { prompt: `Hypotenuse ${c * k}, side ${a * k}. a?`, answer: `${b * k}` };
      },
    },
    {
      prompt: "Hypotenuse 13, side 12?",
      changed: "The other side given.",
      answer: "5",
      vary: (r) => {
        const [a, b, c] = r.pick([
          [3, 4, 5],
          [5, 12, 13],
          [8, 15, 17],
          [7, 24, 25],
        ] as const);
        const k = r.int(1, 3);
        return { prompt: `Hypotenuse ${c * k}, side ${b * k}?`, answer: `${a * k}` };
      },
    },
    {
      prompt: "Hypotenuse 10, side 6?",
      changed: "Smaller.",
      answer: "8",
      vary: (r) => {
        const [a, b, c] = r.pick([
          [3, 4, 5],
          [5, 12, 13],
          [8, 15, 17],
        ] as const);
        const k = r.int(1, 4);
        const [s, t] = r.bool() ? [a, b] : [b, a];
        return { prompt: `Hypotenuse ${c * k}, side ${s * k}?`, answer: `${t * k}` };
      },
    },
    {
      prompt: "Hypotenuse 10, side 5.5?",
      changed: "A decimal.",
      answer: "8.4",
      vary: (r) => {
        const h = r.int(5, 15);
        const s = r.int(2, h - 1) + 0.5;
        return {
          prompt: `Hypotenuse ${h}, side ${tn(s)}?`,
          answer: tn(round(Math.sqrt(h * h - s * s), 1)),
        };
      },
    },
    {
      prompt: "Sides 5 and 12: the hypotenuse?",
      changed: "Back to the longest.",
      answer: "13",
      vary: (r) => {
        const [a, b, c] = r.pick([
          [3, 4, 5],
          [5, 12, 13],
          [8, 15, 17],
          [7, 24, 25],
        ] as const);
        const k = r.int(1, 3);
        return { prompt: `Sides ${a * k} and ${b * k}: the hypotenuse?`, answer: `${c * k}` };
      },
    },
  ],
  unknown: [
    {
      prompt: "The hypotenuse is 10 cm. Could another side be 12 cm?",
      answer: "No: it must be shorter",
      vary: (r) => {
        const h = r.int(4, 20);
        const s = r.int(h + 1, h + 6);
        return {
          prompt: `The hypotenuse is ${h} cm. Could another side be ${s} cm?`,
          answer: "No: it must be shorter",
        };
      },
    },
    {
      prompt: "A 4 m ladder reaches 3.5 m up. How far out is its foot, to 1 d.p.?",
      answer: "1.9 m",
      vary: (r) => {
        const n = r.int(3, 8);
        const up = r.pick(range(2 * n - 4, 2 * n - 1).map((k) => k / 2));
        return {
          prompt: `${An(n)} ${n} m ladder reaches ${tn(up)} m up. How far out is its foot, to 1 d.p.?`,
          answer: `${fixed(Math.sqrt(n * n - up * up), 1)} m`,
        };
      },
    },
    {
      prompt: "Sides 8, 15 and the hypotenuse x. Find x.",
      answer: "17",
      vary: (r) => {
        const [a, b, c] = r.pick([
          [3, 4, 5],
          [5, 12, 13],
          [8, 15, 17],
          [7, 24, 25],
        ] as const);
        const k = r.int(1, 3);
        return {
          prompt: `Sides ${a * k}, ${b * k} and the hypotenuse x. Find x.`,
          answer: `${c * k}`,
        };
      },
    },
    {
      prompt: "The diagonal of a square is 10 cm. Its side, to 1 d.p.?",
      answer: "7.1 cm",
      vary: (r) => {
        const d = r.int(3, 20);
        return {
          prompt: `The diagonal of a square is ${d} cm. Its side, to 1 d.p.?`,
          answer: `${fixed(d / Math.SQRT2, 1)} cm`,
        };
      },
    },
  ],
  contexts: [
    {
      problem: "A 6 m ramp reaches 5 m along the ground. How high does it rise, to 1 d.p.?",
      steps: [
        { step: "Square and take away", result: "$36 - 25 = 11$" },
        { step: "Square root", result: "3.3 m" },
      ],
      answer: "3.3 m",
    },
    {
      problem: "A TV's diagonal is 100 cm and its width 80 cm. How tall is it?",
      steps: [
        { step: "Square and take away", result: "$10\\,000 - 6400 = 3600$" },
        { step: "Square root", result: "60 cm" },
      ],
      answer: "60 cm",
    },
  ],
  exit: [
    { prompt: "Hypotenuse 26 cm, one side 10 cm. The other?", answer: "24 cm" },
    {
      prompt: "The hypotenuse is 10 cm. Which could be another side: 6 cm or 11 cm?",
      answer: "6 cm",
    },
    { prompt: "A 13 m ladder reaches 12 m up a wall. How far out is the foot?", answer: "5 m" },
  ],
};

const sine: TeachPlan = {
  lesson: "y9-trigonometry/sine",
  preflight: [
    {
      prompt: "Which side is the hypotenuse?",
      answer: "The longest, opposite the right angle",
      reteach: "It faces the square corner.",
    },
    {
      prompt: "Which side is opposite θ?",
      answer: "The one not touching θ",
      reteach: "Opposite means across from the angle.",
    },
    {
      prompt: "Round 19.284 to 1 decimal place.",
      answer: "19.3",
      reteach: "The next digit, 8, is 5 or more: round up.",
    },
  ],
  problem: {
    title: "How high is the kite?",
    context: "A kite's string is 30 m long. It makes 40° with the ground.",
    picture: rt(null, "?", "30 m", "40°", 40),
    find: "How high the kite is.",
    steps: [
      { step: "Label the sides from θ", result: "H = 30, O = ?" },
      { step: "Sine uses O and H", result: "$\\sin 40° = \\frac{O}{30}$" },
      { step: "O missing: $O = H \\times \\sin\\theta$", result: "$30 \\sin 40° = 19.28…$" },
      { step: "Round at the end", result: "19.3 m" },
    ],
    answer: "19.3 m",
  },
  nonExample: {
    text: "The side next to θ and the hypotenuse.",
    why: "That's adjacent and hypotenuse: cos, not sin.",
  },
  hinge: {
    prompt: "Hypotenuse 8 cm, angle 40°. The opposite side is…",
    picture: rt(null, "x", "8 cm", "40°", 40),
    options: [
      { text: "0.08 cm", means: "Divided sin 40° by 8." },
      { text: "12.4 cm", means: "Divided 8 by sin 40°." },
      { text: "5.1 cm", correct: true, means: "$8 \\sin 40°$." },
    ],
  },
  faded: [
    {
      problem: "Hypotenuse 10 cm, angle 30°. Find the opposite, x.",
      picture: rt(null, "x", "10 cm", "30°", 30),
      steps: [
        { step: "The ratio", result: "$\\sin 30° = \\frac{x}{10}$" },
        { step: "Solve", result: "$x = 5$ cm" },
      ],
      answer: "5 cm",
    },
    {
      problem: "Hypotenuse 20 cm, angle 50°. Find x, to 1 d.p.",
      picture: rt(null, "x", "20 cm", "50°", 50),
      steps: [
        { step: "The ratio", result: "$x = 20 \\sin 50°$" },
        { step: "Work it out", result: "15.3 cm" },
      ],
      answer: "15.3 cm",
    },
    {
      problem: "Opposite 5 cm, angle 30°. Find the hypotenuse, H.",
      picture: rt(null, "5 cm", "H", "30°", 30),
      steps: [
        { step: "Label", result: "O = 5, H missing" },
        { step: "H missing: $H = O \\div \\sin\\theta$", result: "$5 \\div \\sin 30°$" },
        { step: "Work it out", result: "10 cm" },
      ],
      answer: "10 cm",
    },
  ],
  youDo: {
    problem: "Hypotenuse 12 cm, angle 35°. Find the opposite, to 1 d.p.",
    picture: rt(null, "x", "12 cm", "35°", 35),
    steps: [
      { step: "Label the sides from θ", result: "H = 12, O = x" },
      { step: "Sine uses O and H", result: "$\\sin 35° = \\frac{x}{12}$" },
      { step: "O missing: $O = H \\times \\sin\\theta$", result: "$12 \\sin 35° = 6.9$ cm" },
    ],
    answer: "6.9 cm",
  },
  change: [
    {
      prompt: "H 10, angle 30°. O?",
      answer: "5",
      vary: (r) => {
        const [h, t] = [r.int(4, 30), 5 * r.int(2, 16)];
        return {
          prompt: `H ${h}, angle ${t}°. O?`,
          answer: tn(round(h * Math.sin((t * Math.PI) / 180), 1)),
        };
      },
    },
    {
      prompt: "H 20, angle 30°?",
      changed: "Double H.",
      answer: "10",
      vary: (r) => {
        const [h, t] = [r.int(4, 30), 5 * r.int(2, 16)];
        return {
          prompt: `H ${h}, angle ${t}°?`,
          answer: tn(round(h * Math.sin((t * Math.PI) / 180), 1)),
        };
      },
    },
    {
      prompt: "H 20, angle 50°?",
      changed: "A steeper angle.",
      answer: "15.3",
      vary: (r) => {
        const [h, t] = [r.int(4, 30), 5 * r.int(2, 16)];
        return {
          prompt: `H ${h}, angle ${t}°?`,
          answer: tn(round(h * Math.sin((t * Math.PI) / 180), 1)),
        };
      },
    },
    {
      prompt: "O 5, angle 30°. H?",
      changed: "H is missing.",
      answer: "10",
      vary: (r) => {
        const [o, t] = [r.int(2, 20), 5 * r.int(2, 16)];
        return {
          prompt: `O ${o}, angle ${t}°. H?`,
          answer: tn(round(o / Math.sin((t * Math.PI) / 180), 1)),
        };
      },
    },
    {
      prompt: "O 10, angle 40°. H?",
      changed: "Another angle.",
      answer: "15.6",
      vary: (r) => {
        const [o, t] = [r.int(2, 20), 5 * r.int(2, 16)];
        return {
          prompt: `O ${o}, angle ${t}°. H?`,
          answer: tn(round(o / Math.sin((t * Math.PI) / 180), 1)),
        };
      },
    },
  ],
  unknown: [
    {
      prompt: "Opposite 6 cm, hypotenuse 12 cm. Find sin θ.",
      answer: "0.5",
      vary: (r) => {
        const h = r.pick([2, 4, 5, 8, 10, 20]);
        const o = r.int(1, h - 1);
        return { prompt: `Opposite ${o} cm, hypotenuse ${h} cm. Find sin θ.`, answer: tn(o / h) };
      },
    },
    {
      prompt: "sin θ = 0.5. What is θ?",
      answer: "30°",
      vary: (r) => {
        const s = r.int(1, 9) / 10;
        return {
          prompt: `sin θ = ${tn(s)}. What is θ?`,
          answer: `${tn(round((Math.asin(s) * 180) / Math.PI, 1))}°`,
        };
      },
    },
    {
      prompt: "Why must sin θ be less than 1 in a right-angled triangle?",
      answer: "O is shorter than H",
    },
    {
      prompt: "A 5 m ladder at 70° to the ground. How high up the wall, to 1 d.p.?",
      answer: "4.7 m",
      vary: (r) => {
        const [n, t] = [r.int(3, 10), 5 * r.int(11, 16)];
        return {
          prompt: `${An(n)} ${n} m ladder at ${t}° to the ground. How high up the wall, to 1 d.p.?`,
          answer: `${fixed(n * Math.sin((t * Math.PI) / 180), 1)} m`,
        };
      },
    },
  ],
  contexts: [
    {
      problem: "A slide is 4 m long and slopes at 35°. How high is the top, to 1 d.p.?",
      steps: [
        { step: "The ratio", result: "$4 \\sin 35°$" },
        { step: "Work it out", result: "2.3 m" },
      ],
      answer: "2.3 m",
    },
    {
      problem: "A plane climbs 2 km along its path at 15°. How high does it rise, to 2 d.p.?",
      steps: [
        { step: "The ratio", result: "$2 \\sin 15°$" },
        { step: "Work it out", result: "0.52 km" },
      ],
      answer: "0.52 km",
    },
  ],
  exit: [
    { prompt: "Hypotenuse 10 cm, angle 30°. The opposite side?", answer: "5 cm" },
    { prompt: "Opposite 4 cm, angle 30°. The hypotenuse?", answer: "8 cm" },
    { prompt: "A 6 m ladder at 75° to the ground. How high up, to 1 d.p.?", answer: "5.8 m" },
  ],
};

const cosine: TeachPlan = {
  lesson: "y9-trigonometry/cosine",
  preflight: [
    {
      prompt: "x touches the angle and isn't the hypotenuse. It's the…",
      answer: "Adjacent",
      reteach: "Adjacent means next to the angle.",
    },
    { prompt: "Work out $8 \\sin 30°$.", answer: "4", reteach: "sin 30° is 0.5; half of 8." },
    {
      prompt: "sin uses which two sides?",
      answer: "O and H",
      reteach: "SOH: sine is opposite over hypotenuse.",
    },
  ],
  problem: {
    title: "Will the ramp fit?",
    context: "A 6 m ramp slopes at 10°. The space for it is 5.8 m long.",
    picture: rt("?", null, "6 m", "10°", 10),
    find: "Whether it fits.",
    steps: [
      { step: "Label the sides from θ", result: "H = 6, A = ?" },
      { step: "A and H: use cos", result: "$\\cos 10° = \\frac{A}{6}$" },
      { step: "$A = H \\times \\cos\\theta$, round at the end", result: "$6 \\cos 10° = 5.9$ m" },
    ],
    answer: "No: it needs 5.9 m, more than 5.8 m",
  },
  nonExample: {
    text: "The side across from θ and the hypotenuse.",
    why: "That's opposite and hypotenuse: sin.",
  },
  hinge: {
    prompt: "Hypotenuse 12 cm, angle 40°. The adjacent is…",
    picture: rt("x", null, "12 cm", "40°", 40),
    options: [
      { text: "7.7 cm", means: "Used sin." },
      { text: "9.2 cm", correct: true, means: "$12 \\cos 40°$." },
      { text: "15.7 cm", means: "Divided by cos." },
    ],
  },
  faded: [
    {
      problem: "Hypotenuse 8 cm, angle 50°. Find the adjacent, x.",
      picture: rt("x", null, "8 cm", "50°", 50),
      steps: [
        { step: "The ratio", result: "$x = 8 \\cos 50°$" },
        { step: "Work it out", result: "5.1 cm" },
      ],
      answer: "5.1 cm",
    },
    {
      problem: "Hypotenuse 20 cm, angle 60°. Find x.",
      picture: rt("x", null, "20 cm", "60°", 60),
      steps: [
        { step: "The ratio", result: "$x = 20 \\cos 60°$" },
        { step: "Work it out", result: "10 cm" },
      ],
      answer: "10 cm",
    },
    {
      problem: "Adjacent 7 cm, angle 45°. Find the hypotenuse, to 1 d.p.",
      picture: rt("7 cm", null, "H", "45°", 45),
      steps: [
        { step: "Label", result: "A = 7, H missing" },
        { step: "$H = A \\div \\cos\\theta$", result: "$7 \\div \\cos 45°$" },
        { step: "Work it out", result: "9.9 cm" },
      ],
      answer: "9.9 cm",
    },
  ],
  youDo: {
    problem: "Hypotenuse 15 cm, angle 25°. Find the adjacent, to 1 d.p.",
    picture: rt("x", null, "15 cm", "25°", 25),
    steps: [
      { step: "Label the sides from θ", result: "H = 15, A = x" },
      { step: "A and H: use cos", result: "$\\cos 25° = \\frac{x}{15}$" },
      { step: "$A = H \\times \\cos\\theta$", result: "$15 \\cos 25° = 13.6$ cm" },
    ],
    answer: "13.6 cm",
  },
  change: [
    {
      prompt: "H 12, angle 40°. A?",
      answer: "9.2",
      vary: (r) => {
        const [h, t] = [r.int(4, 30), 5 * r.int(2, 16)];
        return {
          prompt: `H ${h}, angle ${t}°. A?`,
          answer: tn(round(h * Math.cos((t * Math.PI) / 180), 1)),
        };
      },
    },
    {
      prompt: "H 12, angle 50°?",
      changed: "A steeper angle.",
      answer: "7.7",
      vary: (r) => {
        const [h, t] = [r.int(4, 30), 5 * r.int(2, 16)];
        return {
          prompt: `H ${h}, angle ${t}°?`,
          answer: tn(round(h * Math.cos((t * Math.PI) / 180), 1)),
        };
      },
    },
    {
      prompt: "H 12, angle 40°. O?",
      changed: "The other side.",
      answer: "7.7",
      vary: (r) => {
        const [h, t] = [r.int(4, 30), 5 * r.int(2, 16)];
        return {
          prompt: `H ${h}, angle ${t}°. O?`,
          answer: tn(round(h * Math.sin((t * Math.PI) / 180), 1)),
        };
      },
    },
    {
      prompt: "H 24, angle 40°. A?",
      changed: "Double H.",
      answer: "18.4",
      vary: (r) => {
        const [h, t] = [r.int(4, 30), 5 * r.int(2, 16)];
        return {
          prompt: `H ${h}, angle ${t}°. A?`,
          answer: tn(round(h * Math.cos((t * Math.PI) / 180), 1)),
        };
      },
    },
    {
      prompt: "A 9.2, angle 40°. H?",
      changed: "H missing.",
      answer: "12.0",
      vary: (r) => {
        const [a, t] = [r.int(20, 150) / 10, 5 * r.int(2, 16)];
        return {
          prompt: `A ${tn(a)}, angle ${t}°. H?`,
          answer: fixed(a / Math.cos((t * Math.PI) / 180), 1),
        };
      },
    },
  ],
  unknown: [
    {
      prompt: "Adjacent 5, hypotenuse 10. Find cos θ.",
      answer: "0.5",
      vary: (r) => {
        const h = r.pick([2, 4, 5, 8, 10, 20]);
        const a = r.int(1, h - 1);
        return { prompt: `Adjacent ${a}, hypotenuse ${h}. Find cos θ.`, answer: tn(a / h) };
      },
    },
    {
      prompt: "cos θ = 0.5. What is θ?",
      answer: "60°",
      vary: (r) => {
        const c = r.int(1, 9) / 10;
        return {
          prompt: `cos θ = ${tn(c)}. What is θ?`,
          answer: `${tn(round((Math.acos(c) * 180) / Math.PI, 1))}°`,
        };
      },
    },
    {
      prompt: "Which ratio uses A and H?",
      answer: "cos",
      vary: (r) => {
        const [pair, ratio] = r.pick([
          ["A and H", "cos"],
          ["O and H", "sin"],
          ["O and A", "tan"],
        ] as const);
        return { prompt: `Which ratio uses ${pair}?`, answer: ratio };
      },
    },
    {
      prompt: "As θ gets bigger, cos θ…",
      answer: "Gets smaller",
      vary: (r) => {
        const [f, answer] = r.pick([
          ["cos", "Gets smaller"],
          ["sin", "Gets bigger"],
          ["tan", "Gets bigger"],
        ] as const);
        return { prompt: `As θ gets bigger, ${f} θ…`, answer };
      },
    },
  ],
  contexts: [
    {
      problem: "A 4 m ladder leans at 70° to the ground. How far out is its foot, to 1 d.p.?",
      steps: [
        { step: "The ratio", result: "$4 \\cos 70°$" },
        { step: "Work it out", result: "1.4 m" },
      ],
      answer: "1.4 m",
    },
    {
      problem:
        "A zip wire is 50 m long at 12° to the ground. How far across does it go, to the nearest m?",
      steps: [
        { step: "The ratio", result: "$50 \\cos 12°$" },
        { step: "Work it out", result: "48.9" },
      ],
      answer: "49 m",
    },
  ],
  exit: [
    { prompt: "Hypotenuse 20 cm, angle 60°. The adjacent?", answer: "10 cm" },
    { prompt: "Adjacent 6 cm, angle 60°. The hypotenuse?", answer: "12 cm" },
    { prompt: "A 3 m ramp at 15°. How far along the ground, to 1 d.p.?", answer: "2.9 m" },
  ],
};

const tangent: TeachPlan = {
  lesson: "y9-trigonometry/tangent",
  preflight: [
    {
      prompt: "Which ratio uses the opposite and the hypotenuse?",
      answer: "sin",
      reteach: "SOH: sine is opposite over hypotenuse.",
    },
    { prompt: "Work out $6 \\cos 60°$.", answer: "3", reteach: "cos 60° is 0.5; half of 6." },
    {
      prompt: "Which ratio uses the adjacent and the hypotenuse?",
      answer: "cos",
      reteach: "CAH: cosine is adjacent over hypotenuse.",
    },
  ],
  problem: {
    title: "How tall is the tree?",
    context: "From 20 m away, the top of a tree is 35° up from the ground.",
    picture: rt("20 m", "?", null, "35°", 35),
    find: "How tall the tree is.",
    steps: [
      { step: "Label the sides from θ", result: "A = 20, O = ?" },
      { step: "O and A, no H: use tan", result: "$\\tan 35° = \\frac{O}{20}$" },
      { step: "$O = A \\times \\tan\\theta$, round at the end", result: "$20 \\tan 35° = 14.0$ m" },
    ],
    answer: "14.0 m",
  },
  nonExample: {
    text: "The hypotenuse is known.",
    why: "With H, use sin or cos. tan is for when H isn't involved.",
  },
  hinge: {
    prompt: "Adjacent 5 cm, angle 55°. The opposite is…",
    picture: rt("5 cm", "x", null, "55°", 55),
    options: [
      { text: "3.5 cm", means: "Wrote tan as adjacent over opposite." },
      { text: "7.1 cm", correct: true, means: "$5 \\tan 55°$." },
      { text: "4.1 cm", means: "Used sin." },
    ],
  },
  faded: [
    {
      problem: "Adjacent 6 cm, angle 40°. Find x, the opposite.",
      picture: rt("6 cm", "x", null, "40°", 40),
      steps: [
        { step: "The ratio", result: "$x = 6 \\tan 40°$" },
        { step: "Work it out", result: "5.0 cm" },
      ],
      answer: "5.0 cm",
    },
    {
      problem: "Adjacent 12 cm, angle 45°. Find x.",
      picture: rt("12 cm", "x", null, "45°", 45),
      steps: [
        { step: "The ratio", result: "$x = 12 \\tan 45°$" },
        { step: "Work it out", result: "12 cm" },
      ],
      answer: "12 cm",
    },
    {
      problem: "Opposite 10 cm, angle 60°. Find the adjacent, to 1 d.p.",
      picture: rt("A", "10 cm", null, "60°", 60),
      steps: [
        { step: "Label", result: "O = 10, A missing" },
        { step: "$A = O \\div \\tan\\theta$", result: "$10 \\div \\tan 60°$" },
        { step: "Work it out", result: "5.8 cm" },
      ],
      answer: "5.8 cm",
    },
  ],
  youDo: {
    problem: "Adjacent 8 cm, angle 30°. Find the opposite, to 1 d.p.",
    picture: rt("8 cm", "x", null, "30°", 30),
    steps: [
      { step: "Label the sides from θ", result: "A = 8, O = x" },
      { step: "O and A: use tan", result: "$\\tan 30° = \\frac{x}{8}$" },
      { step: "$O = A \\times \\tan\\theta$", result: "$8 \\tan 30° = 4.6$ cm" },
    ],
    answer: "4.6 cm",
  },
  change: [
    {
      prompt: "A 5, angle 55°. O?",
      answer: "7.1",
      vary: (r) => {
        const [a, t] = [r.int(2, 20), 5 * r.int(2, 16)];
        return {
          prompt: `A ${a}, angle ${t}°. O?`,
          answer: tn(round(a * Math.tan((t * Math.PI) / 180), 1)),
        };
      },
    },
    {
      prompt: "A 5, angle 35°?",
      changed: "A shallower angle.",
      answer: "3.5",
      vary: (r) => {
        const [a, t] = [r.int(2, 20), 5 * r.int(2, 16)];
        return {
          prompt: `A ${a}, angle ${t}°?`,
          answer: tn(round(a * Math.tan((t * Math.PI) / 180), 1)),
        };
      },
    },
    {
      prompt: "A 5, angle 45°?",
      changed: "45°.",
      answer: "5",
      vary: (r) => {
        const a = r.int(2, 30);
        return { prompt: `A ${a}, angle 45°?`, answer: `${a}` };
      },
    },
    {
      prompt: "A 10, angle 55°?",
      changed: "Double A.",
      answer: "14.3",
      vary: (r) => {
        const [a, t] = [r.int(2, 20), 5 * r.int(2, 16)];
        return {
          prompt: `A ${a}, angle ${t}°?`,
          answer: tn(round(a * Math.tan((t * Math.PI) / 180), 1)),
        };
      },
    },
    {
      prompt: "O 5, angle 55°. A?",
      changed: "A missing.",
      answer: "3.5",
      vary: (r) => {
        const [o, t] = [r.int(2, 20), 5 * r.int(2, 16)];
        return {
          prompt: `O ${o}, angle ${t}°. A?`,
          answer: tn(round(o / Math.tan((t * Math.PI) / 180), 1)),
        };
      },
    },
  ],
  unknown: [
    {
      prompt: "Know A, want O. Which ratio?",
      answer: "tan",
      vary: (r) => {
        const [know, want, ratio] = r.pick([
          ["A", "O", "tan"],
          ["O", "A", "tan"],
          ["H", "O", "sin"],
          ["O", "H", "sin"],
          ["H", "A", "cos"],
          ["A", "H", "cos"],
        ] as const);
        return { prompt: `Know ${know}, want ${want}. Which ratio?`, answer: ratio };
      },
    },
    { prompt: "tan 45° is…", answer: "1" },
    {
      prompt: "Opposite 7, adjacent 7. The angle?",
      answer: "45°",
      vary: (r) => {
        const n = r.int(2, 30);
        return { prompt: `Opposite ${n}, adjacent ${n}. The angle?`, answer: "45°" };
      },
    },
    { prompt: "Can tan θ be more than 1?", answer: "Yes: when O is longer than A" },
  ],
  contexts: [
    {
      problem: "A ramp runs 6 m along the ground at 5°. How high does it rise, to 2 d.p.?",
      steps: [
        { step: "The ratio", result: "$6 \\tan 5°$" },
        { step: "Work it out", result: "0.52 m" },
      ],
      answer: "0.52 m",
    },
    {
      problem: "From 50 m away, a tower's top is 30° up. How tall is it, to the nearest m?",
      steps: [
        { step: "The ratio", result: "$50 \\tan 30°$" },
        { step: "Work it out", result: "28.9" },
      ],
      answer: "29 m",
    },
  ],
  exit: [
    { prompt: "Adjacent 12 cm, angle 45°. The opposite?", answer: "12 cm" },
    { prompt: "Opposite 6 cm, angle 45°. The adjacent?", answer: "6 cm" },
    {
      prompt: "From 30 m away, a flagpole's top is 20° up. Its height, to 1 d.p.?",
      answer: "10.9 m",
    },
  ],
};

const angles: TeachPlan = {
  lesson: "y9-trigonometry/angles",
  preflight: [
    {
      prompt: "Find tan 30°, to 2 d.p.",
      answer: "0.58",
      reteach: "Type tan 30 on the calculator: 0.577…",
    },
    {
      prompt: "Opposite 4, adjacent 7. Which ratio?",
      answer: "tan",
      reteach: "Opposite and adjacent: TOA, so use tan.",
    },
    {
      prompt: "Which button turns a ratio back into an angle?",
      answer: "$\\tan^{-1}$ (shift, then tan)",
      reteach: "The inverse undoes tan.",
    },
  ],
  problem: {
    title: "Is the ramp allowed?",
    context: "A ramp rises 0.5 m over 6 m. Ramps must slope at less than 5°.",
    picture: rt("6 m", "0.5 m", null, "θ", 5),
    find: "Whether it is allowed.",
    steps: [
      { step: "Label the sides; pick the ratio", result: "O and A: tan" },
      { step: "Write the ratio as a fraction", result: "$\\tan\\theta = \\frac{0.5}{6}$" },
      { step: "Use the inverse", result: "$\\theta = \\tan^{-1}(0.083) = 4.8°$" },
    ],
    answer: "Allowed: 4.8° is under 5°",
  },
  nonExample: {
    text: "Finding a side from an angle.",
    why: "That uses tan, not $\\tan^{-1}$. The inverse is for finding the angle.",
  },
  hinge: {
    prompt: "Opposite 6 cm, adjacent 8 cm. θ is…",
    picture: rt("8 cm", "6 cm", null, "θ", 37),
    options: [
      { text: "0.01°", means: "Used tan, not the inverse." },
      { text: "53.1°", means: "Did adjacent over opposite." },
      { text: "36.9°", correct: true, means: "$\\tan^{-1}(0.75)$." },
    ],
  },
  faded: [
    {
      problem: "Opposite 4 cm, adjacent 7 cm. Find θ.",
      picture: rt("7 cm", "4 cm", null, "θ", 30),
      steps: [
        { step: "The ratio", result: "$\\tan\\theta = \\frac47$" },
        { step: "The inverse", result: "29.7°" },
      ],
      answer: "29.7°",
    },
    {
      problem: "Opposite 5 cm, hypotenuse 10 cm. Find θ.",
      picture: rt(null, "5 cm", "10 cm", "θ", 30),
      steps: [
        { step: "The ratio", result: "$\\sin\\theta = \\frac{5}{10}$" },
        { step: "The inverse", result: "30°" },
      ],
      answer: "30°",
    },
    {
      problem: "Adjacent 4 cm, hypotenuse 9 cm. Find θ, to 1 d.p.",
      picture: rt("4 cm", null, "9 cm", "θ", 64),
      steps: [
        { step: "A and H: cos", result: "cos" },
        { step: "The ratio", result: "$\\cos\\theta = \\frac49$" },
        { step: "The inverse", result: "63.6°" },
      ],
      answer: "63.6°",
    },
  ],
  youDo: {
    problem: "Opposite 5 cm, adjacent 10 cm. Find θ, to 1 d.p.",
    picture: rt("10 cm", "5 cm", null, "θ", 27),
    steps: [
      { step: "Label the sides; pick the ratio", result: "O and A: tan" },
      { step: "Write the ratio as a fraction", result: "$\\tan\\theta = \\frac{5}{10}$" },
      { step: "Use the inverse", result: "26.6°" },
    ],
    answer: "26.6°",
  },
  change: [
    {
      prompt: "O 5, A 5. θ?",
      answer: "45°",
      vary: (r) => {
        const n = r.int(2, 30);
        return { prompt: `O ${n}, A ${n}. θ?`, answer: "45°" };
      },
    },
    {
      prompt: "O 5, A 10?",
      changed: "A longer adjacent.",
      answer: "26.6°",
      vary: (r) => {
        const [o, a] = draw(r, range(1, 15), 2);
        return {
          prompt: `O ${o}, A ${a}?`,
          answer: `${tn(round((Math.atan(o / a) * 180) / Math.PI, 1))}°`,
        };
      },
    },
    {
      prompt: "O 10, A 4?",
      changed: "A longer opposite.",
      answer: "68.2°",
      vary: (r) => {
        const [o, a] = draw(r, range(1, 15), 2);
        return {
          prompt: `O ${o}, A ${a}?`,
          answer: `${tn(round((Math.atan(o / a) * 180) / Math.PI, 1))}°`,
        };
      },
    },
    {
      prompt: "O 5, H 10?",
      changed: "Hypotenuse given.",
      answer: "30°",
      vary: (r) => {
        const [o, h] = draw(r, range(1, 15), 2, (x, y) => x < y);
        return {
          prompt: `O ${o}, H ${h}?`,
          answer: `${tn(round((Math.asin(o / h) * 180) / Math.PI, 1))}°`,
        };
      },
    },
    {
      prompt: "A 5, H 10?",
      changed: "Adjacent and hypotenuse.",
      answer: "60°",
      vary: (r) => {
        const [a, h] = draw(r, range(1, 15), 2, (x, y) => x < y);
        return {
          prompt: `A ${a}, H ${h}?`,
          answer: `${tn(round((Math.acos(a / h) * 180) / Math.PI, 1))}°`,
        };
      },
    },
  ],
  unknown: [
    {
      prompt: "sin θ = 0.8. θ, to 1 d.p.?",
      answer: "53.1°",
      vary: (r) => {
        const [f, inv] = r.pick([
          ["sin", Math.asin],
          ["cos", Math.acos],
          ["tan", Math.atan],
        ] as const);
        const v = r.int(1, f === "tan" ? 30 : 9) / 10;
        return {
          prompt: `${f} θ = ${tn(v)}. θ, to 1 d.p.?`,
          answer: `${fixed((inv(v) * 180) / Math.PI, 1)}°`,
        };
      },
    },
    {
      prompt: "A ramp rises 1 m over 10 m. Its angle, to 1 d.p.?",
      answer: "5.7°",
      vary: (r) => {
        const [up, along] = [r.int(1, 3), r.int(5, 20)];
        return {
          prompt: `A ramp rises ${up} m over ${along} m. Its angle, to 1 d.p.?`,
          answer: `${fixed((Math.atan(up / along) * 180) / Math.PI, 1)}°`,
        };
      },
    },
    {
      prompt: "Which turns a ratio back into an angle?",
      answer: "The inverse: $\\sin^{-1}$, $\\cos^{-1}$, $\\tan^{-1}$",
    },
    {
      prompt: "Can sin θ = 1.2 in a right-angled triangle?",
      answer: "No: O can't be longer than H",
    },
  ],
  contexts: [
    {
      problem: "A 5 m ladder reaches 4.5 m up a wall. Its angle with the ground, to 1 d.p.?",
      steps: [
        { step: "O and H: sin", result: "$\\sin\\theta = \\frac{4.5}{5}$" },
        { step: "The inverse", result: "64.2°" },
      ],
      answer: "64.2°",
    },
    {
      problem: "A roof rises 2.4 m over 6 m. Its pitch, to 1 d.p.?",
      steps: [
        { step: "O and A: tan", result: "$\\tan\\theta = 0.4$" },
        { step: "The inverse", result: "21.8°" },
      ],
      answer: "21.8°",
    },
  ],
  exit: [
    { prompt: "Opposite 5 cm, hypotenuse 10 cm. θ?", answer: "30°" },
    { prompt: "Opposite 7 cm, adjacent 4 cm. θ, to 1 d.p.?", answer: "60.3°" },
    { prompt: "A ramp rises 0.6 m over 8 m. Is it under the 5° limit?", answer: "Yes: 4.3°" },
  ],
};

export const y9TrigonometryPlans: TeachPlan[] = [
  longestSide,
  shorterSide,
  sine,
  cosine,
  tangent,
  angles,
];
