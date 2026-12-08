// Teacher plans for GCSE Foundation, Congruence and similarity: scaling lengths, areas and volumes,
// congruent triangles and similar shapes. Each opens with the pupil lesson's real-world problem.
import type { TeachPlan } from "./teach-plan.ts";
import { tn, fr, range, draw } from "./vary.ts";

const ratio: TeachPlan = {
  lesson: "gf-similarity/ratio",
  preflight: [
    {
      prompt: "Work out $2^2$.",
      answer: "4",
      reteach: "Squared means times by itself: $2 \\times 2$.",
    },
    {
      prompt: "Work out $2^3$.",
      answer: "8",
      reteach: "Cubed means three of them multiplied: $2 \\times 2 \\times 2$.",
    },
    {
      prompt: "A cube has side 1 cm. Its volume?",
      answer: "1 cm³",
      reteach: "Length times width times height: $1 \\times 1 \\times 1$.",
    },
  ],
  problem: {
    title: "The bigger box",
    context:
      "A box is made twice as long, twice as wide and twice as tall. Most people guess it holds twice as much.",
    find: "How many times more it holds.",
    steps: [
      { step: "Find the length scale factor", result: "$k = 2$" },
      { step: "Areas: $k^2$", result: "4 times" },
      { step: "Volumes: $k^3$", result: "8 times" },
    ],
    answer: "8 times as much",
  },
  nonExample: {
    text: "A box made twice as long only.",
    why: "Only one length changes: the volume just doubles. k³ needs every length scaled.",
  },
  hinge: {
    prompt:
      "Rugs 1 m and 3 m long are similar. The small one costs £20, priced by area. The big one?",
    options: [
      { text: "£60", means: "Used the length scale factor." },
      { text: "£120", means: "Used $3 \\times 2$ for the area factor." },
      { text: "£180", correct: true, means: "Area factor $3^2 = 9$." },
    ],
  },
  faded: [
    {
      problem: "Lengths × 4. Areas ×?",
      steps: [
        { step: "k", result: "4" },
        { step: "$k^2$", result: "16" },
      ],
      answer: "16",
    },
    {
      problem: "Lengths × 3. Volumes ×?",
      steps: [
        { step: "k", result: "3" },
        { step: "$k^3$", result: "27" },
      ],
      answer: "27",
    },
    {
      problem: "Lengths × ½. Areas ×?",
      steps: [
        { step: "k", result: "½" },
        { step: "$k^2$", result: "$\\frac14$" },
        { step: "So", result: "0.25" },
      ],
      answer: "0.25",
    },
  ],
  youDo: {
    problem:
      "A model house is $\\frac{1}{10}$ the length of the real one. Its roof has area 0.5 m². The real roof?",
    steps: [
      { step: "Find the length scale factor", result: "$k = 10$" },
      { step: "Areas: $k^2$", result: "100" },
      { step: "Going bigger: multiply", result: "$0.5 \\times 100 = 50$" },
    ],
    answer: "50 m²",
  },
  change: [
    {
      prompt: "Lengths × 3. Areas ×?",
      answer: "9",
      vary: (r) => {
        const k = r.int(2, 12);
        return { prompt: `Lengths × ${k}. Areas ×?`, answer: `${k * k}` };
      },
    },
    {
      prompt: "Lengths × 7. Areas ×?",
      changed: "7.",
      answer: "49",
      vary: (r) => {
        const k = r.int(2, 12);
        return { prompt: `Lengths × ${k}. Areas ×?`, answer: `${k * k}` };
      },
    },
    {
      prompt: "Lengths × 10. Areas ×?",
      changed: "10.",
      answer: "100",
      vary: (r) => {
        const k = r.int(2, 12);
        return { prompt: `Lengths × ${k}. Areas ×?`, answer: `${k * k}` };
      },
    },
    {
      prompt: "Lengths × 10. Volumes ×?",
      changed: "Volume.",
      answer: "1000",
      vary: (r) => {
        const k = r.int(2, 10);
        return { prompt: `Lengths × ${k}. Volumes ×?`, answer: tn(k ** 3) };
      },
    },
    {
      prompt: "Lengths × ½. Volumes ×?",
      changed: "Smaller.",
      answer: "$\\frac18$",
      vary: (r) => {
        const k = r.int(2, 5);
        return { prompt: `Lengths × $${fr(1, k)}$. Volumes ×?`, answer: `$${fr(1, k ** 3)}$` };
      },
    },
  ],
  unknown: [
    {
      prompt: "Lengths $1 : 2$. Areas?",
      answer: "$1 : 4$",
      vary: (r) => {
        const k = r.int(2, 10);
        return { prompt: `Lengths $1 : ${k}$. Areas?`, answer: `$1 : ${k * k}$` };
      },
    },
    {
      prompt: "Areas × 25. Lengths ×?",
      answer: "5",
      vary: (r) => {
        const k = r.int(2, 12);
        return { prompt: `Areas × ${k * k}. Lengths ×?`, answer: `${k}` };
      },
    },
    {
      prompt: "Volumes × 8. Lengths ×?",
      answer: "2",
      vary: (r) => {
        const k = r.int(2, 10);
        return { prompt: `Volumes × ${tn(k ** 3)}. Lengths ×?`, answer: `${k}` };
      },
    },
    {
      prompt: "Volumes × 64. Areas ×?",
      answer: "16",
      vary: (r) => {
        const k = r.int(2, 10);
        return { prompt: `Volumes × ${tn(k ** 3)}. Areas ×?`, answer: `${k * k}` };
      },
    },
  ],
  contexts: [
    {
      problem: "A pizza 20 cm across costs £5. One 40 cm across, priced by area?",
      steps: [
        { step: "k", result: "2" },
        { step: "$k^2 = 4$", result: "£20" },
      ],
      answer: "£20",
    },
    {
      problem: "A mug holds 300 ml. A similar mug is 2 times as tall. How much does it hold?",
      steps: [
        { step: "$k^3$", result: "8" },
        { step: "Multiply", result: "2400 ml" },
      ],
      answer: "2400 ml",
    },
  ],
  exit: [
    { prompt: "Lengths × 4. Areas ×?", answer: "16" },
    { prompt: "Lengths × 2. Volumes ×?", answer: "8" },
    {
      prompt: "A paint tin is 3 times as tall as a similar sample pot. How many pots fill it?",
      answer: "27",
    },
  ],
};

const congruence: TeachPlan = {
  lesson: "gf-similarity/congruence",
  preflight: [
    {
      prompt: "Congruent shapes are…",
      answer: "Identical in shape and size",
      reteach: "Cut one out and it fits exactly on the other.",
    },
    {
      prompt: "Same three angles: must the triangles be congruent?",
      answer: "No",
      reteach: "One could be an enlargement: same shape, bigger.",
    },
    {
      prompt: "The longest side of a right-angled triangle?",
      answer: "The hypotenuse",
      reteach: "It is opposite the right angle, and always the longest.",
    },
  ],
  problem: {
    title: "The roof trusses",
    context: "A builder checks that two roof trusses match: AB = DE, BC = EF and AC = DF.",
    find: "Whether they're exactly the same, and why.",
    steps: [
      { step: "List the matching sides and angles", result: "three pairs of sides" },
      { step: "Match them to a test", result: "SSS" },
      { step: "Write each fact with a reason", result: "all given, so congruent (SSS)" },
    ],
    answer: "Yes: congruent by SSS",
  },
  nonExample: {
    text: "Both trusses have angles 30°, 60°, 90°.",
    why: "Angles alone fix the shape, not the size: one could be bigger.",
  },
  hinge: {
    prompt: "Which does NOT prove two triangles congruent?",
    options: [
      { text: "SAS", means: "That is a test." },
      { text: "AAA", correct: true, means: "Similar, not necessarily congruent." },
      { text: "RHS", means: "That is a test." },
    ],
  },
  faded: [
    {
      problem: "AB = DE, BC = EF, ∠ABC = ∠DEF. Congruent?",
      steps: [
        { step: "The angle is between the sides", result: "included" },
        { step: "Test", result: "SAS" },
      ],
      answer: "Yes: SAS",
    },
    {
      problem: "Right angle, hypotenuse 10, side 6 in both. Congruent?",
      steps: [
        { step: "Right angle, hypotenuse, side", result: "R, H, S" },
        { step: "Test", result: "RHS" },
      ],
      answer: "Yes: RHS",
    },
    {
      problem: "Two angles and the side between them match. Congruent?",
      steps: [
        { step: "List", result: "A, S, A" },
        { step: "Side between?", result: "yes" },
        { step: "Test", result: "ASA" },
      ],
      answer: "Yes: ASA",
    },
  ],
  youDo: {
    problem: "PQ = XY = 5 cm, ∠P = ∠X = 40°, PR = XZ = 7 cm. Congruent? Which test?",
    steps: [
      { step: "List the matching sides and angles", result: "side, angle, side" },
      { step: "Match them to a test", result: "the angle is between: SAS" },
      { step: "Write each fact with a reason", result: "all given, so congruent" },
    ],
    answer: "Yes: SAS",
  },
  change: [
    { prompt: "All three sides equal?", answer: "Yes: SSS" },
    { prompt: "Two sides and the angle between?", changed: "An angle.", answer: "Yes: SAS" },
    { prompt: "Two sides, angle not between?", changed: "Angle moves.", answer: "Not necessarily" },
    { prompt: "Two angles and a side?", changed: "Two angles.", answer: "Yes: ASA" },
    { prompt: "All three angles?", changed: "No sides.", answer: "Not necessarily" },
  ],
  unknown: [
    { prompt: "Two sides and the included angle:", answer: "SAS" },
    { prompt: "Why is AAA not a test?", answer: "The sizes could differ" },
    { prompt: "Congruent triangles: are their areas equal?", answer: "Yes" },
    { prompt: "Name the four tests.", answer: "SSS, SAS, ASA, RHS" },
  ],
  contexts: [
    {
      problem:
        "Two ramps each have a right angle, a 5 m slope and 3 m height. Same shape and size?",
      steps: [
        { step: "Right angle, hypotenuse, side", result: "RHS" },
        { step: "So", result: "congruent" },
      ],
      answer: "Yes: RHS",
    },
    {
      problem: "Two kite halves share a side, with the other sides equal in pairs. Congruent?",
      steps: [
        { step: "Shared side", result: "equal" },
        { step: "Three pairs of sides", result: "SSS" },
      ],
      answer: "Yes: SSS",
    },
  ],
  exit: [
    { prompt: "Two sides and the included angle", answer: "SAS" },
    { prompt: "Which does NOT prove congruence: SSS, AAA, ASA?", answer: "AAA" },
    { prompt: "Two shelf brackets: right angle, 30 cm slope, 18 cm side. Test?", answer: "RHS" },
  ],
};

const similar: TeachPlan = {
  lesson: "gf-similarity/similar",
  preflight: [
    {
      prompt: "Work out $15 \\div 3$.",
      answer: "5",
      reteach: "How many 3s in 15? Count in threes: 5.",
    },
    { prompt: "Work out $2 \\times 5$.", answer: "10", reteach: "Two lots of 5: $5 + 5 = 10$." },
    {
      prompt: "Work out $9 \\div 1.5$.",
      answer: "6",
      reteach: "Times both by 2: $18 \\div 3 = 6$.",
    },
  ],
  problem: {
    title: "The tree's shadow",
    context: "A 2 m pole casts a 3 m shadow. At the same time, a tree casts a 15 m shadow.",
    find: "How tall the tree is.",
    steps: [
      { step: "Find a pair of matching sides", result: "shadows: 3 m and 15 m" },
      { step: "Scale factor = big ÷ small", result: "$15 \\div 3 = 5$" },
      { step: "Multiply to go bigger", result: "$2 \\times 5 = 10$" },
    ],
    answer: "10 m",
  },
  nonExample: {
    text: "A 2 m pole and a 15 m shadow at different times of day.",
    why: "The sun's angle changes: the triangles aren't similar.",
  },
  hinge: {
    prompt: "8 cm ↔ 12 cm, and ? ↔ 9 cm, with ? on the small shape. ? is…",
    options: [
      { text: "13.5 cm", means: "Multiplied: but ? is on the small shape." },
      { text: "6 cm", correct: true, means: "$9 \\div 1.5$." },
      { text: "5 cm", means: "Took away 4." },
    ],
  },
  faded: [
    {
      problem: "4 cm ↔ 12 cm; 5 cm ↔ ?",
      steps: [
        { step: "Scale factor", result: "3" },
        { step: "Bigger: ×", result: "15 cm" },
      ],
      answer: "15 cm",
    },
    {
      problem: "10 cm ↔ 5 cm; 8 cm ↔ ?",
      steps: [
        { step: "Scale factor", result: "2" },
        { step: "Smaller: ÷", result: "4 cm" },
      ],
      answer: "4 cm",
    },
    {
      problem: "6 cm ↔ 9 cm; 10 cm ↔ ?",
      steps: [
        { step: "Scale factor", result: "1.5" },
        { step: "Bigger or smaller?", result: "bigger" },
        { step: "Multiply", result: "15 cm" },
      ],
      answer: "15 cm",
    },
  ],
  youDo: {
    problem: "A photo 10 cm wide and 6 cm tall is enlarged to 25 cm wide. How tall?",
    steps: [
      { step: "Find a pair of matching sides", result: "widths: 10 and 25" },
      { step: "Scale factor = big ÷ small", result: "2.5" },
      { step: "Multiply to go bigger", result: "$6 \\times 2.5 = 15$" },
    ],
    answer: "15 cm",
  },
  change: [
    {
      prompt: "3 ↔ 6; 2 ↔ x. x?",
      answer: "4",
      vary: (r) => {
        const [[a, b], k] = [draw(r, range(2, 9), 2), r.int(2, 4)];
        return { prompt: `${a} ↔ ${k * a}; ${b} ↔ x. x?`, answer: `${k * b}` };
      },
    },
    {
      prompt: "3 ↔ 9; 2 ↔ x?",
      changed: "Factor 3.",
      answer: "6",
      vary: (r) => {
        const [[a, b], k] = [draw(r, range(2, 9), 2), r.int(2, 4)];
        return { prompt: `${a} ↔ ${k * a}; ${b} ↔ x. x?`, answer: `${k * b}` };
      },
    },
    {
      prompt: "6 ↔ 3; 6 ↔ x?",
      changed: "Smaller.",
      answer: "3",
      vary: (r) => {
        const [p, k] = [r.int(1, 9), r.int(2, 4)];
        return { prompt: `${k * p} ↔ ${p}; ${k * p} ↔ x. x?`, answer: `${p}` };
      },
    },
    {
      prompt: "6 ↔ 3; 2 ↔ x?",
      changed: "Smaller again.",
      answer: "1",
      vary: (r) => {
        const [[p, q], k] = [draw(r, range(1, 9), 2), r.int(2, 4)];
        return { prompt: `${k * p} ↔ ${p}; ${k * q} ↔ x. x?`, answer: `${q}` };
      },
    },
    {
      prompt: "4 ↔ 6; 6 ↔ x?",
      changed: "Factor 1.5.",
      answer: "9",
      vary: (r) => {
        const [n, [p, q]] = [r.int(2, 3), draw(r, range(1, 5), 2)];
        const m = n + 1;
        return { prompt: `${n * p} ↔ ${m * p}; ${n * q} ↔ x. x?`, answer: `${m * q}` };
      },
    },
  ],
  unknown: [
    { prompt: "Similar shapes have equal…", answer: "Angles" },
    { prompt: "Are all squares similar?", answer: "Yes" },
    { prompt: "Are all rectangles similar?", answer: "No" },
    {
      prompt: "Scale factor 4; a big side is 20 cm. The small side?",
      answer: "5 cm",
      vary: (r) => {
        const [k, s] = [r.int(2, 6), r.int(2, 12)];
        return {
          prompt: `Scale factor ${k}; a big side is ${k * s} cm. The small side?`,
          answer: `${s} cm`,
        };
      },
    },
  ],
  contexts: [
    {
      problem: "A 1.5 m person casts a 2 m shadow. A lamppost casts 8 m. How tall is it?",
      steps: [
        { step: "Scale factor", result: "$8 \\div 2 = 4$" },
        { step: "Multiply", result: "6 m" },
      ],
      answer: "6 m",
    },
    {
      problem: "A map: 3 cm is 600 m. A road is 7 cm. How long really?",
      steps: [
        { step: "1 cm", result: "200 m" },
        { step: "7 cm", result: "1400 m" },
      ],
      answer: "1400 m",
    },
  ],
  exit: [
    { prompt: "4 cm ↔ 12 cm; 5 cm ↔ ?", answer: "15 cm" },
    { prompt: "10 cm ↔ 5 cm; 8 cm ↔ ?", answer: "4 cm" },
    {
      prompt: "A 1 m stick casts a 1.5 m shadow. A flagpole casts 12 m. Its height?",
      answer: "8 m",
    },
  ],
};

export const gfSimilarityPlans: TeachPlan[] = [ratio, congruence, similar];
