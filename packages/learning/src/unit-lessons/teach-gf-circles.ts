// Teacher plans for GCSE Foundation, Circles: parts of a circle, circumference and area, composite
// shapes, spheres, cones and pyramids, arcs, sectors and sector angles. Each opens with the pupil
// lesson's real-world problem.
import type { TeachPlan } from "./teach-plan.ts";
import { tn, ln, fr, round, fixed, range, reject, draw, piOf } from "./vary.ts";

const vocabulary: TeachPlan = {
  lesson: "gf-circles/vocabulary",
  preflight: [
    {
      prompt: "The distance across a circle through the centre?",
      answer: "The diameter",
      reteach: "Dia means across: edge to edge through the middle.",
    },
    {
      prompt: "The distance round a circle?",
      answer: "The circumference",
      reteach: "The circle's perimeter has its own name.",
    },
    {
      prompt: "A radius is 5 cm. The diameter?",
      answer: "10 cm",
      reteach: "A diameter is two radii end to end.",
    },
  ],
  problem: {
    title: "The pizza",
    context: "A pizza is cut straight across, not through the middle.",
    find: "The name of the smaller piece.",
    steps: [
      { step: "Through the centre?", result: "no: not a diameter" },
      { step: "Crosses the circle", result: "a chord" },
      { step: "A chord makes a…", result: "segment: the smaller is the minor segment" },
    ],
    answer: "The minor segment",
  },
  nonExample: {
    text: "A slice cut from the centre, like a normal pizza slice.",
    why: "Between two radii: that's a sector, not a segment.",
  },
  hinge: {
    prompt: "A circle has radius 5 cm. Its diameter is…",
    options: [
      { text: "2.5 cm", means: "Halved the radius." },
      { text: "10 cm", correct: true, means: "Twice the radius." },
      { text: "5π cm", means: "That's half the circumference." },
    ],
  },
  faded: [
    {
      problem: "Centre to edge.",
      steps: [
        { step: "From the centre", result: "half the way across" },
        { step: "Name", result: "radius" },
      ],
      answer: "Radius",
    },
    {
      problem: "A slice between two radii.",
      steps: [
        { step: "Two radii", result: "from the centre" },
        { step: "Name", result: "sector" },
      ],
      answer: "Sector",
    },
    {
      problem: "A line touching the circle once.",
      steps: [
        { step: "Touches, doesn't cross", result: "outside the circle" },
        { step: "Name", result: "tangent" },
        { step: "With the radius", result: "meets at 90°" },
      ],
      answer: "Tangent",
    },
  ],
  youDo: {
    problem:
      "A bike wheel's spoke goes from hub to rim. A straight rod joins two points on the rim. Name each.",
    steps: [
      { step: "Through the centre?", result: "the spoke starts there" },
      { step: "Spoke", result: "radius" },
      { step: "Rod across the rim", result: "chord" },
    ],
    answer: "Radius; chord",
  },
  change: [
    { prompt: "Two radii cut off…", answer: "A sector" },
    { prompt: "A chord cuts off…", changed: "A chord.", answer: "A segment" },
    { prompt: "A line touching once?", changed: "Touches.", answer: "A tangent" },
    { prompt: "A chord through the centre?", changed: "Through the middle.", answer: "A diameter" },
    { prompt: "Part of the circumference?", changed: "An edge.", answer: "An arc" },
  ],
  unknown: [
    { prompt: "A tangent meets the radius at…", answer: "90°" },
    { prompt: "The longest chord?", answer: "The diameter" },
    {
      prompt: "Diameter 14 cm. Radius?",
      answer: "7 cm",
      vary: (r) => {
        const n = r.int(1, 25);
        return { prompt: `Diameter ${2 * n} cm. Radius?`, answer: `${n} cm` };
      },
    },
    { prompt: "A sector bigger than half a circle is…", answer: "A major sector" },
  ],
  contexts: [
    {
      problem: "A clock's minute hand sweeps from 12 to 3. The shape it sweeps?",
      steps: [
        { step: "From the centre", result: "two radii" },
        { step: "So", result: "a sector" },
      ],
      answer: "A sector (a quarter)",
    },
    {
      problem: "A ladder rests against a round tank, touching it once. The ladder is a…",
      steps: [
        { step: "Touches once", result: "doesn't cross" },
        { step: "So", result: "tangent" },
      ],
      answer: "Tangent",
    },
  ],
  exit: [
    { prompt: "Centre to edge:", answer: "Radius" },
    { prompt: "A slice between two radii:", answer: "Sector" },
    {
      prompt: "A straight cut across a cake, not through the middle, makes two…",
      answer: "Segments",
    },
  ],
};

const circumferenceArea: TeachPlan = {
  lesson: "gf-circles/circumference-area",
  preflight: [
    {
      prompt: "The radius of a circle with diameter 1.2 m?",
      answer: "0.6 m",
      reteach: "The radius is half the diameter.",
    },
    {
      prompt: "$0.6^2$",
      answer: "0.36",
      reteach: "$0.6 \\times 0.6$: $6 \\times 6 = 36$, two decimal places.",
    },
    {
      prompt: "Area of a circle uses…",
      answer: "The radius",
      reteach: "$A = \\pi r^2$: r is the radius.",
    },
  ],
  problem: {
    title: "The round table",
    context: "A round table top is 1.2 m across.",
    find: "Its area.",
    steps: [
      { step: "Radius or diameter? Find both", result: "d = 1.2, r = 0.6" },
      { step: "$A = \\pi r^2$", result: "$\\pi \\times 0.36$" },
      { step: "Round at the end", result: "1.13 m²" },
    ],
    answer: "1.13 m²",
  },
  nonExample: {
    text: "A square table 1.2 m across.",
    why: "No circle: length × width, 1.44 m².",
  },
  hinge: {
    prompt: "A circle has radius 3. Its area is…",
    options: [
      { text: "18.8", means: "Did $r \\times 2$ for $r^2$." },
      { text: "28.3", correct: true, means: "$9\\pi$." },
      { text: "113.1", means: "Used the diameter as r." },
    ],
  },
  faded: [
    {
      problem: "Area, radius 2, to 1 d.p.",
      steps: [
        { step: "$\\pi r^2$", result: "$4\\pi$" },
        { step: "Round", result: "12.6" },
      ],
      answer: "12.6",
    },
    {
      problem: "Circumference, radius 5, to 1 d.p.",
      steps: [
        { step: "$\\pi d$", result: "$10\\pi$" },
        { step: "Round", result: "31.4" },
      ],
      answer: "31.4",
    },
    {
      problem: "Circumference 31.4 cm. The radius?",
      steps: [
        { step: "$d = C \\div \\pi$", result: "10" },
        { step: "Halve", result: "5" },
        { step: "Units", result: "5 cm" },
      ],
      answer: "5 cm",
    },
  ],
  youDo: {
    problem: "A round pond is 3 m across. Its edge, and its area, to 1 d.p.?",
    steps: [
      { step: "Radius or diameter? Find both", result: "d = 3, r = 1.5" },
      { step: "$C = \\pi d$; $A = \\pi r^2$", result: "$3\\pi$; $2.25\\pi$" },
      { step: "Round at the end", result: "9.4 m; 7.1 m²" },
    ],
    answer: "9.4 m and 7.1 m²",
  },
  change: [
    {
      prompt: "Radius 3: area, 1 d.p.?",
      answer: "28.3",
      vary: (r) => {
        const n = r.int(2, 15);
        return { prompt: `Radius ${n}: area, 1 d.p.?`, answer: fixed(Math.PI * n * n, 1) };
      },
    },
    {
      prompt: "Radius 3: circumference?",
      changed: "Edge.",
      answer: "18.8",
      vary: (r) => {
        const n = r.int(2, 15);
        return { prompt: `Radius ${n}: circumference, 1 d.p.?`, answer: fixed(2 * Math.PI * n, 1) };
      },
    },
    {
      prompt: "Diameter 3: area?",
      changed: "Diameter.",
      answer: "7.1",
      vary: (r) => {
        const n = r.int(2, 20);
        return { prompt: `Diameter ${n}: area, 1 d.p.?`, answer: fixed((Math.PI * n * n) / 4, 1) };
      },
    },
    {
      prompt: "Area 78.5: radius?",
      changed: "Backwards.",
      answer: "5",
      vary: (r) => {
        const n = r.int(2, 12);
        return { prompt: `Area ${fixed(Math.PI * n * n, 1)}: radius?`, answer: `${n}` };
      },
    },
    {
      prompt: "Circumference 25: radius, nearest cm?",
      changed: "Backwards.",
      answer: "4",
      vary: (r) => {
        const c = r.int(10, 90);
        return {
          prompt: `Circumference ${c}: radius, nearest cm?`,
          answer: tn(round(c / (2 * Math.PI))),
        };
      },
    },
  ],
  unknown: [
    { prompt: "Area uses the…", answer: "Radius" },
    {
      prompt: "Area $49\\pi$. Diameter?",
      answer: "14",
      vary: (r) => {
        const n = r.int(2, 12);
        return { prompt: `Area $${n * n}\\pi$. Diameter?`, answer: `${2 * n}` };
      },
    },
    { prompt: "Why round only at the end?", answer: "Early rounding adds error" },
    {
      prompt: "Double the radius: the area…",
      answer: "× 4",
      vary: (r) => {
        const [what, does] = r.pick([
          ["Double", "× 4"],
          ["Treble", "× 9"],
          ["Halve", "÷ 4"],
          ["Times by 10", "× 100"],
        ] as const);
        return { prompt: `${what} the radius: the area…`, answer: does };
      },
    },
  ],
  contexts: [
    {
      problem: "A bike wheel has diameter 70 cm. How far in one turn, to the nearest cm?",
      steps: [
        { step: "$\\pi d$", result: "$70\\pi$" },
        { step: "Round", result: "220 cm" },
      ],
      answer: "220 cm",
    },
    {
      problem: "A round rug has radius 0.8 m. Its area, to 2 d.p.?",
      steps: [
        { step: "$\\pi r^2$", result: "$0.64\\pi$" },
        { step: "Round", result: "2.01" },
      ],
      answer: "2.01 m²",
    },
  ],
  exit: [
    { prompt: "Area, radius 2, to 1 d.p.", answer: "12.6" },
    { prompt: "Circumference, radius 5, to 1 d.p.", answer: "31.4" },
    { prompt: "A clock face is 30 cm across. Its area, to the nearest cm²?", answer: "707 cm²" },
  ],
};

const composite: TeachPlan = {
  lesson: "gf-circles/composite",
  preflight: [
    {
      prompt: "Two semicircles make…",
      answer: "A whole circle",
      reteach: "Two halves of the same circle fit together.",
    },
    {
      prompt: "$100 \\times 60$",
      answer: "6000",
      reteach: "$1 \\times 6 = 6$, then add the three zeros.",
    },
    {
      prompt: "Area of a circle, radius 30, in terms of π?",
      answer: "$900\\pi$",
      reteach: "$\\pi r^2$: $30^2 = 900$.",
    },
  ],
  problem: {
    title: "The running track",
    context: "A running track is a 100 m by 60 m rectangle with a semicircle on each short end.",
    find: "The area inside it.",
    steps: [
      { step: "Split into pieces", result: "a rectangle and two semicircles" },
      { step: "Rectangle; circle radius 30", result: "6000; $900\\pi = 2827.4$" },
      { step: "Add the pieces", result: "8827.4" },
    ],
    answer: "8827.4 m²",
  },
  nonExample: {
    text: "A plain circle of radius 30 m.",
    why: "One shape: just $\\pi r^2$. Nothing to split.",
  },
  hinge: {
    prompt: "A quarter circle, radius 6. Its perimeter is about…",
    options: [
      { text: "15.42", means: "Added only one radius." },
      { text: "21.42", correct: true, means: "Arc 9.42 + two radii." },
      { text: "9.42", means: "Just the arc." },
    ],
  },
  faded: [
    {
      problem: "A quarter circle, radius 2: area to 1 d.p.",
      steps: [
        { step: "Circle", result: "$4\\pi$" },
        { step: "Quarter", result: "$\\pi = 3.1$" },
      ],
      answer: "3.1",
    },
    {
      problem: "A semicircle, diameter 4: perimeter to 1 d.p.",
      steps: [
        { step: "Arc", result: "$2\\pi = 6.28$" },
        { step: "Add the diameter", result: "10.3" },
      ],
      answer: "10.3",
    },
    {
      problem: "A 10 m square lawn with a round pond of radius 2 m. Grass area, 1 d.p.?",
      steps: [
        { step: "Square", result: "100" },
        { step: "Hole", result: "$4\\pi = 12.6$" },
        { step: "Take away", result: "87.4" },
      ],
      answer: "87.4 m²",
    },
  ],
  youDo: {
    problem:
      "A window is a 1 m by 2 m rectangle with a semicircle on top (diameter 1 m). Its area, 2 d.p.?",
    steps: [
      { step: "Split into pieces", result: "rectangle and semicircle" },
      { step: "Each area", result: "2; $\\frac12 \\pi \\times 0.25 = 0.39$" },
      { step: "Add the pieces", result: "2.39" },
    ],
    answer: "2.39 m²",
  },
  change: [
    {
      prompt: "Quarter circle, radius 6: perimeter?",
      answer: "21.4",
      vary: (r) => {
        const n = r.int(2, 15);
        return {
          prompt: `Quarter circle, radius ${n}: perimeter?`,
          answer: fixed((Math.PI * n) / 2 + 2 * n, 1),
        };
      },
    },
    {
      prompt: "Semicircle, radius 6?",
      changed: "Half.",
      answer: "30.8",
      vary: (r) => {
        const n = r.int(2, 15);
        return {
          prompt: `Semicircle, radius ${n}: perimeter?`,
          answer: fixed(Math.PI * n + 2 * n, 1),
        };
      },
    },
    {
      prompt: "Three-quarter circle, radius 6?",
      changed: "Three quarters.",
      answer: "40.3",
      vary: (r) => {
        const n = r.int(2, 15);
        return {
          prompt: `Three-quarter circle, radius ${n}: perimeter?`,
          answer: fixed((3 * Math.PI * n) / 2 + 2 * n, 1),
        };
      },
    },
    {
      prompt: "Full circle, radius 6?",
      changed: "Whole.",
      answer: "37.7",
      vary: (r) => {
        const n = r.int(2, 15);
        return {
          prompt: `Full circle, radius ${n}: perimeter?`,
          answer: fixed(2 * Math.PI * n, 1),
        };
      },
    },
    {
      prompt: "Quarter circle, radius 3?",
      changed: "Smaller.",
      answer: "10.7",
      vary: (r) => {
        const n = r.int(2, 15);
        return {
          prompt: `Quarter circle, radius ${n}: perimeter?`,
          answer: fixed((Math.PI * n) / 2 + 2 * n, 1),
        };
      },
    },
  ],
  unknown: [
    { prompt: "A shape with a hole: area =", answer: "Big minus hole" },
    { prompt: "Perimeter includes…", answer: "Only the outside edges" },
    {
      prompt: "Semicircle, radius 5: area in terms of π?",
      answer: "$12.5\\pi$",
      vary: (r) => {
        const n = r.int(2, 12);
        return {
          prompt: `Semicircle, radius ${n}: area in terms of π?`,
          answer: `$${ln((n * n) / 2)}\\pi$`,
        };
      },
    },
    { prompt: "A quarter circle has how many straight edges?", answer: "2" },
  ],
  contexts: [
    {
      problem: "A 400 m track: two 100 m straights and two semicircles. The semicircles' total?",
      steps: [
        { step: "Straights", result: "200 m" },
        { step: "Curves", result: "200 m" },
      ],
      answer: "200 m",
    },
    {
      problem:
        "A round table, radius 0.5 m, with a 0.2 m radius hole for an umbrella. Top area, 2 d.p.?",
      steps: [
        { step: "Big", result: "$0.25\\pi$" },
        { step: "Minus hole", result: "$0.21\\pi = 0.66$" },
      ],
      answer: "0.66 m²",
    },
  ],
  exit: [
    { prompt: "Quarter circle, radius 2: area to 1 d.p.", answer: "3.1" },
    { prompt: "Semicircle, diameter 4: perimeter to 1 d.p.", answer: "10.3" },
    {
      prompt:
        "An 8 m square patio has a quarter-circle bed of radius 4 m in a corner. Paved area, 1 d.p.?",
      answer: "51.4 m²",
    },
  ],
};

const spheres: TeachPlan = {
  lesson: "gf-circles/spheres",
  preflight: [
    { prompt: "$3^3$", answer: "27", reteach: "$3 \\times 3 = 9$, then $9 \\times 3$." },
    {
      prompt: "$\\frac43 \\times 27$",
      answer: "36",
      reteach: "A third of 27 is 9; four thirds is 36.",
    },
    {
      prompt: "Area of a circle, radius 4, in terms of π?",
      answer: "$16\\pi$",
      reteach: "$\\pi r^2$: $4^2 = 16$.",
    },
  ],
  problem: {
    title: "The football",
    context: "A football has a radius of 11 cm.",
    find: "How much air it holds.",
    steps: [
      { step: "Find the radius", result: "11" },
      { step: "$V = \\frac43 \\pi r^3$", result: "$\\frac43 \\pi \\times 1331$" },
      { step: "Round", result: "5580 cm³ (3 s.f.)" },
    ],
    answer: "About 5580 cm³",
  },
  nonExample: {
    text: "A round, flat coin.",
    why: "A cylinder, not a sphere: $\\pi r^2 h$.",
  },
  hinge: {
    prompt: "A hemisphere, radius 4. Its total surface area is…",
    options: [
      { text: "$32\\pi$", means: "Forgot the flat circle." },
      { text: "$48\\pi$", correct: true, means: "$32\\pi + 16\\pi$." },
      { text: "$64\\pi$", means: "A whole sphere." },
    ],
  },
  faded: [
    {
      problem: "Volume, radius 3, in terms of π.",
      steps: [
        { step: "$r^3$", result: "27" },
        { step: "× $\\frac43 \\pi$", result: "$36\\pi$" },
      ],
      answer: "$36\\pi$",
    },
    {
      problem: "Surface area, radius 2, in terms of π.",
      steps: [
        { step: "$r^2$", result: "4" },
        { step: "× $4\\pi$", result: "$16\\pi$" },
      ],
      answer: "$16\\pi$",
    },
    {
      problem: "A hemisphere bowl, radius 6. Its volume in terms of π.",
      steps: [
        { step: "Sphere", result: "$\\frac43 \\pi \\times 216 = 288\\pi$" },
        { step: "Halve", result: "$144\\pi$" },
        { step: "So", result: "$144\\pi$" },
      ],
      answer: "$144\\pi$",
    },
  ],
  youDo: {
    problem: "A ball bearing has radius 0.5 cm. Its volume, to 2 d.p.?",
    steps: [
      { step: "Find the radius", result: "0.5" },
      { step: "$V = \\frac43 \\pi r^3$", result: "$\\frac43 \\pi \\times 0.125$" },
      { step: "Round", result: "0.52 cm³" },
    ],
    answer: "0.52 cm³",
  },
  change: [
    {
      prompt: "Hemisphere, radius 4: total surface?",
      answer: "$48\\pi$",
      vary: (r) => {
        const n = r.int(2, 10);
        return { prompt: `Hemisphere, radius ${n}: total surface?`, answer: `$${3 * n * n}\\pi$` };
      },
    },
    {
      prompt: "Radius 2?",
      changed: "Smaller.",
      answer: "$12\\pi$",
      vary: (r) => {
        const n = r.int(2, 10);
        return { prompt: `Hemisphere, radius ${n}: total surface?`, answer: `$${3 * n * n}\\pi$` };
      },
    },
    {
      prompt: "Radius 6?",
      changed: "Bigger.",
      answer: "$108\\pi$",
      vary: (r) => {
        const n = r.int(2, 10);
        return { prompt: `Hemisphere, radius ${n}: total surface?`, answer: `$${3 * n * n}\\pi$` };
      },
    },
    {
      prompt: "Sphere, radius 6: surface?",
      changed: "Whole.",
      answer: "$144\\pi$",
      vary: (r) => {
        const n = r.int(2, 10);
        return { prompt: `Sphere, radius ${n}: surface?`, answer: `$${4 * n * n}\\pi$` };
      },
    },
    {
      prompt: "Sphere, radius 6: volume?",
      changed: "Volume.",
      answer: "$288\\pi$",
      vary: (r) => {
        const n = r.int(2, 10);
        return { prompt: `Sphere, radius ${n}: volume?`, answer: `$${piOf(4 * n ** 3, 3)}$` };
      },
    },
  ],
  unknown: [
    { prompt: "Hemisphere surface includes…", answer: "A flat circle" },
    {
      prompt: "Surface $36\\pi$. Radius?",
      answer: "3",
      vary: (r) => {
        const n = r.int(2, 10);
        return { prompt: `Surface $${4 * n * n}\\pi$. Radius?`, answer: `${n}` };
      },
    },
    {
      prompt: "Volume $36\\pi$. Radius?",
      answer: "3",
      vary: (r) => {
        const n = r.int(2, 10);
        return { prompt: `Volume $${piOf(4 * n ** 3, 3)}$. Radius?`, answer: `${n}` };
      },
    },
    {
      prompt: "Double the radius: the volume…",
      answer: "× 8",
      vary: (r) => {
        const [what, does] = r.pick([
          ["Double", "× 8"],
          ["Treble", "× 27"],
          ["Halve", "÷ 8"],
          ["Times by 10", "× 1000"],
        ] as const);
        return { prompt: `${what} the radius: the volume…`, answer: does };
      },
    },
  ],
  contexts: [
    {
      problem: "A snow globe is a sphere of radius 5 cm. Its volume to the nearest cm³?",
      steps: [
        { step: "$\\frac43 \\pi \\times 125$", result: "523.6" },
        { step: "Round", result: "524" },
      ],
      answer: "524 cm³",
    },
    {
      problem: "A dome is a hemisphere of radius 10 m. Its curved roof area, in terms of π?",
      steps: [
        { step: "Half of $4\\pi r^2$", result: "$200\\pi$" },
        { step: "No floor", result: "$200\\pi$" },
      ],
      answer: "$200\\pi$ m²",
    },
  ],
  exit: [
    { prompt: "Volume, radius 3 (in π)", answer: "$36\\pi$" },
    { prompt: "Hemisphere surface includes…", answer: "A flat circle" },
    { prompt: "A marble has radius 1 cm. Its volume in terms of π?", answer: "$\\frac43\\pi$ cm³" },
  ],
};

const conesPyramids: TeachPlan = {
  lesson: "gf-circles/cones-pyramids",
  preflight: [
    {
      prompt: "Area of a 6 by 6 square?",
      answer: "36",
      reteach: "Six rows of six: $6 \\times 6$.",
    },
    {
      prompt: "$\\frac13 \\times 36 \\times 8$",
      answer: "96",
      reteach: "A third of 36 is 12; then $12 \\times 8$.",
    },
    {
      prompt: "Area of a circle, radius 3, in terms of π?",
      answer: "$9\\pi$",
      reteach: "$\\pi r^2$: $3^2 = 9$.",
    },
  ],
  problem: {
    title: "The ice-cream cone",
    context: "An ice-cream cone has a radius of 3 cm and a height of 10 cm.",
    find: "How much ice cream fits inside.",
    steps: [
      { step: "Find the base area", result: "$9\\pi$" },
      { step: "× the height, ÷ 3", result: "$9\\pi \\times 10 \\div 3 = 30\\pi$" },
      { step: "Round", result: "94.2 cm³" },
    ],
    answer: "$30\\pi \\approx 94.2$ cm³",
  },
  nonExample: {
    text: "A tin of soup.",
    why: "A cylinder: base × height, no ÷ 3.",
  },
  hinge: {
    prompt: "A cone, radius 4, height 6. Its volume is…",
    options: [
      { text: "$96\\pi$", means: "Forgot to divide by 3." },
      { text: "$32\\pi$", correct: true, means: "$\\frac13 \\times 16\\pi \\times 6$." },
      { text: "$8\\pi$", means: "Used r, not r²." },
    ],
  },
  faded: [
    {
      problem: "A pyramid: base 12 cm², height 5.",
      steps: [
        { step: "Base × height", result: "60" },
        { step: "÷ 3", result: "20 cm³" },
      ],
      answer: "20 cm³",
    },
    {
      problem: "A cone: $r = 3$, $h = 4$ (in π).",
      steps: [
        { step: "Base", result: "$9\\pi$" },
        { step: "× 4 ÷ 3", result: "$12\\pi$" },
      ],
      answer: "$12\\pi$",
    },
    {
      problem: "A cone's curved area: $r = 4$, $l = 10$.",
      steps: [
        { step: "Formula", result: "$\\pi r l$" },
        { step: "Substitute", result: "$\\pi \\times 4 \\times 10$" },
        { step: "So", result: "$40\\pi$" },
      ],
      answer: "$40\\pi$",
    },
  ],
  youDo: {
    problem: "A square-based pyramid tent: base 2 m, height 1.5 m. Its volume?",
    steps: [
      { step: "Find the base area", result: "4 m²" },
      { step: "× the height, ÷ 3", result: "$4 \\times 1.5 \\div 3 = 2$" },
    ],
    answer: "2 m³",
  },
  change: [
    {
      prompt: "Cone, r 4, h 6?",
      answer: "$32\\pi$",
      vary: (r) => {
        const [n, h] = [r.int(2, 10), 3 * r.int(1, 5)];
        return { prompt: `Cone, r ${n}, h ${h}?`, answer: `$${piOf(n * n * h, 3)}$` };
      },
    },
    {
      prompt: "h 12?",
      changed: "Taller.",
      answer: "$64\\pi$",
      vary: (r) => {
        const [n, h] = [r.int(2, 10), 3 * r.int(1, 5)];
        return { prompt: `Cone, r ${n}, h ${h}?`, answer: `$${piOf(n * n * h, 3)}$` };
      },
    },
    {
      prompt: "r 8, h 6?",
      changed: "Wider.",
      answer: "$128\\pi$",
      vary: (r) => {
        const [n, h] = [r.int(2, 10), 3 * r.int(1, 5)];
        return { prompt: `Cone, r ${n}, h ${h}?`, answer: `$${piOf(n * n * h, 3)}$` };
      },
    },
    {
      prompt: "Curved area, r 3, l 5?",
      changed: "Surface.",
      answer: "$15\\pi$",
      vary: (r) => {
        const [n, l] = draw(r, range(2, 15), 2, (a, b) => a < b);
        return { prompt: `Curved area, r ${n}, l ${l}?`, answer: `$${n * l}\\pi$` };
      },
    },
    {
      prompt: "Cylinder, r 4, h 6?",
      changed: "Cylinder.",
      answer: "$96\\pi$",
      vary: (r) => {
        const [n, h] = [r.int(2, 10), r.int(2, 12)];
        return { prompt: `Cylinder, r ${n}, h ${h}?`, answer: `$${n * n * h}\\pi$` };
      },
    },
  ],
  unknown: [
    { prompt: "A cone is what fraction of the cylinder around it?", answer: "$\\frac13$" },
    {
      prompt: "Pyramid volume 40, base 12. Height?",
      answer: "10",
      vary: (r) => {
        const [b, h] = [r.int(4, 30), r.int(2, 15)];
        if ((b * h) % 3) reject();
        return { prompt: `Pyramid volume ${(b * h) / 3}, base ${b}. Height?`, answer: `${h}` };
      },
    },
    {
      prompt: "Cone: $r = 3$, $h = 4$. Slant l?",
      answer: "5",
      vary: (r) => {
        const [a, b, c] = r.pick([
          [3, 4, 5],
          [6, 8, 10],
          [5, 12, 13],
          [8, 15, 17],
          [9, 12, 15],
          [12, 16, 20],
          [7, 24, 25],
        ] as const);
        const [x, y] = r.bool() ? [a, b] : [b, a];
        return { prompt: `Cone: $r = ${x}$, $h = ${y}$. Slant l?`, answer: `${c}` };
      },
    },
    { prompt: "Which needs the slant: volume or curved area?", answer: "Curved area" },
  ],
  contexts: [
    {
      problem: "A paper cup is a cone: radius 4 cm, height 9 cm. Its volume in terms of π?",
      steps: [
        { step: "Base", result: "$16\\pi$" },
        { step: "× 9 ÷ 3", result: "$48\\pi$" },
      ],
      answer: "$48\\pi$ cm³",
    },
    {
      problem: "A party hat: radius 5 cm, slant 13 cm. Card for the curved part, in π?",
      steps: [
        { step: "$\\pi r l$", result: "$\\pi \\times 5 \\times 13$" },
        { step: "So", result: "$65\\pi$" },
      ],
      answer: "$65\\pi$ cm²",
    },
  ],
  exit: [
    { prompt: "Pyramid: base 12 cm², height 5", answer: "20 cm³" },
    { prompt: "Cone: $r = 3$, $h = 4$ (in π)", answer: "$12\\pi$" },
    {
      prompt: "A traffic cone: radius 15 cm, height 40 cm. Volume in terms of π?",
      answer: "$3000\\pi$ cm³",
    },
  ],
};

const arcs: TeachPlan = {
  lesson: "gf-circles/arcs",
  preflight: [
    {
      prompt: "$\\frac{72}{360}$ in simplest form?",
      answer: "$\\frac15$",
      reteach: "Divide top and bottom by 72.",
    },
    {
      prompt: "Circumference, radius 15, in terms of π?",
      answer: "$30\\pi$",
      reteach: "$2\\pi r$: $2 \\times 15 = 30$.",
    },
    {
      prompt: "$\\frac{90}{360}$ in simplest form?",
      answer: "$\\frac14$",
      reteach: "90° is a quarter turn.",
    },
  ],
  problem: {
    title: "The pizza crust",
    context: "A pizza of radius 15 cm is cut into 72° slices.",
    find: "How long the crust on one slice is.",
    steps: [
      { step: "Fraction of the circle", result: "$\\frac{72}{360} = \\frac15$" },
      { step: "Circumference", result: "$30\\pi$" },
      { step: "Multiply", result: "$6\\pi \\approx 18.8$" },
    ],
    answer: "18.8 cm",
  },
  nonExample: {
    text: "The whole edge of the pizza.",
    why: "All 360°: just the circumference, $30\\pi$.",
  },
  hinge: {
    prompt: "A 90° arc, radius 10. Its length is…",
    options: [
      { text: "$2.5\\pi$", means: "Used $\\pi r$ for the circumference." },
      { text: "$5\\pi$", correct: true, means: "$\\frac14 \\times 20\\pi$." },
      { text: "$25\\pi$", means: "Used the area." },
    ],
  },
  faded: [
    {
      problem: "Arc: 90°, radius 4 (in π).",
      steps: [
        { step: "Fraction", result: "$\\frac14$" },
        { step: "× $8\\pi$", result: "$2\\pi$" },
      ],
      answer: "$2\\pi$",
    },
    {
      problem: "Arc: 30°, radius 12 (in π).",
      steps: [
        { step: "Fraction", result: "$\\frac{1}{12}$" },
        { step: "× $24\\pi$", result: "$2\\pi$" },
      ],
      answer: "$2\\pi$",
    },
    {
      problem: "Sector perimeter: 90°, radius 4, to 1 d.p.",
      steps: [
        { step: "Arc", result: "$2\\pi = 6.28$" },
        { step: "Two radii", result: "8" },
        { step: "Add", result: "14.3" },
      ],
      answer: "14.3",
    },
  ],
  youDo: {
    problem: "A fan of radius 20 cm opens to 120°. The length of its curved edge, to 1 d.p.?",
    steps: [
      { step: "Fraction of the circle", result: "$\\frac13$" },
      { step: "Circumference", result: "$40\\pi$" },
      { step: "Multiply", result: "$\\frac{40}{3}\\pi \\approx 41.9$" },
    ],
    answer: "41.9 cm",
  },
  change: [
    {
      prompt: "Sector perimeter: 90°, r 4?",
      answer: "14.3",
      vary: (r) => {
        const [t, n] = [r.pick([30, 45, 60, 90, 120, 135, 150, 180, 240, 270]), r.int(2, 12)];
        return {
          prompt: `Sector perimeter: ${t}°, r ${n}?`,
          answer: fixed((t / 360) * 2 * Math.PI * n + 2 * n, 1),
        };
      },
    },
    {
      prompt: "90°, r 8?",
      changed: "Bigger.",
      answer: "28.6",
      vary: (r) => {
        const [t, n] = [r.pick([30, 45, 60, 90, 120, 135, 150, 180, 240, 270]), r.int(2, 12)];
        return {
          prompt: `Sector perimeter: ${t}°, r ${n}?`,
          answer: fixed((t / 360) * 2 * Math.PI * n + 2 * n, 1),
        };
      },
    },
    {
      prompt: "180°, r 4?",
      changed: "Half.",
      answer: "20.6",
      vary: (r) => {
        const [t, n] = [r.pick([30, 45, 60, 90, 120, 135, 150, 180, 240, 270]), r.int(2, 12)];
        return {
          prompt: `Sector perimeter: ${t}°, r ${n}?`,
          answer: fixed((t / 360) * 2 * Math.PI * n + 2 * n, 1),
        };
      },
    },
    {
      prompt: "120°, r 6?",
      changed: "120°.",
      answer: "24.6",
      vary: (r) => {
        const [t, n] = [r.pick([30, 45, 60, 90, 120, 135, 150, 180, 240, 270]), r.int(2, 12)];
        return {
          prompt: `Sector perimeter: ${t}°, r ${n}?`,
          answer: fixed((t / 360) * 2 * Math.PI * n + 2 * n, 1),
        };
      },
    },
    {
      prompt: "45°, r 8?",
      changed: "45°.",
      answer: "22.3",
      vary: (r) => {
        const [t, n] = [r.pick([30, 45, 60, 90, 120, 135, 150, 180, 240, 270]), r.int(2, 12)];
        return {
          prompt: `Sector perimeter: ${t}°, r ${n}?`,
          answer: fixed((t / 360) * 2 * Math.PI * n + 2 * n, 1),
        };
      },
    },
  ],
  unknown: [
    { prompt: "Sector perimeter is…", answer: "Arc + 2 radii" },
    {
      prompt: "Arc $3\\pi$, radius 9. Angle?",
      answer: "60°",
      vary: (r) => {
        const [t, n] = [r.pick([20, 30, 40, 45, 60, 90, 120, 150]), r.int(2, 12)];
        if ((t * n) % 180) reject();
        return { prompt: `Arc $${piOf(t * n, 180)}$, radius ${n}. Angle?`, answer: `${t}°` };
      },
    },
    {
      prompt: "Arc: 60°, radius 3 (in π)?",
      answer: "$\\pi$",
      vary: (r) => {
        const [t, n] = [r.pick([30, 45, 60, 90, 120, 180, 240, 270]), r.int(2, 12)];
        return { prompt: `Arc: ${t}°, radius ${n} (in π)?`, answer: `$${piOf(t * n, 180)}$` };
      },
    },
    {
      prompt: "Double the angle: the arc…",
      answer: "Doubles",
      vary: (r) => {
        const [what, does] = r.pick([
          ["Double", "Doubles"],
          ["Treble", "Trebles"],
          ["Halve", "Halves"],
        ] as const);
        return { prompt: `${what} the angle: the arc…`, answer: does };
      },
    },
  ],
  contexts: [
    {
      problem: "A pendulum 50 cm long swings through 36°. How far does its tip travel, in π?",
      steps: [
        { step: "Fraction", result: "$\\frac{1}{10}$" },
        { step: "× $100\\pi$", result: "$10\\pi$" },
      ],
      answer: "$10\\pi$ cm",
    },
    {
      problem: "A clock's 12 cm minute hand moves 15 minutes. How far does its tip travel, 1 d.p.?",
      steps: [
        { step: "Fraction", result: "$\\frac14$" },
        { step: "× $24\\pi$", result: "$6\\pi = 18.8$" },
      ],
      answer: "18.8 cm",
    },
  ],
  exit: [
    { prompt: "Arc: 90°, radius 4 (in π)", answer: "$2\\pi$" },
    { prompt: "Sector perimeter is…", answer: "Arc + 2 radii" },
    {
      prompt: "A 60° slice of cake, radius 9 cm. Length of its curved edge in π?",
      answer: "$3\\pi$ cm",
    },
  ],
};

const sectors: TeachPlan = {
  lesson: "gf-circles/sectors",
  preflight: [
    {
      prompt: "$\\frac{135}{360}$ in simplest form?",
      answer: "$\\frac38$",
      reteach: "Divide top and bottom by 45.",
    },
    {
      prompt: "Area of a circle, radius 4, in terms of π?",
      answer: "$16\\pi$",
      reteach: "$\\pi r^2$: $4^2 = 16$.",
    },
    {
      prompt: "$\\frac38 \\times 16$",
      answer: "6",
      reteach: "An eighth of 16 is 2; three eighths is 6.",
    },
  ],
  problem: {
    title: "The lawn sprinkler",
    context: "A sprinkler turns through 135° and reaches 4 m.",
    find: "The area of lawn it waters.",
    steps: [
      { step: "Fraction of the circle", result: "$\\frac38$" },
      { step: "Circle's area", result: "$16\\pi$" },
      { step: "Multiply", result: "$6\\pi \\approx 18.8$" },
    ],
    answer: "18.8 m²",
  },
  nonExample: {
    text: "A sprinkler that turns all the way round.",
    why: "The full 360°: just $\\pi r^2$.",
  },
  hinge: {
    prompt: "A 120° sector, radius 3. Its area is…",
    options: [
      { text: "$2\\pi$", means: "Used $2\\pi r$, the circumference." },
      { text: "$3\\pi$", correct: true, means: "$\\frac13 \\times 9\\pi$." },
      { text: "$9\\pi$", means: "The whole circle." },
    ],
  },
  faded: [
    {
      problem: "Sector: 90°, radius 4 (in π).",
      steps: [
        { step: "Fraction", result: "$\\frac14$" },
        { step: "× $16\\pi$", result: "$4\\pi$" },
      ],
      answer: "$4\\pi$",
    },
    {
      problem: "Sector: 60°, radius 6 (in π).",
      steps: [
        { step: "Fraction", result: "$\\frac16$" },
        { step: "× $36\\pi$", result: "$6\\pi$" },
      ],
      answer: "$6\\pi$",
    },
    {
      problem: "Sector: 300°, radius 6 (in π).",
      steps: [
        { step: "Fraction", result: "$\\frac56$" },
        { step: "Circle", result: "$36\\pi$" },
        { step: "Multiply", result: "$30\\pi$" },
      ],
      answer: "$30\\pi$",
    },
  ],
  youDo: {
    problem: "A windscreen wiper sweeps 150° with a 45 cm blade. The area it wipes, in terms of π?",
    steps: [
      { step: "Fraction of the circle", result: "$\\frac{5}{12}$" },
      { step: "Circle's area", result: "$2025\\pi$" },
      { step: "Multiply", result: "$843.75\\pi$" },
    ],
    answer: "$843.75\\pi$ cm²",
  },
  change: [
    {
      prompt: "120°, r 3: area?",
      answer: "$3\\pi$",
      vary: (r) => {
        const [t, n] = [r.pick([30, 45, 60, 90, 120, 180, 240, 270]), r.int(2, 12)];
        return { prompt: `${t}°, r ${n}: area?`, answer: `$${piOf(t * n * n, 360)}$` };
      },
    },
    {
      prompt: "120°, r 3: arc?",
      changed: "Arc.",
      answer: "$2\\pi$",
      vary: (r) => {
        const [t, n] = [r.pick([30, 45, 60, 90, 120, 180, 240, 270]), r.int(2, 12)];
        return { prompt: `${t}°, r ${n}: arc?`, answer: `$${piOf(t * n, 180)}$` };
      },
    },
    {
      prompt: "120°, r 6: area?",
      changed: "Double r.",
      answer: "$12\\pi$",
      vary: (r) => {
        const [t, n] = [r.pick([30, 45, 60, 90, 120, 180, 240, 270]), r.int(2, 12)];
        return { prompt: `${t}°, r ${n}: area?`, answer: `$${piOf(t * n * n, 360)}$` };
      },
    },
    {
      prompt: "120°, r 6: arc?",
      changed: "Arc.",
      answer: "$4\\pi$",
      vary: (r) => {
        const [t, n] = [r.pick([30, 45, 60, 90, 120, 180, 240, 270]), r.int(2, 12)];
        return { prompt: `${t}°, r ${n}: arc?`, answer: `$${piOf(t * n, 180)}$` };
      },
    },
    {
      prompt: "240°, r 3: area?",
      changed: "Double angle.",
      answer: "$6\\pi$",
      vary: (r) => {
        const [t, n] = [r.pick([30, 45, 60, 90, 120, 180, 240, 270]), r.int(2, 12)];
        return { prompt: `${t}°, r ${n}: area?`, answer: `$${piOf(t * n * n, 360)}$` };
      },
    },
  ],
  unknown: [
    { prompt: "Sector area uses…", answer: "$\\pi r^2$" },
    {
      prompt: "A sector is $\\frac14$ of a circle. Its angle?",
      answer: "90°",
      vary: (r) => {
        const [p, q] = r.pick([
          [1, 2],
          [1, 3],
          [1, 4],
          [1, 5],
          [1, 6],
          [1, 8],
          [2, 3],
          [3, 4],
          [1, 10],
          [5, 6],
        ] as const);
        return {
          prompt: `A sector is $${fr(p, q)}$ of a circle. Its angle?`,
          answer: `${(360 * p) / q}°`,
        };
      },
    },
    {
      prompt: "Sector area $9\\pi$, radius 6. Angle?",
      answer: "90°",
      vary: (r) => {
        const [t, n] = [r.pick([30, 45, 60, 90, 120, 180, 240, 270]), r.int(2, 12)];
        if ((t * n * n) % 360) reject();
        return {
          prompt: `Sector area $${piOf(t * n * n, 360)}$, radius ${n}. Angle?`,
          answer: `${t}°`,
        };
      },
    },
    {
      prompt: "Double the radius: the sector area…",
      answer: "× 4",
      vary: (r) => {
        const [what, does] = r.pick([
          ["Double", "× 4"],
          ["Treble", "× 9"],
          ["Halve", "÷ 4"],
        ] as const);
        return { prompt: `${what} the radius: the sector area…`, answer: does };
      },
    },
  ],
  contexts: [
    {
      problem: "A slice of pie: 45°, radius 10 cm. Its area, in π?",
      steps: [
        { step: "Fraction", result: "$\\frac18$" },
        { step: "× $100\\pi$", result: "$12.5\\pi$" },
      ],
      answer: "$12.5\\pi$ cm²",
    },
    {
      problem: "A security light covers 100° to 12 m. Area lit, to the nearest m²?",
      steps: [
        { step: "Fraction", result: "$\\frac{5}{18}$" },
        { step: "× $144\\pi$", result: "$40\\pi \\approx 126$" },
      ],
      answer: "126 m²",
    },
  ],
  exit: [
    { prompt: "Sector: 90°, radius 4 (in π)", answer: "$4\\pi$" },
    { prompt: "Sector: 60°, radius 6 (in π)", answer: "$6\\pi$" },
    { prompt: "A 72° slice of a 10 cm radius pizza. Its area in π?", answer: "$20\\pi$ cm²" },
  ],
};

const sectorAngle: TeachPlan = {
  lesson: "gf-circles/sector-angle",
  preflight: [
    {
      prompt: "Circumference, radius 6, in terms of π?",
      answer: "$12\\pi$",
      reteach: "$2\\pi r$: $2 \\times 6 = 12$.",
    },
    {
      prompt: "$\\frac{5}{12} \\times 360$",
      answer: "150",
      reteach: "A twelfth of 360 is 30; five of them is 150.",
    },
    {
      prompt: "Simplify $\\frac{5\\pi}{12\\pi}$.",
      answer: "$\\frac{5}{12}$",
      reteach: "The πs cancel, top and bottom.",
    },
  ],
  problem: {
    title: "The fan",
    context: "A paper fan is 6 cm long. Its curved edge is $5\\pi$ cm.",
    find: "How wide it opens.",
    steps: [
      { step: "The whole: $2\\pi r$", result: "$12\\pi$" },
      { step: "Fraction = part ÷ whole", result: "$\\frac{5}{12}$" },
      { step: "× 360°", result: "150°" },
    ],
    answer: "150°",
  },
  nonExample: {
    text: "A 150° fan: find its edge.",
    why: "The angle is given: work forwards to the arc.",
  },
  hinge: {
    prompt: "Radius 5, arc $5\\pi$. The angle is…",
    options: [
      { text: "90°", means: "Used 180° for a full turn." },
      { text: "180°", correct: true, means: "$\\frac12 \\times 360$." },
      { text: "5°", means: "Read the arc as the angle." },
    ],
  },
  faded: [
    {
      problem: "Radius 3, arc $2\\pi$. Angle?",
      steps: [
        { step: "Whole", result: "$6\\pi$; fraction $\\frac13$" },
        { step: "× 360", result: "120°" },
      ],
      answer: "120°",
    },
    {
      problem: "Radius 4, area $4\\pi$. Angle?",
      steps: [
        { step: "Whole", result: "$16\\pi$; fraction $\\frac14$" },
        { step: "× 360", result: "90°" },
      ],
      answer: "90°",
    },
    {
      problem: "Radius 6, area $6\\pi$. Angle?",
      steps: [
        { step: "Whole: $\\pi r^2$", result: "$36\\pi$" },
        { step: "Fraction", result: "$\\frac16$" },
        { step: "× 360", result: "60°" },
      ],
      answer: "60°",
    },
  ],
  youDo: {
    problem: "A sprinkler reaches 10 m and waters $25\\pi$ m². Through what angle does it turn?",
    steps: [
      { step: "The whole: $\\pi r^2$", result: "$100\\pi$" },
      { step: "Fraction = part ÷ whole", result: "$\\frac14$" },
      { step: "× 360°", result: "90°" },
    ],
    answer: "90°",
  },
  change: [
    {
      prompt: "r 4, arc $2\\pi$: angle?",
      answer: "90°",
      vary: (r) => {
        const [t, n] = [r.pick([30, 45, 60, 90, 120, 180, 240, 270]), r.int(2, 12)];
        if ((t * n) % 180) reject();
        return { prompt: `r ${n}, arc $${piOf(t * n, 180)}$: angle?`, answer: `${t}°` };
      },
    },
    {
      prompt: "r 3, arc $2\\pi$?",
      changed: "Smaller r.",
      answer: "120°",
      vary: (r) => {
        const [t, n] = [r.pick([30, 45, 60, 90, 120, 180, 240, 270]), r.int(2, 12)];
        if ((t * n) % 180) reject();
        return { prompt: `r ${n}, arc $${piOf(t * n, 180)}$: angle?`, answer: `${t}°` };
      },
    },
    {
      prompt: "r 6, arc $2\\pi$?",
      changed: "Bigger r.",
      answer: "60°",
      vary: (r) => {
        const [t, n] = [r.pick([30, 45, 60, 90, 120, 180, 240, 270]), r.int(2, 12)];
        if ((t * n) % 180) reject();
        return { prompt: `r ${n}, arc $${piOf(t * n, 180)}$: angle?`, answer: `${t}°` };
      },
    },
    {
      prompt: "r 3, area $3\\pi$?",
      changed: "Area.",
      answer: "120°",
      vary: (r) => {
        const [t, n] = [r.pick([30, 45, 60, 90, 120, 180, 240, 270]), r.int(2, 12)];
        if ((t * n * n) % 360) reject();
        return { prompt: `r ${n}, area $${piOf(t * n * n, 360)}$: angle?`, answer: `${t}°` };
      },
    },
    {
      prompt: "r 4, arc $8\\pi$?",
      changed: "Whole edge.",
      answer: "360°",
      vary: (r) => {
        const n = r.int(2, 12);
        return { prompt: `r ${n}, arc $${2 * n}\\pi$: angle?`, answer: "360°" };
      },
    },
  ],
  unknown: [
    { prompt: "From an arc, divide by…", answer: "The circumference" },
    { prompt: "From an area, divide by…", answer: "$\\pi r^2$" },
    {
      prompt: "An arc is half the circumference. Angle?",
      answer: "180°",
      vary: (r) => {
        const [what, t] = r.pick([
          ["half", 180],
          ["a third of", 120],
          ["a quarter of", 90],
          ["a fifth of", 72],
          ["a sixth of", 60],
          ["an eighth of", 45],
          ["a tenth of", 36],
        ] as const);
        return { prompt: `An arc is ${what} the circumference. Angle?`, answer: `${t}°` };
      },
    },
    {
      prompt: "Arc $\\pi$, radius 2. Angle?",
      answer: "90°",
      vary: (r) => {
        const [t, n] = [r.pick([30, 45, 60, 90, 120, 180]), r.int(2, 12)];
        if ((t * n) % 180) reject();
        return { prompt: `Arc $${piOf(t * n, 180)}$, radius ${n}. Angle?`, answer: `${t}°` };
      },
    },
  ],
  contexts: [
    {
      problem: "A pizza slice, radius 12 cm, has crust $4\\pi$ cm. Its angle?",
      steps: [
        { step: "Fraction", result: "$\\frac{4}{24} = \\frac16$" },
        { step: "× 360", result: "60°" },
      ],
      answer: "60°",
    },
    {
      problem: "A wiper of 50 cm wipes $625\\pi$ cm². Its angle?",
      steps: [
        { step: "Fraction", result: "$\\frac{625}{2500} = \\frac14$" },
        { step: "× 360", result: "90°" },
      ],
      answer: "90°",
    },
  ],
  exit: [
    { prompt: "Radius 3, arc $2\\pi$: angle?", answer: "120°" },
    { prompt: "Radius 4, area $4\\pi$: angle?", answer: "90°" },
    { prompt: "A cake slice, radius 10 cm, has area $25\\pi$ cm². Its angle?", answer: "90°" },
  ],
};

export const gfCirclesPlans: TeachPlan[] = [
  vocabulary,
  circumferenceArea,
  composite,
  spheres,
  conesPyramids,
  arcs,
  sectors,
  sectorAngle,
];
