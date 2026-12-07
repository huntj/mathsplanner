// Teacher plans for Year 8, Scale drawings and constructions: scale, the perpendicular bisector,
// a perpendicular through a point, the angle bisector, and the shortest way to a line. The
// constructions are taught with compasses at the board, so each step says what to draw.
// See teach-plan.ts for the stages.
import type { TeachPlan } from "./teach-plan.ts";
import { tn, ln, range, reject, an, An, pt } from "./vary.ts";

const R = " : ";

const scale: TeachPlan = {
  lesson: "y8-constructions/scale",
  preflight: [
    {
      prompt: "Work out $11 \\times 40$.",
      answer: "$440$",
      reteach: "$11 \\times 4 = 44$, then times 10: 440.",
    },
    {
      prompt: "How many metres is 440 cm?",
      answer: "4.4 m",
      reteach: "100 cm in a metre: divide by 100.",
    },
    {
      prompt: "How many cm are in 1 km?",
      answer: "100 000",
      reteach: "100 cm in a metre, 1000 m in a km: $100 \\times 1000$.",
    },
  ],
  problem: {
    title: "Two walks",
    context:
      "On a map, 1 cm stands for 2.5 km. Your walk is 6 cm on the map. A friend's walk is 10 km.",
    find: "How long each walk is: yours for real, theirs on the map.",
    steps: [
      { step: "Map to real: multiply by the scale", result: "$6 \\times 2.5 = 15$ km" },
      { step: "Real to map: divide by the scale", result: "$10 \\div 2.5 = 4$ cm" },
    ],
    answer: "Yours is 15 km; theirs is 4 cm on the map",
  },
  nonExample: {
    text: "A 3 cm side enlarged by 2 becomes 5 cm.",
    why: "Scaling multiplies, it doesn't add: 3 cm becomes 6 cm.",
  },
  hinge: {
    prompt: `Scale 1${R}25 000. 4 cm on the map is…`,
    options: [
      { text: "100 000 km", means: "Kept the answer in the wrong units: it's 100 000 cm." },
      { text: "1 km", correct: true, means: "100 000 cm = 1000 m = 1 km." },
      { text: "25 km", means: "Thinks 1 cm is 25 000 m." },
    ],
  },
  faded: [
    {
      problem: `A model car is 1${R}40. The model is 11 cm. How long is the real car?`,
      steps: [
        { step: "Multiply by the scale", result: "440 cm" },
        { step: "Change the units", result: "4.4 m" },
      ],
      answer: "4.4 m",
    },
    {
      problem: `Scale 1${R}50 000. 4 cm on the map, in km?`,
      steps: [
        { step: "Multiply by the scale", result: "200 000 cm" },
        { step: "Change the units", result: "2 km" },
      ],
      answer: "2 km",
    },
    {
      problem: "1 cm stands for 4 km. 18 km on the map is…",
      steps: [
        { step: "Real to map", result: "divide by the scale" },
        { step: "Divide", result: "$18 \\div 4 = 4.5$" },
        { step: "Units", result: "4.5 cm" },
      ],
      answer: "4.5 cm",
    },
  ],
  youDo: {
    problem: `Scale 1${R}20. A model boat is 9 cm long. How long is the real boat, in m?`,
    steps: [
      { step: "Map to real: multiply by the scale", result: "$9 \\times 20 = 180$ cm" },
      { step: "Change the units at the end", result: "1.8 m" },
    ],
    answer: "1.8 m",
  },
  change: [
    {
      prompt: "1 cm to 250 m. 4 cm on the map, in km?",
      answer: "1 km",
      vary: (r) => {
        const s = r.pick([100, 200, 250, 500]);
        const n = r.pick(range(2, 20).filter((k) => (k * s) % 1000 === 0));
        return {
          prompt: `1 cm to ${s} m. ${n} cm on the map, in km?`,
          answer: `${(n * s) / 1000} km`,
        };
      },
    },
    {
      prompt: "1 cm to 250 m. 8 cm, in km?",
      changed: "Double the map length.",
      answer: "2 km",
      vary: (r) => {
        const s = r.pick([100, 200, 250, 500]);
        const n = r.pick(range(2, 24).filter((k) => (k * s) % 1000 === 0));
        return { prompt: `1 cm to ${s} m. ${n} cm, in km?`, answer: `${(n * s) / 1000} km` };
      },
    },
    {
      prompt: `1${R}50 000. 4 cm, in km?`,
      changed: "Written as a ratio.",
      answer: "2 km",
      vary: (r) => {
        const s = r.pick([10000, 20000, 25000, 50000, 100000]);
        const n = r.pick(range(2, 20).filter((k) => (k * s) % 100000 === 0));
        return {
          prompt: `1\u00a0:\u00a0${tn(s)}. ${n} cm, in km?`,
          answer: `${(n * s) / 100000} km`,
        };
      },
    },
    {
      prompt: "1 cm to 250 m. 2 km real is how many cm on the map?",
      changed: "Real to map.",
      answer: "8 cm",
      vary: (r) => {
        const s = r.pick([100, 200, 250, 500]);
        const km = r.pick(range(1, 6).filter((k) => (k * 1000) % s === 0));
        return {
          prompt: `1 cm to ${s} m. ${km} km real is how many cm on the map?`,
          answer: `${(km * 1000) / s} cm`,
        };
      },
    },
    {
      prompt: "1 cm to 250 m. 3.5 cm on the map, in m?",
      changed: "A decimal.",
      answer: "875 m",
      vary: (r) => {
        const s = r.pick([100, 200, 250, 500]);
        const n = r.int(1, 9) + 0.5;
        return {
          prompt: `1 cm to ${s} m. ${tn(n)} cm on the map, in m?`,
          answer: `${tn(n * s)} m`,
        };
      },
    },
  ],
  unknown: [
    {
      prompt: "A 4 cm line stands for 20 km. What does 1 cm stand for?",
      answer: "5 km",
      vary: (r) => {
        const [n, k] = [r.int(2, 9), r.int(2, 9)];
        return {
          prompt: `${An(n)} ${n} cm line stands for ${n * k} km. What does 1 cm stand for?`,
          answer: `${k} km`,
        };
      },
    },
    {
      prompt: "A 3 m wall is 6 cm on a plan. Write the scale as 1 : n.",
      answer: `1${R}50`,
      vary: (r) => {
        const scale = r.pick([20, 25, 50, 100, 200]);
        const cm = r.pick(range(2, 20).filter((c) => (c * scale) % 100 === 0));
        return {
          prompt: `${An((cm * scale) / 100)} ${tn((cm * scale) / 100)} m wall is ${cm} cm on a plan. Write the scale as 1\u00a0:\u00a0n.`,
          answer: `1\u00a0:\u00a0${scale}`,
        };
      },
    },
    {
      prompt: "Enlarge by scale factor 3: a 5 cm side becomes…",
      answer: "15 cm",
      vary: (r) => {
        const [k, s] = [r.int(2, 6), r.int(2, 12)];
        return {
          prompt: `Enlarge by scale factor ${k}: ${an(s)} ${s} cm side becomes…`,
          answer: `${k * s} cm`,
        };
      },
    },
    {
      prompt: "A model is 1 : 100. The real house is 9 m tall. The model?",
      answer: "9 cm",
      vary: (r) => {
        const n = r.pick([20, 50, 100, 200]);
        const m = r.pick(range(2, 30).filter((x) => (x * 100) % n === 0));
        return {
          prompt: `A model is 1\u00a0:\u00a0${n}. The real house is ${m} m tall. The model?`,
          answer: `${(m * 100) / n} cm`,
        };
      },
    },
  ],
  contexts: [
    {
      problem: "On a house plan, 1 cm is 2 m. The kitchen is 2.5 cm by 2 cm. Its real size?",
      steps: [
        { step: "Multiply each side", result: "5 m by 4 m" },
        { step: "Its area", result: "20 m²" },
      ],
      answer: "5 m by 4 m (20 m²)",
    },
    {
      problem: `A model train is 1${R}76. The real carriage is 19 m. How long is the model, to the nearest cm?`,
      steps: [
        { step: "Real to model: divide", result: "1900 cm ÷ 76 = 25 cm" },
        { step: "Check", result: "$25 \\times 76 = 1900$ ✓" },
      ],
      answer: "25 cm",
    },
  ],
  exit: [
    { prompt: `Scale 1${R}20. A model is 9 cm. Real length?`, answer: "180 cm" },
    { prompt: "1 cm stands for 4 km. 18 km on the map is…", answer: "4.5 cm" },
    {
      prompt: "A map is 1 cm to 5 km. Two towns are 7.2 cm apart. How far for real?",
      answer: "36 km",
    },
  ],
};

const perpendicularBisector: TeachPlan = {
  lesson: "y8-constructions/perpendicular-bisector",
  preflight: [
    {
      prompt: "Every point on a circle is the same distance from…",
      answer: "its centre",
      reteach: "That's what the compass keeps fixed: the radius.",
    },
    {
      prompt: "Perpendicular means…",
      answer: "at right angles",
      reteach: "Meeting at 90°, like the corner of a page.",
    },
    {
      prompt: "Half of 6 cm?",
      answer: "3 cm",
      reteach: "Halve it: 6 ÷ 2 = 3. The compass must open more than this.",
    },
  ],
  problem: {
    title: "A fair place to meet",
    context: "Two friends live at A and B. They want to meet just as far from each home.",
    find: "Every place they could meet.",
    steps: [
      { step: "Open the compass more than half of AB", result: "say 4 cm for a 6 cm AB" },
      { step: "Arcs from A above and below; the same width from B", result: "two crossings" },
      { step: "Join the two crossings", result: "the perpendicular bisector" },
    ],
    answer: "Anywhere on the perpendicular bisector of AB",
  },
  nonExample: {
    text: "Just the midpoint of AB.",
    why: "The midpoint is one fair place, but every point on the bisector is just as far from A as from B.",
  },
  hinge: {
    prompt: "AB is 6 cm. Mia opens the compass to 2 cm. What happens?",
    options: [
      { text: "The arcs never meet", correct: true, means: "2 cm is less than half of 6." },
      { text: "It works", means: "Doesn't see the width must be over half of AB." },
      { text: "The line is in the wrong place", means: "The arcs don't cross at all." },
    ],
  },
  faded: [
    {
      problem: "Construct the perpendicular bisector of a 6 cm line AB.",
      steps: [
        { step: "Compass width, and arcs from A", result: "more than 3 cm; above and below" },
        { step: "Same from B, then join the crossings", result: "the bisector" },
      ],
      answer: "A line through the midpoint at 90°",
    },
    {
      problem: "Construct the perpendicular bisector of an 8 cm line PQ.",
      steps: [
        { step: "Compass width, and arcs from P", result: "more than 4 cm; above and below" },
        { step: "Same from Q, then join the crossings", result: "the bisector" },
      ],
      answer: "A line through the midpoint at 90°",
    },
    {
      problem: "Construct the perpendicular bisector of a 9 cm line XY.",
      steps: [
        { step: "Compass width", result: "more than 4.5 cm" },
        { step: "Arcs from X, then the same width from Y", result: "two crossings" },
        { step: "Join them", result: "the bisector" },
      ],
      answer: "A line through the midpoint at 90°",
    },
  ],
  youDo: {
    problem:
      "Construct the perpendicular bisector of a 7 cm line AB. Check with a ruler and protractor.",
    steps: [
      { step: "Open the compass more than half of AB", result: "more than 3.5 cm" },
      { step: "Arcs from A above and below; the same width from B", result: "two crossings" },
      { step: "Join the two crossings", result: "it meets AB at 3.5 cm, at 90°" },
    ],
    answer: "A line through the midpoint at 90°",
  },
  change: [
    {
      prompt: "AB is 6 cm. Open the compass more than…",
      answer: "3 cm",
      vary: (r) => {
        const a = r.int(4, 14);
        return { prompt: `AB is ${a} cm. Open the compass more than…`, answer: `${tn(a / 2)} cm` };
      },
    },
    {
      prompt: "AB is 9 cm. More than…",
      changed: "A longer line.",
      answer: "4.5 cm",
      vary: (r) => {
        const a = r.int(4, 14);
        return { prompt: `AB is ${a} cm. More than…`, answer: `${tn(a / 2)} cm` };
      },
    },
    {
      prompt: "P is on the bisector, 6 cm from A. How far from B?",
      changed: "A point on it.",
      answer: "6 cm",
      vary: (r) => {
        const a = r.int(3, 15);
        return {
          prompt: `P is on the bisector, ${a} cm from A. How far from B?`,
          answer: `${a} cm`,
        };
      },
    },
    {
      prompt: "Ben changes the width before drawing from B. Still a bisector?",
      changed: "A different width.",
      answer: "No",
    },
    {
      prompt: "AB is upright, not flat. Does the method change?",
      changed: "Turned round.",
      answer: "No: arcs either side",
    },
  ],
  unknown: [
    { prompt: "The bisector meets AB at…", answer: "Its midpoint, at 90°" },
    { prompt: "Points on the bisector of AB are…", answer: "Equally far from A and B" },
    {
      prompt: "Q is 5 cm from A and 7 cm from B. Is it on the bisector?",
      answer: "No",
      vary: (r) => {
        const a = r.int(3, 12);
        const same = r.bool();
        const b = same ? a : a + r.pick([-2, -1, 1, 2, 3]);
        return {
          prompt: `Q is ${a} cm from A and ${b} cm from B. Is it on the bisector?`,
          answer: same ? "Yes" : "No",
        };
      },
    },
    { prompt: "Why must the compass open more than half of AB?", answer: "So the arcs meet" },
  ],
  contexts: [
    {
      problem: "A phone mast must be just as far from towns A and B. Where can it go?",
      steps: [
        { step: "Equally far from two points", result: "the perpendicular bisector" },
        { step: "Construct it", result: "anywhere on that line" },
      ],
      answer: "On the perpendicular bisector of AB",
    },
    {
      problem:
        "A bench must be halfway between two trees, 10 m apart, and on the path between them. Where?",
      steps: [
        { step: "Equally far from both", result: "on the bisector" },
        { step: "And on the path", result: "where the bisector meets it" },
      ],
      answer: "At the midpoint: 5 m from each tree",
    },
  ],
  exit: [
    { prompt: "The bisector of AB meets AB…", answer: "At its midpoint, at 90°" },
    { prompt: "AB is 8 cm. Open the compass more than…", answer: "4 cm" },
    {
      prompt: "A lamp must be just as far from two doors. Where can it go?",
      answer: "On the perpendicular bisector of the doors",
    },
  ],
};

const perpendicular: TeachPlan = {
  lesson: "y8-constructions/perpendicular",
  preflight: [
    {
      prompt: "The perpendicular bisector of AB meets it at…",
      answer: "90°",
      reteach: "Perpendicular means at right angles.",
    },
    {
      prompt: "Half of a straight angle (180°)?",
      answer: "90°",
      reteach: "A straight line is 180°; half of it is 180 ÷ 2 = 90°.",
    },
    {
      prompt: "Which tools does a construction use?",
      answer: "A compass and a straight edge",
      reteach: "No protractor: the arcs do the measuring.",
    },
  ],
  problem: {
    title: "The fence post at X",
    context: "A fence must meet a straight path at X, at exactly 90°. There's no protractor.",
    find: "How to draw it.",
    steps: [
      { step: "Compass on X: cut the line twice", result: "two points, either side of X" },
      { step: "From each cut, arcs that meet", result: "a crossing above the line" },
      { step: "Join X to where they meet", result: "the perpendicular" },
    ],
    answer: "Cut the path either side of X, then bisect",
  },
  nonExample: {
    text: "Draw a line that looks upright by eye.",
    why: "It may be 87° or 93°. The construction fixes exactly 90°.",
  },
  hinge: {
    prompt: "Raj's arcs from the two cuts don't meet. What should he do?",
    options: [
      {
        text: "Open the compass wider",
        correct: true,
        means: "The arcs must cross to fix the direction.",
      },
      { text: "Join X straight up anyway", means: "Guessing the direction." },
      { text: "Use a protractor", means: "Not allowed in a construction." },
    ],
  },
  faded: [
    {
      problem: "Construct a perpendicular at X on a line.",
      steps: [
        { step: "Cut the line twice", result: "compass on X" },
        { step: "Arcs from each cut, then join X to the crossing", result: "the perpendicular" },
      ],
      answer: "A line through X at 90°",
    },
    {
      problem: "Construct the perpendicular from P, above a line, to the line.",
      steps: [
        { step: "Cut the line twice", result: "compass on P" },
        {
          step: "Arcs from each cut, below the line; join P to the crossing",
          result: "the perpendicular",
        },
      ],
      answer: "A line from P meeting the line at 90°",
    },
    {
      problem: "Construct a right angle at the end of a line, at A.",
      steps: [
        { step: "Extend the line past A", result: "room either side" },
        { step: "Compass on A: cut both sides", result: "two points" },
        { step: "Arcs from each, then join A to the crossing", result: "90° at A" },
      ],
      answer: "A line through A at 90°",
    },
  ],
  youDo: {
    problem:
      "Construct the perpendicular at X, 4 cm along a 10 cm line. Check it with a protractor.",
    steps: [
      { step: "Compass on X: cut the line twice", result: "say 2 cm either side" },
      { step: "From each cut, arcs that meet", result: "wider than 2 cm, crossing above" },
      { step: "Join X to where they meet", result: "90° ✓" },
    ],
    answer: "A line through X at 90°",
  },
  change: [
    { prompt: "X is on the line. First step?", answer: "Compass on X: cut the line twice" },
    {
      prompt: "P is above the line. First step?",
      changed: "The point is off the line.",
      answer: "Compass on P: cut the line twice",
    },
    {
      prompt: "Where should the arcs from the cuts meet, for P above?",
      changed: "Which side.",
      answer: "Below the line, across from P",
    },
    { prompt: "Then join P to…", changed: "The last step.", answer: "Where the arcs meet" },
    {
      prompt: "X is at the end of the line. What first?",
      changed: "No room on one side.",
      answer: "Extend the line",
    },
  ],
  unknown: [
    { prompt: "The perpendicular meets the line at…", answer: "90°" },
    {
      prompt: "Which construction is hidden inside this one?",
      answer: "The perpendicular bisector of the two cuts",
    },
    { prompt: "Is a protractor allowed?", answer: "No" },
    { prompt: "Why must the arcs from the cuts be wider than the first?", answer: "So they cross" },
  ],
  contexts: [
    {
      problem: "A shelf must stick out at 90° from a wall at X. How do you mark it?",
      steps: [
        { step: "Compass on X", result: "cut the wall line twice" },
        { step: "Arcs, then join", result: "a 90° line from X" },
      ],
      answer: "Construct the perpendicular at X",
    },
    {
      problem:
        "From a house at P, a path must take the shortest way to a straight road. How do you draw it?",
      steps: [
        { step: "Compass on P", result: "cut the road twice" },
        {
          step: "Arcs below the road, then join P",
          result: "the perpendicular: the shortest path",
        },
      ],
      answer: "Construct the perpendicular from P to the road",
    },
  ],
  exit: [
    {
      prompt: "First step for a perpendicular at X on a line?",
      answer: "Compass on X: cut the line both sides",
    },
    { prompt: "The perpendicular meets the line at…", answer: "90°" },
    {
      prompt: "A post must stand at 90° to a fence at X. Which construction?",
      answer: "The perpendicular at X",
    },
  ],
};

const angleBisector: TeachPlan = {
  lesson: "y8-constructions/angle-bisector",
  preflight: [
    {
      prompt: "Half of 60°?",
      answer: "30°",
      reteach: "Halve it: 60 ÷ 2 = 30, like halving 6 tens.",
    },
    {
      prompt: "To bisect means to…",
      answer: "cut in half",
      reteach: "Bi- means two: two equal parts.",
    },
    {
      prompt: "Half of 70°?",
      answer: "35°",
      reteach: "Halve it: 70 ÷ 2 = 35, like halving 7 tens.",
    },
  ],
  problem: {
    title: "The path between the walls",
    context: "Two walls meet at Q at 60°. A path must stay just as far from both walls.",
    find: "Where the path should go.",
    steps: [
      { step: "Compass on the corner: an arc crossing both arms", result: "two crossings" },
      { step: "Same width, from each crossing: arcs meeting inside", result: "one crossing" },
      { step: "Join the corner to where they meet", result: "the bisector" },
    ],
    answer: "Along the angle bisector, at 30° to each wall",
  },
  nonExample: {
    text: "Joining the two first crossings.",
    why: "That's a line across the angle, not through the corner. The bisector starts at Q.",
  },
  hinge: {
    prompt: "Ali bisects a 70° angle. Each half is…",
    options: [
      { text: "70°", means: "Forgot bisecting halves it." },
      { text: "35°", correct: true, means: "70 ÷ 2." },
      { text: "140°", means: "Doubled it." },
    ],
  },
  faded: [
    {
      problem: "Bisect a 70° angle.",
      steps: [
        { step: "Arc from the corner, then arcs from each crossing", result: "meeting inside" },
        { step: "Join the corner", result: "two 35° angles" },
      ],
      answer: "Two angles of 35°",
    },
    {
      problem: "Bisect an 80° angle.",
      steps: [
        { step: "Arc from the corner, then arcs from each crossing", result: "meeting inside" },
        { step: "Join the corner", result: "two 40° angles" },
      ],
      answer: "Two angles of 40°",
    },
    {
      problem: "Make a 45° angle from a right angle.",
      steps: [
        { step: "Draw or construct 90°", result: "a right angle" },
        { step: "Arcs, as for any bisector", result: "meeting inside" },
        { step: "Join the corner", result: "45°" },
      ],
      answer: "45°",
    },
  ],
  youDo: {
    problem: "Bisect a 110° angle, then check with a protractor.",
    steps: [
      { step: "Compass on the corner: an arc crossing both arms", result: "two crossings" },
      { step: "Same width, from each crossing: arcs meeting inside", result: "a crossing" },
      { step: "Join the corner to where they meet", result: "55° each ✓" },
    ],
    answer: "Two angles of 55°",
  },
  change: [
    {
      prompt: "Bisect 70°. Each half?",
      answer: "35°",
      vary: (r) => {
        const a = r.pick(range(10, 85).map((k) => 2 * k));
        return { prompt: `Bisect ${a}°. Each half?`, answer: `${a / 2}°` };
      },
    },
    {
      prompt: "Bisect 35°. Each half?",
      changed: "Half again.",
      answer: "17.5°",
      vary: (r) => {
        const a = r.pick(range(10, 85).map((k) => 2 * k + 1));
        return { prompt: `Bisect ${a}°. Each half?`, answer: `${tn(a / 2)}°` };
      },
    },
    {
      prompt: "Bisect 60°, then a half again. Each piece?",
      changed: "Twice.",
      answer: "15°",
      vary: (r) => {
        const a = r.pick(range(5, 40).map((k) => 4 * k));
        return { prompt: `Bisect ${a}°, then a half again. Each piece?`, answer: `${a / 4}°` };
      },
    },
    { prompt: "Bisect 180°. Each half?", changed: "A straight angle.", answer: "90°" },
    {
      prompt: "Zoe joins the two first crossings. A bisector?",
      changed: "The wrong points.",
      answer: "No",
    },
  ],
  unknown: [
    {
      prompt: "Each half is 25°. The whole angle?",
      answer: "50°",
      vary: (r) => {
        const h = r.int(10, 85);
        return { prompt: `Each half is ${h}°. The whole angle?`, answer: `${2 * h}°` };
      },
    },
    { prompt: "Points on an angle bisector are equally far from…", answer: "Both arms" },
    { prompt: "How do you make 30° with compasses only?", answer: "Construct 60°, then bisect it" },
    { prompt: "Bisecting 180° gives which construction?", answer: "A perpendicular" },
  ],
  contexts: [
    {
      problem: "A lamp must be just as far from two fences that meet at 80°. Where can it go?",
      steps: [
        { step: "Equally far from two lines", result: "the angle bisector" },
        { step: "Each half", result: "40°" },
      ],
      answer: "On the bisector, at 40° to each fence",
    },
    {
      problem:
        "A snooker ball bounces off a cushion at equal angles. The two paths make 100°. Where is the bounce line?",
      steps: [
        { step: "Equal angles either side", result: "the bisector" },
        { step: "Each half", result: "50°" },
      ],
      answer: "On the bisector: 50° each side",
    },
  ],
  exit: [
    { prompt: "Bisect an 80° angle. Each half is…", answer: "40°" },
    { prompt: "The first arc is drawn with the compass on…", answer: "The corner of the angle" },
    {
      prompt: "A sprinkler must be just as far from two walls at 90°. Which line?",
      answer: "The angle bisector, at 45°",
    },
  ],
};

const shortest: TeachPlan = {
  lesson: "y8-constructions/shortest",
  preflight: [
    {
      prompt: "In a right-angled triangle, the longest side is…",
      answer: "the hypotenuse",
      reteach: "It's opposite the right angle.",
    },
    {
      prompt: "Perpendicular to a horizontal line means…",
      answer: "straight up or down",
      reteach: "At 90° to flat is upright.",
    },
    {
      prompt: "The x-axis is the line…",
      answer: "$y = 0$",
      reteach: "Every point on it has y = 0.",
    },
  ],
  problem: {
    title: "The swimmer at P",
    context: "A swimmer at P gets cramp. She must reach the straight shore as quickly as she can.",
    find: "Which way she should swim.",
    steps: [
      { step: "Go straight to the line, at 90°", result: "the perpendicular" },
      { step: "Any slanted path is the hypotenuse", result: "longer" },
    ],
    answer: "Straight to the shore, at 90°",
  },
  nonExample: {
    text: "Swimming towards the nearest building on the shore.",
    why: "That's a slanted path unless the building is straight across: the perpendicular is shortest.",
  },
  hinge: {
    prompt: "The shortest distance from (4, 6) to the x-axis is…",
    options: [
      { text: "4", means: "Went across to the y-axis instead." },
      { text: "6", correct: true, means: "Straight down from y = 6 to 0." },
      { text: "10", means: "Added the coordinates." },
    ],
  },
  faded: [
    {
      problem: "The shortest distance from (3, 5) to the x-axis.",
      steps: [
        { step: "Straight down", result: "to (3, 0)" },
        { step: "The distance", result: "5" },
      ],
      answer: "5 units",
    },
    {
      problem: "The shortest distance from (−4, 6) to the y-axis.",
      steps: [
        { step: "Straight across", result: "to (0, 6)" },
        { step: "The distance", result: "4" },
      ],
      answer: "4 units",
    },
    {
      problem: "The shortest distance from (4, 6) to the line $y = 2$.",
      steps: [
        { step: "The line is flat", result: "go straight down" },
        { step: "Keep x the same", result: "to (4, 2)" },
        { step: "The change in y", result: "4" },
      ],
      answer: "4 units",
    },
  ],
  youDo: {
    problem: "The shortest distance from (5, −3) to the x-axis.",
    steps: [
      { step: "Go straight to the line, at 90°", result: "straight up" },
      { step: "Keep one coordinate the same", result: "to (5, 0)" },
      { step: "The change in the other", result: "3" },
    ],
    answer: "3 units",
  },
  change: [
    {
      prompt: "From (4, 6) to the x-axis?",
      answer: "6",
      vary: (r) => {
        const [a, b] = [r.int(1, 9), r.int(1, 9)];
        return { prompt: `From ${pt(a, b)} to the x-axis?`, answer: `${b}` };
      },
    },
    {
      prompt: "From (4, −6) to the x-axis?",
      changed: "Below the axis.",
      answer: "6",
      vary: (r) => {
        const [a, b] = [r.int(1, 9), r.int(1, 9)];
        return { prompt: `From ${pt(r.bool() ? a : -a, -b)} to the x-axis?`, answer: `${b}` };
      },
    },
    {
      prompt: "From (4, 6) to the y-axis?",
      changed: "The other axis.",
      answer: "4",
      vary: (r) => {
        const [a, b] = [r.int(1, 9), r.int(1, 9)];
        return { prompt: `From ${pt(a, b)} to the y-axis?`, answer: `${a}` };
      },
    },
    {
      prompt: "From (4, 6) to the line $y = 2$?",
      changed: "A different line.",
      answer: "4",
      vary: (r) => {
        const [a, b, c] = [r.int(1, 9), r.int(1, 9), r.int(-3, 8)];
        if (b === c) reject();
        return {
          prompt: `From ${pt(a, b)} to the line $y = ${ln(c)}$?`,
          answer: `${Math.abs(b - c)}`,
        };
      },
    },
    {
      prompt: "From (4, 6) to the line $x = 7$?",
      changed: "An upright line.",
      answer: "3",
      vary: (r) => {
        const [a, b, c] = [r.int(1, 9), r.int(1, 9), r.int(-3, 10)];
        if (a === c) reject();
        return {
          prompt: `From ${pt(a, b)} to the line $x = ${ln(c)}$?`,
          answer: `${Math.abs(a - c)}`,
        };
      },
    },
  ],
  unknown: [
    {
      prompt: "A point is 5 from the x-axis, on the line x = 2, above. Where is it?",
      answer: "(2, 5)",
      vary: (r) => {
        const [d, x] = [r.int(1, 9), r.int(-6, 6)];
        const above = r.bool();
        return {
          prompt: `A point is ${d} from the x-axis, on the line x = ${tn(x)}, ${above ? "above" : "below"}. Where is it?`,
          answer: pt(x, above ? d : -d),
        };
      },
    },
    {
      prompt: "Why is a slanted path longer?",
      answer: "It's the hypotenuse of a right-angled triangle",
    },
    { prompt: "The shortest path from a point to a line is…", answer: "Perpendicular to it" },
    {
      prompt: "A point is 3 from the y-axis, at y = 1, on the left. Where?",
      answer: "(−3, 1)",
      vary: (r) => {
        const [d, y] = [r.int(1, 9), r.int(-6, 6)];
        const left = r.bool();
        return {
          prompt: `A point is ${d} from the y-axis, at y = ${tn(y)}, on the ${left ? "left" : "right"}. Where?`,
          answer: pt(left ? -d : d, y),
        };
      },
    },
  ],
  contexts: [
    {
      problem:
        "A house at (6, 8) needs a pipe to a straight sewer along the x-axis. The shortest pipe?",
      steps: [
        { step: "Straight down", result: "to (6, 0)" },
        { step: "The length", result: "8 units" },
      ],
      answer: "8 units, straight down",
    },
    {
      problem:
        "A boat at (−2, 5) must reach the harbour wall along $x = 3$ as quickly as possible. How far?",
      steps: [
        { step: "Straight across", result: "to (3, 5)" },
        { step: "The change in x", result: "5" },
      ],
      answer: "5 units",
    },
  ],
  exit: [
    {
      prompt: "The shortest distance from a point to a line is…",
      answer: "Perpendicular to the line",
    },
    { prompt: "Shortest distance from (5, 3) to the x-axis?", answer: "3" },
    {
      prompt: "A goat at (2, 7) runs straight to a fence along $y = 1$. How far?",
      answer: "6 units",
    },
  ],
};

export const y8ConstructionsPlans: TeachPlan[] = [
  scale,
  perpendicularBisector,
  perpendicular,
  angleBisector,
  shortest,
];
