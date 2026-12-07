// Teacher plans for GCSE Foundation, Pythagoras and trigonometry: Pythagoras' theorem, finding a
// length, finding an angle, and exact values of sin, cos and tan. Each opens with the pupil
// lesson's real-world problem.
import type { TeachPlan } from "./teach-plan.ts";
import { tn, fixed, range, reject, draw } from "./vary.ts";

const pythagoras: TeachPlan = {
  lesson: "gf-trigonometry/pythagoras",
  preflight: [
    { prompt: "$3^2 + 4^2$", answer: "25", reteach: "Square each first: $9 + 16$." },
    { prompt: "$\\sqrt{25}$", answer: "5", reteach: "Which number times itself makes 25? Five." },
    {
      prompt: "The hypotenuse is…",
      answer: "Opposite the right angle",
      reteach: "It is the longest side, across from the square corner.",
    },
  ],
  problem: {
    title: "The ladder",
    context: "A 5 m ladder leans on a wall. Its foot is 1.5 m from the wall.",
    find: "How high up the wall it reaches.",
    steps: [
      { step: "Find the hypotenuse", result: "the ladder: 5 m" },
      { step: "A shorter side: subtract the squares", result: "$5^2 - 1.5^2 = 22.75$" },
      { step: "Square root", result: "$\\sqrt{22.75} = 4.77$" },
    ],
    answer: "4.77 m",
  },
  nonExample: {
    text: "A triangle with angles 50°, 60° and 70°.",
    why: "No right angle: Pythagoras doesn't apply.",
  },
  hinge: {
    prompt: "Shorter sides 3 and 4. The hypotenuse is…",
    options: [
      { text: "3.74", means: "Doubled instead of squaring." },
      { text: "5", correct: true, means: "$\\sqrt{9 + 16}$." },
      { text: "7", means: "Added the sides." },
    ],
  },
  faded: [
    {
      problem: "Sides 8 and 15: the hypotenuse.",
      steps: [
        { step: "Add squares", result: "$64 + 225 = 289$" },
        { step: "Root", result: "17" },
      ],
      answer: "17",
    },
    {
      problem: "Hypotenuse 17, side 8: the other side.",
      steps: [
        { step: "Subtract squares", result: "$289 - 64 = 225$" },
        { step: "Root", result: "15" },
      ],
      answer: "15",
    },
    {
      problem: "Sides 3 and 5: the hypotenuse, 1 d.p.",
      steps: [
        { step: "Add squares", result: "34" },
        { step: "Root", result: "5.83…" },
        { step: "Round", result: "5.8" },
      ],
      answer: "5.8",
    },
  ],
  youDo: {
    problem: "A TV screen is 40 cm tall and 30 cm wide. Its diagonal?",
    steps: [
      { step: "Find the hypotenuse", result: "the diagonal" },
      { step: "Hypotenuse: add the squares", result: "$1600 + 900 = 2500$" },
      { step: "Square root", result: "50" },
    ],
    answer: "50 cm",
  },
  change: [
    {
      prompt: "Sides 3 and 4: hypotenuse?",
      answer: "5",
      vary: (r) => {
        const [[a, b, c], k] = [
          r.pick([
            [3, 4, 5],
            [5, 12, 13],
            [8, 15, 17],
            [7, 24, 25],
          ] as const),
          r.int(1, 3),
        ];
        return { prompt: `Sides ${k * a} and ${k * b}: hypotenuse?`, answer: `${k * c}` };
      },
    },
    {
      prompt: "Sides 6 and 8?",
      changed: "Doubled.",
      answer: "10",
      vary: (r) => {
        const [[a, b, c], k] = [
          r.pick([
            [3, 4, 5],
            [5, 12, 13],
            [8, 15, 17],
            [7, 24, 25],
          ] as const),
          r.int(1, 3),
        ];
        return { prompt: `Sides ${k * a} and ${k * b}: hypotenuse?`, answer: `${k * c}` };
      },
    },
    {
      prompt: "Sides 3 and 5?",
      changed: "5.",
      answer: "5.8",
      vary: (r) => {
        const [a, b] = draw(
          r,
          range(2, 12),
          2,
          (p, q) => p < q && !Number.isInteger(Math.sqrt(p * p + q * q)),
        );
        return {
          prompt: `Sides ${a} and ${b}: hypotenuse, 1 d.p.?`,
          answer: fixed(Math.sqrt(a * a + b * b), 1),
        };
      },
    },
    {
      prompt: "Sides 5 and 5?",
      changed: "Equal.",
      answer: "7.1",
      vary: (r) => {
        const a = r.int(2, 12);
        return {
          prompt: `Sides ${a} and ${a}: hypotenuse, 1 d.p.?`,
          answer: fixed(Math.SQRT2 * a, 1),
        };
      },
    },
    {
      prompt: "Hypotenuse 5, side 3: other?",
      changed: "Shorter side.",
      answer: "4",
      vary: (r) => {
        const [[a, b, c], k] = [
          r.pick([
            [3, 4, 5],
            [5, 12, 13],
            [8, 15, 17],
            [7, 24, 25],
          ] as const),
          r.int(1, 3),
        ];
        const [s, o] = r.bool() ? [a, b] : [b, a];
        return { prompt: `Hypotenuse ${k * c}, side ${k * s}: other?`, answer: `${k * o}` };
      },
    },
  ],
  unknown: [
    { prompt: "Find the hypotenuse:", answer: "Add the squares" },
    { prompt: "Find a shorter side:", answer: "Subtract the squares" },
    {
      prompt: "Is 5, 12, 13 right-angled?",
      answer: "Yes: $25 + 144 = 169$",
      vary: (r) => {
        const [[a, b, c], k] = [
          r.pick([
            [3, 4, 5],
            [5, 12, 13],
            [8, 15, 17],
            [7, 24, 25],
            [6, 8, 10],
          ] as const),
          r.int(1, 2),
        ];
        const [x, y, z] = [k * a, k * b, k * c];
        return {
          prompt: `Is ${x}, ${y}, ${z} right-angled?`,
          answer: `Yes: $${x * x} + ${y * y} = ${z * z}$`,
        };
      },
    },
    {
      prompt: "Is 4, 5, 6 right-angled?",
      answer: "No: $16 + 25 \\ne 36$",
      vary: (r) => {
        const a = r.int(2, 9);
        const [x, y, z] = [a, a + 1, a + 2];
        if (x * x + y * y === z * z) reject();
        return {
          prompt: `Is ${x}, ${y}, ${z} right-angled?`,
          answer: `No: $${x * x} + ${y * y} \\ne ${z * z}$`,
        };
      },
    },
  ],
  contexts: [
    {
      problem: "A ramp rises 0.5 m over 1.2 m across. Its length?",
      steps: [
        { step: "Add squares", result: "$0.25 + 1.44 = 1.69$" },
        { step: "Root", result: "1.3" },
      ],
      answer: "1.3 m",
    },
    {
      problem: "A kite string is 8.5 m; the kite is 4 m along the ground from you. How high?",
      steps: [
        { step: "Subtract squares", result: "$72.25 - 16 = 56.25$" },
        { step: "Root", result: "7.5" },
      ],
      answer: "7.5 m",
    },
  ],
  exit: [
    { prompt: "Sides 8 and 15: hypotenuse?", answer: "17" },
    { prompt: "Hypotenuse 17, side 8: other?", answer: "15" },
    { prompt: "A gate is 1.2 m wide and 0.9 m tall. Its diagonal brace?", answer: "1.5 m" },
  ],
};

const length: TeachPlan = {
  lesson: "gf-trigonometry/length",
  preflight: [
    {
      prompt: "The hypotenuse is…",
      answer: "Opposite the right angle",
      reteach: "The longest side, across from the square corner.",
    },
    {
      prompt: "$5 \\times 0.208$",
      answer: "1.04",
      reteach: "$5 \\times 0.2 = 1$, $5 \\times 0.008 = 0.04$.",
    },
    {
      prompt: "SOH CAH TOA: tan is…",
      answer: "O over A",
      reteach: "TOA: tan is opposite over adjacent.",
    },
  ],
  problem: {
    title: "The ramp",
    context: "A ramp is 5 m long and slopes at 12°.",
    find: "How high it rises.",
    steps: [
      { step: "Label H, O, A from θ", result: "H = 5, O = height" },
      { step: "O and H: sin", result: "$\\sin 12° = \\frac{h}{5}$" },
      { step: "Unknown on top: multiply", result: "$h = 5 \\sin 12° = 1.04$" },
    ],
    answer: "1.04 m",
  },
  nonExample: {
    text: "Two sides known, the third wanted, no angle.",
    why: "Pythagoras, not trigonometry.",
  },
  hinge: {
    prompt: "Angle 25°, adjacent 10. The opposite x satisfies…",
    options: [
      { text: "$\\tan 25° = \\frac{10}{x}$", means: "Tan is O over A, not A over O." },
      { text: "$\\tan 25° = \\frac{x}{10}$", correct: true, means: "So $x = 4.66$." },
      { text: "$\\sin 25° = \\frac{x}{10}$", means: "10 is adjacent, not hypotenuse." },
    ],
  },
  faded: [
    {
      problem: "Know O and H: use…",
      steps: [
        { step: "SOH", result: "sin" },
        { step: "So", result: "sin" },
      ],
      answer: "sin",
    },
    {
      problem: "Angle 60°, hypotenuse 8: the adjacent.",
      steps: [
        { step: "A and H", result: "cos" },
        { step: "$8 \\cos 60°$", result: "4" },
      ],
      answer: "4",
    },
    {
      problem: "Angle 40°, opposite 12: the adjacent, to 3 s.f.",
      steps: [
        { step: "O and A", result: "tan" },
        { step: "Unknown on the bottom", result: "$12 \\div \\tan 40°$" },
        { step: "Work out", result: "14.3" },
      ],
      answer: "14.3",
    },
  ],
  youDo: {
    problem:
      "A 6 m ladder makes 70° with the ground. How high up the wall does it reach, to 3 s.f.?",
    steps: [
      { step: "Label H, O, A from θ", result: "H = 6, O = height" },
      { step: "O and H: sin", result: "$\\sin 70° = \\frac{h}{6}$" },
      { step: "Unknown on top: multiply", result: "$6 \\sin 70° = 5.64$" },
    ],
    answer: "5.64 m",
  },
  change: [
    {
      prompt: "25°, adjacent 10: opposite?",
      answer: "4.66",
      vary: (r) => {
        const [t, a] = [r.int(10, 80), r.int(2, 20)];
        return {
          prompt: `${t}°, adjacent ${a}: opposite?`,
          answer: (a * Math.tan((t * Math.PI) / 180)).toPrecision(3),
        };
      },
    },
    {
      prompt: "35°, adjacent 10?",
      changed: "Steeper.",
      answer: "7.00",
      vary: (r) => {
        const [t, a] = [r.int(10, 80), r.int(2, 20)];
        return {
          prompt: `${t}°, adjacent ${a}: opposite?`,
          answer: (a * Math.tan((t * Math.PI) / 180)).toPrecision(3),
        };
      },
    },
    {
      prompt: "35°, hypotenuse 10: opposite?",
      changed: "Hypotenuse.",
      answer: "5.74",
      vary: (r) => {
        const [t, h] = [r.int(10, 80), r.int(2, 20)];
        return {
          prompt: `${t}°, hypotenuse ${h}: opposite?`,
          answer: (h * Math.sin((t * Math.PI) / 180)).toPrecision(3),
        };
      },
    },
    {
      prompt: "35°, opposite 10: hypotenuse?",
      changed: "Unknown on the bottom.",
      answer: "17.4",
      vary: (r) => {
        const [t, o] = [r.int(10, 80), r.int(2, 20)];
        return {
          prompt: `${t}°, opposite ${o}: hypotenuse?`,
          answer: (o / Math.sin((t * Math.PI) / 180)).toPrecision(3),
        };
      },
    },
    {
      prompt: "35°, hypotenuse 10: adjacent?",
      changed: "Adjacent.",
      answer: "8.19",
      vary: (r) => {
        const [t, h] = [r.int(10, 80), r.int(2, 20)];
        return {
          prompt: `${t}°, hypotenuse ${h}: adjacent?`,
          answer: (h * Math.cos((t * Math.PI) / 180)).toPrecision(3),
        };
      },
    },
  ],
  unknown: [
    { prompt: "Unknown on top of the fraction:", answer: "Multiply" },
    { prompt: "Unknown on the bottom:", answer: "Divide" },
    { prompt: "Which side is never next to the right angle?", answer: "Hypotenuse" },
    {
      prompt: "Angle 30°, hyp 10: opposite?",
      answer: "5",
      vary: (r) => {
        const h = r.int(2, 30);
        return { prompt: `Angle 30°, hyp ${h}: opposite?`, answer: tn(h / 2) };
      },
    },
  ],
  contexts: [
    {
      problem: "A kite string 20 m long makes 50° with the ground. Height, 3 s.f.?",
      steps: [
        { step: "O and H", result: "sin" },
        { step: "$20 \\sin 50°$", result: "15.3" },
      ],
      answer: "15.3 m",
    },
    {
      problem: "From 30 m away, the top of a tree is at 35°. Tree height, 3 s.f.?",
      steps: [
        { step: "O and A", result: "tan" },
        { step: "$30 \\tan 35°$", result: "21.0" },
      ],
      answer: "21.0 m",
    },
  ],
  exit: [
    { prompt: "Know O and H: use…", answer: "sin" },
    { prompt: "Angle 60°, hyp 8: adjacent?", answer: "4" },
    { prompt: "A 4 m slide makes 30° with the ground. Its height?", answer: "2 m" },
  ],
};

const angle: TeachPlan = {
  lesson: "gf-trigonometry/angle",
  preflight: [
    { prompt: "$2.4 \\div 6$", answer: "0.4", reteach: "$24 \\div 6 = 4$, then ÷ 10." },
    {
      prompt: "If $\\tan\\theta = 1$, θ is…",
      answer: "45°",
      reteach: "Opposite = adjacent: a right isosceles triangle.",
    },
    {
      prompt: "To undo sin on a calculator…",
      answer: "SHIFT, then sin",
      reteach: "The inverse key finds the angle from the ratio.",
    },
  ],
  problem: {
    title: "The roof pitch",
    context: "A roof rises 2.4 m over 6 m across.",
    find: "The angle it makes with the horizontal.",
    steps: [
      { step: "Label the two sides", result: "O = 2.4, A = 6" },
      { step: "The ratio", result: "$\\tan\\theta = 0.4$" },
      { step: "Inverse", result: "$\\tan^{-1} 0.4 = 21.8°$" },
    ],
    answer: "21.8°",
  },
  nonExample: {
    text: "Angle 22°, adjacent 6: find the rise.",
    why: "The angle is given: find a length, no inverse.",
  },
  hinge: {
    prompt: "Adjacent 8, hypotenuse 10. Find θ.",
    options: [
      { text: "$\\cos^{-1}(10 \\div 8)$", means: "Upside down: an error." },
      { text: "36.9°", correct: true, means: "$\\cos^{-1} 0.8$." },
      { text: "53.1°", means: "Used sin." },
    ],
  },
  faded: [
    {
      problem: "Opposite 4, adjacent 4. θ?",
      steps: [
        { step: "tan", result: "1" },
        { step: "Inverse", result: "45°" },
      ],
      answer: "45°",
    },
    {
      problem: "Adjacent 5, hypotenuse 10. θ?",
      steps: [
        { step: "cos", result: "0.5" },
        { step: "Inverse", result: "60°" },
      ],
      answer: "60°",
    },
    {
      problem: "Opposite 5, hypotenuse 13. θ to 1 d.p.",
      steps: [
        { step: "O and H", result: "sin" },
        { step: "Ratio", result: "$\\frac{5}{13}$" },
        { step: "Inverse", result: "22.6°" },
      ],
      answer: "22.6°",
    },
  ],
  youDo: {
    problem: "A wheelchair ramp rises 1.5 m over 4 m across. Its angle, to 1 d.p.?",
    steps: [
      { step: "Label the two sides", result: "O = 1.5, A = 4" },
      { step: "The ratio", result: "$\\tan\\theta = 0.375$" },
      { step: "Inverse", result: "20.6°" },
    ],
    answer: "20.6°",
  },
  change: [
    {
      prompt: "O 3, A 4: θ?",
      answer: "36.9°",
      vary: (r) => {
        const [o, a] = draw(r, range(1, 12), 2);
        return {
          prompt: `O ${o}, A ${a}: θ?`,
          answer: `${fixed((Math.atan(o / a) * 180) / Math.PI, 1)}°`,
        };
      },
    },
    {
      prompt: "O 4, A 3?",
      changed: "Swapped.",
      answer: "53.1°",
      vary: (r) => {
        const [o, a] = draw(r, range(1, 12), 2);
        return {
          prompt: `O ${o}, A ${a}: θ?`,
          answer: `${fixed((Math.atan(o / a) * 180) / Math.PI, 1)}°`,
        };
      },
    },
    {
      prompt: "A 7, H 10?",
      changed: "cos.",
      answer: "45.6°",
      vary: (r) => {
        const [a, h] = draw(r, range(1, 15), 2, (p, q) => p < q);
        return {
          prompt: `A ${a}, H ${h}: θ?`,
          answer: `${fixed((Math.acos(a / h) * 180) / Math.PI, 1)}°`,
        };
      },
    },
    {
      prompt: "O 5, H 13?",
      changed: "sin.",
      answer: "22.6°",
      vary: (r) => {
        const [o, h] = draw(r, range(1, 15), 2, (p, q) => p < q);
        return {
          prompt: `O ${o}, H ${h}: θ?`,
          answer: `${fixed((Math.asin(o / h) * 180) / Math.PI, 1)}°`,
        };
      },
    },
    {
      prompt: "O 1, A 1?",
      changed: "Equal.",
      answer: "45°",
      vary: (r) => {
        const a = r.int(1, 15);
        return { prompt: `O ${a}, A ${a}: θ?`, answer: "45°" };
      },
    },
  ],
  unknown: [
    { prompt: "To find an angle use…", answer: "Inverse trig" },
    {
      prompt: "Can $\\sin\\theta$ be 1.25?",
      answer: "No: O can't beat H",
      vary: (r) => {
        const x = r.int(101, 200) / 100;
        return { prompt: `Can $\\sin\\theta$ be ${tn(x)}?`, answer: "No: O can't beat H" };
      },
    },
    {
      prompt: "$\\cos\\theta = 0.5$. θ?",
      answer: "60°",
      vary: (r) => {
        const [v, t] = r.pick([
          ["0.5", 60],
          ["1", 0],
          ["0", 90],
        ] as const);
        return { prompt: `$\\cos\\theta = ${v}$. θ?`, answer: `${t}°` };
      },
    },
    {
      prompt: "$\\sin\\theta = 0.5$. θ?",
      answer: "30°",
      vary: (r) => {
        const [v, t] = r.pick([
          ["0.5", 30],
          ["1", 90],
          ["0", 0],
        ] as const);
        return { prompt: `$\\sin\\theta = ${v}$. θ?`, answer: `${t}°` };
      },
    },
  ],
  contexts: [
    {
      problem: "A 7 m ladder's foot is 2 m from the wall. Its angle with the ground, 1 d.p.?",
      steps: [
        { step: "A and H", result: "$\\cos\\theta = \\frac27$" },
        { step: "Inverse", result: "73.4°" },
      ],
      answer: "73.4°",
    },
    {
      problem: "A road climbs 50 m over 120 m across. Its angle, 1 d.p.?",
      steps: [
        { step: "tan", result: "$\\frac{50}{120}$" },
        { step: "Inverse", result: "22.6°" },
      ],
      answer: "22.6°",
    },
  ],
  exit: [
    { prompt: "O 4, A 4: θ?", answer: "45°" },
    { prompt: "A 5, H 10: θ?", answer: "60°" },
    { prompt: "A slide drops 3 m over 4 m across. Its angle, 1 d.p.?", answer: "36.9°" },
  ],
};

const exactSinCos: TeachPlan = {
  lesson: "gf-trigonometry/exact-sin-cos",
  preflight: [
    {
      prompt: "An equilateral triangle's angles are each…",
      answer: "60°",
      reteach: "Three equal angles share 180°.",
    },
    { prompt: "Half of 2?", answer: "1", reteach: "Share 2 into two equal parts." },
    { prompt: "$\\sqrt{2^2 - 1^2}$", answer: "$\\sqrt3$", reteach: "Pythagoras: $4 - 1 = 3$." },
  ],
  problem: {
    title: "The playground slide",
    context:
      "A slide slopes at 60°. Its length × $\\cos 60°$ gives the ground it covers. There's no calculator.",
    find: "$\\cos 60°$.",
    steps: [
      { step: "Half-equilateral: 1, √3, 2", result: "60° at the base" },
      { step: "A over H", result: "$\\frac12$" },
    ],
    answer: "$\\frac12$",
  },
  nonExample: {
    text: "$\\cos 37°$",
    why: "Not a special angle: it needs a calculator.",
  },
  hinge: {
    prompt: "$\\sin 45°$ exactly is…",
    options: [
      { text: "$\\sqrt2$", means: "Took H over O." },
      { text: "$\\frac{\\sqrt2}{2}$", correct: true, means: "$\\frac{1}{\\sqrt2}$." },
      { text: "$\\frac12$", means: "That's sin 30°." },
    ],
  },
  faded: [
    {
      problem: "$\\sin 90°$",
      steps: [
        { step: "O = H", result: "ratio 1" },
        { step: "So", result: "1" },
      ],
      answer: "1",
    },
    {
      problem: "$\\sin 60°$",
      steps: [
        { step: "Half-equilateral", result: "O √3, H 2" },
        { step: "So", result: "$\\frac{\\sqrt3}{2}$" },
      ],
      answer: "$\\frac{\\sqrt3}{2}$",
    },
    {
      problem: "Hypotenuse 10, angle 30°. The opposite?",
      steps: [
        { step: "$10 \\sin 30°$", result: "$10 \\times \\frac12$" },
        { step: "So", result: "5" },
        { step: "No calculator", result: "✓" },
      ],
      answer: "5",
    },
  ],
  youDo: {
    problem: "A 6 m ramp slopes at 30°. How high does it rise, without a calculator?",
    steps: [
      { step: "Half-equilateral: 1, √3, 2", result: "$\\sin 30° = \\frac12$" },
      { step: "O over H", result: "$h = 6 \\times \\frac12$" },
    ],
    answer: "3 m",
  },
  change: [
    {
      prompt: "Hyp 8, 30°: opposite?",
      answer: "4",
      vary: (r) => {
        const h = 2 * r.int(1, 10);
        return { prompt: `Hyp ${h}, 30°: opposite?`, answer: `${h / 2}` };
      },
    },
    {
      prompt: "Hyp 8, 60°: opposite?",
      changed: "60°.",
      answer: "$4\\sqrt3$",
      vary: (r) => {
        const h = 2 * r.int(1, 10);
        return { prompt: `Hyp ${h}, 60°: opposite?`, answer: `$${h === 2 ? "" : h / 2}\\sqrt3$` };
      },
    },
    {
      prompt: "Hyp 8, 60°: adjacent?",
      changed: "Adjacent.",
      answer: "4",
      vary: (r) => {
        const h = 2 * r.int(1, 10);
        return { prompt: `Hyp ${h}, 60°: adjacent?`, answer: `${h / 2}` };
      },
    },
    {
      prompt: "Hyp 8, 45°: opposite?",
      changed: "45°.",
      answer: "$4\\sqrt2$",
      vary: (r) => {
        const h = 2 * r.int(1, 10);
        return { prompt: `Hyp ${h}, 45°: opposite?`, answer: `$${h === 2 ? "" : h / 2}\\sqrt2$` };
      },
    },
    {
      prompt: "Hyp 8, 90°: opposite?",
      changed: "90°.",
      answer: "8",
      vary: (r) => {
        const h = r.int(2, 20);
        return { prompt: `Hyp ${h}, 90°: opposite?`, answer: `${h}` };
      },
    },
  ],
  unknown: [
    {
      prompt: "$\\cos 0°$",
      answer: "1",
      vary: (r) => {
        const [f, t, v] = r.pick([
          ["sin", 0, "0"],
          ["sin", 30, "\\frac12"],
          ["sin", 45, "\\frac{\\sqrt2}{2}"],
          ["sin", 60, "\\frac{\\sqrt3}{2}"],
          ["sin", 90, "1"],
          ["cos", 0, "1"],
          ["cos", 30, "\\frac{\\sqrt3}{2}"],
          ["cos", 45, "\\frac{\\sqrt2}{2}"],
          ["cos", 60, "\\frac12"],
          ["cos", 90, "0"],
        ] as const);
        return { prompt: `$\\${f} ${t}°$`, answer: v.length === 1 ? v : `$${v}$` };
      },
    },
    {
      prompt: "$\\cos 30°$",
      answer: "$\\frac{\\sqrt3}{2}$",
      vary: (r) => {
        const [f, t, v] = r.pick([
          ["sin", 0, "0"],
          ["sin", 30, "\\frac12"],
          ["sin", 45, "\\frac{\\sqrt2}{2}"],
          ["sin", 60, "\\frac{\\sqrt3}{2}"],
          ["sin", 90, "1"],
          ["cos", 0, "1"],
          ["cos", 30, "\\frac{\\sqrt3}{2}"],
          ["cos", 45, "\\frac{\\sqrt2}{2}"],
          ["cos", 60, "\\frac12"],
          ["cos", 90, "0"],
        ] as const);
        return { prompt: `$\\${f} ${t}°$`, answer: v.length === 1 ? v : `$${v}$` };
      },
    },
    {
      prompt: "Which angle has $\\sin = \\frac12$?",
      answer: "30°",
      vary: (r) => {
        const [v, t] = r.pick([
          ["0", 0],
          ["\\frac12", 30],
          ["\\frac{\\sqrt2}{2}", 45],
          ["\\frac{\\sqrt3}{2}", 60],
          ["1", 90],
        ] as const);
        return { prompt: `Which angle has $\\sin = ${v}$?`, answer: `${t}°` };
      },
    },
    { prompt: "$\\sin 45°$ and $\\cos 45°$: equal?", answer: "Yes" },
  ],
  contexts: [
    {
      problem: "A 12 m cable is pegged at 60° to the ground. How far from the pole?",
      steps: [
        { step: "$12 \\cos 60°$", result: "$12 \\times \\frac12$" },
        { step: "So", result: "6 m" },
      ],
      answer: "6 m",
    },
    {
      problem: "A 2 m pole leans at 30° from the ground. How high is its top?",
      steps: [
        { step: "$2 \\sin 30°$", result: "1" },
        { step: "So", result: "1 m" },
      ],
      answer: "1 m",
    },
  ],
  exit: [
    { prompt: "$\\sin 90°$", answer: "1" },
    { prompt: "$\\sin 60°$", answer: "$\\frac{\\sqrt3}{2}$" },
    {
      prompt: "A 6 m ladder at 60° to the ground. How far is its foot from the wall?",
      answer: "3 m",
    },
  ],
};

const exactTan: TeachPlan = {
  lesson: "gf-trigonometry/exact-tan",
  preflight: [
    {
      prompt: "$\\tan\\theta = $",
      answer: "$\\frac{O}{A}$",
      reteach: "TOA: tan is opposite over adjacent.",
    },
    { prompt: "$\\frac33$", answer: "1", reteach: "Any number over itself is 1." },
    {
      prompt: "Half-equilateral sides?",
      answer: "1, √3, 2",
      reteach: "Halve a side-2 equilateral: base 1, height √3.",
    },
  ],
  problem: {
    title: "The steep ramp",
    context: "A ramp slopes at 60°. Its height is its run × $\\tan 60°$. There's no calculator.",
    find: "$\\tan 60°$, exactly.",
    steps: [
      { step: "Half-equilateral", result: "O √3, A 1 for 60°" },
      { step: "O over A", result: "$\\frac{\\sqrt3}{1}$" },
    ],
    answer: "$\\sqrt3$",
  },
  nonExample: {
    text: "$\\tan 50°$",
    why: "Not a special angle: use a calculator.",
  },
  hinge: {
    prompt: "$\\tan 60°$ exactly is…",
    options: [
      { text: "$\\frac{\\sqrt3}{3}$", means: "That's tan 30°: A over O." },
      { text: "$\\sqrt3$", correct: true, means: "O √3, A 1." },
      { text: "$\\frac{\\sqrt3}{2}$", means: "That's sin 60°." },
    ],
  },
  faded: [
    {
      problem: "$\\tan 0°$",
      steps: [
        { step: "No rise", result: "O = 0" },
        { step: "So", result: "0" },
      ],
      answer: "0",
    },
    {
      problem: "$\\tan 45°$",
      steps: [
        { step: "Right isosceles", result: "O = A" },
        { step: "So", result: "1" },
      ],
      answer: "1",
    },
    {
      problem: "Adjacent 2, angle 60°. The opposite?",
      steps: [
        { step: "O = A × tan", result: "$2 \\tan 60°$" },
        { step: "$\\tan 60° = \\sqrt3$", result: "$2\\sqrt3$" },
        { step: "So", result: "$2\\sqrt3$" },
      ],
      answer: "$2\\sqrt3$",
    },
  ],
  youDo: {
    problem: "A path rises 5 m over 5 m across. Its angle, without a calculator?",
    steps: [
      { step: "O over A", result: "$\\frac55 = 1$" },
      { step: "Special triangle", result: "right isosceles" },
      { step: "So", result: "45°" },
    ],
    answer: "45°",
  },
  change: [
    {
      prompt: "O 3, A 3: θ?",
      answer: "45°",
      vary: (r) => {
        const a = r.int(1, 15);
        return { prompt: `O ${a}, A ${a}: θ?`, answer: "45°" };
      },
    },
    {
      prompt: "O $\\sqrt3$, A 1?",
      changed: "√3.",
      answer: "60°",
      vary: (r) => {
        const k = r.int(1, 9);
        return { prompt: `O $${k === 1 ? "" : k}\\sqrt3$, A ${k}: θ?`, answer: "60°" };
      },
    },
    {
      prompt: "O 1, A $\\sqrt3$?",
      changed: "Swapped.",
      answer: "30°",
      vary: (r) => {
        const k = r.int(1, 9);
        return { prompt: `O ${k}, A $${k === 1 ? "" : k}\\sqrt3$: θ?`, answer: "30°" };
      },
    },
    {
      prompt: "O $3\\sqrt3$, A 3?",
      changed: "Scaled.",
      answer: "60°",
      vary: (r) => {
        const k = r.int(2, 9);
        return { prompt: `O $${k}\\sqrt3$, A ${k}: θ?`, answer: "60°" };
      },
    },
    {
      prompt: "O 0, A 3?",
      changed: "Flat.",
      answer: "0°",
      vary: (r) => {
        const a = r.int(1, 15);
        return { prompt: `O 0, A ${a}: θ?`, answer: "0°" };
      },
    },
  ],
  unknown: [
    {
      prompt: "$\\tan 30°$",
      answer: "$\\frac{\\sqrt3}{3}$",
      vary: (r) => {
        const [t, v] = r.pick([
          [0, "0"],
          [30, "$\\frac{\\sqrt3}{3}$"],
          [45, "1"],
          [60, "$\\sqrt3$"],
        ] as const);
        return { prompt: `$\\tan ${t}°$`, answer: v };
      },
    },
    {
      prompt: "Which angle has $\\tan = 1$?",
      answer: "45°",
      vary: (r) => {
        const [v, t] = r.pick([
          ["0", 0],
          ["\\frac{\\sqrt3}{3}", 30],
          ["1", 45],
          ["\\sqrt3", 60],
        ] as const);
        return { prompt: `Which angle has $\\tan = ${v}$?`, answer: `${t}°` };
      },
    },
    {
      prompt: "Adjacent 4, 45°: opposite?",
      answer: "4",
      vary: (r) => {
        const a = r.int(2, 20);
        return { prompt: `Adjacent ${a}, 45°: opposite?`, answer: `${a}` };
      },
    },
    {
      prompt: "Adjacent $\\sqrt3$, 30°: opposite?",
      answer: "1",
      vary: (r) => {
        const k = r.int(1, 9);
        return { prompt: `Adjacent $${k === 1 ? "" : k}\\sqrt3$, 30°: opposite?`, answer: `${k}` };
      },
    },
  ],
  contexts: [
    {
      problem: "A roof slopes at 45° over a 4 m half-span. Its height?",
      steps: [
        { step: "$4 \\tan 45°$", result: "$4 \\times 1$" },
        { step: "So", result: "4 m" },
      ],
      answer: "4 m",
    },
    {
      problem: "From 10 m away, a tower's top is at 60°. Its exact height?",
      steps: [
        { step: "$10 \\tan 60°$", result: "$10\\sqrt3$" },
        { step: "So", result: "$10\\sqrt3$ m" },
      ],
      answer: "$10\\sqrt3$ m",
    },
  ],
  exit: [
    { prompt: "$\\tan 0°$", answer: "0" },
    { prompt: "$\\tan 60°$", answer: "$\\sqrt3$" },
    { prompt: "A ramp at 45° runs 3 m across. How high does it rise?", answer: "3 m" },
  ],
};

export const gfTrigonometryPlans: TeachPlan[] = [pythagoras, length, angle, exactSinCos, exactTan];
