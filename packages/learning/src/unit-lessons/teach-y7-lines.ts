// Teacher plans for Year 7, Lines, symmetry and measuring: the words for lines and angles,
// symmetry, measuring, and scale drawings. See teach-plan.ts for the stages.
import { regularSymmetry, symmetryOf, through } from "./geometry.ts";
import type { TeachPlan } from "./teach-plan.ts";
import { tn, dec, draw, An } from "./vary.ts";

const words: TeachPlan = {
  lesson: "y7-lines/words",
  preflight: [
    {
      prompt: "How many degrees is a right angle?",
      answer: "$90°$",
      reteach: "A quarter turn, like the corner of a book: 90°.",
    },
    {
      prompt: "How many degrees is a full turn?",
      answer: "$360°$",
      reteach: "All the way round: four right angles, $4 \\times 90 = 360$.",
    },
    {
      prompt: "Which is bigger: 100° or 90°?",
      answer: "$100°$",
      reteach: "Compare the numbers: 100 is more than 90, so 100° is a wider turn.",
    },
  ],
  problem: {
    title: "Reading a plan",
    context: "A builder's plan says: '∠ABC is a right angle, and AB is parallel to DC.'",
    picture: {
      kind: "shape",
      points: [
        { x: 0, y: 3 },
        { x: 0, y: 0 },
        { x: 5, y: 0 },
        { x: 5, y: 3 },
      ],
      names: ["A", "B", "C", "D"],
      square: [1],
    },
    find: "What this tells the builder about the corner and the walls.",
    steps: [
      { step: "In ∠ABC, the middle letter is the corner", result: "the angle at B" },
      { step: "A right angle", result: "∠ABC = 90°" },
      { step: "Parallel lines never meet", result: "AB and DC run side by side" },
    ],
    answer: "The corner at B is 90°, and walls AB and DC never meet.",
  },
  nonExample: {
    text: "Two lines cross at 90°. Are they parallel?",
    why: "No: they meet. Lines that meet at 90° are perpendicular; parallel lines never meet.",
  },
  hinge: {
    prompt: "An angle of 200° is…",
    options: [
      { text: "acute", means: "Acute is less than 90°." },
      { text: "obtuse", means: "Obtuse stops at 180°: 200° is past a straight line." },
      { text: "reflex", correct: true, means: "Past a straight line, so reflex." },
      { text: "a right angle", means: "A right angle is exactly 90°." },
    ],
  },
  faded: [
    {
      problem: "What type of angle is 35°?",
      steps: [
        { step: "Compare with a right angle", result: "smaller than 90°" },
        { step: "So it is", result: "acute" },
      ],
      answer: "Acute",
    },
    {
      problem: "What type of angle is 150°?",
      steps: [
        { step: "Compare with a right angle", result: "bigger than 90°, up to 180°" },
        { step: "So it is", result: "obtuse" },
      ],
      answer: "Obtuse",
    },
    {
      problem: "What type of angle is 270°?",
      steps: [
        { step: "Compare with a straight line", result: "past 180°" },
        { step: "So it is", result: "reflex" },
      ],
      answer: "Reflex",
    },
  ],
  youDo: {
    problem: "In square PQRS, describe PQ and SR, PQ and QR, and ∠QRS.",
    steps: [
      { step: "Opposite sides never meet", result: "PQ and SR are parallel" },
      { step: "Neighbouring sides meet at 90°", result: "PQ and QR are perpendicular" },
      { step: "The middle letter is the corner", result: "∠QRS is the angle at R: 90°" },
    ],
    answer: "Parallel; perpendicular; a right angle at R",
  },
  change: [
    {
      prompt: "What type of angle is 80°?",
      answer: "Acute",
      vary: (r) => {
        const a = r.int(5, 89);
        return { prompt: `What type of angle is ${a}°?`, answer: "Acute" };
      },
    },
    {
      prompt: "What type of angle is 100°?",
      changed: "Past a right angle.",
      answer: "Obtuse",
      vary: (r) => {
        const a = r.int(91, 179);
        return { prompt: `What type of angle is ${a}°?`, answer: "Obtuse" };
      },
    },
    {
      prompt: "What type of angle is 90°?",
      changed: "Exactly a quarter turn.",
      answer: "A right angle",
    },
    { prompt: "What type of angle is 180°?", changed: "A half turn.", answer: "A straight line" },
    {
      prompt: "What type of angle is 190°?",
      changed: "Just past a straight line.",
      answer: "Reflex",
      vary: (r) => {
        const a = r.int(181, 359);
        return { prompt: `What type of angle is ${a}°?`, answer: "Reflex" };
      },
    },
  ],
  unknown: [
    {
      prompt: "Give an obtuse angle.",
      answer: "Any between 90° and 180°, such as 120°",
      vary: (r) => {
        const [kind, from, to, example] = r.pick([
          ["an acute", 0, 90, r.int(2, 8) * 10],
          ["an obtuse", 90, 180, r.int(10, 17) * 10],
          ["a reflex", 180, 360, r.int(19, 35) * 10],
        ] as const);
        return {
          prompt: `Give ${kind} angle.`,
          answer: `Any between ${from}° and ${to}°, such as ${example}°`,
        };
      },
    },
    {
      prompt: "In ∠XYZ, which point is the corner?",
      answer: "Y",
      vary: (r) => {
        const [a, b, c] = draw(r, [..."ABCDEFGHJKLMNPQRSTUVWXYZ"], 3);
        return { prompt: `In ∠${a}${b}${c}, which point is the corner?`, answer: b };
      },
    },
    { prompt: "Two lines never meet. What are they?", answer: "Parallel" },
    { prompt: "Two lines meet at 90°. What are they?", answer: "Perpendicular" },
  ],
  contexts: [
    {
      problem: "A clock shows 3 o'clock. What type of angle do the hands make?",
      steps: [
        { step: "Compare with a right angle", result: "a quarter turn" },
        { step: "So it is", result: "exactly 90°: a right angle" },
      ],
      answer: "A right angle",
    },
    {
      problem: "Railway tracks run side by side. A road crosses them at 90°. Describe the lines.",
      steps: [
        { step: "The tracks never meet", result: "parallel" },
        { step: "The road meets them at 90°", result: "perpendicular" },
      ],
      answer: "The tracks are parallel; the road is perpendicular to them.",
    },
  ],
  exit: [
    { prompt: "What type of angle is 120°?", answer: "Obtuse" },
    { prompt: "In ∠PQR, which point is the corner?", answer: "Q" },
    { prompt: "Are the two long edges of a ruler parallel or perpendicular?", answer: "Parallel" },
  ],
};

// Symmetry pictures: each shape plain, with its lines of symmetry dashed, and turning over a copy.
const hexagon = regularSymmetry(6);
const triangle = regularSymmetry(3);
const pentagon = regularSymmetry(5);
const octagon = regularSymmetry(8);
const rectangle = symmetryOf(
  [
    { x: -2.5, y: 1.5 },
    { x: 2.5, y: 1.5 },
    { x: 2.5, y: -1.5 },
    { x: -2.5, y: -1.5 },
  ],
  [through(0, 3.2), through(90, 2.2)],
  2,
);
const rhombus = symmetryOf(
  [
    { x: 0, y: 2 },
    { x: 3, y: 0 },
    { x: 0, y: -2 },
    { x: -3, y: 0 },
  ],
  [through(0, 3.6), through(90, 2.6)],
  2,
);
const parallelogram = symmetryOf(
  [
    { x: -3, y: -1.5 },
    { x: 1.5, y: -1.5 },
    { x: 3, y: 1.5 },
    { x: -1.5, y: 1.5 },
  ],
  [],
  2,
);
const kite = symmetryOf(
  [
    { x: 0, y: 2.05 },
    { x: 1.6, y: 0.65 },
    { x: 0, y: -2.95 },
    { x: -1.6, y: 0.65 },
  ],
  [through(90, 3.5)],
  1,
);
const giveWay = symmetryOf(
  [
    { x: -2.598, y: 1.5 },
    { x: 2.598, y: 1.5 },
    { x: 0, y: -3 },
  ],
  [through(90, 3.6), through(30, 3.6), through(150, 3.6)],
  3,
);
const letterH = symmetryOf(
  [
    { x: -2, y: 2 },
    { x: -1, y: 2 },
    { x: -1, y: 0.5 },
    { x: 1, y: 0.5 },
    { x: 1, y: 2 },
    { x: 2, y: 2 },
    { x: 2, y: -2 },
    { x: 1, y: -2 },
    { x: 1, y: -0.5 },
    { x: -1, y: -0.5 },
    { x: -1, y: -2 },
    { x: -2, y: -2 },
  ],
  [through(0, 2.6), through(90, 2.6)],
  2,
);
const symmetry: TeachPlan = {
  lesson: "y7-lines/symmetry",
  preflight: [
    {
      prompt: "Fold a square in half, corner to corner. Do the halves match?",
      answer: "Yes",
      reteach: "Fold a paper square along its diagonal: the halves sit exactly on top.",
    },
    {
      prompt: "How many degrees in a full turn?",
      answer: "$360°$",
      reteach: "All the way round: four right angles, 360°.",
    },
    {
      prompt: "How many sides does a pentagon have?",
      answer: "$5$",
      reteach: "Penta means five, like the five sides of the Pentagon building.",
    },
  ],
  problem: {
    title: "Designing a logo",
    context: "A company's logo is a regular hexagon.",
    picture: hexagon.shape,
    find: "How many lines of symmetry it has, and its order of rotational symmetry.",
    steps: [
      {
        step: "Lines of symmetry: count the folds where the halves match",
        result: "3 through corners and 3 through sides: 6",
        picture: hexagon.folds,
      },
      {
        step: "Order of rotational symmetry: count the fits in one turn",
        result: "6",
        picture: hexagon.turns,
      },
    ],
    answer: "6 lines of symmetry, and rotational symmetry of order 6.",
  },
  nonExample: {
    text: "Fold a slanted parallelogram along a diagonal.",
    why: "The halves don't match: it has no lines of symmetry, although it fits twice in a turn.",
  },
  hinge: {
    prompt: "How many lines of symmetry does a rectangle (not a square) have?",
    picture: rectangle.shape,
    revealPicture: rectangle.folds,
    options: [
      { text: "$4$", means: "Thinks the diagonals are mirror lines: they are not." },
      { text: "$2$", correct: true, means: "Across the middle each way." },
      { text: "$1$", means: "Found only one of the two." },
      { text: "$0$", means: "Missed the folds across the middle." },
    ],
  },
  faded: [
    {
      problem: "An equilateral triangle: lines of symmetry and order of rotational symmetry?",
      picture: triangle.shape,
      steps: [
        { step: "Count the folds", result: "3", picture: triangle.folds },
        { step: "Count the fits in one turn", result: "3", picture: triangle.turns },
      ],
      answer: "3 lines; order 3",
    },
    {
      problem: "A rectangle: lines of symmetry and order of rotational symmetry?",
      picture: rectangle.shape,
      steps: [
        { step: "Count the folds", result: "2", picture: rectangle.folds },
        { step: "Count the fits in one turn", result: "2", picture: rectangle.turns },
      ],
      answer: "2 lines; order 2",
    },
    {
      problem: "A regular pentagon: lines of symmetry and order of rotational symmetry?",
      picture: pentagon.shape,
      steps: [
        { step: "Count the folds", result: "5", picture: pentagon.folds },
        { step: "Count the fits in one turn", result: "5", picture: pentagon.turns },
      ],
      answer: "5 lines; order 5",
    },
  ],
  youDo: {
    problem: "A regular octagon: lines of symmetry and order of rotational symmetry?",
    picture: octagon.shape,
    steps: [
      {
        step: "Count the folds",
        result: "4 through corners and 4 through sides: 8",
        picture: octagon.folds,
      },
      { step: "Count the fits in one turn", result: "8", picture: octagon.turns },
    ],
    answer: "8 lines; order 8",
  },
  change: [
    {
      prompt: "A square: lines of symmetry and order?",
      picture: regularSymmetry(4).shape,
      answer: "4 lines; order 4",
      vary: (r) => {
        const [name, n] = r.pick([
          ["An equilateral triangle", 3],
          ["A regular pentagon", 5],
          ["A regular hexagon", 6],
          ["A regular octagon", 8],
          ["A regular decagon", 10],
          ["A regular heptagon", 7],
          ["A regular nonagon", 9],
          ["A regular 12-sided shape", 12],
          ["A square", 4],
          ["A regular 20-sided shape", 20],
        ] as const);
        return {
          prompt: `${name}: lines of symmetry and order?`,
          picture: regularSymmetry(n).shape,
          answer: `${n} lines; order ${n}`,
        };
      },
    },
    {
      prompt: "A rectangle: lines of symmetry and order?",
      changed: "Longer than it is wide.",
      picture: rectangle.shape,
      answer: "2 lines; order 2",
    },
    {
      prompt: "A rhombus: lines of symmetry and order?",
      changed: "Equal sides, but slanted.",
      picture: rhombus.shape,
      answer: "2 lines; order 2",
    },
    {
      prompt: "A parallelogram: lines of symmetry and order?",
      changed: "Slanted, with unequal sides.",
      picture: parallelogram.shape,
      answer: "0 lines; order 2",
    },
    {
      prompt: "A kite: lines of symmetry and order?",
      changed: "Two pairs of neighbouring sides equal.",
      picture: kite.shape,
      answer: "1 line; order 1",
    },
  ],
  unknown: [
    {
      prompt: "A shape has rotational symmetry of order 1. What does that mean?",
      answer: "It only fits once in a turn: no rotational symmetry",
    },
    {
      prompt: "A regular polygon has 7 lines of symmetry. How many sides?",
      answer: "7",
      vary: (r) => {
        const n = r.int(3, 20);
        return {
          prompt: `A regular polygon has ${n} lines of symmetry. How many sides?`,
          answer: `${n}`,
        };
      },
    },
    { prompt: "Name a triangle with exactly 1 line of symmetry.", answer: "An isosceles triangle" },
    {
      prompt: "A shape fits 4 times in a turn. How far does it turn each time?",
      answer: "90°",
      vary: (r) => {
        const n = r.pick([2, 3, 4, 5, 6, 8, 9, 10, 12, 18]);
        return {
          prompt: `A shape fits ${n} times in a turn. How far does it turn each time?`,
          answer: `${360 / n}°`,
        };
      },
    },
  ],
  contexts: [
    {
      problem:
        "A 'give way' sign is an equilateral triangle. How many lines of symmetry, and what order?",
      picture: giveWay.shape,
      steps: [
        { step: "Count the folds", result: "3", picture: giveWay.folds },
        { step: "Count the fits in one turn", result: "3", picture: giveWay.turns },
      ],
      answer: "3 lines; order 3",
    },
    {
      problem: "A hospital sign is the letter H. How many lines of symmetry, and what order?",
      picture: letterH.shape,
      steps: [
        { step: "Count the folds", result: "2: across and down", picture: letterH.folds },
        { step: "Count the fits in one turn", result: "2", picture: letterH.turns },
      ],
      answer: "2 lines; order 2",
    },
  ],
  exit: [
    { prompt: "How many lines of symmetry does a square have?", answer: "4" },
    {
      prompt: "A regular polygon has rotational symmetry of order 5. How many sides?",
      answer: "5",
    },
    { prompt: "How many lines of symmetry does a rectangular flag have?", answer: "2" },
  ],
};

const measuring: TeachPlan = {
  lesson: "y7-lines/measuring",
  preflight: [
    {
      prompt: "How many millimetres in 1 cm?",
      answer: "10 mm",
      reteach: "Look at a ruler: 10 small marks between each centimetre.",
    },
    {
      prompt: "Half a right angle is how many degrees?",
      answer: "$45°$",
      reteach: "A right angle is 90°; half of 90 is 45.",
    },
    {
      prompt: "How many degrees in a right angle?",
      answer: "$90°$",
      reteach: "A quarter turn, like the corner of a book.",
    },
  ],
  problem: {
    title: "Clock hands",
    context:
      "At 4 o'clock the hands of a clock make an angle. A protractor on the clock reads 60° on one scale and 120° on the other.",
    picture: {
      kind: "angles",
      rays: [0, 120],
      arcs: [{ from: 0, to: 1, label: "?" }],
    },
    find: "The size of the angle.",
    steps: [
      { step: "Estimate: compare with a right angle", result: "bigger than 90°: obtuse" },
      { step: "Line up 0 with one arm", result: "0 on the hand pointing to 12" },
      {
        step: "Read the scale that starts at 0, and check the estimate",
        result: "120°, which is obtuse",
      },
    ],
    answer: "120°. The 60° reading is from the wrong scale.",
  },
  nonExample: {
    text: "Measure a curved path with a ruler.",
    why: "A ruler measures straight lines. For a curve, lay string along it, then measure the string.",
  },
  hinge: {
    prompt: "An angle is clearly obtuse. The two scales read 65° and 115°. Which is it?",
    options: [
      { text: "$65°$", means: "Read the wrong scale: an obtuse angle is over 90°." },
      { text: "$115°$", correct: true, means: "Obtuse, and read from the scale starting at 0." },
      { text: "$180°$", means: "Added the two readings." },
    ],
  },
  faded: [
    {
      problem: "A line starts at the 2 cm mark and ends at 9.5 cm. How long is it?",
      steps: [
        { step: "It doesn't start at 0, so take away the start", result: "$9.5 - 2$" },
        { step: "The length", result: "7.5 cm" },
      ],
      answer: "7.5 cm",
    },
    {
      problem:
        "An angle is a bit less than half a right angle. The scales read 40° and 140°. What is it?",
      steps: [
        { step: "Estimate", result: "acute, under 45°" },
        { step: "Read the scale that starts at 0", result: "40°" },
      ],
      answer: "40°",
    },
    {
      problem: "A pencil is 14 cm and 3 mm long. How many millimetres is that?",
      steps: [
        { step: "1 cm is 10 mm", result: "$14 \\times 10 = 140$ mm" },
        { step: "Add the extra millimetres", result: "143 mm" },
      ],
      answer: "143 mm",
    },
  ],
  youDo: {
    problem:
      "An angle is a bit less than a right angle. The two scales read 80° and 100°. What is it?",
    steps: [
      { step: "Estimate", result: "acute: less than 90°" },
      { step: "Read the scale that starts at 0", result: "80°" },
    ],
    answer: "80°",
  },
  change: [
    {
      prompt: "What angle do clock hands make at 3 o'clock?",
      answer: "90°",
      vary: (r) => {
        const h = r.int(1, 11);
        return {
          prompt: `What angle do clock hands make at ${h} o'clock?`,
          answer: `${30 * Math.min(h, 12 - h)}°`,
        };
      },
    },
    {
      prompt: "What angle do clock hands make at 2 o'clock?",
      changed: "One hour less.",
      answer: "60°",
      vary: (r) => {
        const h = r.int(1, 11);
        return {
          prompt: `What angle do clock hands make at ${h} o'clock?`,
          answer: `${30 * Math.min(h, 12 - h)}°`,
        };
      },
    },
    {
      prompt: "What angle do clock hands make at 1 o'clock?",
      changed: "One hour less again.",
      answer: "30°",
      vary: (r) => {
        const h = r.int(1, 11);
        return {
          prompt: `What angle do clock hands make at ${h} o'clock?`,
          answer: `${30 * Math.min(h, 12 - h)}°`,
        };
      },
    },
    {
      prompt: "What angle do clock hands make at 5 o'clock?",
      changed: "Past a right angle.",
      answer: "150°",
      vary: (r) => {
        const h = r.int(1, 11);
        return {
          prompt: `What angle do clock hands make at ${h} o'clock?`,
          answer: `${30 * Math.min(h, 12 - h)}°`,
        };
      },
    },
    {
      prompt: "What angle do clock hands make at 6 o'clock?",
      changed: "The hands are opposite.",
      answer: "180°",
      vary: (r) => {
        const h = r.int(1, 11);
        return {
          prompt: `What angle do clock hands make at ${h} o'clock?`,
          answer: `${30 * Math.min(h, 12 - h)}°`,
        };
      },
    },
  ],
  unknown: [
    {
      prompt: "Which reading fits an acute angle: 35° or 145°?",
      answer: "35°",
      vary: (r) => {
        const a = r.int(5, 85);
        const kind = r.pick(["an acute", "an obtuse"]);
        const [p, q] = r.bool() ? [a, 180 - a] : [180 - a, a];
        return {
          prompt: `Which reading fits ${kind} angle: ${p}° or ${q}°?`,
          answer: `${kind === "an acute" ? a : 180 - a}°`,
        };
      },
    },
    {
      prompt: "A line is 6.4 cm long. How many millimetres?",
      answer: "64 mm",
      vary: (r) => {
        const n = r.int(11, 150);
        return {
          prompt: `A line is ${tn(dec(n, 1))} cm long. How many millimetres?`,
          answer: `${n} mm`,
        };
      },
    },
    {
      prompt: "An angle is three right angles. How big is it?",
      answer: "270°",
      vary: (r) => {
        const [words, size] = r.pick([
          ["two right angles", 180],
          ["four right angles", 360],
          ["half a right angle", 45],
          ["one and a half right angles", 135],
          ["a third of a right angle", 30],
        ] as const);
        return { prompt: `An angle is ${words}. How big is it?`, answer: `${size}°` };
      },
    },
    {
      prompt: "At what time do the clock hands make 150°?",
      answer: "5 o'clock (or 7 o'clock)",
      vary: (r) => {
        const k = r.int(1, 5);
        return {
          prompt: `At what time do the clock hands make ${30 * k}°?`,
          answer: `${k} o'clock (or ${12 - k} o'clock)`,
        };
      },
    },
  ],
  contexts: [
    {
      problem:
        "A ramp rises at a little less than half a right angle. The scales read 40° and 140°. What is the angle?",
      steps: [
        { step: "Estimate", result: "acute, under 45°" },
        { step: "Read the scale that starts at 0", result: "40°" },
      ],
      answer: "40°",
    },
    {
      problem: "A shelf is 85 cm long. The gap on the wall is 0.9 m. Does it fit?",
      steps: [
        { step: "Use the same units", result: "0.9 m is 90 cm" },
        { step: "Compare", result: "85 cm is less than 90 cm" },
      ],
      answer: "Yes, with 5 cm to spare.",
    },
  ],
  exit: [
    { prompt: "An angle is obtuse. The scales read 70° and 110°. What is it?", answer: "110°" },
    {
      prompt: "A line starts at the 1 cm mark and ends at 7.5 cm. How long is it?",
      answer: "6.5 cm",
    },
    { prompt: "What angle do clock hands make at 2 o'clock?", answer: "60°" },
  ],
};

const scale: TeachPlan = {
  lesson: "y7-lines/scale",
  preflight: [
    { prompt: "What is $3 \\times 2$?", answer: "$6$", reteach: "Three lots of 2: 2, 4, 6." },
    {
      prompt: "What is $10 \\div 2$?",
      answer: "$5$",
      reteach: "Share 10 into 2 equal groups: 5 in each.",
    },
    {
      prompt: "How many centimetres in 1 metre?",
      answer: "100 cm",
      reteach: "A metre stick has 100 cm marks: cent means 100.",
    },
  ],
  problem: {
    title: "How far is the walk?",
    context: "On a map, 1 cm stands for 2 km. Two villages are 3.4 cm apart on the map.",
    find: "The real distance between the villages.",
    steps: [
      { step: "Read the scale: what 1 cm stands for", result: "2 km" },
      { step: "Map to real: multiply", result: "$3.4 \\times 2 = 6.8$" },
      { step: "Keep the units", result: "6.8 km" },
    ],
    answer: "6.8 km",
  },
  nonExample: {
    text: "A sketch map marked 'not to scale'.",
    why: "Its lengths aren't in proportion to real ones, so there is no scale to multiply by.",
  },
  hinge: {
    prompt: "Scale: 1 cm to 5 m. A wall is 20 m long. How long is it on the plan?",
    options: [
      { text: "100 cm", means: "Multiplied: real to map is divide." },
      { text: "4 cm", correct: true, means: "Real to map: $20 \\div 5 = 4$." },
      { text: "25 cm", means: "Added the 5." },
      { text: "15 cm", means: "Took away the 5." },
    ],
  },
  faded: [
    {
      problem: "Scale 1 cm to 3 m. A line on the plan is 4 cm. How long is it really?",
      steps: [
        { step: "Read the scale", result: "1 cm stands for 3 m" },
        { step: "Map to real: multiply", result: "$4 \\times 3 = 12$ m" },
      ],
      answer: "12 m",
    },
    {
      problem: "Scale 1 cm to 5 km. Two towns are 35 km apart. How far apart on the map?",
      steps: [
        { step: "Read the scale", result: "1 cm stands for 5 km" },
        { step: "Real to map: divide", result: "$35 \\div 5 = 7$ cm" },
      ],
      answer: "7 cm",
    },
    {
      problem: "Scale 1 cm to 50 cm. A line on the plan is 3 cm. How long is it really, in metres?",
      steps: [
        { step: "Map to real: multiply", result: "$3 \\times 50 = 150$ cm" },
        { step: "Keep the units: change to metres", result: "1.5 m" },
      ],
      answer: "1.5 m",
    },
  ],
  youDo: {
    problem: "Scale 1 cm to 4 m. A pool is 22 m long. How long is it on the plan?",
    steps: [
      { step: "Read the scale", result: "every 4 m is 1 cm" },
      { step: "Real to map: divide", result: "$22 \\div 4 = 5.5$" },
      { step: "Keep the units", result: "5.5 cm" },
    ],
    answer: "5.5 cm",
  },
  change: [
    {
      prompt: "Scale 1 cm to 2 km. 3 cm on the map is how far?",
      answer: "6 km",
      vary: (r) => {
        const [s, m] = [r.int(2, 9), r.int(2, 12)];
        return {
          prompt: `Scale 1 cm to ${s} km. ${m} cm on the map is how far?`,
          answer: `${s * m} km`,
        };
      },
    },
    {
      prompt: "Scale 1 cm to 2 km. 6 cm on the map is how far?",
      changed: "Double the map length.",
      answer: "12 km",
      vary: (r) => {
        const [s, m] = [r.int(2, 9), r.int(2, 12)];
        return {
          prompt: `Scale 1 cm to ${s} km. ${m} cm on the map is how far?`,
          answer: `${s * m} km`,
        };
      },
    },
    {
      prompt: "Scale 1 cm to 4 km. 3 cm on the map is how far?",
      changed: "Double the scale.",
      answer: "12 km",
      vary: (r) => {
        const [s, m] = [r.int(2, 9), r.int(2, 12)];
        return {
          prompt: `Scale 1 cm to ${s} km. ${m} cm on the map is how far?`,
          answer: `${s * m} km`,
        };
      },
    },
    {
      prompt: "Scale 1 cm to 2 km. 10 km is how far on the map?",
      changed: "Real to map now.",
      answer: "5 cm",
      vary: (r) => {
        const [s, m] = [r.int(2, 9), r.int(2, 12)];
        return {
          prompt: `Scale 1 cm to ${s} km. ${s * m} km is how far on the map?`,
          answer: `${m} cm`,
        };
      },
    },
    {
      prompt: "Scale 1 cm to 500 m. 3 cm on the map is how far?",
      changed: "Metres, not km.",
      answer: "1500 m, which is 1.5 km",
      vary: (r) => {
        const [s, m] = [r.pick([200, 250, 400, 500, 600, 750, 800]), r.int(2, 9)];
        const metres = s * m;
        return {
          prompt: `Scale 1 cm to ${s} m. ${m} cm on the map is how far?`,
          answer: `${tn(metres)} m, which is ${tn(metres / 1000)} km`,
        };
      },
    },
  ],
  unknown: [
    {
      prompt: "5 cm on a map is 20 km. What is the scale?",
      answer: "1 cm to 4 km",
      vary: (r) => {
        const [s, m] = [r.int(2, 9), r.int(2, 9)];
        return {
          prompt: `${m} cm on a map is ${s * m} km. What is the scale?`,
          answer: `1 cm to ${s} km`,
        };
      },
    },
    {
      prompt: "Scale 1 cm to 10 m. A path is 75 m. How long on the plan?",
      answer: "7.5 cm",
      vary: (r) => {
        const s = r.pick([2, 5, 10, 20]);
        const d = r.int(3, 40) * (s / 2);
        return {
          prompt: `Scale 1 cm to ${s} m. A path is ${tn(d)} m. How long on the plan?`,
          answer: `${tn(d / s)} cm`,
        };
      },
    },
    {
      prompt: "A 3 cm line stands for 600 m. What does 1 cm stand for?",
      answer: "200 m",
      vary: (r) => {
        const [m, s] = [r.int(2, 9), r.int(1, 9) * 100];
        return {
          prompt: `${An(m)} ${m} cm line stands for ${tn(m * s)} m. What does 1 cm stand for?`,
          answer: `${s} m`,
        };
      },
    },
    {
      prompt: "Scale 1 cm to 25 km. A road is 8 cm on the map. How long is it?",
      answer: "200 km",
      vary: (r) => {
        const [s, m] = [r.pick([15, 20, 25, 50, 75]), r.int(2, 12)];
        return {
          prompt: `Scale 1 cm to ${s} km. A road is ${m} cm on the map. How long is it?`,
          answer: `${s * m} km`,
        };
      },
    },
  ],
  contexts: [
    {
      problem:
        "A model car is built at 1 cm to 20 cm. The model is 21 cm long. How long is the real car?",
      steps: [
        { step: "Map to real: multiply", result: "$21 \\times 20 = 420$ cm" },
        { step: "Keep the units: in metres", result: "4.2 m" },
      ],
      answer: "4.2 m",
    },
    {
      problem: "A room is 6 m by 4 m. Draw it at 1 cm to 50 cm. How big is the drawing?",
      steps: [
        { step: "Same units: in centimetres", result: "600 cm by 400 cm" },
        { step: "Real to map: divide", result: "$600 \\div 50 = 12$, $400 \\div 50 = 8$" },
      ],
      answer: "12 cm by 8 cm",
    },
  ],
  exit: [
    { prompt: "Scale 1 cm to 3 km. 5 cm on the map is how far?", answer: "15 km" },
    { prompt: "4 cm on a plan is 12 m. What does 1 cm stand for?", answer: "3 m" },
    { prompt: "Scale 1 cm to 2 m. A 9 m garden is how long on the plan?", answer: "4.5 cm" },
  ],
};

export const y7LinesPlans: TeachPlan[] = [words, symmetry, measuring, scale];
