// Teacher plans for GCSE Foundation, Scale drawings, constructions and bearings: map scales,
// ruler-and-compass constructions, loci, measuring, scale drawings and bearings. Each opens with
// the pupil lesson's real-world problem.
import type { TeachPlan } from "./teach-plan.ts";
import { tn, reject, draw } from "./vary.ts";

const scale: TeachPlan = {
  lesson: "gf-constructions/scale",
  preflight: [
    {
      prompt: "$8 \\times 25\\,000$",
      answer: "200 000",
      reteach: "$8 \\times 25 = 200$, then add the three zeros.",
    },
    {
      prompt: "200 000 cm in metres?",
      answer: "2000",
      reteach: "100 cm in a metre: divide by 100.",
    },
    { prompt: "3 km in cm?", answer: "300 000", reteach: "3000 m, then × 100 for centimetres." },
  ],
  problem: {
    title: "The walk",
    context: "A map's scale is 1 : 25 000. A path is 8 cm on the map.",
    find: "How long the real path is, in km.",
    steps: [
      { step: "Map to real: × the scale", result: "$8 \\times 25\\,000 = 200\\,000$ cm" },
      { step: "Convert to sensible units", result: "2000 m" },
      { step: "In km", result: "2 km" },
    ],
    answer: "2 km",
  },
  nonExample: {
    text: "A map with a scale bar: 1 cm = 1 km.",
    why: "The units are given: just multiply. No cm-to-km converting.",
  },
  hinge: {
    prompt: "3 km on a 1 : 50 000 map is…",
    options: [
      { text: "0.06 cm", means: "Divided metres, not cm." },
      { text: "6 cm", correct: true, means: "300 000 cm ÷ 50 000." },
      { text: "150 000 cm", means: "Multiplied." },
    ],
  },
  faded: [
    {
      problem: "1 : 50 000, 4 cm. Real?",
      steps: [
        { step: "× scale", result: "200 000 cm" },
        { step: "km", result: "2 km" },
      ],
      answer: "2 km",
    },
    {
      problem: "1 : 100 000. 5 km on the map?",
      steps: [
        { step: "cm", result: "500 000" },
        { step: "÷ scale", result: "5 cm" },
      ],
      answer: "5 cm",
    },
    {
      problem: "300 m at 1 : 10 000.",
      steps: [
        { step: "To cm", result: "30 000" },
        { step: "÷ scale", result: "3" },
        { step: "So", result: "3 cm" },
      ],
      answer: "3 cm",
    },
  ],
  youDo: {
    problem: "A 1 : 20 000 map shows a lake 6.5 cm long. Its real length?",
    steps: [
      { step: "Map to real: × the scale", result: "130 000 cm" },
      { step: "Convert to sensible units", result: "1300 m" },
      { step: "In km", result: "1.3 km" },
    ],
    answer: "1.3 km",
  },
  change: [
    {
      prompt: "3 km at 1 : 50 000?",
      answer: "6 cm",
      vary: (r) => {
        const [s, cm] = [r.pick([10000, 20000, 25000, 50000, 100000]), r.int(2, 30) / 2];
        const m = (cm * s) / 100;
        return {
          prompt: `${m >= 1000 ? `${tn(m / 1000)} km` : `${tn(m)} m`} at 1 : ${tn(s)}?`,
          answer: `${tn(cm)} cm`,
        };
      },
    },
    {
      prompt: "3 km at 1 : 25 000?",
      changed: "Bigger map.",
      answer: "12 cm",
      vary: (r) => {
        const [s, cm] = [r.pick([10000, 20000, 25000, 50000, 100000]), r.int(2, 30) / 2];
        const m = (cm * s) / 100;
        return {
          prompt: `${m >= 1000 ? `${tn(m / 1000)} km` : `${tn(m)} m`} at 1 : ${tn(s)}?`,
          answer: `${tn(cm)} cm`,
        };
      },
    },
    {
      prompt: "1.5 km at 1 : 50 000?",
      changed: "Half.",
      answer: "3 cm",
      vary: (r) => {
        const [s, cm] = [r.pick([10000, 20000, 25000, 50000, 100000]), r.int(2, 30) / 2];
        const m = (cm * s) / 100;
        return {
          prompt: `${m >= 1000 ? `${tn(m / 1000)} km` : `${tn(m)} m`} at 1 : ${tn(s)}?`,
          answer: `${tn(cm)} cm`,
        };
      },
    },
    {
      prompt: "300 m at 1 : 10 000?",
      changed: "Metres.",
      answer: "3 cm",
      vary: (r) => {
        const [s, cm] = [r.pick([1000, 2000, 5000, 10000]), r.int(1, 9)];
        return { prompt: `${tn((cm * s) / 100)} m at 1 : ${tn(s)}?`, answer: `${cm} cm` };
      },
    },
    {
      prompt: "3 km at 1 : 100 000?",
      changed: "Smaller map.",
      answer: "3 cm",
      vary: (r) => {
        const [s, cm] = [r.pick([10000, 20000, 25000, 50000, 100000]), r.int(2, 30) / 2];
        const m = (cm * s) / 100;
        return {
          prompt: `${m >= 1000 ? `${tn(m / 1000)} km` : `${tn(m)} m`} at 1 : ${tn(s)}?`,
          answer: `${tn(cm)} cm`,
        };
      },
    },
  ],
  unknown: [
    { prompt: "Map to real:", answer: "Multiply" },
    {
      prompt: "4 cm is 1 km. The scale 1 : □?",
      answer: "25 000",
      vary: (r) => {
        const [c, d] = [r.pick([1, 2, 4, 5, 10]), r.int(1, 5)];
        return { prompt: `${c} cm is ${d} km. The scale 1 : □?`, answer: tn((d * 100000) / c) };
      },
    },
    {
      prompt: "1 : 50 000: 1 cm is how far?",
      answer: "500 m",
      vary: (r) => {
        const s = r.pick([1000, 2000, 5000, 10000, 20000, 25000, 50000, 100000, 200000]);
        const m = s / 100;
        return {
          prompt: `1 : ${tn(s)}: 1 cm is how far?`,
          answer: m >= 1000 ? `${tn(m / 1000)} km` : `${tn(m)} m`,
        };
      },
    },
    {
      prompt: "Which shows more detail: 1 : 25 000 or 1 : 50 000?",
      answer: "1 : 25 000",
      vary: (r) => {
        const [a, b] = draw(r, [5000, 10000, 20000, 25000, 50000, 100000], 2);
        return {
          prompt: `Which shows more detail: 1 : ${tn(a)} or 1 : ${tn(b)}?`,
          answer: `1 : ${tn(Math.min(a, b))}`,
        };
      },
    },
  ],
  contexts: [
    {
      problem: "A model train is 1 : 76. The model is 30 cm. The real train, in m?",
      steps: [
        { step: "× 76", result: "2280 cm" },
        { step: "m", result: "22.8 m" },
      ],
      answer: "22.8 m",
    },
    {
      problem: "A 1 : 25 000 map: a run is 10 km. On the map?",
      steps: [
        { step: "cm", result: "1 000 000" },
        { step: "÷ 25 000", result: "40 cm" },
      ],
      answer: "40 cm",
    },
  ],
  exit: [
    { prompt: "1 : 50 000, 4 cm. Real?", answer: "2 km" },
    { prompt: "1 : 100 000. 5 km on the map?", answer: "5 cm" },
    { prompt: "A 1 : 25 000 map: a cycle path is 12 cm. Real length?", answer: "3 km" },
  ],
};

const constructions: TeachPlan = {
  lesson: "gf-constructions/constructions",
  preflight: [
    {
      prompt: "A perpendicular bisector cuts a line…",
      answer: "In half, at right angles",
      reteach: "Bisect means cut in two equal parts; perpendicular means at 90°.",
    },
    {
      prompt: "Every point on a compass arc is…",
      answer: "The same distance from the point",
      reteach: "The compass keeps its width as it turns.",
    },
    { prompt: "Half of 6 cm?", answer: "3 cm", reteach: "Share 6 into two equal parts." },
  ],
  problem: {
    title: "A fair place to meet",
    context: "Two friends live at A and B. They want to meet just as far from each home.",
    find: "Every place they could meet.",
    steps: [
      { step: "Open the compass to more than half of AB", result: "say 4 cm for a 6 cm line" },
      { step: "Equal arcs from A and B", result: "crossing above and below" },
      { step: "Join the crossings; leave the arcs", result: "the perpendicular bisector" },
    ],
    answer: "The perpendicular bisector of AB",
  },
  nonExample: {
    text: "Measuring the midpoint with a ruler and drawing 90° with a protractor.",
    why: "That's a drawing, not a construction: only ruler and compass are allowed.",
  },
  hinge: {
    prompt: "Bisecting a 6 cm line, the compass is opened to 2 cm. What happens?",
    options: [
      { text: "It works", means: "2 cm is less than half." },
      { text: "The arcs don't meet", correct: true, means: "Needs more than 3 cm." },
      { text: "It bisects the angle", means: "That's a different construction." },
    ],
  },
  faded: [
    {
      problem: "A perpendicular bisector is…",
      steps: [
        { step: "Perpendicular", result: "at 90°" },
        { step: "Bisector", result: "through the midpoint" },
      ],
      answer: "At 90° through the midpoint",
    },
    {
      problem: "Bisect an angle at B.",
      steps: [
        { step: "Arc from B", result: "crossing both arms" },
        { step: "Equal arcs from those crossings; join to B", result: "the bisector" },
      ],
      answer: "Arcs, then join to B",
    },
    {
      problem: "AB = 10 cm. A good compass width?",
      steps: [
        { step: "Half", result: "5 cm" },
        { step: "More than half", result: "about 6 cm" },
        { step: "So", result: "6 cm" },
      ],
      answer: "About 6 cm",
    },
  ],
  youDo: {
    problem: "Construct the perpendicular bisector of an 8 cm line PQ. Describe each step.",
    steps: [
      { step: "Open the compass to more than half of PQ", result: "about 5 cm" },
      { step: "Equal arcs from P and Q", result: "above and below" },
      { step: "Join the crossings; leave the arcs", result: "it crosses PQ at 4 cm, at 90°" },
    ],
    answer: "Arcs from P and Q, joined",
  },
  change: [
    {
      prompt: "AB = 6 cm. Compass width?",
      answer: "4 cm",
      vary: (r) => {
        const n = r.int(2, 15);
        return { prompt: `AB = ${n} cm. Compass width?`, answer: `More than ${tn(n / 2)} cm` };
      },
    },
    {
      prompt: "AB = 10 cm?",
      changed: "Longer.",
      answer: "6 cm",
      vary: (r) => {
        const n = r.int(2, 15);
        return { prompt: `AB = ${n} cm. Compass width?`, answer: `More than ${tn(n / 2)} cm` };
      },
    },
    {
      prompt: "AB = 4 cm?",
      changed: "Shorter.",
      answer: "3 cm",
      vary: (r) => {
        const n = r.int(2, 15);
        return { prompt: `AB = ${n} cm. Compass width?`, answer: `More than ${tn(n / 2)} cm` };
      },
    },
    {
      prompt: "AB = 9 cm?",
      changed: "Odd.",
      answer: "5 cm",
      vary: (r) => {
        const n = r.int(2, 15);
        return { prompt: `AB = ${n} cm. Compass width?`, answer: `More than ${tn(n / 2)} cm` };
      },
    },
    {
      prompt: "AB = 2 cm?",
      changed: "Tiny.",
      answer: "1.5 cm",
      vary: (r) => {
        const n = r.int(2, 15);
        return { prompt: `AB = ${n} cm. Compass width?`, answer: `More than ${tn(n / 2)} cm` };
      },
    },
  ],
  unknown: [
    { prompt: "Compass width for bisecting AB:", answer: "More than half of AB" },
    { prompt: "Construction lines should be…", answer: "Left showing" },
    { prompt: "An angle bisector splits an angle…", answer: "Into two equal angles" },
    {
      prompt: "Bisect a 90° angle: each part?",
      answer: "45°",
      vary: (r) => {
        const t = 2 * r.int(10, 85);
        return { prompt: `Bisect a ${t}° angle: each part?`, answer: `${t / 2}°` };
      },
    },
  ],
  contexts: [
    {
      problem: "A path must be the same distance from two trees. Which construction?",
      steps: [
        { step: "Equal distance from two points", result: "perpendicular bisector" },
        { step: "So", result: "bisect the line between the trees" },
      ],
      answer: "Perpendicular bisector",
    },
    {
      problem: "A pipe runs midway between two walls that meet at a corner. Which construction?",
      steps: [
        { step: "Equal distance from two lines", result: "angle bisector" },
        { step: "So", result: "bisect the corner" },
      ],
      answer: "Angle bisector",
    },
  ],
  exit: [
    { prompt: "A perpendicular bisector is…", answer: "At 90° through the midpoint" },
    { prompt: "Construction lines should be…", answer: "Left showing" },
    {
      prompt: "A lamp must be equally far from two doors. Which construction?",
      answer: "Perpendicular bisector",
    },
  ],
};

const loci: TeachPlan = {
  lesson: "gf-constructions/loci",
  preflight: [
    {
      prompt: "Points exactly 2 cm from a point make…",
      answer: "A circle",
      reteach: "A compass at the point draws all of them.",
    },
    {
      prompt: "Points equally far from A and B lie on…",
      answer: "The perpendicular bisector",
      reteach: "Every point on it is the same distance from A and B.",
    },
    {
      prompt: "Points equally far from two crossing lines?",
      answer: "The angle bisector",
      reteach: "It sits exactly between the two lines.",
    },
  ],
  problem: {
    title: "The goat",
    context: "A goat is tied to a post in a field with a 2 m rope.",
    find: "Where the goat can reach.",
    steps: [
      { step: "Read the rule", result: "within 2 m of a point" },
      { step: "Draw the circle", result: "compass at the post, radius 2 m to scale" },
      { step: "Shade the region", result: "inside the circle" },
    ],
    answer: "Inside a circle of radius 2 m round the post",
  },
  nonExample: {
    text: "A goat tied to a rope that slides along a fence.",
    why: "From a line, not a point: a rounded strip, not a circle.",
  },
  hinge: {
    prompt: "The points 3 cm from a line segment make…",
    options: [
      { text: "A rectangle", means: "Missed the rounded ends." },
      {
        text: "Two lines with semicircle ends",
        correct: true,
        means: "The ends are 3 cm from the end points.",
      },
      { text: "A circle", means: "That's from a point." },
    ],
  },
  faded: [
    {
      problem: "Fixed distance from a point.",
      steps: [
        { step: "Compass at the point", result: "fixed radius" },
        { step: "So", result: "a circle" },
      ],
      answer: "A circle",
    },
    {
      problem: "Equal distance from two lines.",
      steps: [
        { step: "Between them", result: "exactly halfway" },
        { step: "So", result: "the angle bisector" },
      ],
      answer: "The angle bisector",
    },
    {
      problem: "More than 2 cm from P, and closer to A than B.",
      steps: [
        { step: "More than 2 cm", result: "outside a circle" },
        { step: "Closer to A", result: "A's side of the bisector" },
        { step: "Both", result: "shade where they overlap" },
      ],
      answer: "Outside the circle, on A's side",
    },
  ],
  youDo: {
    problem:
      "A mobile mast reaches 5 km. A house must be within range and nearer town A than town B. Where?",
    steps: [
      { step: "Read the rules", result: "within 5 km; nearer A" },
      { step: "Draw the circle and the bisector", result: "radius 5 km to scale; bisector of AB" },
      { step: "Shade the region", result: "inside the circle, on A's side" },
    ],
    answer: "Inside the circle, on A's side of the bisector",
  },
  change: [
    { prompt: "3 cm from a point?", answer: "A circle" },
    {
      prompt: "3 cm from a line segment?",
      changed: "A segment.",
      answer: "Two lines with semicircle ends",
    },
    { prompt: "Within 3 cm of a segment?", changed: "Within.", answer: "Inside the rounded shape" },
    {
      prompt: "Equally far from two crossing lines?",
      changed: "Two lines.",
      answer: "The angle bisectors",
    },
    {
      prompt: "Equally far from two points?",
      changed: "Two points.",
      answer: "The perpendicular bisector",
    },
  ],
  unknown: [
    { prompt: "More than 2 cm from P is…", answer: "Outside the circle" },
    { prompt: "Closer to A than B: which side?", answer: "A's side of the bisector" },
    { prompt: "Is the edge included for “at least 2 cm”?", answer: "Yes" },
    {
      prompt: "A guard dog on a 4 m chain at a corner of a building. Shape?",
      answer: "Three quarters of a circle",
    },
  ],
  contexts: [
    {
      problem: "A sprinkler waters up to 3 m. Which part of the lawn gets wet?",
      steps: [
        { step: "From a point", result: "circle, radius 3 m" },
        { step: "Shade", result: "inside" },
      ],
      answer: "Inside a 3 m circle",
    },
    {
      problem: "A boat must stay 50 m from a straight shore. Its path?",
      steps: [
        { step: "From a line", result: "a parallel line" },
        { step: "So", result: "a line 50 m out" },
      ],
      answer: "A line parallel to the shore, 50 m out",
    },
  ],
  exit: [
    { prompt: "Fixed distance from a point:", answer: "Circle" },
    { prompt: "Equal distance from two lines:", answer: "Angle bisector" },
    {
      prompt: "A lamp lights up to 4 m. Which region is lit?",
      answer: "Inside a 4 m circle round it",
    },
  ],
};

const measure: TeachPlan = {
  lesson: "gf-constructions/measure",
  preflight: [
    {
      prompt: "An acute angle is…",
      answer: "Less than 90°",
      reteach: "Smaller than a right angle, the corner of a page.",
    },
    {
      prompt: "How many mm in 7.4 cm?",
      answer: "74",
      reteach: "10 mm in a centimetre: $7.4 \\times 10$.",
    },
    {
      prompt: "Angles on a straight line add to…",
      answer: "180°",
      reteach: "Half a full turn is 180°.",
    },
  ],
  problem: {
    title: "The ramp angle",
    context:
      "A protractor on a ramp's drawing reads 50 on one scale and 130 on the other. The angle is obtuse.",
    find: "How big it is.",
    steps: [
      { step: "Centre on the corner, 0° on one arm", result: "two scales show" },
      { step: "Acute or obtuse?", result: "obtuse: more than 90°" },
      { step: "Read the matching scale", result: "130°" },
    ],
    answer: "130°",
  },
  nonExample: {
    text: "A right angle marked with a square.",
    why: "The square tells you it's 90°: no need to measure.",
  },
  hinge: {
    prompt: "An obtuse angle; the protractor shows 60 and 120. It's…",
    options: [
      { text: "60°", means: "Read the wrong scale: 60° is acute." },
      { text: "120°", correct: true, means: "Obtuse: over 90°." },
      { text: "180°", means: "Added them." },
    ],
  },
  faded: [
    {
      problem: "An angle between 90° and 180° is…",
      steps: [
        { step: "More than 90°", result: "not acute" },
        { step: "Less than 180°", result: "obtuse" },
      ],
      answer: "Obtuse",
    },
    {
      problem: "A line of 56 mm in cm.",
      steps: [
        { step: "÷ 10", result: "5.6" },
        { step: "So", result: "5.6 cm" },
      ],
      answer: "5.6 cm",
    },
    {
      problem: "A reflex angle; the other side is 70°. Its size?",
      steps: [
        { step: "Full turn", result: "360°" },
        { step: "Take away", result: "$360 - 70$" },
        { step: "So", result: "290°" },
      ],
      answer: "290°",
    },
  ],
  youDo: {
    problem: "A roof angle is acute. The protractor shows 35 and 145. Its size?",
    steps: [
      { step: "Centre on the corner, 0° on one arm", result: "two scales" },
      { step: "Acute or obtuse?", result: "acute: under 90°" },
      { step: "Read the matching scale", result: "35°" },
    ],
    answer: "35°",
  },
  change: [
    {
      prompt: "Reads 60 and 120; obtuse?",
      answer: "120°",
      vary: (r) => {
        const a = 5 * r.int(1, 17);
        return { prompt: `Reads ${a} and ${180 - a}; obtuse?`, answer: `${Math.max(a, 180 - a)}°` };
      },
    },
    {
      prompt: "Acute?",
      changed: "Acute.",
      answer: "60°",
      vary: (r) => {
        const a = 5 * r.int(1, 17);
        return { prompt: `Reads ${a} and ${180 - a}; acute?`, answer: `${Math.min(a, 180 - a)}°` };
      },
    },
    {
      prompt: "Reads 15 and 165; acute?",
      changed: "New reading.",
      answer: "15°",
      vary: (r) => {
        const a = 5 * r.int(1, 17);
        return { prompt: `Reads ${a} and ${180 - a}; acute?`, answer: `${Math.min(a, 180 - a)}°` };
      },
    },
    {
      prompt: "Obtuse?",
      changed: "Obtuse.",
      answer: "165°",
      vary: (r) => {
        const a = 5 * r.int(1, 17);
        return { prompt: `Reads ${a} and ${180 - a}; obtuse?`, answer: `${Math.max(a, 180 - a)}°` };
      },
    },
    {
      prompt: "Reflex, other side 165°?",
      changed: "Reflex.",
      answer: "195°",
      vary: (r) => {
        const a = r.int(10, 175);
        return { prompt: `Reflex, other side ${a}°?`, answer: `${360 - a}°` };
      },
    },
  ],
  unknown: [
    { prompt: "Why start the ruler at 0, not its end?", answer: "The end may not be 0" },
    { prompt: "The two scales always add to…", answer: "180" },
    {
      prompt: "Name an angle of 200°.",
      answer: "Reflex",
      vary: (r) => {
        const a = r.int(1, 359);
        const kind =
          a < 90
            ? "Acute"
            : a === 90
              ? "Right"
              : a < 180
                ? "Obtuse"
                : a === 180
                  ? "Straight"
                  : "Reflex";
        return { prompt: `Name an angle of ${a}°.`, answer: kind };
      },
    },
    {
      prompt: "7.4 cm in mm?",
      answer: "74",
      vary: (r) => {
        const x = r.int(11, 199);
        return { prompt: `${tn(x / 10)} cm in mm?`, answer: `${x}` };
      },
    },
  ],
  contexts: [
    {
      problem: "A clock's hands at 4 o'clock. Acute or obtuse? The angle?",
      steps: [
        { step: "Each hour", result: "30°" },
        { step: "× 4", result: "120°: obtuse" },
      ],
      answer: "Obtuse, 120°",
    },
    {
      problem: "A plan line is 6.3 cm. In mm?",
      steps: [
        { step: "× 10", result: "63" },
        { step: "So", result: "63 mm" },
      ],
      answer: "63 mm",
    },
  ],
  exit: [
    { prompt: "An angle between 90° and 180° is…", answer: "Obtuse" },
    { prompt: "Reflex angle; the other side is 70°. Size?", answer: "290°" },
    { prompt: "A slide's angle is acute; the protractor shows 40 and 140. Size?", answer: "40°" },
  ],
};

const maps: TeachPlan = {
  lesson: "gf-constructions/maps",
  preflight: [
    {
      prompt: "1 cm to 2 m: 2.5 cm is how many metres?",
      answer: "5",
      reteach: "Each cm is 2 m: $2.5 \\times 2$.",
    },
    {
      prompt: "Area of a 5 m by 4 m room?",
      answer: "20 m²",
      reteach: "Length times width: $5 \\times 4$.",
    },
    { prompt: "1200 cm in metres?", answer: "12", reteach: "100 cm in a metre: divide by 100." },
  ],
  problem: {
    title: "The house plan",
    context: "A house plan uses 1 cm to 2 m. The kitchen is 2.5 cm by 2 cm on the plan.",
    find: "The real floor area.",
    steps: [
      { step: "Each plan length to a real length", result: "5 m by 4 m" },
      { step: "Area from the real lengths", result: "$5 \\times 4 = 20$" },
    ],
    answer: "20 m²",
  },
  nonExample: {
    text: "The kitchen's plan area, 5 cm².",
    why: "Plan area isn't real area: convert the lengths first.",
  },
  hinge: {
    prompt: "A 1 : 200 plan; a wall is 6 cm. Real length?",
    options: [
      { text: "1200 m", means: "Kept cm as m." },
      { text: "12 m", correct: true, means: "1200 cm = 12 m." },
      { text: "1.2 km", means: "Wrong units twice." },
    ],
  },
  faded: [
    {
      problem: "1 cm to 10 m: 3.4 cm is…",
      steps: [
        { step: "× 10", result: "34" },
        { step: "So", result: "34 m" },
      ],
      answer: "34 m",
    },
    {
      problem: "1 cm to 2 m: 1 cm² is…",
      steps: [
        { step: "Lengths", result: "2 m by 2 m" },
        { step: "Area", result: "4 m²" },
      ],
      answer: "4 m²",
    },
    {
      problem: "1 cm to 20 m: 100 m on the map?",
      steps: [
        { step: "Real to plan", result: "÷ 20" },
        { step: "So", result: "5" },
        { step: "Units", result: "5 cm" },
      ],
      answer: "5 cm",
    },
  ],
  youDo: {
    problem: "A garden plan uses 1 cm to 3 m. A lawn is 4 cm by 2.5 cm. Its real area?",
    steps: [
      { step: "Each plan length to a real length", result: "12 m by 7.5 m" },
      { step: "Area from the real lengths", result: "$12 \\times 7.5 = 90$" },
    ],
    answer: "90 m²",
  },
  change: [
    {
      prompt: "3 cm by 2 cm at 1 cm to 2 m: area?",
      answer: "24 m²",
      vary: (r) => {
        const [a, b, k] = [r.int(2, 9), r.int(2, 9), r.pick([0.5, 1, 2, 3, 5, 10])];
        return {
          prompt: `${a} cm by ${b} cm at 1 cm to ${tn(k)} m: area?`,
          answer: `${tn(a * b * k * k)} m²`,
        };
      },
    },
    {
      prompt: "1 cm to 3 m?",
      changed: "3 m.",
      answer: "54 m²",
      vary: (r) => {
        const [a, b, k] = [r.int(2, 9), r.int(2, 9), r.pick([0.5, 1, 2, 3, 5, 10])];
        return {
          prompt: `${a} cm by ${b} cm at 1 cm to ${tn(k)} m: area?`,
          answer: `${tn(a * b * k * k)} m²`,
        };
      },
    },
    {
      prompt: "1 cm to 10 m?",
      changed: "10 m.",
      answer: "600 m²",
      vary: (r) => {
        const [a, b, k] = [r.int(2, 9), r.int(2, 9), r.pick([0.5, 1, 2, 3, 5, 10])];
        return {
          prompt: `${a} cm by ${b} cm at 1 cm to ${tn(k)} m: area?`,
          answer: `${tn(a * b * k * k)} m²`,
        };
      },
    },
    {
      prompt: "1 cm to 1 m?",
      changed: "1 m.",
      answer: "6 m²",
      vary: (r) => {
        const [a, b] = [r.int(2, 12), r.int(2, 12)];
        return { prompt: `${a} cm by ${b} cm at 1 cm to 1 m: area?`, answer: `${a * b} m²` };
      },
    },
    {
      prompt: "1 cm to 0.5 m?",
      changed: "Half a metre.",
      answer: "1.5 m²",
      vary: (r) => {
        const [a, b] = [r.int(2, 12), r.int(2, 12)];
        return {
          prompt: `${a} cm by ${b} cm at 1 cm to 0.5 m: area?`,
          answer: `${tn((a * b) / 4)} m²`,
        };
      },
    },
  ],
  unknown: [
    {
      prompt: "1 cm to 5 m: real 30 m on the plan?",
      answer: "6 cm",
      vary: (r) => {
        const [k, c] = [r.pick([2, 3, 4, 5, 10, 20]), r.int(2, 12)];
        return { prompt: `1 cm to ${k} m: real ${k * c} m on the plan?`, answer: `${c} cm` };
      },
    },
    {
      prompt: "Real 18 m is 6 cm. The scale?",
      answer: "1 cm to 3 m",
      vary: (r) => {
        const [k, c] = [r.pick([2, 3, 4, 5, 10, 20]), r.int(2, 12)];
        return { prompt: `Real ${k * c} m is ${c} cm. The scale?`, answer: `1 cm to ${k} m` };
      },
    },
    {
      prompt: "Double the scale's metres: the area…",
      answer: "× 4",
      vary: (r) => {
        const [what, does] = r.pick([
          ["Double", "× 4"],
          ["Treble", "× 9"],
          ["Halve", "÷ 4"],
          ["Times by 10", "× 100"],
        ] as const);
        return { prompt: `${what} the scale's metres: the area…`, answer: does };
      },
    },
    {
      prompt: "1 : 100 as cm to m?",
      answer: "1 cm to 1 m",
      vary: (r) => {
        const n = r.pick([1, 2, 5, 10, 20, 50, 100]);
        return { prompt: `1 : ${tn(100 * n)} as cm to m?`, answer: `1 cm to ${n} m` };
      },
    },
  ],
  contexts: [
    {
      problem: "A pitch plan: 1 cm to 5 m. The pitch is 20 cm by 13 cm. Real size?",
      steps: [
        { step: "× 5", result: "100 m by 65 m" },
        { step: "So", result: "100 m by 65 m" },
      ],
      answer: "100 m by 65 m",
    },
    {
      problem: "A bedroom is 4 m by 3 m. Draw it at 1 cm to 0.5 m. Plan size?",
      steps: [
        { step: "÷ 0.5", result: "8 cm by 6 cm" },
        { step: "So", result: "8 cm by 6 cm" },
      ],
      answer: "8 cm by 6 cm",
    },
  ],
  exit: [
    { prompt: "1 cm to 10 m: 3.4 cm is…", answer: "34 m" },
    { prompt: "1 cm to 2 m: 1 cm² is…", answer: "4 m²" },
    { prompt: "1 cm to 2 m: a patio is 3 cm by 1.5 cm. Real area?", answer: "18 m²" },
  ],
};

const bearings: TeachPlan = {
  lesson: "gf-constructions/bearings",
  preflight: [
    {
      prompt: "Clockwise from north, east is…",
      answer: "90°",
      reteach: "A quarter turn clockwise from north.",
    },
    { prompt: "$60 + 180$", answer: "240", reteach: "Count on 180 from 60." },
    {
      prompt: "Bearings have how many figures?",
      answer: "3",
      reteach: "Always three: 60° is written 060°.",
    },
  ],
  problem: {
    title: "The lighthouse",
    context: "A ship sails from the lighthouse at A on a bearing of 060°.",
    find: "The bearing of A from the ship.",
    steps: [
      { step: "Start at north, at the ship", result: "facing back to A" },
      { step: "Back bearing: ± 180°", result: "$60 + 180$" },
      { step: "Three figures", result: "240°" },
    ],
    answer: "240°",
  },
  nonExample: {
    text: "“The ship sails north-east.”",
    why: "A compass direction, not a bearing: no angle measured clockwise.",
  },
  hinge: {
    prompt: "The bearing of due west is…",
    options: [
      { text: "090°", means: "Turned anticlockwise." },
      { text: "270°", correct: true, means: "Three quarters clockwise." },
      { text: "180°", means: "That's south." },
    ],
  },
  faded: [
    {
      problem: "Due east.",
      steps: [
        { step: "Quarter turn", result: "90°" },
        { step: "Three figures", result: "090°" },
      ],
      answer: "090°",
    },
    {
      problem: "The back bearing of 050°.",
      steps: [
        { step: "Under 180: add", result: "230" },
        { step: "So", result: "230°" },
      ],
      answer: "230°",
    },
    {
      problem: "The back bearing of 250°.",
      steps: [
        { step: "Over 180", result: "take 180" },
        { step: "Work out", result: "70" },
        { step: "Three figures", result: "070°" },
      ],
      answer: "070°",
    },
  ],
  youDo: {
    problem: "A plane flies from B to C on 310°. The bearing of B from C?",
    steps: [
      { step: "Start at north, at C", result: "facing back to B" },
      { step: "Back bearing: ± 180°", result: "$310 - 180$" },
      { step: "Three figures", result: "130°" },
    ],
    answer: "130°",
  },
  change: [
    {
      prompt: "Due west?",
      answer: "270°",
      vary: (r) => {
        const [d, b] = r.pick([
          ["Due north", "000°"],
          ["Due east", "090°"],
          ["Due south", "180°"],
          ["Due west", "270°"],
        ] as const);
        return { prompt: `${d}?`, answer: b };
      },
    },
    {
      prompt: "Due east?",
      changed: "East.",
      answer: "090°",
      vary: (r) => {
        const [d, b] = r.pick([
          ["Due north", "000°"],
          ["Due east", "090°"],
          ["Due south", "180°"],
          ["Due west", "270°"],
        ] as const);
        return { prompt: `${d}?`, answer: b };
      },
    },
    {
      prompt: "South-west?",
      changed: "Between.",
      answer: "225°",
      vary: (r) => {
        const [d, b] = r.pick([
          ["North-east", "045°"],
          ["South-east", "135°"],
          ["South-west", "225°"],
          ["North-west", "315°"],
        ] as const);
        return { prompt: `${d}?`, answer: b };
      },
    },
    {
      prompt: "North-west?",
      changed: "North-west.",
      answer: "315°",
      vary: (r) => {
        const [d, b] = r.pick([
          ["North-east", "045°"],
          ["South-east", "135°"],
          ["South-west", "225°"],
          ["North-west", "315°"],
        ] as const);
        return { prompt: `${d}?`, answer: b };
      },
    },
    {
      prompt: "South-east?",
      changed: "South-east.",
      answer: "135°",
      vary: (r) => {
        const [d, b] = r.pick([
          ["North-east", "045°"],
          ["South-east", "135°"],
          ["South-west", "225°"],
          ["North-west", "315°"],
        ] as const);
        return { prompt: `${d}?`, answer: b };
      },
    },
  ],
  unknown: [
    {
      prompt: "Back bearing of 180°?",
      answer: "000°",
      vary: (r) => {
        const b = 5 * r.int(0, 71);
        const back = (b + 180) % 360;
        return {
          prompt: `Back bearing of ${String(b).padStart(3, "0")}°?`,
          answer: `${String(back).padStart(3, "0")}°`,
        };
      },
    },
    {
      prompt: "Back bearing of 125°?",
      answer: "305°",
      vary: (r) => {
        const b = r.int(1, 359);
        if (b % 90 === 0) reject();
        const back = (b + 180) % 360;
        return {
          prompt: `Back bearing of ${String(b).padStart(3, "0")}°?`,
          answer: `${String(back).padStart(3, "0")}°`,
        };
      },
    },
    {
      prompt: "A bearing of 45° written properly?",
      answer: "045°",
      vary: (r) => {
        const b = r.int(1, 99);
        return {
          prompt: `A bearing of ${b}° written properly?`,
          answer: `${String(b).padStart(3, "0")}°`,
        };
      },
    },
    { prompt: "Which way do bearings turn?", answer: "Clockwise from north" },
  ],
  contexts: [
    {
      problem: "A hiker walks from camp on 145°. To return, which bearing?",
      steps: [
        { step: "Add 180", result: "325" },
        { step: "So", result: "325°" },
      ],
      answer: "325°",
    },
    {
      problem: "A town is due south of a farm. The bearing of the farm from the town?",
      steps: [
        { step: "Town from farm", result: "180°" },
        { step: "Back", result: "000°" },
      ],
      answer: "000°",
    },
  ],
  exit: [
    { prompt: "Due east", answer: "090°" },
    { prompt: "Back bearing of 250°", answer: "070°" },
    { prompt: "A boat sails from a harbour on 035°. The harbour from the boat?", answer: "215°" },
  ],
};

export const gfConstructionsPlans: TeachPlan[] = [
  scale,
  constructions,
  loci,
  measure,
  maps,
  bearings,
];
