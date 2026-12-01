// Teacher plans for Year 7, Lines, symmetry and measuring: the words for lines and angles,
// symmetry, measuring, and scale drawings. See teach-plan.ts for the stages.
import type { TeachPlan } from "./teach-plan.ts";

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
    { prompt: "What type of angle is 80°?", answer: "Acute" },
    { prompt: "What type of angle is 100°?", changed: "Past a right angle.", answer: "Obtuse" },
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
    },
  ],
  unknown: [
    { prompt: "Give an obtuse angle.", answer: "Any between 90° and 180°, such as 120°" },
    { prompt: "In ∠XYZ, which point is the corner?", answer: "Y" },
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

const hexagon = {
  kind: "shape" as const,
  points: [
    { x: 0, y: 3 },
    { x: -2.598, y: 1.5 },
    { x: -2.598, y: -1.5 },
    { x: 0, y: -3 },
    { x: 2.598, y: -1.5 },
    { x: 2.598, y: 1.5 },
  ],
};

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
    picture: hexagon,
    find: "How many lines of symmetry it has, and its order of rotational symmetry.",
    steps: [
      {
        step: "Lines of symmetry: count the folds where the halves match",
        result: "3 through corners and 3 through sides: 6",
      },
      { step: "Order of rotational symmetry: count the fits in one turn", result: "6" },
    ],
    answer: "6 lines of symmetry, and rotational symmetry of order 6.",
  },
  nonExample: {
    text: "Fold a slanted parallelogram along a diagonal.",
    why: "The halves don't match: it has no lines of symmetry, although it fits twice in a turn.",
  },
  hinge: {
    prompt: "How many lines of symmetry does a rectangle (not a square) have?",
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
      steps: [
        { step: "Count the folds", result: "3" },
        { step: "Count the fits in one turn", result: "3" },
      ],
      answer: "3 lines; order 3",
    },
    {
      problem: "A rectangle: lines of symmetry and order of rotational symmetry?",
      steps: [
        { step: "Count the folds", result: "2" },
        { step: "Count the fits in one turn", result: "2" },
      ],
      answer: "2 lines; order 2",
    },
    {
      problem: "A regular pentagon: lines of symmetry and order of rotational symmetry?",
      steps: [
        { step: "Count the folds", result: "5" },
        { step: "Count the fits in one turn", result: "5" },
      ],
      answer: "5 lines; order 5",
    },
  ],
  youDo: {
    problem: "A regular octagon: lines of symmetry and order of rotational symmetry?",
    steps: [
      { step: "Count the folds", result: "4 through corners and 4 through sides: 8" },
      { step: "Count the fits in one turn", result: "8" },
    ],
    answer: "8 lines; order 8",
  },
  change: [
    { prompt: "A square: lines of symmetry and order?", answer: "4 lines; order 4" },
    {
      prompt: "A rectangle: lines of symmetry and order?",
      changed: "Longer than it is wide.",
      answer: "2 lines; order 2",
    },
    {
      prompt: "A rhombus: lines of symmetry and order?",
      changed: "Equal sides, but slanted.",
      answer: "2 lines; order 2",
    },
    {
      prompt: "A parallelogram: lines of symmetry and order?",
      changed: "Slanted, with unequal sides.",
      answer: "0 lines; order 2",
    },
    {
      prompt: "A kite: lines of symmetry and order?",
      changed: "Two pairs of neighbouring sides equal.",
      answer: "1 line; order 1",
    },
  ],
  unknown: [
    {
      prompt: "A shape has rotational symmetry of order 1. What does that mean?",
      answer: "It only fits once in a turn: no rotational symmetry",
    },
    { prompt: "A regular polygon has 7 lines of symmetry. How many sides?", answer: "7" },
    { prompt: "Name a triangle with exactly 1 line of symmetry.", answer: "An isosceles triangle" },
    { prompt: "A shape fits 4 times in a turn. How far does it turn each time?", answer: "90°" },
  ],
  contexts: [
    {
      problem:
        "A 'give way' sign is an equilateral triangle. How many lines of symmetry, and what order?",
      steps: [
        { step: "Count the folds", result: "3" },
        { step: "Count the fits in one turn", result: "3" },
      ],
      answer: "3 lines; order 3",
    },
    {
      problem: "A hospital sign is the letter H. How many lines of symmetry, and what order?",
      steps: [
        { step: "Count the folds", result: "2: across and down" },
        { step: "Count the fits in one turn", result: "2" },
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
    { prompt: "What angle do clock hands make at 3 o'clock?", answer: "90°" },
    {
      prompt: "What angle do clock hands make at 2 o'clock?",
      changed: "One hour less.",
      answer: "60°",
    },
    {
      prompt: "What angle do clock hands make at 1 o'clock?",
      changed: "One hour less again.",
      answer: "30°",
    },
    {
      prompt: "What angle do clock hands make at 5 o'clock?",
      changed: "Past a right angle.",
      answer: "150°",
    },
    {
      prompt: "What angle do clock hands make at 6 o'clock?",
      changed: "The hands are opposite.",
      answer: "180°",
    },
  ],
  unknown: [
    { prompt: "Which reading fits an acute angle: 35° or 145°?", answer: "35°" },
    { prompt: "A line is 6.4 cm long. How many millimetres?", answer: "64 mm" },
    { prompt: "An angle is three right angles. How big is it?", answer: "270°" },
    { prompt: "At what time do the clock hands make 150°?", answer: "5 o'clock (or 7 o'clock)" },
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
    { prompt: "Scale 1 cm to 2 km. 3 cm on the map is how far?", answer: "6 km" },
    {
      prompt: "Scale 1 cm to 2 km. 6 cm on the map is how far?",
      changed: "Double the map length.",
      answer: "12 km",
    },
    {
      prompt: "Scale 1 cm to 4 km. 3 cm on the map is how far?",
      changed: "Double the scale.",
      answer: "12 km",
    },
    {
      prompt: "Scale 1 cm to 2 km. 10 km is how far on the map?",
      changed: "Real to map now.",
      answer: "5 cm",
    },
    {
      prompt: "Scale 1 cm to 500 m. 3 cm on the map is how far?",
      changed: "Metres, not km.",
      answer: "1500 m, which is 1.5 km",
    },
  ],
  unknown: [
    { prompt: "5 cm on a map is 20 km. What is the scale?", answer: "1 cm to 4 km" },
    { prompt: "Scale 1 cm to 10 m. A path is 75 m. How long on the plan?", answer: "7.5 cm" },
    { prompt: "A 3 cm line stands for 600 m. What does 1 cm stand for?", answer: "200 m" },
    { prompt: "Scale 1 cm to 25 km. A road is 8 cm on the map. How long is it?", answer: "200 km" },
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
