// Teacher plans for GCSE Higher, Transformations and similarity: negative scale factors, combined
// transformations, and area and volume scale factors. Each opens with the pupil lesson's
// real-world problem.
import type { TeachPlan } from "./teach-plan.ts";
import { tn, fr, pt } from "./vary.ts";

const negativeEnlargement: TeachPlan = {
  lesson: "gh-transformations/negative-enlargement",
  preflight: [
    {
      prompt: "(3, 1) enlarged by 2, centre (0, 0): new x?",
      answer: "6",
      reteach: "Times the distance from the centre by 2.",
    },
    { prompt: "$-2 \\times 3$", answer: "−6", reteach: "Different signs multiply to a negative." },
    {
      prompt: "(2, 4) rotated 180° about (0, 0)?",
      answer: "(−2, −4)",
      reteach: "A half turn changes both signs.",
    },
  ],
  problem: {
    title: "The camera lens",
    context:
      "A camera lens turns an image upside down through a point and shrinks it to half size.",
    find: "An exact description of that.",
    steps: [
      { step: "From the centre to each point", result: "the lens is the centre" },
      { step: "Negative: back through the centre", result: "upside down" },
      { step: "Half size", result: "scale factor $-\\frac12$" },
    ],
    answer: "Enlargement, scale factor $-\\frac12$, centre the lens",
  },
  nonExample: {
    text: "Scale factor 2.",
    why: "Positive: same side of the centre, the right way up.",
  },
  hinge: {
    prompt: "B is A upside down on the other side, twice as big. The scale factor is…",
    options: [
      { text: "2", means: "Missed the flip through the centre." },
      { text: "−2", correct: true, means: "Twice as big, through the centre." },
      { text: "$-\\frac12$", means: "That's B back to A." },
    ],
  },
  faded: [
    {
      problem: "SF −2, centre (0, 0): (3, 2) →",
      steps: [
        { step: "× −2", result: "both coordinates" },
        { step: "So", result: "(−6, −4)" },
      ],
      answer: "(−6, −4)",
    },
    {
      problem: "SF −½, centre (0, 0): (4, −6) →",
      steps: [
        { step: "× −½", result: "−2 and 3" },
        { step: "So", result: "(−2, 3)" },
      ],
      answer: "(−2, 3)",
    },
    {
      problem: "SF −3: lengths scale by…",
      steps: [
        { step: "Size", result: "the number without the sign" },
        { step: "So", result: "3" },
        { step: "Direction", result: "through the centre" },
      ],
      answer: "3",
    },
  ],
  youDo: {
    problem: "A has corners (1, 1), (3, 1), (1, 2). Enlarge by −2, centre (0, 0).",
    steps: [
      { step: "From the centre to each point", result: "the coordinates" },
      { step: "× −2", result: "(−2, −2), (−6, −2), (−2, −4)" },
      { step: "Plot", result: "upside down, opposite side" },
    ],
    answer: "(−2, −2), (−6, −2), (−2, −4)",
  },
  change: [
    {
      prompt: "Upside down, twice the size: SF?",
      answer: "−2",
      vary: (r) => {
        const [w, k] = r.pick([
          ["twice", 2],
          ["three times", 3],
          ["four times", 4],
          ["five times", 5],
        ] as const);
        return { prompt: `Upside down, ${w} the size: SF?`, answer: tn(-k) };
      },
    },
    {
      prompt: "Same way up, twice: SF?",
      changed: "Not flipped.",
      answer: "2",
      vary: (r) => {
        const [w, k] = r.pick([
          ["three times", 3],
          ["four times", 4],
          ["five times", 5],
          ["ten times", 10],
        ] as const);
        return { prompt: `Same way up, ${w} the size: SF?`, answer: `${k}` };
      },
    },
    { prompt: "Upside down, same size: SF?", changed: "Same size.", answer: "−1" },
    {
      prompt: "Upside down, half size: SF?",
      changed: "Smaller.",
      answer: "$-\\frac12$",
      vary: (r) => {
        const [w, k] = r.pick([
          ["half", 2],
          ["a third of the", 3],
          ["a quarter of the", 4],
          ["a fifth of the", 5],
        ] as const);
        return { prompt: `Upside down, ${w} size: SF?`, answer: `$-${fr(1, k)}$` };
      },
    },
    {
      prompt: "Same way up, half size: SF?",
      changed: "Not flipped.",
      answer: "$\\frac12$",
      vary: (r) => {
        const [w, k] = r.pick([
          ["half", 2],
          ["a third of the", 3],
          ["a quarter of the", 4],
          ["a fifth of the", 5],
        ] as const);
        return { prompt: `Same way up, ${w} size: SF?`, answer: `$${fr(1, k)}$` };
      },
    },
  ],
  unknown: [
    { prompt: "SF −1, centre (0, 0) is the same as…", answer: "Rotation 180° about (0, 0)" },
    { prompt: "SF −½ makes the image…", answer: "Half size, on the other side" },
    {
      prompt: "(2, 3) → (−6, −9), centre (0, 0). SF?",
      answer: "−3",
      vary: (r) => {
        const [x, y, k] = [r.int(1, 6), r.int(1, 6), r.int(-5, -2)];
        return { prompt: `${pt(x, y)} → ${pt(k * x, k * y)}, centre (0, 0). SF?`, answer: tn(k) };
      },
    },
    {
      prompt: "A to B is SF −2. B to A?",
      answer: "$-\\frac12$",
      vary: (r) => {
        const k = r.pick([-5, -4, -3, -2, 2, 3, 4, 5, 10]);
        return { prompt: `A to B is SF ${tn(k)}. B to A?`, answer: `$${fr(1, k)}$` };
      },
    },
  ],
  contexts: [
    {
      problem: "A pinhole camera shows a 2 m tree as 4 cm upside down. Scale factor?",
      steps: [
        { step: "4 cm ÷ 200 cm", result: "$\\frac{1}{50}$" },
        { step: "Upside down", result: "$-\\frac{1}{50}$" },
      ],
      answer: "$-\\frac{1}{50}$",
    },
    {
      problem: "A projector: SF −3 through the lens. A 2 cm slide shape. Image size?",
      steps: [
        { step: "× 3", result: "6 cm" },
        { step: "Orientation", result: "upside down" },
      ],
      answer: "6 cm, upside down",
    },
  ],
  exit: [
    { prompt: "SF −2, centre (0, 0): (3, 2) →", answer: "(−6, −4)" },
    { prompt: "SF −½ makes the image…", answer: "Half size, on the other side" },
    { prompt: "A lens flips a 10 cm object to 5 cm, upside down. SF?", answer: "$-\\frac12$" },
  ],
};

const combined: TeachPlan = {
  lesson: "gh-transformations/combined",
  preflight: [
    {
      prompt: "(3, 2) reflected in the x-axis?",
      answer: "(3, −2)",
      reteach: "The x-axis flip changes the sign of y.",
    },
    {
      prompt: "(3, −2) reflected in the y-axis?",
      answer: "(−3, −2)",
      reteach: "The y-axis flip changes the sign of x.",
    },
    {
      prompt: "(x, y) → (−x, −y) is…",
      answer: "Rotation 180° about (0, 0)",
      reteach: "A half turn changes both signs.",
    },
  ],
  problem: {
    title: "Two flips",
    context: "A flag is flipped in the x-axis, then in the y-axis.",
    find: "The single move that does the same.",
    steps: [
      { step: "Do the first", result: "(x, y) → (x, −y)" },
      { step: "Then the second", result: "→ (−x, −y)" },
      { step: "Describe one move", result: "rotation 180° about (0, 0)" },
    ],
    answer: "Rotation 180° about (0, 0)",
  },
  nonExample: {
    text: "Two translations.",
    why: "They just add up: one translation. Nothing new to name.",
  },
  hinge: {
    prompt: "Reflect in $x = 1$, then in $x = 3$. The single move is…",
    options: [
      { text: "No change", means: "Parallel reflections don't cancel." },
      { text: "Translation 4 right", correct: true, means: "Twice the gap between the lines." },
      { text: "Rotation 180°", means: "That's for perpendicular mirrors." },
    ],
  },
  faded: [
    {
      problem: "Reflect (2, 5) in the y-axis, then the x-axis.",
      steps: [
        { step: "y-axis", result: "(−2, 5)" },
        { step: "x-axis", result: "(−2, −5)" },
      ],
      answer: "(−2, −5)",
    },
    {
      problem: "Invariant points of a 90° rotation about (1, 1)?",
      steps: [
        { step: "Everything turns", result: "except the centre" },
        { step: "So", result: "only (1, 1)" },
      ],
      answer: "Only (1, 1)",
    },
    {
      problem: "Rotate 90° clockwise, then 90° clockwise again, about (0, 0).",
      steps: [
        { step: "Add the turns", result: "180°" },
        { step: "So", result: "rotation 180°, centre (0, 0)" },
        { step: "Check", result: "(1, 0) → (0, −1) → (−1, 0) ✓" },
      ],
      answer: "Rotation 180° about (0, 0)",
    },
  ],
  youDo: {
    problem:
      "Reflect in $y = x$, then rotate 180° about (0, 0). Find the image of (3, 1) and one move.",
    steps: [
      { step: "Do the first", result: "(1, 3)" },
      { step: "Then the second", result: "(−1, −3)" },
      { step: "Describe one move", result: "reflection in $y = -x$" },
    ],
    answer: "(−1, −3); reflection in $y = -x$",
  },
  change: [
    {
      prompt: "Invariant points: reflection in $y = x$?",
      answer: "Every point on $y = x$",
      vary: (r) => {
        const line = r.pick(["y = -x", "x = 2", "x = -3", "y = 4", "y = -1", "x = 5", "y = 2"]);
        return {
          prompt: `Invariant points: reflection in $${line}$?`,
          answer: `Every point on $${line}$`,
        };
      },
    },
    {
      prompt: "Rotation 90° about (0, 0)?",
      changed: "Rotation.",
      answer: "Only (0, 0)",
      vary: (r) => {
        const [t, a, b] = [r.pick([90, 180, 270]), r.int(-4, 4), r.int(-4, 4)];
        return {
          prompt: `Invariant points: rotation ${t}° about ${pt(a, b)}?`,
          answer: `Only ${pt(a, b)}`,
        };
      },
    },
    { prompt: "A translation?", changed: "Slide.", answer: "None" },
    {
      prompt: "Enlargement SF 3, centre (1, 1)?",
      changed: "Enlargement.",
      answer: "Only (1, 1)",
      vary: (r) => {
        const [k, a, b] = [r.pick([-2, 2, 3, 4, 0.5]), r.int(-4, 5), r.int(-4, 5)];
        return {
          prompt: `Invariant points: enlargement SF ${tn(k)}, centre ${pt(a, b)}?`,
          answer: `Only ${pt(a, b)}`,
        };
      },
    },
    {
      prompt: "Reflection in the x-axis?",
      changed: "x-axis.",
      answer: "Every point on the x-axis",
      vary: (r) => {
        const line = r.pick(["x = 1", "x = -2", "y = 3", "y = -4", "x = 4", "y = 1"]);
        return {
          prompt: `Invariant points: reflection in $${line}$?`,
          answer: `Every point on $${line}$`,
        };
      },
    },
  ],
  unknown: [
    { prompt: "Two reflections in parallel lines make…", answer: "A translation" },
    { prompt: "Two reflections in perpendicular lines make…", answer: "A rotation of 180°" },
    { prompt: "Translate by a, then by b. One move?", answer: "Translate by a + b" },
    { prompt: "Does the order of two transformations matter?", answer: "Often, yes" },
  ],
  contexts: [
    {
      problem: "A tile is reflected in $x = 2$, then $x = 5$. One move?",
      steps: [
        { step: "Gap", result: "3" },
        { step: "Twice", result: "translation 6 right" },
      ],
      answer: "Translation 6 right",
    },
    {
      problem: "A logo is rotated 90° then 270° about the same point. One move?",
      steps: [
        { step: "Total", result: "360°" },
        { step: "So", result: "no change" },
      ],
      answer: "No change",
    },
  ],
  exit: [
    { prompt: "Invariant points of a 90° rotation about (1, 1)?", answer: "Only (1, 1)" },
    { prompt: "Reflect in y-axis, then x-axis: (2, 5) →", answer: "(−2, −5)" },
    {
      prompt: "Two mirrors along $y = 0$ and $x = 0$. One move?",
      answer: "Rotation 180° about (0, 0)",
    },
  ],
};

const areaVolumeSf: TeachPlan = {
  lesson: "gh-transformations/area-volume-sf",
  preflight: [
    {
      prompt: "Length scale factor from 10 cm to 20 cm?",
      answer: "2",
      reteach: "Big ÷ small: $20 \\div 10$.",
    },
    { prompt: "$2^3$", answer: "8", reteach: "$2 \\times 2 \\times 2$." },
    { prompt: "$\\sqrt[3]{27}$", answer: "3", reteach: "Which number cubed makes 27? Three." },
  ],
  problem: {
    title: "Similar jugs",
    context:
      "Two jugs are the same shape. The small one is 10 cm tall and holds 500 cm³. The large one is 20 cm tall.",
    find: "How much the large one holds.",
    steps: [
      { step: "Length scale factor k", result: "2" },
      { step: "Volume × $k^3$", result: "× 8" },
      { step: "Multiply", result: "$500 \\times 8 = 4000$" },
    ],
    answer: "4000 cm³",
  },
  nonExample: {
    text: "A jug twice as tall but the same width.",
    why: "Not similar: only one length doubled. $k^3$ doesn't apply.",
  },
  hinge: {
    prompt: "Similar tins hold 16 and 128 cm³. The small is 3 cm tall. The large is…",
    options: [
      { text: "24 cm", means: "Used the volume factor for lengths." },
      { text: "6 cm", correct: true, means: "$k = \\sqrt[3]{8} = 2$." },
      { text: "8.5 cm", means: "Used the square root." },
    ],
  },
  faded: [
    {
      problem: "Lengths × 5: area ×?",
      steps: [
        { step: "$k^2$", result: "25" },
        { step: "So", result: "25" },
      ],
      answer: "25",
    },
    {
      problem: "Area factor 16: length factor?",
      steps: [
        { step: "Square root", result: "4" },
        { step: "So", result: "4" },
      ],
      answer: "4",
    },
    {
      problem: "Areas 16 and 144. The volume factor?",
      steps: [
        { step: "Area factor", result: "9" },
        { step: "k", result: "3" },
        { step: "$k^3$", result: "27" },
      ],
      answer: "27",
    },
  ],
  youDo: {
    problem:
      "Two similar statues: heights 30 cm and 90 cm. The small needs 50 g of paint. The large?",
    steps: [
      { step: "Length scale factor k", result: "3" },
      { step: "Paint covers area: × $k^2$", result: "× 9" },
      { step: "Multiply", result: "450 g" },
    ],
    answer: "450 g",
  },
  change: [
    {
      prompt: "Volumes 16 and 128: length factor?",
      answer: "2",
      vary: (r) => {
        const [a, k] = [r.int(1, 6), r.int(2, 4)];
        return { prompt: `Volumes ${a} and ${a * k ** 3}: length factor?`, answer: `${k}` };
      },
    },
    {
      prompt: "Areas 16 and 144?",
      changed: "Areas.",
      answer: "3",
      vary: (r) => {
        const [a, k] = [r.int(2, 9), r.int(2, 5)];
        return { prompt: `Areas ${a} and ${a * k * k}: length factor?`, answer: `${k}` };
      },
    },
    {
      prompt: "Volumes 2 and 54?",
      changed: "54.",
      answer: "3",
      vary: (r) => {
        const [a, k] = [r.int(2, 9), r.int(2, 5)];
        return { prompt: `Volumes ${a} and ${a * k ** 3}: length factor?`, answer: `${k}` };
      },
    },
    {
      prompt: "Areas 50 and 2?",
      changed: "Smaller.",
      answer: "$\\frac15$",
      vary: (r) => {
        const [a, k] = [r.int(2, 9), r.int(2, 5)];
        return { prompt: `Areas ${a * k * k} and ${a}: length factor?`, answer: `$${fr(1, k)}$` };
      },
    },
    {
      prompt: "Volumes 1000 and 1?",
      changed: "Much smaller.",
      answer: "$\\frac{1}{10}$",
      vary: (r) => {
        const [a, k] = [r.int(1, 5), r.int(2, 10)];
        return {
          prompt: `Volumes ${tn(a * k ** 3)} and ${a}: length factor?`,
          answer: `$${fr(1, k)}$`,
        };
      },
    },
  ],
  unknown: [
    {
      prompt: "Small: 3 cm³. Lengths × 2. Large?",
      answer: "24 cm³",
      vary: (r) => {
        const [v, k] = [r.int(2, 9), r.int(2, 5)];
        return {
          prompt: `Small: ${v} cm³. Lengths × ${k}. Large?`,
          answer: `${tn(v * k ** 3)} cm³`,
        };
      },
    },
    {
      prompt: "Area factor 25: volume factor?",
      answer: "125",
      vary: (r) => {
        const k = r.int(2, 10);
        return { prompt: `Area factor ${k * k}: volume factor?`, answer: tn(k ** 3) };
      },
    },
    {
      prompt: "Volume factor 64: area factor?",
      answer: "16",
      vary: (r) => {
        const k = r.int(2, 10);
        return { prompt: `Volume factor ${tn(k ** 3)}: area factor?`, answer: `${k * k}` };
      },
    },
    {
      prompt: "Surface area 20, lengths × 3: new area?",
      answer: "180",
      vary: (r) => {
        const [a, k] = [r.int(5, 40), r.int(2, 5)];
        return { prompt: `Surface area ${a}, lengths × ${k}: new area?`, answer: `${a * k * k}` };
      },
    },
  ],
  contexts: [
    {
      problem: "A model car is 1 : 20. The real car's paint covers 12 m². The model's?",
      steps: [
        { step: "Area factor", result: "400" },
        { step: "÷", result: "0.03 m²" },
      ],
      answer: "0.03 m² (300 cm²)",
    },
    {
      problem: "Similar bottles: 200 ml and 1600 ml. The small is 12 cm tall. The large?",
      steps: [
        { step: "Volume factor 8", result: "k = 2" },
        { step: "× 2", result: "24 cm" },
      ],
      answer: "24 cm",
    },
  ],
  exit: [
    { prompt: "Lengths × 5: area ×?", answer: "25" },
    { prompt: "Area factor 16: length factor?", answer: "4" },
    {
      prompt: "Similar cones hold 40 and 320 cm³. The small is 5 cm tall. The large?",
      answer: "10 cm",
    },
  ],
};

export const ghTransformationsPlans: TeachPlan[] = [negativeEnlargement, combined, areaVolumeSf];
