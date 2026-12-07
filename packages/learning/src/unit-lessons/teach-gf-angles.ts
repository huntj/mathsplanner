// Teacher plans for GCSE Foundation, Angles: parallel lines, triangles, polygons and simple
// proofs. Each opens with the pupil lesson's real-world problem.
import { parallels, type Corner } from "./geometry.ts";
import type { TeachPlan } from "./teach-plan.ts";
import { tn, range, reject, draw, WORDS } from "./vary.ts";
import type { DrawingPic } from "./types.ts";

/** Parallel lines crossed at `deg`: an angle marked on the lower line and one on the upper. */
const lines = (deg: number, low: [Corner, string], high: [Corner, string]): DrawingPic =>
  parallels(deg, [
    { on: "lower", corner: low[0], label: low[1] },
    { on: "upper", corner: high[0], label: high[1] },
  ]);

const parallel: TeachPlan = {
  lesson: "gf-angles/parallel",
  preflight: [
    {
      prompt: "Angles on a straight line: 65° and ?",
      answer: "115°",
      reteach: "Angles on a straight line add to 180°: $180 - 65$.",
    },
    {
      prompt: "Vertically opposite angles are…",
      answer: "Equal",
      reteach: "Where two lines cross, the angles facing each other match.",
    },
    {
      prompt: "Which letter shape shows alternate angles?",
      answer: "Z",
      reteach: "Alternate angles sit inside the corners of a Z.",
    },
  ],
  problem: {
    title: "The gate",
    context: "A gate has two parallel bars and a sloping brace. The brace makes 65° with one bar.",
    find: "Angle x, with a reason.",
    picture: lines(65, ["up-right", "65°"], ["down-right", "x"]),
    steps: [
      { step: "Find the angle you know and the one you want", result: "65° and x" },
      { step: "Spot the shape", result: "between the bars, same side: C" },
      { step: "C: take from 180°", result: "$x = 180 - 65 = 115$" },
    ],
    answer: "115°: co-interior angles add to 180°",
  },
  nonExample: {
    text: "Two bars that are not parallel.",
    why: "Z, F and C rules only work for parallel lines.",
  },
  hinge: {
    prompt: "The marked angles make a Z. One is 70°. The other is…",
    picture: lines(70, ["up-right", "70°"], ["down-left", "y"]),
    options: [
      { text: "110°", means: "Alternate angles are equal, not adding to 180°." },
      { text: "70°", correct: true, means: "Alternate angles are equal." },
      { text: "20°", means: "Took from 90°." },
    ],
  },
  faded: [
    {
      problem: "Find x.",
      picture: lines(80, ["up-right", "80°"], ["up-right", "x"]),
      steps: [
        { step: "Shape", result: "F: corresponding" },
        { step: "Equal", result: "80°" },
      ],
      answer: "80°",
    },
    {
      problem: "Find x.",
      picture: lines(60, ["up-right", "60°"], ["down-right", "x"]),
      steps: [
        { step: "Shape", result: "C: co-interior" },
        { step: "Take from 180°", result: "120°" },
      ],
      answer: "120°",
    },
    {
      problem: "Find x, with a reason.",
      picture: lines(55, ["up-right", "55°"], ["down-left", "x"]),
      steps: [
        { step: "Angles", result: "55° and x" },
        { step: "Shape", result: "Z: alternate" },
        { step: "Equal", result: "55°: alternate angles are equal" },
      ],
      answer: "55°",
    },
  ],
  youDo: {
    problem: "A ladder leans across two parallel shelves, making 72° with the lower one. Find x.",
    picture: lines(72, ["up-right", "72°"], ["down-right", "x"]),
    steps: [
      { step: "Find the angle you know and the one you want", result: "72° and x" },
      { step: "Spot the shape", result: "C" },
      { step: "C: take from 180°. Name the rule", result: "108°: co-interior angles add to 180°" },
    ],
    answer: "108°",
  },
  change: [
    {
      prompt: "Z shape, one is 70°. The other?",
      answer: "70°",
      vary: (r) => {
        const a = 5 * r.int(4, 34);
        return { prompt: `Z shape, one is ${a}°. The other?`, answer: `${a}°` };
      },
    },
    {
      prompt: "F shape?",
      changed: "F.",
      answer: "70°",
      vary: (r) => {
        const a = 5 * r.int(4, 34);
        return { prompt: `F shape, one is ${a}°. The other?`, answer: `${a}°` };
      },
    },
    {
      prompt: "C shape?",
      changed: "C.",
      answer: "110°",
      vary: (r) => {
        const a = 5 * r.int(4, 34);
        return { prompt: `C shape, one is ${a}°. The other?`, answer: `${180 - a}°` };
      },
    },
    {
      prompt: "Next to it on a straight line?",
      changed: "Not parallels.",
      answer: "110°",
      vary: (r) => {
        const a = 5 * r.int(4, 34);
        return {
          prompt: `One angle is ${a}°. Next to it on a straight line?`,
          answer: `${180 - a}°`,
        };
      },
    },
    {
      prompt: "Vertically opposite?",
      changed: "Opposite.",
      answer: "70°",
      vary: (r) => {
        const a = 5 * r.int(4, 34);
        return { prompt: `One angle is ${a}°. Vertically opposite?`, answer: `${a}°` };
      },
    },
  ],
  unknown: [
    { prompt: "Co-interior angles…", answer: "Add to 180°" },
    { prompt: "Corresponding angles…", answer: "Are equal" },
    {
      prompt: "Co-interior angles are x and 2x. Find x.",
      answer: "60°",
      vary: (r) => {
        const k = r.pick([2, 3, 4, 5, 8, 9]);
        return {
          prompt: `Co-interior angles are x and ${k}x. Find x.`,
          answer: `${180 / (1 + k)}°`,
        };
      },
    },
    {
      prompt: "Two angles in a C are 90° and ?",
      answer: "90°",
      vary: (r) => {
        const a = 5 * r.int(4, 34);
        return { prompt: `Two angles in a C are ${a}° and ?`, answer: `${180 - a}°` };
      },
    },
  ],
  contexts: [
    {
      problem:
        "A railway sleeper crosses two parallel rails at 85°. The angle on the other rail, in an F?",
      steps: [
        { step: "F", result: "corresponding" },
        { step: "Equal", result: "85°" },
      ],
      answer: "85°",
    },
    {
      problem: "A zig-zag stair rail joins two parallel floors at 40°. The alternate angle?",
      steps: [
        { step: "Z", result: "alternate" },
        { step: "Equal", result: "40°" },
      ],
      answer: "40°",
    },
  ],
  exit: [
    {
      prompt: "Find x.",
      picture: lines(80, ["up-right", "80°"], ["up-right", "x"]),
      answer: "80°",
    },
    { prompt: "Co-interior angles…", answer: "Add to 180°" },
    {
      prompt: "A fence brace makes 60° with the bottom rail. Find the C angle at the top.",
      answer: "120°",
    },
  ],
};

const triangles: TeachPlan = {
  lesson: "gf-angles/triangles",
  preflight: [
    {
      prompt: "Angles of a triangle add to…",
      answer: "180°",
      reteach: "Tear off the corners and they make a straight line.",
    },
    {
      prompt: "Two angles are 50° and 60°. The third?",
      answer: "70°",
      reteach: "Add them, then take from 180°: $180 - 110$.",
    },
    {
      prompt: "In an isosceles triangle, which angles are equal?",
      answer: "The base angles",
      reteach: "The two angles at the ends of the odd side match.",
    },
  ],
  problem: {
    title: "The roof",
    context: "A roof is an isosceles triangle. Each base angle is 35°.",
    find: "The angle at the top, with reasons.",
    steps: [
      { step: "Isosceles: the base angles are equal", result: "35° and 35°" },
      { step: "Angles in a triangle add to 180°", result: "$180 - 35 - 35 = 110$" },
    ],
    answer: "110°",
  },
  nonExample: {
    text: "A scalene roof with one base angle of 35°.",
    why: "No equal sides: the other base angle is unknown. You'd need another fact.",
  },
  hinge: {
    prompt: "Isosceles, top angle 50°. Each base angle is…",
    options: [
      { text: "130°", means: "Didn't share the 130° between two." },
      { text: "65°", correct: true, means: "$130 \\div 2$." },
      { text: "50°", means: "Copied the top angle." },
    ],
  },
  faded: [
    {
      problem: "Angles 45° and 85°. The third?",
      steps: [
        { step: "Add", result: "130" },
        { step: "From 180", result: "50°" },
      ],
      answer: "50°",
    },
    {
      problem: "Isosceles, top angle 70°. A base angle?",
      steps: [
        { step: "From 180", result: "110" },
        { step: "Share", result: "55°" },
      ],
      answer: "55°",
    },
    {
      problem: "Opposite interior angles 40° and 65°. The exterior angle?",
      steps: [
        { step: "Rule", result: "exterior = sum of opposite interiors" },
        { step: "Add", result: "105°" },
        { step: "Check", result: "inside angle 75°: $75 + 105 = 180$ ✓" },
      ],
      answer: "105°",
    },
  ],
  youDo: {
    problem:
      "A ramp's side is isosceles, with base angles of 20°. Find the third angle, with reasons.",
    steps: [
      { step: "Isosceles: the base angles are equal", result: "20° and 20°" },
      { step: "Angles in a triangle add to 180°", result: "$180 - 40 = 140$" },
    ],
    answer: "140°",
  },
  change: [
    {
      prompt: "Isosceles, base 35°. Top?",
      answer: "110°",
      vary: (r) => {
        const b = 5 * r.int(4, 17);
        return { prompt: `Isosceles, base ${b}°. Top?`, answer: `${180 - 2 * b}°` };
      },
    },
    {
      prompt: "Base 50°?",
      changed: "Bigger.",
      answer: "80°",
      vary: (r) => {
        const b = 5 * r.int(4, 17);
        return { prompt: `Isosceles, base ${b}°. Top?`, answer: `${180 - 2 * b}°` };
      },
    },
    {
      prompt: "Top 50°. Base?",
      changed: "Top given.",
      answer: "65°",
      vary: (r) => {
        const t = 10 * r.int(2, 16);
        if (t === 60) reject();
        return { prompt: `Isosceles, top ${t}°. Base?`, answer: `${(180 - t) / 2}°` };
      },
    },
    {
      prompt: "Top 90°. Base?",
      changed: "Right angle.",
      answer: "45°",
      vary: (r) => {
        const t = 10 * r.int(2, 16);
        if (t === 60) reject();
        return { prompt: `Isosceles, top ${t}°. Base?`, answer: `${(180 - t) / 2}°` };
      },
    },
    { prompt: "Top 60°. Base?", changed: "60°.", answer: "60°: equilateral" },
  ],
  unknown: [
    {
      prompt: "Angles x, 2x and 3x. Find x.",
      answer: "30°",
      vary: (r) => {
        const [a, b] = draw(r, range(2, 8), 2, (p, q) => p < q && 180 % (1 + p + q) === 0);
        return { prompt: `Angles x, ${a}x and ${b}x. Find x.`, answer: `${180 / (1 + a + b)}°` };
      },
    },
    {
      prompt: "Exterior 120°; one opposite interior 50°. The other?",
      answer: "70°",
      vary: (r) => {
        const e = 5 * r.int(16, 34);
        const i = 5 * r.int(4, e / 5 - 4);
        return {
          prompt: `Exterior ${e}°; one opposite interior ${i}°. The other?`,
          answer: `${e - i}°`,
        };
      },
    },
    {
      prompt: "Can an isosceles triangle have a 100° base angle?",
      answer: "No: two would pass 180°",
      vary: (r) => {
        const b = 5 * r.int(18, 34);
        return {
          prompt: `Can an isosceles triangle have a ${b}° base angle?`,
          answer: "No: two would pass 180°",
        };
      },
    },
    {
      prompt: "Right-angled, one angle 35°. The third?",
      answer: "55°",
      vary: (r) => {
        const a = r.int(11, 79);
        if (a === 45) reject();
        return { prompt: `Right-angled, one angle ${a}°. The third?`, answer: `${90 - a}°` };
      },
    },
  ],
  contexts: [
    {
      problem: "A tent end is isosceles with 40° at the top. The angles at the ground?",
      steps: [
        { step: "From 180", result: "140" },
        { step: "Share", result: "70° each" },
      ],
      answer: "70° each",
    },
    {
      problem: "A slide makes 30° with the ground and its ladder 90°. The angle at the top?",
      steps: [
        { step: "Add", result: "120" },
        { step: "From 180", result: "60°" },
      ],
      answer: "60°",
    },
  ],
  exit: [
    { prompt: "Angles 45° and 85°. Third?", answer: "50°" },
    { prompt: "Isosceles, top angle 70°: base angle?", answer: "55°" },
    { prompt: "A roof truss is isosceles with base angles 25°. The top angle?", answer: "130°" },
  ],
};

const polygons: TeachPlan = {
  lesson: "gf-angles/polygons",
  preflight: [
    {
      prompt: "How many sides does a pentagon have?",
      answer: "5",
      reteach: "Penta means five: like the five sides of the Pentagon.",
    },
    {
      prompt: "Work out $3 \\times 180$.",
      answer: "540",
      reteach: "$3 \\times 100 = 300$, $3 \\times 80 = 240$: add them.",
    },
    {
      prompt: "The exterior angles of any polygon add to…",
      answer: "360°",
      reteach: "Walk round the shape: you turn one full turn.",
    },
  ],
  problem: {
    title: "The tiled floor",
    context: "Regular hexagons tile a floor with no gaps. Regular pentagons don't.",
    find: "Why pentagons can't.",
    steps: [
      { step: "Regular: exterior = 360° ÷ n", result: "$360 \\div 5 = 72$" },
      { step: "Interior = 180° − exterior", result: "108°" },
      { step: "Do they fit round a point?", result: "$360 \\div 108$ is not whole" },
    ],
    answer: "108° doesn't go into 360°",
  },
  nonExample: {
    text: "A pentagon with sides of different lengths.",
    why: "Not regular: its angles differ. The ÷ n rule needs equal angles.",
  },
  hinge: {
    prompt: "A regular hexagon's exterior angle is…",
    options: [
      { text: "240°", means: "Took from 360, not 180." },
      { text: "60°", correct: true, means: "$360 \\div 6$." },
      { text: "120°", means: "That's the interior angle." },
    ],
  },
  faded: [
    {
      problem: "The interior sum of a pentagon.",
      steps: [
        { step: "$n - 2$", result: "3" },
        { step: "× 180", result: "540°" },
      ],
      answer: "540°",
    },
    {
      problem: "The exterior angle of a regular octagon.",
      steps: [
        { step: "÷ n", result: "$360 \\div 8$" },
        { step: "So", result: "45°" },
      ],
      answer: "45°",
    },
    {
      problem: "A regular polygon has exterior angle 40°. How many sides?",
      steps: [
        { step: "Exterior = 360 ÷ n", result: "$n = 360 \\div 40$" },
        { step: "Work out", result: "9" },
        { step: "Check", result: "$9 \\times 40 = 360$ ✓" },
      ],
      answer: "9",
    },
  ],
  youDo: {
    problem: "Find the interior and exterior angles of a regular decagon (10 sides).",
    steps: [
      { step: "Regular: exterior = 360° ÷ n", result: "36°" },
      { step: "Interior = 180° − exterior", result: "144°" },
      { step: "Check: interior sum", result: "$8 \\times 180 = 1440 = 10 \\times 144$ ✓" },
    ],
    answer: "Interior 144°, exterior 36°",
  },
  change: [
    {
      prompt: "10 sides: exterior?",
      answer: "36°",
      vary: (r) => {
        const n = r.pick([3, 4, 5, 6, 8, 9, 10, 12, 15, 18, 20, 24, 30, 36]);
        return { prompt: `${n} sides: exterior?`, answer: `${360 / n}°` };
      },
    },
    {
      prompt: "12 sides?",
      changed: "More sides.",
      answer: "30°",
      vary: (r) => {
        const n = r.pick([3, 4, 5, 6, 8, 9, 10, 12, 15, 18, 20, 24, 30, 36]);
        return { prompt: `${n} sides: exterior?`, answer: `${360 / n}°` };
      },
    },
    {
      prompt: "Exterior 30°: sides?",
      changed: "Backwards.",
      answer: "12",
      vary: (r) => {
        const n = r.pick([3, 4, 5, 6, 8, 9, 10, 12, 15, 18, 20, 24, 30, 36]);
        return { prompt: `Exterior ${360 / n}°: sides?`, answer: `${n}` };
      },
    },
    {
      prompt: "Interior 120°: sides?",
      changed: "Interior.",
      answer: "6",
      vary: (r) => {
        const n = r.pick([3, 4, 5, 6, 8, 9, 10, 12, 15, 18, 20, 24, 30, 36]);
        return { prompt: `Interior ${180 - 360 / n}°: sides?`, answer: `${n}` };
      },
    },
    {
      prompt: "Interior 160°: sides?",
      changed: "Bigger.",
      answer: "18",
      vary: (r) => {
        const n = r.pick([5, 6, 8, 9, 10, 12, 15, 18, 20, 24, 30, 36]);
        return { prompt: `Interior ${180 - 360 / n}°: sides?`, answer: `${n}` };
      },
    },
  ],
  unknown: [
    {
      prompt: "Interior sum of a hexagon?",
      answer: "720°",
      vary: (r) => {
        const [name, n] = r.pick([
          ["triangle", 3],
          ["quadrilateral", 4],
          ["pentagon", 5],
          ["hexagon", 6],
          ["heptagon", 7],
          ["octagon", 8],
          ["nonagon", 9],
          ["decagon", 10],
        ] as const);
        return {
          prompt: `Interior sum of ${name === "octagon" ? "an" : "a"} ${name}?`,
          answer: `${tn((n - 2) * 180)}°`,
        };
      },
    },
    {
      prompt: "Can a regular polygon have exterior angle 50°?",
      answer: "No: 360 ÷ 50 isn't whole",
      vary: (r) => {
        const e = r.int(7, 80);
        const whole = 360 % e === 0;
        return {
          prompt: `Can a regular polygon have exterior angle ${e}°?`,
          answer: whole ? `Yes: ${360 / e} sides` : `No: 360 ÷ ${e} isn't whole`,
        };
      },
    },
    {
      prompt: "Interior sum 1080°. How many sides?",
      answer: "8",
      vary: (r) => {
        const n = r.int(5, 14);
        return { prompt: `Interior sum ${tn((n - 2) * 180)}°. How many sides?`, answer: `${n}` };
      },
    },
    { prompt: "Which regular polygons tile alone?", answer: "Triangles, squares, hexagons" },
  ],
  contexts: [
    {
      problem: "A 50p coin is a regular 7-sided shape. Its exterior angle, to 1 d.p.?",
      steps: [
        { step: "÷ 7", result: "$360 \\div 7$" },
        { step: "So", result: "51.4°" },
      ],
      answer: "51.4°",
    },
    {
      problem: "A stop sign is a regular octagon. Each interior angle?",
      steps: [
        { step: "Exterior", result: "45°" },
        { step: "Interior", result: "135°" },
      ],
      answer: "135°",
    },
  ],
  exit: [
    { prompt: "Interior sum of a pentagon", answer: "540°" },
    { prompt: "Exterior angle of a regular octagon", answer: "45°" },
    { prompt: "A gazebo's floor is a regular hexagon. Each interior angle?", answer: "120°" },
  ],
};

const proof: TeachPlan = {
  lesson: "gf-angles/proof",
  preflight: [
    {
      prompt: "Alternate angles are…",
      answer: "Equal",
      reteach: "Inside a Z between parallel lines, the angles match.",
    },
    {
      prompt: "Angles on a straight line add to…",
      answer: "180°",
      reteach: "Half a full turn: 180°.",
    },
    {
      prompt: "Does checking 5 examples prove a rule?",
      answer: "No",
      reteach: "A sixth might break it: a proof must cover every case.",
    },
  ],
  problem: {
    title: "Torn corners",
    context:
      "Tear the corners off a paper triangle and put them together. They make a straight line.",
    find: "Whether that works for every triangle.",
    steps: [
      { step: "Say what you're proving", result: "$a + b + c = 180°$" },
      {
        step: "Use known facts, with reasons",
        result: "a line through the top, parallel to the base; alternate angles are equal",
      },
      { step: "End on what you set out to prove", result: "a, c, b on a straight line: 180°" },
    ],
    answer: "Yes: every triangle",
  },
  nonExample: {
    text: "Measuring 100 triangles: each adds to 180°.",
    why: "Only examples. Number 101 isn't covered: it's not a proof.",
  },
  hinge: {
    prompt: "In the triangle proof, the angles beside the top are…",
    options: [
      { text: "Corresponding to the base angles", means: "They make Zs, not Fs." },
      { text: "Alternate to the base angles", correct: true, means: "Z shapes." },
      { text: "Co-interior with the base angles", means: "They'd add to 180°." },
    ],
  },
  faded: [
    {
      problem: "Prove a quadrilateral's angles add to 360°.",
      steps: [
        { step: "Draw a diagonal", result: "two triangles" },
        { step: "Each adds to 180°", result: "$2 \\times 180 = 360$" },
      ],
      answer: "Two triangles: 360°",
    },
    {
      problem: "Prove vertically opposite angles are equal.",
      steps: [
        { step: "a and b on a line; b and c on a line", result: "$a + b = 180$, $b + c = 180$" },
        { step: "So", result: "$a = c$" },
      ],
      answer: "$a = c$",
    },
    {
      problem: "Prove the exterior angle equals the two opposite interior angles.",
      steps: [
        { step: "Interior: $a + b + c = 180$", result: "angles in a triangle" },
        { step: "Straight line: $c + e = 180$", result: "angles on a line" },
        { step: "So", result: "$e = a + b$" },
      ],
      answer: "$e = a + b$",
    },
  ],
  youDo: {
    problem: "Prove a pentagon's angles add to 540°.",
    steps: [
      { step: "Say what you're proving", result: "sum = 540°" },
      { step: "Use known facts, with reasons", result: "diagonals from one corner: 3 triangles" },
      { step: "End on what you set out to prove", result: "$3 \\times 180 = 540$" },
    ],
    answer: "Three triangles: 540°",
  },
  change: [
    {
      prompt: "Kim measures five triangles. Proof?",
      answer: "No: only examples",
      vary: (r) => {
        const [who, n] = [r.pick(["Kim", "Sam", "Lee", "Ava", "Tom", "Zara"]), r.int(2, 12)];
        return {
          prompt: `${who} measures ${WORDS[n]?.toLowerCase()} triangles. Proof?`,
          answer: "No: only examples",
        };
      },
    },
    {
      prompt: "Ali uses alternate angles and a straight line?",
      changed: "Reasons.",
      answer: "Yes",
    },
    { prompt: "Jo writes x = 70° with no reason?", changed: "No reason.", answer: "No" },
    {
      prompt: "Raj measures 100 triangles?",
      changed: "More examples.",
      answer: "No: only examples",
      vary: (r) => {
        const [who, n] = [
          r.pick(["Raj", "Mia", "Ben", "Ellie", "Omar", "Ruby"]),
          r.pick([20, 50, 100, 200, 500, 1000]),
        ];
        return {
          prompt: `${who} measures ${tn(n)} triangles. Proof?`,
          answer: "No: only examples",
        };
      },
    },
    { prompt: "Mo uses two triangles for a quadrilateral?", changed: "Splitting.", answer: "Yes" },
  ],
  unknown: [
    { prompt: "A proof must work for…", answer: "Every case" },
    { prompt: "The triangle proof uses…", answer: "Alternate angles" },
    { prompt: "A quadrilateral sum proof uses…", answer: "Two triangles: 2 × 180°" },
    { prompt: "What does one counter-example do?", answer: "Disproves a claim" },
  ],
  contexts: [
    {
      problem: "A pupil says every quadrilateral has a right angle. Disprove it.",
      steps: [
        { step: "Find one that fails", result: "a rhombus with 60° and 120°" },
        { step: "So", result: "false" },
      ],
      answer: "A counter-example: a non-square rhombus",
    },
    {
      problem: "Show a kite's angles add to 360°.",
      steps: [
        { step: "Split", result: "two triangles" },
        { step: "Add", result: "360°" },
      ],
      answer: "Two triangles: 360°",
    },
  ],
  exit: [
    { prompt: "A proof must work for…", answer: "Every case" },
    { prompt: "The triangle proof uses which angles?", answer: "Alternate angles" },
    { prompt: "Prove a hexagon's angles add to 720°: how many triangles?", answer: "4" },
  ],
};

export const gfAnglesPlans: TeachPlan[] = [parallel, triangles, polygons, proof];
