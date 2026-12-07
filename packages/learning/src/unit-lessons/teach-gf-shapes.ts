// Teacher plans for GCSE Foundation, Shapes: geometry notation, quadrilaterals, triangles, 3D
// solids, plans and elevations. Each opens with the pupil lesson's real-world problem.
import type { TeachPlan } from "./teach-plan.ts";
import { reject } from "./vary.ts";
import { PRISM, SQUARE_PYRAMID } from "./y8-shapes.ts";

const notation: TeachPlan = {
  lesson: "gf-shapes/notation",
  preflight: [
    {
      prompt: "The line joining A and B is called…",
      answer: "AB",
      reteach: "Name a line by the letters at its two ends.",
    },
    {
      prompt: "A right angle is…",
      answer: "90°",
      reteach: "A quarter turn, like the corner of a page: 90°.",
    },
    {
      prompt: "Angles in a triangle add to…",
      answer: "180°",
      reteach: "Tear off the corners and they make a straight line.",
    },
  ],
  problem: {
    title: "The roof plan",
    context: "A roof plan says: “AB = AC and ∠BAC = 40°.”",
    find: "The angle ABC.",
    steps: [
      { step: "Read AB = AC", result: "two equal sides: isosceles" },
      { step: "Read ∠BAC: the middle letter", result: "40° at A" },
      { step: "The base angles match", result: "$(180 - 40) \\div 2 = 70$" },
    ],
    answer: "70°",
  },
  nonExample: {
    text: "“∠ABC = 40°”",
    why: "The middle letter is B: the 40° is at B, not A. Read the middle letter.",
  },
  hinge: {
    prompt: "“PQ ∥ RS” means…",
    options: [
      { text: "PQ and RS are equal", means: "Equal is written PQ = RS." },
      { text: "PQ is parallel to RS", correct: true, means: "∥ is parallel." },
      { text: "PQ is perpendicular to RS", means: "That's ⊥." },
    ],
  },
  faded: [
    {
      problem: "Where is ∠XYZ?",
      steps: [
        { step: "The middle letter", result: "Y" },
        { step: "So", result: "the angle at Y" },
      ],
      answer: "At Y",
    },
    {
      problem: "Two sides have one dash each. What does that tell you?",
      steps: [
        { step: "Same marks", result: "same length" },
        { step: "So", result: "the sides are equal" },
      ],
      answer: "They're equal",
    },
    {
      problem: "“DE ⊥ EF.” What angle is ∠DEF?",
      steps: [
        { step: "⊥", result: "perpendicular" },
        { step: "The middle letter", result: "E" },
        { step: "So", result: "90° at E" },
      ],
      answer: "90°",
    },
  ],
  youDo: {
    problem: "“PQ = PR and ∠QPR = 100°.” Find ∠PQR.",
    steps: [
      { step: "Read PQ = PR", result: "isosceles" },
      { step: "Read ∠QPR: the middle letter", result: "100° at P" },
      { step: "The base angles match", result: "$(180 - 100) \\div 2 = 40$" },
    ],
    answer: "40°",
  },
  change: [
    { prompt: "PQ ∥ RS means…", answer: "parallel" },
    { prompt: "PQ ⊥ RS?", changed: "A new symbol.", answer: "perpendicular" },
    { prompt: "PQ = RS?", changed: "Equals.", answer: "same length" },
    { prompt: "A small square at a corner?", changed: "A mark.", answer: "90°" },
    { prompt: "Matching arrows on two lines?", changed: "Arrows.", answer: "parallel" },
  ],
  unknown: [
    { prompt: "Name the angle at B in triangle ABC.", answer: "∠ABC or ∠CBA" },
    {
      prompt: "AB = AC and ∠ABC = 65°. Find ∠BAC.",
      answer: "50°",
      vary: (r) => {
        const b = 5 * r.int(4, 17);
        return { prompt: `AB = AC and ∠ABC = ${b}°. Find ∠BAC.`, answer: `${180 - 2 * b}°` };
      },
    },
    { prompt: "Which symbol means perpendicular?", answer: "⊥" },
    { prompt: "∠PQR = 90°. Which line is ⊥ to PQ?", answer: "QR" },
  ],
  contexts: [
    {
      problem: "A map says road AB ∥ road CD. Will they meet?",
      steps: [
        { step: "∥", result: "parallel" },
        { step: "So", result: "never meet" },
      ],
      answer: "No",
    },
    {
      problem: "A ramp plan says ∠ABC = 90° and AB = BC. Find ∠BAC.",
      steps: [
        { step: "Isosceles right-angled", result: "base angles match" },
        { step: "Work out", result: "$90 \\div 2 = 45$" },
      ],
      answer: "45°",
    },
  ],
  exit: [
    { prompt: "∠XYZ is the angle at…", answer: "Y" },
    { prompt: "Equal dashes on two sides mean…", answer: "Equal lengths" },
    { prompt: "A gate plan says AB ⊥ BC. What is ∠ABC?", answer: "90°" },
  ],
};

const quadrilaterals: TeachPlan = {
  lesson: "gf-shapes/quadrilaterals",
  preflight: [
    {
      prompt: "Angles in a quadrilateral add to…",
      answer: "360°",
      reteach: "Split it into two triangles: $2 \\times 180$.",
    },
    {
      prompt: "A rectangle's angles are…",
      answer: "All 90°",
      reteach: "Every corner of a rectangle is a right angle.",
    },
    {
      prompt: "Parallel lines…",
      answer: "Never meet",
      reteach: "Like railway tracks: same direction, the same distance apart.",
    },
  ],
  problem: {
    title: "Is it a square?",
    context: "A shape has four sides of 5 cm. A builder says it must be a square.",
    find: "Whether the builder is right.",
    steps: [
      { step: "Check the sides", result: "four equal: at least a rhombus" },
      { step: "Check the angles", result: "not given: needn't be 90°" },
      { step: "Name the most exact shape", result: "a rhombus" },
    ],
    answer: "No: it could be a rhombus",
  },
  nonExample: {
    text: "Four sides of 5 cm and four right angles.",
    why: "Now the angles are fixed too: it must be a square.",
  },
  hinge: {
    prompt: "Which is true of every rhombus?",
    options: [
      { text: "Its diagonals are equal", means: "That's a rectangle or square." },
      { text: "Its diagonals cross at 90°", correct: true, means: "True of every rhombus." },
      { text: "It has four right angles", means: "Only a square." },
    ],
  },
  faded: [
    {
      problem: "Exactly one pair of parallel sides. Name it.",
      steps: [
        { step: "One pair", result: "not a parallelogram" },
        { step: "So", result: "a trapezium" },
      ],
      answer: "Trapezium",
    },
    {
      problem: "A parallelogram has an angle of 72°. The next angle?",
      steps: [
        { step: "Next-door angles", result: "add to 180°" },
        { step: "Work out", result: "108°" },
      ],
      answer: "108°",
    },
    {
      problem: "Diagonals cross at 90° and are equal. Name it.",
      steps: [
        { step: "Cross at 90°", result: "rhombus or square" },
        { step: "Equal", result: "rectangle or square" },
        { step: "Both", result: "square" },
      ],
      answer: "Square",
    },
  ],
  youDo: {
    problem: "Two pairs of equal sides, next to each other, and no parallel sides. Name it.",
    steps: [
      { step: "Check the sides", result: "next-door pairs equal" },
      { step: "Check parallel", result: "none" },
      { step: "Name the most exact shape", result: "a kite" },
    ],
    answer: "Kite",
  },
  change: [
    { prompt: "All sides equal. Must it be a square?", answer: "No" },
    { prompt: "All angles 90°. Must it be a square?", changed: "Angles.", answer: "No: rectangle" },
    { prompt: "All sides equal and angles 90°?", changed: "Both.", answer: "Yes" },
    { prompt: "Opposite sides parallel?", changed: "Parallel.", answer: "No: parallelogram" },
    { prompt: "Diagonals equal and cross at 90°?", changed: "Diagonals.", answer: "Yes" },
  ],
  unknown: [
    {
      prompt: "A kite has angles 120°, 70°, 70°. The fourth?",
      answer: "100°",
      vary: (r) => {
        const [a, b] = [5 * r.int(12, 30), 5 * r.int(8, 20)];
        const d = 360 - a - 2 * b;
        if (d <= 10 || d === b) reject();
        return { prompt: `A kite has angles ${a}°, ${b}°, ${b}°. The fourth?`, answer: `${d}°` };
      },
    },
    { prompt: "Is a square a rectangle?", answer: "Yes" },
    { prompt: "Is every rectangle a parallelogram?", answer: "Yes" },
    {
      prompt: "Which quadrilateral has only one line of symmetry?",
      answer: "A kite (or an isosceles trapezium)",
    },
  ],
  contexts: [
    {
      problem: "A table top's sides are 1.2 m, 0.8 m, 1.2 m, 0.8 m with right angles. Name it.",
      steps: [
        { step: "Sides", result: "opposite pairs equal" },
        { step: "Angles", result: "all 90°: rectangle" },
      ],
      answer: "Rectangle",
    },
    {
      problem: "A tile has one pair of parallel sides, and its other two are equal. Name it.",
      steps: [
        { step: "One parallel pair", result: "trapezium" },
        { step: "Equal legs", result: "isosceles trapezium" },
      ],
      answer: "Isosceles trapezium",
    },
  ],
  exit: [
    { prompt: "Exactly one pair of parallel sides:", answer: "Trapezium" },
    { prompt: "Parallelogram angle 72°; the next angle?", answer: "108°" },
    { prompt: "A window has four equal sides but no right angles. Name it.", answer: "Rhombus" },
  ],
};

const triangles: TeachPlan = {
  lesson: "gf-shapes/triangles",
  preflight: [
    {
      prompt: "Angles in a triangle add to…",
      answer: "180°",
      reteach: "Tear off the corners and they make a straight line.",
    },
    {
      prompt: "A triangle with all sides equal is…",
      answer: "Equilateral",
      reteach: "Equi means equal: all three sides and angles match.",
    },
    {
      prompt: "Work out $130 \\div 2$.",
      answer: "65",
      reteach: "Half of 130: half of 100 is 50, half of 30 is 15.",
    },
  ],
  problem: {
    title: "The roof truss",
    context: "A roof truss is an isosceles triangle with 50° at the top.",
    find: "The two angles at the bottom.",
    steps: [
      { step: "Angles add to 180°", result: "$180 - 50 = 130$" },
      { step: "Isosceles: base angles match", result: "$130 \\div 2 = 65$" },
    ],
    answer: "65° each",
  },
  nonExample: {
    text: "A scalene triangle with 50° at the top.",
    why: "No equal sides, so the other two angles needn't match.",
  },
  hinge: {
    prompt: "An isosceles triangle has base angle 70°. The top angle is…",
    options: [
      { text: "40°", correct: true, means: "$180 - 140$." },
      { text: "55°", means: "Treated 70° as the top angle." },
      { text: "110°", means: "Took away only one 70°." },
    ],
  },
  faded: [
    {
      problem: "Isosceles, top 80°. A base angle?",
      steps: [
        { step: "Take away", result: "100" },
        { step: "Halve", result: "50°" },
      ],
      answer: "50°",
    },
    {
      problem: "Isosceles, base angles 75°. The top?",
      steps: [
        { step: "Both base angles", result: "150" },
        { step: "Take from 180", result: "30°" },
      ],
      answer: "30°",
    },
    {
      problem: "A right-angled isosceles triangle. Its other angles?",
      steps: [
        { step: "Take 90 from 180", result: "90" },
        { step: "Base angles match", result: "halve" },
        { step: "So", result: "45° each" },
      ],
      answer: "45° and 45°",
    },
  ],
  youDo: {
    problem: "A tent end is isosceles with 110° at the top. Find the angles at the ground.",
    steps: [
      { step: "Angles add to 180°", result: "$180 - 110 = 70$" },
      { step: "Isosceles: base angles match", result: "$70 \\div 2 = 35$" },
    ],
    answer: "35° each",
  },
  change: [
    {
      prompt: "Isosceles, base angles 70°. Top?",
      answer: "40°",
      vary: (r) => {
        const b = 5 * r.int(4, 17);
        if (b === 60) reject();
        return { prompt: `Isosceles, base angles ${b}°. Top?`, answer: `${180 - 2 * b}°` };
      },
    },
    {
      prompt: "Base angles 75°?",
      changed: "Bigger base angles.",
      answer: "30°",
      vary: (r) => {
        const b = 5 * r.int(4, 17);
        if (b === 60) reject();
        return { prompt: `Isosceles, base angles ${b}°. Top?`, answer: `${180 - 2 * b}°` };
      },
    },
    {
      prompt: "Base angles 45°?",
      changed: "Smaller.",
      answer: "90°",
      vary: (r) => {
        const b = 5 * r.int(4, 17);
        if (b === 60) reject();
        return { prompt: `Isosceles, base angles ${b}°. Top?`, answer: `${180 - 2 * b}°` };
      },
    },
    {
      prompt: "Base angles 30°?",
      changed: "Smaller still.",
      answer: "120°",
      vary: (r) => {
        const b = 5 * r.int(4, 17);
        if (b === 60) reject();
        return { prompt: `Isosceles, base angles ${b}°. Top?`, answer: `${180 - 2 * b}°` };
      },
    },
    { prompt: "Base angles 60°?", changed: "All equal.", answer: "60°: equilateral" },
  ],
  unknown: [
    { prompt: "Each angle of an equilateral triangle?", answer: "60°" },
    { prompt: "No equal sides:", answer: "Scalene" },
    { prompt: "Can a triangle have two right angles?", answer: "No: they'd make 180° already" },
    {
      prompt: "An isosceles triangle has one angle of 100°. The others?",
      answer: "40° and 40°",
      vary: (r) => {
        const t = 2 * r.int(46, 85);
        return {
          prompt: `An isosceles triangle has one angle of ${t}°. The others?`,
          answer: `${(180 - t) / 2}° and ${(180 - t) / 2}°`,
        };
      },
    },
  ],
  contexts: [
    {
      problem: "A yield sign is equilateral. One corner angle?",
      steps: [
        { step: "All equal", result: "$180 \\div 3$" },
        { step: "So", result: "60°" },
      ],
      answer: "60°",
    },
    {
      problem: "A ladder makes 70° with the ground, against a wall at 90°. The angle at the top?",
      steps: [
        { step: "Add the known", result: "160" },
        { step: "Take from 180", result: "20°" },
      ],
      answer: "20°",
    },
  ],
  exit: [
    { prompt: "Isosceles, top 80°: a base angle?", answer: "50°" },
    { prompt: "Each angle of an equilateral triangle?", answer: "60°" },
    {
      prompt: "A roof is isosceles with 30° at each eave. The angle at the ridge?",
      answer: "120°",
    },
  ],
};

const solids: TeachPlan = {
  lesson: "gf-shapes/solids",
  preflight: [
    {
      prompt: "How many faces does a cube have?",
      answer: "6",
      reteach: "Like a dice: one face for each number, 1 to 6.",
    },
    {
      prompt: "Which solid has a curved surface: cube or cylinder?",
      answer: "Cylinder",
      reteach: "A can of beans: its side curves round.",
    },
    {
      prompt: "How many corners does a triangle have?",
      answer: "3",
      reteach: "A triangle has three sides and three corners.",
    },
  ],
  problem: {
    title: "The chocolate box",
    context: "A chocolate box is a triangular prism, made from card.",
    find: "How many faces of card, and how many edges to glue.",
    picture: PRISM,
    steps: [
      { step: "Faces: count the flat surfaces", result: "2 triangles + 3 rectangles = 5" },
      { step: "Edges: count where faces meet", result: "3 + 3 + 3 = 9" },
      { step: "Vertices, and check $F + V - E = 2$", result: "6: $5 + 6 - 9 = 2$ ✓" },
    ],
    answer: "5 faces, 9 edges",
  },
  nonExample: {
    text: "A sphere.",
    why: "One curved surface: no flat faces, edges or corners to count.",
  },
  hinge: {
    prompt: "How many vertices does a cylinder have?",
    options: [
      { text: "8", means: "Thought of a box." },
      { text: "2", means: "Counted the circular faces." },
      { text: "0", correct: true, means: "No corners at all." },
    ],
  },
  faded: [
    {
      problem: "A cuboid: vertices?",
      steps: [
        { step: "Top corners", result: "4" },
        { step: "Bottom corners", result: "4: total 8" },
      ],
      answer: "8",
    },
    {
      problem: "A pentagonal prism: faces?",
      steps: [
        { step: "Ends", result: "2 pentagons" },
        { step: "Sides", result: "5 rectangles: total 7" },
      ],
      answer: "7",
    },
    {
      problem: "A square-based pyramid: faces, edges, vertices?",
      picture: SQUARE_PYRAMID,
      steps: [
        { step: "Faces", result: "1 square + 4 triangles = 5" },
        { step: "Edges", result: "4 + 4 = 8" },
        { step: "Vertices", result: "4 + 1 = 5" },
      ],
      answer: "5, 8, 5",
    },
  ],
  youDo: {
    problem: "A hexagonal prism: faces, edges and vertices.",
    steps: [
      { step: "Faces: count the flat surfaces", result: "2 + 6 = 8" },
      { step: "Edges: count where faces meet", result: "6 + 6 + 6 = 18" },
      { step: "Vertices, and check $F + V - E = 2$", result: "12: $8 + 12 - 18 = 2$ ✓" },
    ],
    answer: "8, 18, 12",
  },
  change: [
    { prompt: "Vertices of a cube?", answer: "8" },
    {
      prompt: "Of a square-based pyramid?",
      changed: "A point on top.",
      answer: "5",
      vary: (r) => {
        const [name, k] = r.pick([
          ["triangle", 3],
          ["square", 4],
          ["pentagon", 5],
          ["hexagon", 6],
          ["octagon", 8],
        ] as const);
        return { prompt: `Vertices of a ${name}-based pyramid?`, answer: `${k + 1}` };
      },
    },
    {
      prompt: "Of a triangular prism?",
      changed: "Triangle ends.",
      answer: "6",
      vary: (r) => {
        const [name, k] = r.pick([
          ["triangular", 3],
          ["pentagonal", 5],
          ["hexagonal", 6],
          ["octagonal", 8],
        ] as const);
        return { prompt: `Vertices of a ${name} prism?`, answer: `${2 * k}` };
      },
    },
    { prompt: "Of a cone?", changed: "Curved.", answer: "1" },
    { prompt: "Of a cylinder?", changed: "No point.", answer: "0" },
  ],
  unknown: [
    {
      prompt: "F = 6, V = 6. E?",
      answer: "10",
      vary: (r) => {
        const [f, v] = r.pick([
          [6, 8],
          [5, 6],
          [5, 5],
          [7, 10],
          [8, 12],
          [4, 4],
          [6, 6],
          [8, 6],
          [7, 7],
        ] as const);
        return { prompt: `F = ${f}, V = ${v}. E?`, answer: `${f + v - 2}` };
      },
    },
    {
      prompt: "A prism has 12 vertices. Its end shape?",
      answer: "Hexagon",
      vary: (r) => {
        const [name, k] = r.pick([
          ["Triangle", 3],
          ["Pentagon", 5],
          ["Hexagon", 6],
          ["Octagon", 8],
          ["Decagon", 10],
        ] as const);
        return { prompt: `A prism has ${2 * k} vertices. Its end shape?`, answer: name };
      },
    },
    { prompt: "A solid with 4 triangular faces?", answer: "A triangular-based pyramid" },
    {
      prompt: "Edges of a triangular prism?",
      answer: "9",
      vary: (r) => {
        const [name, k] = r.pick([
          ["triangular", 3],
          ["pentagonal", 5],
          ["hexagonal", 6],
          ["octagonal", 8],
        ] as const);
        return { prompt: `Edges of a ${name} prism?`, answer: `${3 * k}` };
      },
    },
  ],
  contexts: [
    {
      problem: "A tent is a triangular prism. How many poles for its edges?",
      steps: [
        { step: "Ends", result: "3 + 3" },
        { step: "Along", result: "3: total 9" },
      ],
      answer: "9",
    },
    {
      problem: "A cereal box is a cuboid. How many pieces of card make its faces?",
      steps: [
        { step: "Opposite pairs", result: "3 pairs" },
        { step: "So", result: "6" },
      ],
      answer: "6",
    },
  ],
  exit: [
    { prompt: "Vertices of a cuboid?", answer: "8" },
    { prompt: "F = 6, V = 6. E?", answer: "10" },
    { prompt: "A toy is a square-based pyramid. How many faces to paint?", answer: "5" },
  ],
};

const plans: TeachPlan = {
  lesson: "gf-shapes/plans",
  preflight: [
    {
      prompt: "Looking straight down on a cube, you see…",
      answer: "A square",
      reteach: "Only the top face shows: a square.",
    },
    {
      prompt: "Looking down on an upright cylinder, you see…",
      answer: "A circle",
      reteach: "Only the round top shows: a circle.",
    },
    {
      prompt: "A plan is the view from…",
      answer: "Above",
      reteach: "Like a bird flying over: straight down.",
    },
  ],
  problem: {
    title: "The architect",
    context: "An architect builds an L-shaped model from cubes: 3 long, 2 deep, taller at one end.",
    find: "The view from above.",
    steps: [
      { step: "Look straight down from above", result: "length 3, depth 2" },
      { step: "Draw the outline, flat", result: "a 3 by 2 rectangle" },
      { step: "Add a line where the height changes", result: "1 from the left" },
    ],
    answer: "A 3 by 2 rectangle, with a line where it's taller",
  },
  nonExample: {
    text: "A drawing of the model at an angle, showing three faces.",
    why: "That's a 3D sketch. A plan is flat, from straight above.",
  },
  hinge: {
    prompt: "The plan of an upright cylinder is…",
    options: [
      { text: "A rectangle", means: "That's the side view." },
      { text: "A circle", correct: true, means: "From above, you see the top." },
      { text: "An oval", means: "Looked at an angle, not straight down." },
    ],
  },
  faded: [
    {
      problem: "The plan of a 4 by 2 by 1 cuboid lying flat.",
      steps: [
        { step: "From above", result: "length and width" },
        { step: "Draw", result: "a 4 by 2 rectangle" },
      ],
      answer: "A 4 by 2 rectangle",
    },
    {
      problem: "The plan of a cylinder lying on its side.",
      steps: [
        { step: "From above", result: "its length and width" },
        { step: "Draw", result: "a rectangle" },
      ],
      answer: "A rectangle",
    },
    {
      problem: "The plan of a square-based pyramid.",
      picture: SQUARE_PYRAMID,
      steps: [
        { step: "Outline", result: "a square" },
        { step: "Edges seen from above", result: "to the top in the centre" },
        { step: "Draw", result: "a square with its diagonals" },
      ],
      answer: "A square with its diagonals",
    },
  ],
  youDo: {
    problem: "Two cubes side by side, with a third on top of the left one. The plan?",
    steps: [
      { step: "Look straight down from above", result: "2 squares long, 1 deep" },
      { step: "Draw the outline, flat", result: "a 2 by 1 rectangle" },
      { step: "Add a line where the height changes", result: "between the two squares" },
    ],
    answer: "Two squares side by side",
  },
  change: [
    { prompt: "An upright cylinder, from above?", answer: "A circle" },
    { prompt: "From the front?", changed: "The front.", answer: "A rectangle" },
    { prompt: "A cylinder lying down, from above?", changed: "Lying down.", answer: "A rectangle" },
    { prompt: "From the end?", changed: "The end.", answer: "A circle" },
    {
      prompt: "A cone on its base, from above?",
      changed: "A cone.",
      answer: "A circle with a dot",
    },
  ],
  unknown: [
    {
      prompt: "A solid's plan is a circle. Name two it could be.",
      answer: "Cylinder, cone or sphere",
    },
    {
      prompt: "A plan is a triangle. Could it be a prism?",
      answer: "Yes: a triangular prism standing on its end",
    },
    { prompt: "Plan of a cube?", answer: "A square" },
    { prompt: "Why add lines inside a plan?", answer: "To show where the height changes" },
  ],
  contexts: [
    {
      problem: "A round table with one central leg. Its plan?",
      steps: [
        { step: "From above", result: "the top hides the leg" },
        { step: "Draw", result: "a circle" },
      ],
      answer: "A circle",
    },
    {
      problem: "A house with a pitched roof (a prism on a cuboid). Its plan?",
      steps: [
        { step: "Outline", result: "a rectangle" },
        { step: "Height changes", result: "a line along the ridge" },
      ],
      answer: "A rectangle with a line along the middle",
    },
  ],
  exit: [
    { prompt: "Plan of an upright cylinder?", answer: "Circle" },
    { prompt: "A plan is the view from…", answer: "Above" },
    {
      prompt: "A shoebox is 30 by 20 by 10 cm, lying flat. Its plan?",
      answer: "A 30 by 20 rectangle",
    },
  ],
};

const elevations: TeachPlan = {
  lesson: "gf-shapes/elevations",
  preflight: [
    {
      prompt: "The plan is the view from…",
      answer: "Above",
      reteach: "Like a bird flying over: straight down.",
    },
    {
      prompt: "From the front, a cube looks like…",
      answer: "A square",
      reteach: "Only the front face shows: a square.",
    },
    {
      prompt: "From the side, an upright cylinder looks like…",
      answer: "A rectangle",
      reteach: "You see its height and width: a rectangle.",
    },
  ],
  problem: {
    title: "The architect again",
    context:
      "The builders now need the same L-shaped building from the front: 3 cubes along, one more on the left.",
    find: "The view from the front.",
    steps: [
      { step: "Look straight at the front", result: "3 along, 2 up on the left" },
      { step: "Draw it flat, with no depth", result: "an L" },
    ],
    answer: "An L: three squares along the bottom, one above the left",
  },
  nonExample: {
    text: "The plan of the building.",
    why: "That's from above. An elevation is from the front or side.",
  },
  hinge: {
    prompt: "A cone stands on its base. Its side elevation is…",
    options: [
      { text: "A circle", means: "That's the plan, from above." },
      { text: "A triangle", correct: true, means: "Front and side both." },
      { text: "A rectangle", means: "Thought of a cylinder." },
    ],
  },
  faded: [
    {
      problem: "Front elevation of an upright cylinder.",
      steps: [
        { step: "From the front", result: "height and width" },
        { step: "Draw", result: "a rectangle" },
      ],
      answer: "A rectangle",
    },
    {
      problem: "A solid has plan a circle and elevations triangles. Name it.",
      steps: [
        { step: "Circle from above", result: "round base" },
        { step: "Triangles from the side", result: "a cone" },
      ],
      answer: "A cone",
    },
    {
      problem: "Plan, front and side of a square-based pyramid.",
      picture: SQUARE_PYRAMID,
      steps: [
        { step: "Plan", result: "a square with its diagonals" },
        { step: "Front", result: "a triangle" },
        { step: "Side", result: "a triangle" },
      ],
      answer: "Square with diagonals; triangle; triangle",
    },
  ],
  youDo: {
    problem:
      "A triangular prism lies on a rectangle face. Its front elevation, looking at a triangle end?",
    picture: PRISM,
    steps: [
      { step: "Look straight at the front", result: "the triangle end" },
      { step: "Draw it flat, with no depth", result: "a triangle" },
    ],
    answer: "A triangle",
  },
  change: [
    { prompt: "A cone on its base, from the side?", answer: "A triangle" },
    { prompt: "From above?", changed: "Above.", answer: "A circle with a dot" },
    {
      prompt: "A cylinder on its end, from the side?",
      changed: "A cylinder.",
      answer: "A rectangle",
    },
    { prompt: "From above?", changed: "Above.", answer: "A circle" },
    { prompt: "A sphere, from any side?", changed: "A sphere.", answer: "A circle" },
  ],
  unknown: [
    { prompt: "Elevations are drawn…", answer: "Flat, in 2D" },
    { prompt: "Front and side are rectangles, plan a circle:", answer: "Cylinder" },
    { prompt: "All three views are the same square:", answer: "Cube" },
    { prompt: "Front a triangle, plan a rectangle:", answer: "Triangular prism" },
  ],
  contexts: [
    {
      problem:
        "A garden shed has a sloping roof. From the front you see a rectangle with a triangle on top. Its side elevation?",
      steps: [
        { step: "From the side", result: "the long wall" },
        { step: "Draw", result: "a rectangle" },
      ],
      answer: "A rectangle",
    },
    {
      problem: "A water tower is a cylinder on legs. Its plan?",
      steps: [
        { step: "From above", result: "the tank's top" },
        { step: "Draw", result: "a circle" },
      ],
      answer: "A circle",
    },
  ],
  exit: [
    { prompt: "Front elevation of an upright cylinder?", answer: "Rectangle" },
    { prompt: "Plan a circle, elevations triangles:", answer: "Cone" },
    { prompt: "A tent is a triangular prism. Its view from the door end?", answer: "A triangle" },
  ],
};

export const gfShapesPlans: TeachPlan[] = [
  notation,
  quadrilaterals,
  triangles,
  solids,
  plans,
  elevations,
];
