// Teacher plans for GCSE Higher, Pythagoras and trigonometry: the sine rule, the cosine rule,
// choosing a method, trigonometry and Pythagoras in 3D, and area = ½ab sin C. Each opens with the
// pupil lesson's real-world problem.
import type { TeachPlan } from "./teach-plan.ts";
import { tn, fixed, range, reject, draw } from "./vary.ts";

const sineRule: TeachPlan = {
  lesson: "gh-trigonometry/sine-rule",
  preflight: [
    {
      prompt: "Angles 40° and 65°. The third?",
      answer: "75°",
      reteach: "Angles in a triangle add to 180°: $180 - 105$.",
    },
    {
      prompt: "The side opposite angle A is…",
      answer: "a (BC)",
      reteach: "Lower-case a faces capital A.",
    },
    {
      prompt: "Solve $\\frac{a}{2} = \\frac{9}{3}$.",
      answer: "6",
      reteach: "Times both sides by 2.",
    },
  ],
  problem: {
    title: "The sail",
    context: "A triangular sail ABC has 40° at A and 65° at B. Side AC is 8 cm on the plan.",
    find: "BC.",
    steps: [
      { step: "Label: a faces A", result: "BC = a; AC = b = 8" },
      { step: "A known pair", result: "b = 8 with B = 65°" },
      { step: "$\\frac{a}{\\sin 40°} = \\frac{8}{\\sin 65°}$", result: "$a = 5.67$" },
    ],
    answer: "5.67 cm",
  },
  nonExample: {
    text: "A right-angled triangle with a side and an angle.",
    why: "SOH CAH TOA is quicker there.",
  },
  hinge: {
    prompt: "$\\frac{a}{\\sin 40°} = \\frac{8}{\\sin 65°}$. Then a is…",
    options: [
      { text: "$\\frac{8 \\sin 65°}{\\sin 40°}$", means: "Multiplied by the wrong sine." },
      { text: "$\\frac{8 \\sin 40°}{\\sin 65°}$", correct: true, means: "× sin 40° both sides." },
      { text: "$8 \\sin 25°$", means: "Subtracted angles." },
    ],
  },
  faded: [
    {
      problem: "$\\frac{a}{\\sin 30°} = \\frac{6}{\\sin 30°}$. a?",
      steps: [
        { step: "Same sines", result: "equal sides" },
        { step: "So", result: "6" },
      ],
      answer: "6",
    },
    {
      problem: "A = 50°, B = 70°, a = 10. Find b to 3 s.f.",
      steps: [
        {
          step: "$\\frac{b}{\\sin 70°} = \\frac{10}{\\sin 50°}$",
          result: "$b = \\frac{10 \\sin 70°}{\\sin 50°}$",
        },
        { step: "So", result: "12.3" },
      ],
      answer: "12.3",
    },
    {
      problem: "a = 7, b = 9, B = 60°. Find A to 1 d.p.",
      steps: [
        { step: "$\\frac{\\sin A}{7} = \\frac{\\sin 60°}{9}$", result: "$\\sin A = 0.674$" },
        { step: "Inverse", result: "42.3°" },
        { step: "So", result: "42.3°" },
      ],
      answer: "42.3°",
    },
  ],
  youDo: {
    problem:
      "A roof truss: 30° and 45° at the base; the side opposite 45° is 12 m. The side opposite 30°?",
    steps: [
      { step: "Label", result: "a opposite 30°, b = 12 opposite 45°" },
      { step: "A known pair", result: "12 with 45°" },
      { step: "Solve", result: "$a = \\frac{12 \\sin 30°}{\\sin 45°} = 8.49$" },
    ],
    answer: "8.49 m",
  },
  change: [
    {
      prompt: "Side c is opposite…",
      answer: "Angle C",
      vary: (r) => {
        const s = r.pick(["a", "b", "p", "q", "x", "y"]);
        return { prompt: `Side ${s} is opposite…`, answer: `Angle ${s.toUpperCase()}` };
      },
    },
    { prompt: "Given A, B, a: find…", changed: "Two angles.", answer: "b, by the sine rule" },
    { prompt: "Given a, b, B: find…", changed: "Angle.", answer: "A, by the sine rule" },
    {
      prompt: "Given a, b, C (between): find…",
      changed: "No pair.",
      answer: "c, by the cosine rule",
    },
    {
      prompt: "Given a, b, c: find…",
      changed: "Three sides.",
      answer: "An angle, by the cosine rule",
    },
  ],
  unknown: [
    { prompt: "The sine rule links…", answer: "Sides and opposite angles" },
    {
      prompt: "$\\frac{\\sin A}{a} = \\frac{\\sin B}{b}$ is the same rule?",
      answer: "Yes, flipped",
    },
    { prompt: "Why find the third angle first?", answer: "To make a pair" },
    { prompt: "Biggest angle faces…", answer: "The longest side" },
  ],
  contexts: [
    {
      problem:
        "Two coastguards 10 km apart see a ship at 50° and 60° from their line. Distance from the first?",
      steps: [
        { step: "Third angle", result: "70°" },
        { step: "$\\frac{d}{\\sin 60°} = \\frac{10}{\\sin 70°}$", result: "9.22 km" },
      ],
      answer: "9.22 km",
    },
    {
      problem: "A ramp: angles 20° and 110°, the side opposite 110° is 5 m. The side opposite 20°?",
      steps: [
        { step: "$\\frac{x}{\\sin 20°} = \\frac{5}{\\sin 110°}$", result: "$x = 1.82$" },
        { step: "So", result: "1.82 m" },
      ],
      answer: "1.82 m",
    },
  ],
  exit: [
    { prompt: "The sine rule links…", answer: "Sides and opposite angles" },
    { prompt: "$\\frac{a}{\\sin 30°} = \\frac{6}{\\sin 30°}$. a?", answer: "6" },
    { prompt: "A = 50°, B = 70°, a = 10. Find b to 3 s.f.", answer: "12.3" },
  ],
};

const cosineRule: TeachPlan = {
  lesson: "gh-trigonometry/cosine-rule",
  preflight: [
    {
      prompt: "$\\cos 60°$",
      answer: "0.5",
      reteach: "Half-equilateral: adjacent 1 over hypotenuse 2.",
    },
    { prompt: "$7^2 + 5^2$", answer: "74", reteach: "Square each, then add: $49 + 25$." },
    {
      prompt: "$2 \\times 5 \\times 7 \\times 0.5$",
      answer: "35",
      reteach: "Multiply in order: $70 \\times 0.5$.",
    },
  ],
  problem: {
    title: "The frame",
    context: "A triangular frame has sides of 7 cm and 5 cm, with 60° between them.",
    find: "The third side.",
    steps: [
      { step: "A is between b and c", result: "60° between 5 and 7" },
      { step: "$a^2 = b^2 + c^2 - 2bc \\cos A$", result: "$74 - 35 = 39$" },
      { step: "Root", result: "6.24" },
    ],
    answer: "6.24 cm",
  },
  nonExample: {
    text: "A side and its opposite angle are known.",
    why: "A pair: the sine rule is simpler.",
  },
  hinge: {
    prompt: "In a 4, 5, 7 triangle, cos of the angle opposite 7 is…",
    options: [
      { text: "$\\frac{16 + 25 + 49}{40}$", means: "Added the opposite side: cos > 1." },
      { text: "$\\frac{16 + 25 - 49}{40}$", correct: true, means: "−0.2: A = 101.5°." },
      { text: "$\\frac{49 - 16 - 25}{40}$", means: "Signs reversed." },
    ],
  },
  faded: [
    {
      problem: "$a^2 = 2^2 + 2^2 - 8\\cos 60°$. a?",
      steps: [
        { step: "$8 - 4$", result: "4" },
        { step: "Root", result: "2" },
      ],
      answer: "2",
    },
    {
      problem: "Sides 8 and 6, 40° between. The third, 3 s.f.",
      steps: [
        { step: "$64 + 36 - 96 \\cos 40°$", result: "26.46" },
        { step: "Root", result: "5.14" },
      ],
      answer: "5.14",
    },
    {
      problem: "Sides 5, 6, 7. The angle opposite 7, 1 d.p.",
      steps: [
        { step: "$\\cos A = \\frac{25 + 36 - 49}{60}$", result: "0.2" },
        { step: "Inverse", result: "78.5°" },
        { step: "So", result: "78.5°" },
      ],
      answer: "78.5°",
    },
  ],
  youDo: {
    problem: "Two paths of 10 m and 12 m meet at 110°. How far apart are their ends?",
    steps: [
      { step: "A is between b and c", result: "110° between 10 and 12" },
      { step: "$a^2 = 100 + 144 - 240 \\cos 110°$", result: "326.1" },
      { step: "Root", result: "18.1" },
    ],
    answer: "18.1 m",
  },
  change: [
    {
      prompt: "Sides 4, 5, 7: angle opposite 7?",
      answer: "101.5°",
      vary: (r) => {
        const [a, b, c] = draw(r, range(2, 12), 3, (p, q, s) => p < q && q < s && p + q > s);
        const t = (Math.acos((a * a + b * b - c * c) / (2 * a * b)) * 180) / Math.PI;
        return {
          prompt: `Sides ${a}, ${b}, ${c}: angle opposite ${c}?`,
          answer: `${fixed(t, 1).replace(/\.0$/, "")}°`,
        };
      },
    },
    {
      prompt: "Sides 5, 6, 7?",
      changed: "5 and 6.",
      answer: "78.5°",
      vary: (r) => {
        const [a, b, c] = draw(
          r,
          range(3, 15),
          3,
          (p, q, s) => p < q && q < s && p + q > s && p * p + q * q > s * s,
        );
        const t = (Math.acos((a * a + b * b - c * c) / (2 * a * b)) * 180) / Math.PI;
        return {
          prompt: `Sides ${a}, ${b}, ${c}: angle opposite ${c}?`,
          answer: `${fixed(t, 1).replace(/\.0$/, "")}°`,
        };
      },
    },
    {
      prompt: "Sides 5, 5, 5?",
      changed: "Equilateral.",
      answer: "60°",
      vary: (r) => {
        const s = r.int(2, 15);
        return { prompt: `Sides ${s}, ${s}, ${s}: angle opposite ${s}?`, answer: "60°" };
      },
    },
    {
      prompt: "Sides 3, 5, 7?",
      changed: "3.",
      answer: "120°",
      vary: (r) => {
        const [a, b, c] = draw(
          r,
          range(2, 12),
          3,
          (p, q, s) => p < q && q < s && p + q > s && p * p + q * q < s * s,
        );
        const t = (Math.acos((a * a + b * b - c * c) / (2 * a * b)) * 180) / Math.PI;
        return {
          prompt: `Sides ${a}, ${b}, ${c}: angle opposite ${c}?`,
          answer: `${fixed(t, 1).replace(/\.0$/, "")}°`,
        };
      },
    },
    {
      prompt: "Sides 3, 4, 5, opposite 5?",
      changed: "3-4-5.",
      answer: "90°",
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
        return { prompt: `Sides ${k * a}, ${k * b}, ${k * c}, opposite ${k * c}?`, answer: "90°" };
      },
    },
  ],
  unknown: [
    { prompt: "Cosine rule for a side needs…", answer: "Two sides and the included angle" },
    { prompt: "cos A negative means A is…", answer: "Obtuse" },
    { prompt: "If A = 90°, the cosine rule becomes…", answer: "Pythagoras" },
    { prompt: "Which angle does the cosine rule find from three sides?", answer: "Any of them" },
  ],
  contexts: [
    {
      problem:
        "A ship sails 5 km, turns, then 8 km; the angle between the legs is 120°. Distance from start?",
      steps: [
        { step: "$25 + 64 - 80\\cos 120°$", result: "129" },
        { step: "Root", result: "11.4" },
      ],
      answer: "11.4 km",
    },
    {
      problem: "A garden is a triangle 6, 8 and 10 m. The angle opposite 10?",
      steps: [
        { step: "$\\cos = \\frac{36 + 64 - 100}{96}$", result: "0" },
        { step: "So", result: "90°" },
      ],
      answer: "90°",
    },
  ],
  exit: [
    { prompt: "$a^2 = 2^2 + 2^2 - 8\\cos 60°$. a?", answer: "2" },
    { prompt: "cos A negative means A is…", answer: "Obtuse" },
    { prompt: "Sides 8 and 6, 40° between. The third, 3 s.f.?", answer: "5.14" },
  ],
};

const anyTriangle: TeachPlan = {
  lesson: "gh-trigonometry/any-triangle",
  preflight: [
    {
      prompt: "A right triangle, two sides known: the third by…",
      answer: "Pythagoras",
      reteach: "Add or subtract the squares.",
    },
    { prompt: "$130 - 40$", answer: "90", reteach: "Count on from 40 to 130." },
    {
      prompt: "$\\sqrt{144 + 64}$ to 3 s.f.",
      answer: "14.4",
      reteach: "$\\sqrt{208}$ on the calculator.",
    },
  ],
  problem: {
    title: "The ship",
    context: "A ship sails 12 km, turns through 90°, then sails 8 km.",
    find: "How far it is from the start.",
    steps: [
      { step: "A right angle?", result: "yes" },
      { step: "So Pythagoras", result: "$\\sqrt{144 + 64}$" },
      { step: "Work out", result: "14.4" },
    ],
    answer: "14.4 km",
  },
  nonExample: {
    text: "The ship turns through 70° instead.",
    why: "No right angle: use the cosine rule.",
  },
  hinge: {
    prompt: "Sides 5 and 7 with 40° between them. Use…",
    options: [
      { text: "The sine rule", means: "40° isn't opposite either side: no pair." },
      { text: "The cosine rule", correct: true, means: "Two sides and the included angle." },
      { text: "SOH CAH TOA", means: "No right angle." },
    ],
  },
  faded: [
    {
      problem: "SAS (two sides, the angle between).",
      steps: [
        { step: "No pair", result: "cosine rule" },
        { step: "So", result: "cosine rule" },
      ],
      answer: "Cosine rule",
    },
    {
      problem: "ASA (two angles, a side).",
      steps: [
        { step: "Third angle", result: "makes a pair" },
        { step: "So", result: "sine rule" },
      ],
      answer: "Sine rule",
    },
    {
      problem: "Sides 5 and 7, 40° between. The third, 3 s.f.",
      steps: [
        { step: "Method", result: "cosine rule" },
        { step: "$25 + 49 - 70\\cos 40°$", result: "20.38" },
        { step: "Root", result: "4.51" },
      ],
      answer: "4.51",
    },
  ],
  youDo: {
    problem: "A triangle has 35°, 75° and the side opposite 75° is 9 cm. The side opposite 35°?",
    steps: [
      { step: "A right angle?", result: "no" },
      { step: "A pair?", result: "9 with 75°: sine rule" },
      { step: "Work out", result: "$\\frac{9 \\sin 35°}{\\sin 75°} = 5.34$" },
    ],
    answer: "5.34 cm",
  },
  change: [
    { prompt: "Right-angled, two sides, find the third?", answer: "Pythagoras" },
    { prompt: "Right-angled, a side and an angle?", changed: "An angle.", answer: "SOH CAH TOA" },
    {
      prompt: "No right angle, a side and its opposite angle?",
      changed: "A pair.",
      answer: "Sine rule",
    },
    { prompt: "No right angle, SAS?", changed: "No pair.", answer: "Cosine rule" },
    { prompt: "No right angle, three sides, an angle?", changed: "SSS.", answer: "Cosine rule" },
  ],
  unknown: [
    { prompt: "SAS:", answer: "Cosine rule" },
    { prompt: "ASA:", answer: "Sine rule" },
    { prompt: "SSS, find an angle:", answer: "Cosine rule" },
    { prompt: "Why find the third angle in ASA?", answer: "To pair it with the known side" },
  ],
  contexts: [
    {
      problem: "A plot has sides 20 m and 30 m with 50° between. The third side?",
      steps: [
        { step: "SAS", result: "cosine rule" },
        { step: "$400 + 900 - 1200\\cos 50°$", result: "23.0 m" },
      ],
      answer: "23.0 m",
    },
    {
      problem: "A ladder at 70° reaches 4.5 m up a wall. Its length?",
      steps: [
        { step: "Right angle", result: "sin" },
        { step: "$4.5 \\div \\sin 70°$", result: "4.79 m" },
      ],
      answer: "4.79 m",
    },
  ],
  exit: [
    { prompt: "SAS:", answer: "Cosine rule" },
    { prompt: "ASA:", answer: "Sine rule" },
    {
      prompt: "A field: sides 40 m and 50 m, 90° between. The diagonal?",
      answer: "64.0 m (Pythagoras)",
    },
  ],
};

const trig3d: TeachPlan = {
  lesson: "gh-trigonometry/trig-3d",
  preflight: [
    {
      prompt: "The diagonal of a 4 by 3 base?",
      answer: "5",
      reteach: "Pythagoras: $\\sqrt{16 + 9}$.",
    },
    {
      prompt: "$\\tan\\theta = \\frac{12}{5}$. θ to 1 d.p.?",
      answer: "67.4°",
      reteach: "Use the inverse tan key.",
    },
    {
      prompt: "tan is…",
      answer: "Opposite over adjacent",
      reteach: "TOA: tan is opposite over adjacent.",
    },
  ],
  problem: {
    title: "The angle with the base",
    context: "A box is 4 cm by 3 cm, and 12 cm tall. A straw runs corner to corner.",
    find: "The angle it makes with the base.",
    steps: [
      { step: "The straw's shadow on the base", result: "the base diagonal: 5" },
      { step: "Triangle: straw, shadow, height", result: "right-angled" },
      { step: "$\\tan\\theta = \\frac{12}{5}$", result: "67.4°" },
    ],
    answer: "67.4°",
  },
  nonExample: {
    text: "The angle between two edges of the base.",
    why: "Flat, in 2D: no shadow needed.",
  },
  hinge: {
    prompt: "Ben uses $\\tan\\theta = \\frac{5}{12}$ for the angle with the base. He gets…",
    options: [
      { text: "The angle with the base", means: "That's with the vertical." },
      {
        text: "The angle with the vertical",
        correct: true,
        means: "Use $\\frac{12}{5}$ for the base.",
      },
      { text: "No angle", means: "It is an angle, just the wrong one." },
    ],
  },
  faded: [
    {
      problem: "Cuboid 3 by 4 base: base diagonal?",
      steps: [
        { step: "Pythagoras", result: "$\\sqrt{25}$" },
        { step: "So", result: "5" },
      ],
      answer: "5",
    },
    {
      problem: "Angle with the base: the opposite is…",
      steps: [
        { step: "Above the base", result: "the height" },
        { step: "So", result: "the height" },
      ],
      answer: "The height",
    },
    {
      problem: "A 6 by 8 base, 5 tall. Long diagonal's angle with the base?",
      steps: [
        { step: "Base diagonal", result: "10" },
        { step: "$\\tan\\theta = \\frac{5}{10}$", result: "26.6°" },
        { step: "So", result: "26.6°" },
      ],
      answer: "26.6°",
    },
  ],
  youDo: {
    problem:
      "A room is 5 m by 4 m and 3 m high. The angle between a corner-to-corner wire and the floor?",
    steps: [
      { step: "The shadow on the floor", result: "$\\sqrt{41}$" },
      { step: "Triangle: wire, shadow, height", result: "opposite 3" },
      { step: "$\\tan\\theta = \\frac{3}{\\sqrt{41}}$", result: "25.1°" },
    ],
    answer: "25.1°",
  },
  change: [
    {
      prompt: "4 × 3 base, height 12: angle?",
      answer: "67.4°",
      vary: (r) => {
        const [a, b, h] = [r.int(2, 9), r.int(2, 9), r.int(2, 15)];
        const t = (Math.atan(h / Math.hypot(a, b)) * 180) / Math.PI;
        return {
          prompt: `${a} × ${b} base, height ${h}: angle?`,
          answer: `${fixed(t, 1).replace(/\.0$/, "")}°`,
        };
      },
    },
    {
      prompt: "Height 5?",
      changed: "Shorter.",
      answer: "45°",
      vary: (r) => {
        const [[a, b, d], h] = [
          r.pick([
            [3, 4, 5],
            [6, 8, 10],
            [5, 12, 13],
            [8, 15, 17],
          ] as const),
          r.int(2, 15),
        ];
        const t = (Math.atan(h / d) * 180) / Math.PI;
        return {
          prompt: `${a} × ${b} base, height ${h}: angle?`,
          answer: `${fixed(t, 1).replace(/\.0$/, "")}°`,
        };
      },
    },
    {
      prompt: "6 × 8 base, height 5?",
      changed: "Wider.",
      answer: "26.6°",
      vary: (r) => {
        const [a, b, h] = [r.int(2, 12), r.int(2, 12), r.int(2, 12)];
        const t = (Math.atan(h / Math.hypot(a, b)) * 180) / Math.PI;
        return {
          prompt: `${a} × ${b} base, height ${h}: angle?`,
          answer: `${fixed(t, 1).replace(/\.0$/, "")}°`,
        };
      },
    },
    {
      prompt: "2 × 2 base, height 2?",
      changed: "A cube.",
      answer: "35.3°",
      vary: (r) => {
        const s = r.int(3, 12);
        return { prompt: `${s} × ${s} base, height ${s}: angle?`, answer: "35.3°" };
      },
    },
    {
      prompt: "4 × 3 base, height 10?",
      changed: "10.",
      answer: "63.4°",
      vary: (r) => {
        const [[a, b, d], h] = [
          r.pick([
            [3, 4, 5],
            [6, 8, 10],
            [5, 12, 13],
          ] as const),
          r.int(2, 20),
        ];
        const t = (Math.atan(h / d) * 180) / Math.PI;
        return {
          prompt: `${b} × ${a} base, height ${h}: angle?`,
          answer: `${fixed(t, 1).replace(/\.0$/, "")}°`,
        };
      },
    },
  ],
  unknown: [
    { prompt: "First step in a 3D problem?", answer: "Find a right-angled triangle" },
    { prompt: "The shadow of a vertical edge on the base is…", answer: "A point" },
    { prompt: "A cube's long diagonal angle with the base?", answer: "35.3°" },
    { prompt: "Which length is shared by both triangles?", answer: "The base diagonal" },
  ],
  contexts: [
    {
      problem:
        "A pyramid has a 6 × 6 base and is 4 m tall. The angle a sloping edge makes with the base?",
      steps: [
        { step: "Half-diagonal", result: "$\\sqrt{18}$" },
        { step: "$\\tan\\theta = \\frac{4}{\\sqrt{18}}$", result: "43.3°" },
      ],
      answer: "43.3°",
    },
    {
      problem:
        "A tent pole 2 m high; a guy rope meets the ground 1.5 m from its base. Angle with the ground?",
      steps: [
        { step: "tan", result: "$\\frac{2}{1.5}$" },
        { step: "So", result: "53.1°" },
      ],
      answer: "53.1°",
    },
  ],
  exit: [
    { prompt: "Cuboid 3 by 4 base: base diagonal?", answer: "5" },
    { prompt: "Angle with the base: the opposite is…", answer: "The height" },
    { prompt: "A 6 × 8 box, 10 tall. Long diagonal's angle with the base?", answer: "45°" },
  ],
};

const pythagoras3d: TeachPlan = {
  lesson: "gh-trigonometry/pythagoras-3d",
  preflight: [
    { prompt: "$\\sqrt{3^2 + 4^2}$", answer: "5", reteach: "$\\sqrt{9 + 16} = \\sqrt{25}$." },
    { prompt: "$\\sqrt{5^2 + 12^2}$", answer: "13", reteach: "$\\sqrt{25 + 144} = \\sqrt{169}$." },
    {
      prompt: "$3^2 + 4^2 + 12^2$",
      answer: "169",
      reteach: "Square each, then add: $9 + 16 + 144$.",
    },
  ],
  problem: {
    title: "Will it fit?",
    context: "A box is 4 cm by 3 cm by 12 cm.",
    find: "Whether a 13.5 cm pencil fits inside.",
    steps: [
      { step: "Square the three edges", result: "16, 9, 144" },
      { step: "Add", result: "169" },
      { step: "Root", result: "13: 13.5 won't fit" },
    ],
    answer: "No: the longest space is 13 cm",
  },
  nonExample: {
    text: "The diagonal of one face.",
    why: "2D: two edges only.",
  },
  hinge: {
    prompt: "A 6 × 8 × 10 box's long diagonal is…",
    options: [
      { text: "10.5", means: "Didn't square the base diagonal." },
      { text: "14.1", correct: true, means: "$\\sqrt{100 + 100}$." },
      { text: "24", means: "Added the edges." },
    ],
  },
  faded: [
    {
      problem: "Long diagonal of a 1 × 1 × 1 cube.",
      steps: [
        { step: "Sum of squares", result: "3" },
        { step: "Root", result: "$\\sqrt3$" },
      ],
      answer: "$\\sqrt3$",
    },
    {
      problem: "A 2 × 3 × 6 box's long diagonal.",
      steps: [
        { step: "$4 + 9 + 36$", result: "49" },
        { step: "Root", result: "7" },
      ],
      answer: "7",
    },
    {
      problem: "A 10 cm cube's long diagonal, as a surd.",
      steps: [
        { step: "$3 \\times 100$", result: "300" },
        { step: "Root", result: "$\\sqrt{300}$" },
        { step: "Simplify", result: "$10\\sqrt3$" },
      ],
      answer: "$10\\sqrt3$",
    },
  ],
  youDo: {
    problem: "A room is 5 m by 4 m by 3 m. The longest pole that fits?",
    steps: [
      { step: "Square the three edges", result: "25, 16, 9" },
      { step: "Add", result: "50" },
      { step: "Root", result: "$\\sqrt{50} = 7.07$" },
    ],
    answer: "7.07 m",
  },
  change: [
    {
      prompt: "6 × 8 box: base diagonal?",
      answer: "10 cm",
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
        return { prompt: `${k * a} × ${k * b} box: base diagonal?`, answer: `${k * c} cm` };
      },
    },
    {
      prompt: "6 × 8 × 10: long diagonal, 3 s.f.?",
      changed: "3D.",
      answer: "14.1 cm",
      vary: (r) => {
        const [a, b, c] = draw(
          r,
          range(2, 15),
          3,
          (p, q, s) => p < q && q < s && !Number.isInteger(Math.sqrt(p * p + q * q + s * s)),
        );
        return {
          prompt: `${a} × ${b} × ${c}: long diagonal, 3 s.f.?`,
          answer: `${Math.sqrt(a * a + b * b + c * c).toPrecision(3)} cm`,
        };
      },
    },
    {
      prompt: "As a surd?",
      changed: "Exact.",
      answer: "$10\\sqrt2$ cm",
      vary: (r) => {
        const [a, b, c] = draw(r, range(1, 12), 3, (p, q, s) => p < q && q < s);
        const n = a * a + b * b + c * c;
        let k = 1;
        for (let i = 2; i * i <= n; i++) if (n % (i * i) === 0) k = i;
        if (k === 1 || Number.isInteger(Math.sqrt(n))) reject();
        return {
          prompt: `${a} × ${b} × ${c}: long diagonal as a surd?`,
          answer: `$${k}\\sqrt{${n / (k * k)}}$ cm`,
        };
      },
    },
    {
      prompt: "6 × 8 × 24?",
      changed: "Taller.",
      answer: "26 cm",
      vary: (r) => {
        const [a, b, c, d] = r.pick([
          [1, 2, 2, 3],
          [2, 3, 6, 7],
          [1, 4, 8, 9],
          [4, 4, 7, 9],
          [2, 6, 9, 11],
          [6, 6, 7, 11],
          [3, 4, 12, 13],
          [2, 5, 14, 15],
          [2, 10, 11, 15],
          [4, 6, 12, 14],
          [6, 8, 24, 26],
        ] as const);
        return { prompt: `${a} × ${b} × ${c}: long diagonal?`, answer: `${d} cm` };
      },
    },
    {
      prompt: "5 × 5 × 5?",
      changed: "Cube.",
      answer: "$5\\sqrt3$ cm",
      vary: (r) => {
        const s = r.int(2, 12);
        return { prompt: `${s} × ${s} × ${s}: long diagonal?`, answer: `$${s}\\sqrt3$ cm` };
      },
    },
  ],
  unknown: [
    { prompt: "$d = \\sqrt{a^2 + b^2 + c^2}$ gives…", answer: "The long diagonal" },
    {
      prompt: "Long diagonal 13, base 3 × 4. Height?",
      answer: "12",
      vary: (r) => {
        const [a, b, c, d] = r.pick([
          [1, 2, 2, 3],
          [2, 3, 6, 7],
          [1, 4, 8, 9],
          [4, 4, 7, 9],
          [2, 6, 9, 11],
          [6, 6, 7, 11],
          [3, 4, 12, 13],
          [2, 5, 14, 15],
          [2, 10, 11, 15],
          [4, 6, 12, 14],
        ] as const);
        return { prompt: `Long diagonal ${d}, base ${a} × ${b}. Height?`, answer: `${c}` };
      },
    },
    { prompt: "Does the order of a, b, c matter?", answer: "No" },
    {
      prompt: "Long diagonal of a 2 × 2 × 1 box?",
      answer: "3",
      vary: (r) => {
        const [a, b, c, d] = r.pick([
          [1, 2, 2, 3],
          [2, 3, 6, 7],
          [1, 4, 8, 9],
          [4, 4, 7, 9],
          [2, 6, 9, 11],
          [6, 6, 7, 11],
          [3, 4, 12, 13],
          [2, 10, 11, 15],
        ] as const);
        return { prompt: `Long diagonal of a ${c} × ${b} × ${a} box?`, answer: `${d}` };
      },
    },
  ],
  contexts: [
    {
      problem: "A 30 cm × 40 cm × 120 cm crate. The longest rod inside?",
      steps: [
        { step: "$900 + 1600 + 14\\,400$", result: "16 900" },
        { step: "Root", result: "130" },
      ],
      answer: "130 cm",
    },
    {
      problem: "A drone flies 6 m east, 8 m north and up 24 m. Straight-line distance?",
      steps: [
        { step: "$36 + 64 + 576$", result: "676" },
        { step: "Root", result: "26" },
      ],
      answer: "26 m",
    },
  ],
  exit: [
    { prompt: "Long diagonal of a 1 × 1 × 1 cube?", answer: "$\\sqrt3$" },
    { prompt: "A 2 × 3 × 6 box's long diagonal?", answer: "7" },
    { prompt: "A 12 × 16 × 15 box. Will a 25 cm stick fit?", answer: "Yes: exactly 25" },
  ],
};

const areaSine: TeachPlan = {
  lesson: "gh-trigonometry/area-sine",
  preflight: [
    {
      prompt: "Area of a triangle, base 9, height 4?",
      answer: "18",
      reteach: "Half of base × height: $\\frac12 \\times 36$.",
    },
    { prompt: "$\\sin 30°$", answer: "0.5", reteach: "Half-equilateral: 1 over 2." },
    {
      prompt: "$\\frac12 \\times 9 \\times 6$",
      answer: "27",
      reteach: "$9 \\times 6 = 54$, halved.",
    },
  ],
  problem: {
    title: "The garden plot",
    context: "A triangular plot has sides 9 m and 6 m, with 50° between them. There's no height.",
    find: "Its area.",
    steps: [
      { step: "Two sides and the angle between", result: "9, 6, 50°" },
      { step: "$\\frac12 ab \\sin C$", result: "$27 \\sin 50°$" },
      { step: "Work out", result: "20.7" },
    ],
    answer: "20.7 m²",
  },
  nonExample: {
    text: "A triangle with base 9 and height 4.",
    why: "The height is known: $\\frac12 bh$ is quicker.",
  },
  hinge: {
    prompt: "Sides 9 and 6, 50° between. Area…",
    options: [
      { text: "41.4", means: "Forgot the ½." },
      { text: "20.7", correct: true, means: "$\\frac12 \\times 54 \\times \\sin 50°$." },
      { text: "27", means: "Left out the sine." },
    ],
  },
  faded: [
    {
      problem: "Sides 4 and 6, 30° between.",
      steps: [
        { step: "$\\frac12 \\times 24 \\times 0.5$", result: "6" },
        { step: "So", result: "6" },
      ],
      answer: "6",
    },
    {
      problem: "Sides 2 and 2, 90° between.",
      steps: [
        { step: "$\\sin 90° = 1$", result: "$\\frac12 \\times 4$" },
        { step: "So", result: "2" },
      ],
      answer: "2",
    },
    {
      problem: "Area 15, sides 6 and 10. The angle between (acute)?",
      steps: [
        { step: "$\\sin C = \\frac{2 \\times 15}{60}$", result: "0.5" },
        { step: "Inverse", result: "30°" },
        { step: "So", result: "30°" },
      ],
      answer: "30°",
    },
  ],
  youDo: {
    problem: "A sail has sides 8 m and 5 m with 120° between them. Its area, 3 s.f.?",
    steps: [
      { step: "Two sides and the angle between", result: "8, 5, 120°" },
      { step: "$\\frac12 ab \\sin C$", result: "$20 \\sin 120°$" },
      { step: "Work out", result: "17.3" },
    ],
    answer: "17.3 m²",
  },
  change: [
    {
      prompt: "Sides 9, 6, 50°: area?",
      answer: "20.7",
      vary: (r) => {
        const [a, b, t] = [r.int(4, 15), r.int(3, 12), r.int(20, 80)];
        return {
          prompt: `Sides ${a}, ${b}, ${t}°: area?`,
          answer: ((a * b * Math.sin((t * Math.PI) / 180)) / 2).toPrecision(3),
        };
      },
    },
    {
      prompt: "Sides 9, 6, 130°?",
      changed: "Obtuse.",
      answer: "20.7",
      vary: (r) => {
        const [a, b, t] = [r.int(4, 15), r.int(3, 12), r.int(100, 160)];
        return {
          prompt: `Sides ${a}, ${b}, ${t}°: area?`,
          answer: ((a * b * Math.sin((t * Math.PI) / 180)) / 2).toPrecision(3),
        };
      },
    },
    {
      prompt: "Sides 10, 6, 90°?",
      changed: "Right angle.",
      answer: "30",
      vary: (r) => {
        const [a, b] = [r.int(3, 15), r.int(2, 12)];
        return { prompt: `Sides ${a}, ${b}, 90°: area?`, answer: tn((a * b) / 2) };
      },
    },
    {
      prompt: "Sides 10, 7, 35°?",
      changed: "New.",
      answer: "20.1",
      vary: (r) => {
        const [a, b, t] = [r.int(4, 15), r.int(3, 12), r.int(20, 80)];
        return {
          prompt: `Sides ${a}, ${b}, ${t}°: area?`,
          answer: ((a * b * Math.sin((t * Math.PI) / 180)) / 2).toPrecision(3),
        };
      },
    },
    {
      prompt: "Sides 9, 6, 30°?",
      changed: "30°.",
      answer: "13.5",
      vary: (r) => {
        const [a, b] = [r.int(3, 15), r.int(2, 12)];
        return { prompt: `Sides ${a}, ${b}, 30°: area?`, answer: tn((a * b) / 4) };
      },
    },
  ],
  unknown: [
    { prompt: "The angle in $\\frac12 ab \\sin C$ is…", answer: "Between a and b" },
    { prompt: "Why do 50° and 130° give the same area?", answer: "$\\sin 50° = \\sin 130°$" },
    {
      prompt: "Area 12, sides 6 and 8. sin C?",
      answer: "0.5",
      vary: (r) => {
        const [a, b, s] = [
          r.int(2, 12),
          r.int(2, 12),
          r.pick([0.5, 0.25, 0.75, 0.2, 0.4, 0.6, 0.8]),
        ];
        const area = (a * b * s) / 2;
        if (!Number.isInteger(area)) reject();
        return { prompt: `Area ${area}, sides ${a} and ${b}. sin C?`, answer: tn(s) };
      },
    },
    {
      prompt: "An equilateral triangle, side 12: area, 3 s.f.?",
      answer: "62.4",
      vary: (r) => {
        const s = r.int(2, 20);
        return {
          prompt: `An equilateral triangle, side ${s}: area, 3 s.f.?`,
          answer: ((Math.sqrt(3) / 4) * s * s).toPrecision(3),
        };
      },
    },
  ],
  contexts: [
    {
      problem: "A park is a triangle: paths of 40 m and 50 m meet at 70°. Its area, 3 s.f.?",
      steps: [
        { step: "$\\frac12 \\times 2000 \\times \\sin 70°$", result: "939.7" },
        { step: "Round", result: "940" },
      ],
      answer: "940 m²",
    },
    {
      problem: "A roof gable: sides 5 m and 5 m, 100° at the top. Area, 3 s.f.?",
      steps: [
        { step: "$\\frac12 \\times 25 \\times \\sin 100°$", result: "12.31" },
        { step: "Round", result: "12.3" },
      ],
      answer: "12.3 m²",
    },
  ],
  exit: [
    { prompt: "Sides 4 and 6, 30° between: area?", answer: "6" },
    { prompt: "The angle in $\\frac12 ab \\sin C$ is…", answer: "Between a and b" },
    { prompt: "A plot: sides 10 m and 7 m, 35° between. Area, 3 s.f.?", answer: "20.1 m²" },
  ],
};

export const ghTrigonometryPlans: TeachPlan[] = [
  sineRule,
  cosineRule,
  anyTriangle,
  trig3d,
  pythagoras3d,
  areaSine,
];
