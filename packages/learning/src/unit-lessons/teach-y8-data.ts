// Teacher plans for Year 8, Data and probability: bar charts, pie charts, vertical line charts,
// scatter graphs, correlation, and the missing probability. See teach-plan.ts for the stages.
import type { TeachPlan } from "./teach-plan.ts";
import { tn, dec, range, reject, draw, pt } from "./vary.ts";
import type { Picture } from "./types.ts";

const FRUIT: Picture = {
  kind: "bar-chart",
  bars: [
    { label: "Apple", value: 8 },
    { label: "Banana", value: 5 },
    { label: "Grape", value: 3 },
    { label: "Orange", value: 6 },
  ],
  max: 10,
  step: 2,
  axis: "Pupils",
};

const GOALS: Picture = {
  kind: "bar-chart",
  lines: true,
  bars: [
    { label: "0", value: 3 },
    { label: "1", value: 5 },
    { label: "2", value: 4 },
    { label: "3", value: 2 },
  ],
  max: 6,
  step: 1,
  axis: "Matches",
};

const REVISION: Picture = {
  kind: "graph",
  range: { xMin: 0, xMax: 8, yMin: 0, yMax: 10 },
  points: [
    { x: 1, y: 3 },
    { x: 2, y: 4 },
    { x: 3, y: 4 },
    { x: 4, y: 5 },
    { x: 5, y: 7 },
    { x: 6, y: 7 },
    { x: 7, y: 8 },
  ],
};

const barCharts: TeachPlan = {
  lesson: "y8-data/bar-charts",
  preflight: [
    {
      prompt: "A tally gate of 5, then 3 more strokes. The count?",
      answer: "8",
      reteach: "Each gate is 5: count on 6, 7, 8.",
    },
    {
      prompt: "Work out $8 + 5 + 3 + 6$.",
      answer: "22",
      reteach: "Pair them: 8 + 6 = 14, 5 + 3 = 8.",
    },
    {
      prompt: "A scale goes 0, 2, 4, 6. A bar stops halfway between 4 and 6. Its value?",
      answer: "5",
      reteach: "The bar stops halfway between 4 and 6, so it reads 5.",
    },
  ],
  problem: {
    title: "The canteen",
    context:
      "The canteen asks 22 pupils for their favourite fruit. The bar chart shows the answers.",
    picture: FRUIT,
    find: "Which fruit it should stock most of, and how many more chose it than grapes.",
    steps: [
      { step: "Check the scale: each square is 2", result: "read across, not by squares" },
      { step: "Read each bar", result: "apple 8, banana 5, grape 3, orange 6" },
      { step: "Add or take away to answer", result: "apple; $8 - 3 = 5$ more" },
    ],
    answer: "Apples: 5 more than grapes",
  },
  nonExample: {
    text: "Counting the squares in a bar.",
    why: "Each square may stand for 2 or 5. Read the scale, not the squares.",
  },
  hinge: {
    prompt: "The scale goes up in 2s. Banana's bar is 2½ squares tall. How many chose banana?",
    picture: FRUIT,
    options: [
      { text: "2.5", means: "Counted squares." },
      { text: "5", correct: true, means: "2½ squares of 2." },
      { text: "4", means: "Read the line below." },
    ],
  },
  faded: [
    {
      problem: "How many more chose apple than grape?",
      picture: FRUIT,
      steps: [
        { step: "Read the bars", result: "8 and 3" },
        { step: "Take away", result: "5" },
      ],
      answer: "5",
    },
    {
      problem: "How many chose apple or orange?",
      picture: FRUIT,
      steps: [
        { step: "Read the bars", result: "8 and 6" },
        { step: "Add", result: "14" },
      ],
      answer: "14",
    },
    {
      problem: "What fraction chose banana?",
      picture: FRUIT,
      steps: [
        { step: "Check the scale", result: "2 a square" },
        { step: "Banana and the total", result: "5 of 22" },
        { step: "The fraction", result: "$\\frac{5}{22}$" },
      ],
      answer: "$\\frac{5}{22}$",
    },
  ],
  youDo: {
    problem: "How many more chose orange than banana?",
    picture: FRUIT,
    steps: [
      { step: "Check the scale: what is each square worth?", result: "2" },
      { step: "Read each bar across to the scale", result: "orange 6, banana 5" },
      { step: "Take away", result: "1" },
    ],
    answer: "1",
  },
  change: [
    {
      prompt: "How many chose apple?",
      picture: FRUIT,
      answer: "8",
      vary: (r) => {
        const [a, b, g, o] = [r.int(1, 10), r.int(1, 10), r.int(1, 10), r.int(1, 10)];
        const bars = [
          { label: "Apple", value: a },
          { label: "Banana", value: b },
          { label: "Grape", value: g },
          { label: "Orange", value: o },
        ];
        return {
          prompt: "How many chose apple?",
          picture: { kind: "bar-chart", bars, max: 10, step: 2, axis: "Pupils" },
          answer: `${a}`,
        };
      },
    },
    {
      prompt: "How many chose grape?",
      picture: FRUIT,
      changed: "A shorter bar.",
      answer: "3",
      vary: (r) => {
        const [a, b, g, o] = [r.int(1, 10), r.int(1, 10), r.int(1, 10), r.int(1, 10)];
        const bars = [
          { label: "Apple", value: a },
          { label: "Banana", value: b },
          { label: "Grape", value: g },
          { label: "Orange", value: o },
        ];
        return {
          prompt: "How many chose grape?",
          picture: { kind: "bar-chart", bars, max: 10, step: 2, axis: "Pupils" },
          answer: `${g}`,
        };
      },
    },
    {
      prompt: "Apple or grape?",
      picture: FRUIT,
      changed: "Two bars added.",
      answer: "11",
      vary: (r) => {
        const [a, b, g, o] = [r.int(1, 10), r.int(1, 10), r.int(1, 10), r.int(1, 10)];
        const bars = [
          { label: "Apple", value: a },
          { label: "Banana", value: b },
          { label: "Grape", value: g },
          { label: "Orange", value: o },
        ];
        return {
          prompt: "Apple or grape?",
          picture: { kind: "bar-chart", bars, max: 10, step: 2, axis: "Pupils" },
          answer: `${a + g}`,
        };
      },
    },
    {
      prompt: "How many more chose orange than grape?",
      picture: FRUIT,
      changed: "A difference.",
      answer: "3",
      vary: (r) => {
        const [a, b, g, o] = [r.int(1, 10), r.int(1, 10), r.int(1, 8), r.int(3, 10)];
        if (o <= g) reject();
        const bars = [
          { label: "Apple", value: a },
          { label: "Banana", value: b },
          { label: "Grape", value: g },
          { label: "Orange", value: o },
        ];
        return {
          prompt: "How many more chose orange than grape?",
          picture: { kind: "bar-chart", bars, max: 10, step: 2, axis: "Pupils" },
          answer: `${o - g}`,
        };
      },
    },
    {
      prompt: "How many did not choose apple?",
      picture: FRUIT,
      changed: "From the total.",
      answer: "14",
      vary: (r) => {
        const [a, b, g, o] = [r.int(1, 10), r.int(1, 10), r.int(1, 10), r.int(1, 10)];
        const bars = [
          { label: "Apple", value: a },
          { label: "Banana", value: b },
          { label: "Grape", value: g },
          { label: "Orange", value: o },
        ];
        return {
          prompt: "How many did not choose apple?",
          picture: { kind: "bar-chart", bars, max: 10, step: 2, axis: "Pupils" },
          answer: `${b + g + o}`,
        };
      },
    },
  ],
  unknown: [
    {
      prompt: "22 pupils were asked. Apple 8, banana 5, orange 6. How many chose grape?",
      answer: "3",
      vary: (r) => {
        const [a, b, g, o] = [r.int(2, 12), r.int(2, 12), r.int(2, 12), r.int(2, 12)];
        return {
          prompt: `${a + b + g + o} pupils were asked. Apple ${a}, banana ${b}, orange ${o}. How many chose grape?`,
          answer: `${g}`,
        };
      },
    },
    { prompt: "Twice as many chose apple as chose which fruit?", answer: "None: no bar is 4" },
    { prompt: "In a frequency table, the frequencies add up to…", answer: "The total counted" },
    {
      prompt: "The scale goes up in 5s. A bar is 3 squares. Its value?",
      answer: "15",
      vary: (r) => {
        const [s, n] = [r.pick([2, 4, 5, 10, 20, 25]), r.int(2, 9)];
        return {
          prompt: `The scale goes up in ${s}s. A bar is ${n} squares. Its value?`,
          answer: `${s * n}`,
        };
      },
    },
  ],
  contexts: [
    {
      problem: "A survey of pets: dog 9, cat 7, fish 3, rabbit 5. How many pets in all?",
      steps: [
        { step: "Add the bars", result: "9 + 7 + 3 + 5" },
        { step: "The total", result: "24" },
      ],
      answer: "24",
    },
    {
      problem: "A shop sold 12 red, 8 blue and 4 green umbrellas. How many more red than green?",
      steps: [
        { step: "Read", result: "12 and 4" },
        { step: "Take away", result: "8" },
      ],
      answer: "8 more",
    },
  ],
  exit: [
    { prompt: "How many chose apple or grape?", answer: "11" },
    { prompt: "22 asked: apple 8, banana 5, grape 3. How many chose orange?", answer: "6" },
    { prompt: "A chart's scale goes up in 4s. A bar is 2½ squares. Its value?", answer: "10" },
  ],
};

const pieCharts: TeachPlan = {
  lesson: "y8-data/pie-charts",
  preflight: [
    {
      prompt: "How many degrees in a full turn?",
      answer: "360°",
      reteach: "Once round a circle, a full turn, is 360°.",
    },
    {
      prompt: "Work out $360 \\div 24$.",
      answer: "15",
      reteach: "$360 \\div 12 = 30$; half of that.",
    },
    {
      prompt: "Work out $6 \\times 15$.",
      answer: "90",
      reteach: "$6 \\times 10 = 60$, $6 \\times 5 = 30$.",
    },
  ],
  problem: {
    title: "Getting to school",
    context: "24 pupils say how they get to school: walk 12, bus 6, car 4, bike 2.",
    find: "The angle of each slice of a pie chart.",
    steps: [
      { step: "Find the degrees for one: 360 ÷ the total", result: "15° each" },
      { step: "Times each frequency by it", result: "180°, 90°, 60°, 30°" },
      { step: "Check: the angles add up to 360°", result: "✓" },
    ],
    answer: "Walk 180°, bus 90°, car 60°, bike 30°",
  },
  nonExample: {
    text: "Using each count as its angle: walk 12°, bus 6°…",
    why: "Those add to 24°, not 360°. Scale up by the degrees for one.",
  },
  hinge: {
    prompt: "30 people; 5 chose red. Red's slice is…",
    options: [
      { text: "5°", means: "Drew the count, not the angle." },
      { text: "60°", correct: true, means: "12° each, times 5." },
      { text: "72°", means: "Did 360 ÷ 5." },
    ],
  },
  faded: [
    {
      problem: "6 of 24 pupils come by bus. The angle?",
      steps: [
        { step: "Degrees for one", result: "15°" },
        { step: "Times 6", result: "90°" },
      ],
      answer: "90°",
    },
    {
      problem: "4 of 18 chose blue. The angle?",
      steps: [
        { step: "Degrees for one", result: "20°" },
        { step: "Times 4", result: "80°" },
      ],
      answer: "80°",
    },
    {
      problem: "A slice is 90° of a 40-person pie chart. How many people?",
      steps: [
        { step: "Degrees for one", result: "9°" },
        { step: "Divide the angle", result: "$90 \\div 9$" },
        { step: "People", result: "10" },
      ],
      answer: "10",
    },
  ],
  youDo: {
    problem: "60 pupils chose a sport: football 24, netball 15, swimming 12, tennis 9. The angles?",
    steps: [
      { step: "Find the degrees for one: 360 ÷ the total", result: "6° each" },
      { step: "Times each frequency by it", result: "144°, 90°, 72°, 54°" },
      { step: "Check: the angles add up to 360°", result: "✓" },
    ],
    answer: "144°, 90°, 72°, 54°",
  },
  change: [
    {
      prompt: "Degrees for one person, out of 30?",
      answer: "12°",
      vary: (r) => {
        const n = r.pick([12, 18, 20, 24, 36, 40, 45, 60, 72, 90, 120]);
        return { prompt: `Degrees for one person, out of ${n}?`, answer: `${360 / n}°` };
      },
    },
    {
      prompt: "Out of 60?",
      changed: "Twice the people.",
      answer: "6°",
      vary: (r) => {
        const n = r.pick([12, 18, 20, 24, 36, 40, 45, 72, 90, 120]);
        return { prompt: `Out of ${n}?`, answer: `${360 / n}°` };
      },
    },
    {
      prompt: "Out of 10?",
      changed: "Fewer people.",
      answer: "36°",
      vary: (r) => {
        const n = r.pick([4, 5, 6, 8, 9, 12, 15, 18, 20]);
        return { prompt: `Out of ${n}?`, answer: `${360 / n}°` };
      },
    },
    {
      prompt: "Out of 360?",
      changed: "One degree each.",
      answer: "1°",
      vary: (r) => {
        const n = r.pick([180, 120, 90, 72, 40, 36]);
        return { prompt: `Out of ${n}?`, answer: `${360 / n}°` };
      },
    },
    {
      prompt: "Out of 45?",
      changed: "Not a factor you know well.",
      answer: "8°",
      vary: (r) => {
        const n = r.pick([24, 36, 40, 60, 72, 90, 120]);
        return { prompt: `Out of ${n}?`, answer: `${360 / n}°` };
      },
    },
  ],
  unknown: [
    {
      prompt: "A slice is 120° of a pie chart of 30. How many people?",
      answer: "10",
      vary: (r) => {
        const n = r.pick([20, 24, 30, 36, 40, 45, 60, 72, 90]);
        const k = r.int(2, Math.floor(n / 3));
        return {
          prompt: `A slice is ${(k * 360) / n}° of a pie chart of ${n}. How many people?`,
          answer: `${k}`,
        };
      },
    },
    {
      prompt: "Half the pie chart is one slice. Its angle?",
      answer: "180°",
      vary: (r) => {
        const [words, a] = r.pick([
          ["A quarter of", 90],
          ["A third of", 120],
          ["Three quarters of", 270],
          ["A sixth of", 60],
          ["A tenth of", 36],
          ["An eighth of", 45],
          ["A fifth of", 72],
        ] as const);
        return { prompt: `${words} the pie chart is one slice. Its angle?`, answer: `${a}°` };
      },
    },
    {
      prompt: "A pictogram box is 6 cars. Two and a half boxes?",
      answer: "15 cars",
      vary: (r) => {
        const k = r.pick([2, 4, 6, 8, 10, 12, 20]);
        const [words, n] = r.pick([
          ["One and a half", 1.5],
          ["Two and a half", 2.5],
          ["Three and a half", 3.5],
          ["Four and a half", 4.5],
        ] as const);
        return { prompt: `A pictogram box is ${k} cars. ${words} boxes?`, answer: `${k * n} cars` };
      },
    },
    {
      prompt: "Slices are 100°, 80° and x. Find x.",
      answer: "180°",
      vary: (r) => {
        const [a, b] = [r.int(4, 16) * 10, r.int(3, 12) * 10];
        if (a + b >= 330) reject();
        return { prompt: `Slices are ${a}°, ${b}° and x. Find x.`, answer: `${360 - a - b}°` };
      },
    },
  ],
  contexts: [
    {
      problem: "A class's 36 votes: pizza 15, pasta 12, salad 9. The angles?",
      steps: [
        { step: "Degrees for one", result: "10°" },
        { step: "Times each", result: "150°, 120°, 90°" },
      ],
      answer: "150°, 120°, 90°",
    },
    {
      problem: "A budget of £720: rent is a 150° slice. How much is rent?",
      steps: [
        { step: "£ per degree", result: "£2" },
        { step: "Times 150", result: "£300" },
      ],
      answer: "£300",
    },
  ],
  exit: [
    { prompt: "Pie chart of 18 people: degrees each?", answer: "20°" },
    { prompt: "A 60° slice of a 24-person pie chart. How many people?", answer: "4" },
    { prompt: "40 pupils: 10 walk. The walkers' angle?", answer: "90°" },
  ],
};

const lineCharts: TeachPlan = {
  lesson: "y8-data/line-charts",
  preflight: [
    {
      prompt: "Can a team score 1.5 goals in a match?",
      answer: "No: goals are whole numbers",
      reteach: "Counts are whole numbers: discrete data.",
    },
    {
      prompt: "Work out $3 + 5 + 4 + 2$.",
      answer: "14",
      reteach: "Add in turn: 3 + 5 = 8, then 12, then 14.",
    },
    {
      prompt: "Work out $2 \\times 4 + 3 \\times 2$.",
      answer: "14",
      reteach: "Multiply first: 2 × 4 = 8 and 3 × 2 = 6. Then add: 14.",
    },
  ],
  problem: {
    title: "Goals per match",
    context: "The chart shows how many goals a team scored in each match.",
    picture: GOALS,
    find: "In how many matches they scored 2 or more, and the total goals.",
    steps: [
      { step: "Read each line's height", result: "0: 3, 1: 5, 2: 4, 3: 2" },
      { step: "How many matches with 2 or more? Add the heights", result: "4 + 2 = 6" },
      { step: "Total goals: value × height", result: "0 + 5 + 8 + 6 = 19" },
    ],
    answer: "6 matches; 19 goals",
  },
  nonExample: {
    text: "Heights of pupils, to the nearest mm.",
    why: "That's continuous data. Line charts suit whole-number counts.",
  },
  hinge: {
    prompt: "How many goals were scored altogether?",
    picture: GOALS,
    options: [
      { text: "14", means: "Added the heights: that's the number of matches." },
      { text: "19", correct: true, means: "Each value times its height." },
      { text: "6", means: "Added the values 0 to 3." },
    ],
  },
  faded: [
    {
      problem: "How many matches were played?",
      picture: GOALS,
      steps: [
        { step: "Heights", result: "3, 5, 4, 2" },
        { step: "Add", result: "14" },
      ],
      answer: "14",
    },
    {
      problem: "How many matches had 1 or 2 goals?",
      picture: GOALS,
      steps: [
        { step: "Heights for 1 and 2", result: "5 and 4" },
        { step: "Add", result: "9" },
      ],
      answer: "9",
    },
    {
      problem: "How many goals were scored altogether?",
      picture: GOALS,
      steps: [
        { step: "0 × 3 and 1 × 5", result: "0 and 5" },
        { step: "2 × 4 and 3 × 2", result: "8 and 6" },
        { step: "Add", result: "19" },
      ],
      answer: "19",
    },
  ],
  youDo: {
    problem: "In how many matches did they score 2 or more?",
    picture: GOALS,
    steps: [
      { step: "Read each line's height", result: "2: 4, 3: 2" },
      { step: "Add the heights", result: "6" },
    ],
    answer: "6",
  },
  change: [
    {
      prompt: "The mode: 0 goals 3, 1 goal 5, 2 goals 4.",
      answer: "1 goal",
      vary: (r) => {
        const [p, q, s] = draw(r, range(1, 9), 3, (x, y, z) => y > x && y > z);
        return { prompt: `The mode: 0 goals ${p}, 1 goal ${q}, 2 goals ${s}.`, answer: "1 goal" };
      },
    },
    {
      prompt: "The mode: 0 goals 3, 1 goal 4, 2 goals 6.",
      changed: "A taller line at 2.",
      answer: "2 goals",
      vary: (r) => {
        const [p, q, s] = draw(r, range(1, 9), 3, (x, y, z) => z > x && z > y);
        return { prompt: `The mode: 0 goals ${p}, 1 goal ${q}, 2 goals ${s}.`, answer: "2 goals" };
      },
    },
    {
      prompt: "The mode: 0 goals 6, 1 goal 4, 2 goals 3.",
      changed: "Tallest at 0.",
      answer: "0 goals",
      vary: (r) => {
        const [p, q, s] = draw(r, range(1, 9), 3, (x, y, z) => x > y && x > z);
        return { prompt: `The mode: 0 goals ${p}, 1 goal ${q}, 2 goals ${s}.`, answer: "0 goals" };
      },
    },
    {
      prompt: "The mode: 0 goals 5, 1 goal 5, 2 goals 2.",
      changed: "A tie.",
      answer: "0 and 1 goals",
      vary: (r) => {
        const [p, s] = draw(r, range(1, 9), 2, (x, y) => x > y);
        return {
          prompt: `The mode: 0 goals ${p}, 1 goal ${p}, 2 goals ${s}.`,
          answer: "0 and 1 goals",
        };
      },
    },
    {
      prompt: "Total goals: 1 goal 5 times, 2 goals 4 times.",
      changed: "A total, not a mode.",
      answer: "13",
      vary: (r) => {
        const [a, b] = [r.int(2, 9), r.int(2, 9)];
        return {
          prompt: `Total goals: 1 goal ${a} times, 2 goals ${b} times.`,
          answer: `${a + 2 * b}`,
        };
      },
    },
  ],
  unknown: [
    {
      prompt: "14 matches: 3 with 0, 5 with 1, 2 with 3. How many with 2?",
      answer: "4",
      vary: (r) => {
        const [a, b, c, d] = [r.int(1, 8), r.int(1, 8), r.int(1, 8), r.int(1, 8)];
        return {
          prompt: `${a + b + c + d} matches: ${a} with 0, ${b} with 1, ${d} with 3. How many with 2?`,
          answer: `${c}`,
        };
      },
    },
    { prompt: "How many matches had no goals?", answer: "3" },
    { prompt: "Vertical line charts suit data that is…", answer: "Whole-number counts" },
    { prompt: "The mean goals per match, to 1 d.p.?", answer: "1.4" },
  ],
  contexts: [
    {
      problem:
        "Families have 0, 1, 2 or 3 children: 4, 6, 7, 3 families. How many children in all?",
      steps: [
        { step: "Value × height", result: "0 + 6 + 14 + 9" },
        { step: "Add", result: "29" },
      ],
      answer: "29",
    },
    {
      problem: "Dice rolls: 1 came 3 times, 2 came 5, 3 came 2. How many rolls of 2 or more?",
      steps: [
        { step: "Heights for 2 and 3", result: "5 and 2" },
        { step: "Add", result: "7" },
      ],
      answer: "7",
    },
  ],
  exit: [
    { prompt: "How many matches had no goals?", answer: "3" },
    { prompt: "20 days: 0 texts on 5, 1 on 8, 2 on the rest. How many days with 2?", answer: "7" },
    {
      prompt: "Cars per household: 0 cars 2, 1 car 6, 2 cars 4. How many cars in all?",
      answer: "14",
    },
  ],
};

const scatter: TeachPlan = {
  lesson: "y8-data/scatter",
  preflight: [
    {
      prompt: "Plot (4, 5).",
      answer: "4 across, 5 up",
      reteach: "Across first: 4 along the x-axis, then 5 up.",
    },
    {
      prompt: "In a table, a pupil revised 5 hours and scored 7. Which is the x-value?",
      answer: "5",
      reteach: "The one across: usually what's chosen or measured first.",
    },
    {
      prompt: "Should the points of a scatter graph be joined?",
      answer: "No",
      reteach: "Each point is a separate person: there's nothing between them.",
    },
  ],
  problem: {
    title: "Revision and scores",
    context: "A class records each pupil's hours of revision and their test score.",
    picture: REVISION,
    find: "Whether more revision goes with higher scores.",
    steps: [
      { step: "Choose which value goes across and which up", result: "hours across, score up" },
      { step: "Plot each pair as one point", result: "seven points" },
      { step: "Don't join them: look for a pattern", result: "they rise from left to right" },
    ],
    answer: "Yes: the points rise from left to right",
  },
  nonExample: {
    text: "A line graph of one pupil's scores over a term.",
    why: "That's one thing changing over time, joined up. A scatter graph pairs two measures for many people.",
  },
  hinge: {
    prompt: "A pupil revised 7 hours and scored 8. The point is…",
    options: [
      { text: "(8, 7)", means: "Put the score across." },
      { text: "(7, 8)", correct: true, means: "Hours across, score up." },
      { text: "(15, 0)", means: "Added them." },
    ],
  },
  faded: [
    {
      problem: "2 hours, score 4. Plot it.",
      steps: [
        { step: "Across, then up", result: "2, then 4" },
        { step: "The point", result: "(2, 4)" },
      ],
      answer: "(2, 4)",
    },
    {
      problem: "Score 6, after 5 hours. Plot it.",
      steps: [
        { step: "Hours across, score up", result: "5, then 6" },
        { step: "The point", result: "(5, 6)" },
      ],
      answer: "(5, 6)",
    },
    {
      problem: "0 hours, score 2. Plot it.",
      steps: [
        { step: "Across", result: "0: on the y-axis" },
        { step: "Up", result: "2" },
        { step: "The point", result: "(0, 2)" },
      ],
      answer: "(0, 2)",
    },
  ],
  youDo: {
    problem: "Plot these pupils: 1 h scored 3; 4 h scored 5; 6 h scored 7. Is there a pattern?",
    picture: REVISION,
    steps: [
      { step: "Hours across, score up", result: "x is hours" },
      { step: "Plot each pair as one point", result: "(1, 3), (4, 5), (6, 7)" },
      { step: "Look for a pattern", result: "rising" },
    ],
    answer: "Rising: more revision, higher scores",
  },
  change: [
    {
      prompt: "7 hours, scored 8. The point?",
      answer: "(7, 8)",
      vary: (r) => {
        const [h, s] = [r.int(1, 10), r.int(1, 10)];
        return { prompt: `${h} hours, scored ${s}. The point?`, answer: pt(h, s) };
      },
    },
    {
      prompt: "Scored 8, after 7 hours.",
      changed: "Said the other way.",
      answer: "(7, 8)",
      vary: (r) => {
        const [h, s] = [r.int(1, 10), r.int(1, 10)];
        return { prompt: `Scored ${s}, after ${h} hours.`, answer: pt(h, s) };
      },
    },
    {
      prompt: "Score across, hours up: 7 hours, scored 8.",
      changed: "Axes swapped.",
      answer: "(8, 7)",
      vary: (r) => {
        const [h, s] = draw(r, range(1, 10), 2);
        return { prompt: `Score across, hours up: ${h} hours, scored ${s}.`, answer: pt(s, h) };
      },
    },
    {
      prompt: "0 hours, scored 2.",
      changed: "A zero.",
      answer: "(0, 2)",
      vary: (r) => {
        const s = r.int(0, 10);
        return { prompt: `0 hours, scored ${s}.`, answer: pt(0, s) };
      },
    },
    {
      prompt: "3.5 hours, scored 6.",
      changed: "Half an hour.",
      answer: "(3.5, 6)",
      vary: (r) => {
        const [h, s] = [r.int(0, 9) + 0.5, r.int(1, 10)];
        return { prompt: `${tn(h)} hours, scored ${s}.`, answer: pt(h, s) };
      },
    },
  ],
  unknown: [
    {
      prompt: "A point is at (6, 7). How long did they revise?",
      answer: "6 hours",
      vary: (r) => {
        const [h, s] = [r.int(1, 10), r.int(1, 10)];
        return {
          prompt: `A point is at ${pt(h, s)}. How long did they revise?`,
          answer: `${h} hours`,
        };
      },
    },
    { prompt: "Each point on a scatter graph is…", answer: "One pair of values" },
    { prompt: "Two pupils both revised 3 hours. How many points?", answer: "Two" },
    {
      prompt: "Points rise from left to right. What does it suggest?",
      answer: "More of one goes with more of the other",
    },
  ],
  contexts: [
    {
      problem: "Plot temperature (across) against ice creams sold (up): 20 °C, 40 sold. The point?",
      steps: [
        { step: "Across", result: "20" },
        { step: "Up", result: "(20, 40)" },
      ],
      answer: "(20, 40)",
    },
    {
      problem: "Height (across) and shoe size (up): 150 cm, size 5. The point?",
      steps: [
        { step: "Across", result: "150" },
        { step: "Up", result: "(150, 5)" },
      ],
      answer: "(150, 5)",
    },
  ],
  exit: [
    { prompt: "3 hours, scored 6. The point is…", answer: "(3, 6)" },
    { prompt: "A point is (4, 9). The score?", answer: "9" },
    { prompt: "Age (across) and height (up): 12 years, 150 cm. The point?", answer: "(12, 150)" },
  ],
};

const correlation: TeachPlan = {
  lesson: "y8-data/correlation",
  preflight: [
    {
      prompt: "Points go up from left to right. More x goes with…",
      answer: "more y",
      reteach: "Uphill: both grow together.",
    },
    {
      prompt: "Points go down from left to right. More x goes with…",
      answer: "less y",
      reteach: "Downhill: one grows, the other falls.",
    },
    {
      prompt: "Does sunny weather sell more ice creams?",
      answer: "Yes",
      reteach: "Hot days: people buy cold things.",
    },
  ],
  problem: {
    title: "Ice creams and sunglasses",
    context: "A shop finds that on days it sells more ice creams, it sells more sunglasses too.",
    find: "Whether ice creams cause sunglasses sales.",
    steps: [
      { step: "Look from left to right", result: "the points rise" },
      { step: "Rising: positive correlation", result: "they go together" },
      { step: "Could something else cause both?", result: "sunny weather" },
    ],
    answer: "Positive correlation, but sunny weather causes both",
  },
  nonExample: {
    text: "Points scattered everywhere, with no pattern.",
    why: "No correlation: knowing one tells you nothing about the other.",
  },
  hinge: {
    prompt: "A car's age (across) and its value (up): the points go down. This is…",
    options: [
      { text: "No correlation", means: "Thinks only rising is a pattern." },
      { text: "Negative correlation", correct: true, means: "Falling from left to right." },
      { text: "Positive correlation", means: "Read it right to left." },
    ],
  },
  faded: [
    {
      problem: "Revision (across) and scores (up) rise together. Describe it.",
      steps: [
        { step: "Direction", result: "rising" },
        { step: "So", result: "positive correlation" },
      ],
      answer: "Positive",
    },
    {
      problem: "Car age (across) and value (up) fall. Describe it.",
      steps: [
        { step: "Direction", result: "falling" },
        { step: "So", result: "negative correlation" },
      ],
      answer: "Negative",
    },
    {
      problem:
        "Shoe size and spelling scores rise together in a school. Does big feet help spelling?",
      steps: [
        { step: "Direction", result: "rising: positive" },
        { step: "Something else?", result: "older pupils have both" },
        { step: "So", result: "no cause" },
      ],
      answer: "No: age causes both",
    },
  ],
  youDo: {
    problem: "More doctors in a town go with more illness. Do doctors cause illness?",
    steps: [
      { step: "Look from left to right", result: "rising" },
      { step: "Positive correlation", result: "they go together" },
      { step: "Could something else cause both?", result: "bigger towns have more of each" },
    ],
    answer: "No: town size causes both",
  },
  change: [
    { prompt: "Height and arm length.", answer: "Positive" },
    {
      prompt: "Hours of TV and hours of sleep.",
      changed: "One rises, one falls.",
      answer: "Negative",
    },
    { prompt: "Shoe size and birthday month.", changed: "Unrelated.", answer: "None" },
    {
      prompt: "Outside temperature and heating bills.",
      changed: "Opposite way.",
      answer: "Negative",
    },
    {
      prompt: "Ice cream sales and sunburn.",
      changed: "Something behind both.",
      answer: "Positive; sunny weather causes both",
    },
  ],
  unknown: [
    { prompt: "Correlation proves one thing causes another. True?", answer: "False" },
    {
      prompt: "Give two things with negative correlation.",
      answer: "Such as speed and journey time",
    },
    { prompt: "Strong positive correlation: are the points close to a line?", answer: "Yes" },
    { prompt: "Points go up then down. Correlation?", answer: "No simple linear correlation" },
  ],
  contexts: [
    {
      problem: "Umbrella sales and rainfall rise together. Describe it, and explain.",
      steps: [
        { step: "Direction", result: "positive" },
        { step: "Explain", result: "rain makes people buy umbrellas" },
      ],
      answer: "Positive: rain causes the sales",
    },
    {
      problem: "Cinema tickets and coat sales both rise in winter. Do coats sell cinema tickets?",
      steps: [
        { step: "Direction", result: "positive" },
        { step: "Something else?", result: "cold weather" },
      ],
      answer: "No: winter weather causes both",
    },
  ],
  exit: [
    { prompt: "Points fall from left to right. The correlation?", answer: "Negative" },
    { prompt: "Arm length and height have…", answer: "Positive correlation" },
    {
      prompt: "Hot chocolate sales and gloves sold rise together. Cause?",
      answer: "Cold weather causes both",
    },
  ],
};

const missingProbability: TeachPlan = {
  lesson: "y8-data/missing-probability",
  preflight: [
    { prompt: "Work out $1 - 0.4$.", answer: "0.6", reteach: "1 is 10 tenths; take 4 tenths." },
    {
      prompt: "Solve $3x = 0.6$.",
      answer: "0.2",
      reteach: "Undo times 3 by dividing: 0.6 ÷ 3 = 0.2.",
    },
    {
      prompt: "Work out $0.2 + 0.35$.",
      answer: "0.55",
      reteach: "Line up the points: 0.20 + 0.35.",
    },
  ],
  problem: {
    title: "The spinner",
    context:
      "A spinner lands on red, blue, green or yellow. P(red) is 0.1 and P(blue) is 0.3. Yellow is twice as likely as green.",
    find: "P(green).",
    steps: [
      { step: "Let P(green) = x, so P(yellow) = 2x", result: "x and 2x" },
      { step: "Add them all, make it equal 1", result: "$0.1 + 0.3 + x + 2x = 1$" },
      { step: "Solve", result: "$3x = 0.6$, so $x = 0.2$" },
    ],
    answer: "P(green) = 0.2",
  },
  nonExample: {
    text: "P(rain) = 0.6 and P(wind) = 0.7.",
    why: "Rain and wind can both happen, so they needn't add to 1. Only outcomes that can't happen together and cover everything do.",
  },
  hinge: {
    prompt: "Green x, yellow 2x, red and blue 0.4 in all. Find x.",
    options: [
      { text: "0.6", means: "Stopped at 3x = 0.6." },
      { text: "0.3", means: "Shared 0.6 by 2." },
      { text: "0.2", correct: true, means: "$3x = 0.6$, divide by 3." },
    ],
  },
  faded: [
    {
      problem: "Red 0.2, blue 0.35, green the rest. Find P(green).",
      steps: [
        { step: "Add what you know", result: "0.55" },
        { step: "Take from 1", result: "0.45" },
      ],
      answer: "0.45",
    },
    {
      problem: "Only A, B or C. P(A) = 0.25, P(B) = 0.4. Find P(C).",
      steps: [
        { step: "Add what you know", result: "0.65" },
        { step: "Take from 1", result: "0.35" },
      ],
      answer: "0.35",
    },
    {
      problem: "P(A) = 0.4, P(B) = x, P(C) = 2x. Find x.",
      steps: [
        { step: "Add them, equal to 1", result: "$0.4 + 3x = 1$" },
        { step: "Take 0.4", result: "$3x = 0.6$" },
        { step: "Divide", result: "$x = 0.2$" },
      ],
      answer: "0.2",
    },
  ],
  youDo: {
    problem: "Red 0.15, blue 0.25, green x, yellow x. Find x.",
    steps: [
      { step: "Add the probabilities you know", result: "0.4" },
      { step: "Make it all equal 1", result: "$0.4 + 2x = 1$" },
      { step: "Solve", result: "$2x = 0.6$, so $x = 0.3$" },
    ],
    answer: "0.3",
  },
  change: [
    {
      prompt: "Red 0.5, blue 0.3, green the rest. P(green)?",
      answer: "0.2",
      vary: (r) => {
        const [a, b] = [r.int(1, 7), r.int(1, 7)];
        if (a + b >= 10) reject();
        return {
          prompt: `Red ${tn(dec(a, 1))}, blue ${tn(dec(b, 1))}, green the rest. P(green)?`,
          answer: tn(dec(10 - a - b, 1)),
        };
      },
    },
    {
      prompt: "Red 0.5, blue 0.5, green the rest?",
      changed: "Nothing left.",
      answer: "0",
      vary: (r) => {
        const a = r.int(1, 9);
        if (a === 5) reject();
        return {
          prompt: `Red ${tn(dec(a, 1))}, blue ${tn(dec(10 - a, 1))}, green the rest?`,
          answer: "0",
        };
      },
    },
    {
      prompt: "Red 0.05, blue 0.3?",
      changed: "A small first one.",
      answer: "0.65",
      vary: (r) => {
        const [a, b] = [r.pick([5, 15, 25, 35, 45]), r.int(1, 5) * 10];
        return {
          prompt: `Red ${tn(dec(a, 2))}, blue ${tn(dec(b, 2))}?`,
          answer: tn(dec(100 - a - b, 2)),
        };
      },
    },
    {
      prompt: "Red 0.25, blue 0.25, yellow 0.25, green the rest?",
      changed: "Four outcomes.",
      answer: "0.25",
      vary: (r) => {
        const [a, b, c] = [r.int(1, 4), r.int(1, 4), r.int(1, 4)];
        if (a + b + c >= 10) reject();
        return {
          prompt: `Red ${tn(dec(a, 1))}, blue ${tn(dec(b, 1))}, yellow ${tn(dec(c, 1))}, green the rest?`,
          answer: tn(dec(10 - a - b - c, 1)),
        };
      },
    },
    {
      prompt: "Red 0.4, green x, blue x?",
      changed: "Two equal unknowns.",
      answer: "0.3 each",
      vary: (r) => {
        const a = r.pick([10, 20, 30, 40, 50, 60, 70, 80]);
        return {
          prompt: `Red ${tn(dec(a, 2))}, green x, blue x?`,
          answer: `${tn((100 - a) / 200)} each`,
        };
      },
    },
  ],
  unknown: [
    {
      prompt: "P(late) = 0.15. P(not late)?",
      answer: "0.85",
      vary: (r) => {
        const p = r.int(1, 99);
        if (p % 10 === 0) reject();
        return { prompt: `P(late) = ${tn(dec(p, 2))}. P(not late)?`, answer: tn(dec(100 - p, 2)) };
      },
    },
    {
      prompt: "P(not win) = 0.7. P(win)?",
      answer: "0.3",
      vary: (r) => {
        const p = r.int(1, 9);
        return { prompt: `P(not win) = ${tn(dec(p, 1))}. P(win)?`, answer: tn(dec(10 - p, 1)) };
      },
    },
    {
      prompt: "Red is 3 times as likely as blue; only red or blue. P(red)?",
      answer: "0.75",
      vary: (r) => {
        const k = r.pick([3, 4, 9, 19, 24, 49]);
        return {
          prompt: `Red is ${k} times as likely as blue; only red or blue. P(red)?`,
          answer: tn(k / (k + 1)),
        };
      },
    },
    {
      prompt: "Can probabilities 0.5, 0.3 and 0.4 be all the outcomes?",
      answer: "No: they add to 1.2",
      vary: (r) => {
        const [a, b, c] = [r.int(1, 6), r.int(1, 6), r.int(1, 6)];
        const s = a + b + c;
        return {
          prompt: `Can probabilities ${tn(dec(a, 1))}, ${tn(dec(b, 1))} and ${tn(dec(c, 1))} be all the outcomes?`,
          answer: s === 10 ? "Yes: they add to 1" : `No: they add to ${tn(dec(s, 1))}`,
        };
      },
    },
  ],
  contexts: [
    {
      problem: "A team wins with 0.45 and draws with 0.3. P(lose)?",
      steps: [
        { step: "Add what you know", result: "0.75" },
        { step: "Take from 1", result: "0.25" },
      ],
      answer: "0.25",
    },
    {
      problem: "A bag of 40 counters: P(red) 0.25, P(green) 0.4, the rest blue. How many blue?",
      steps: [
        { step: "P(blue)", result: "0.35" },
        { step: "Of 40", result: "14" },
      ],
      answer: "14",
    },
  ],
  exit: [
    { prompt: "Only A, B or C. P(A) = 0.25, P(B) = 0.4. P(C)?", answer: "0.35" },
    { prompt: "P(A) = 0.4, P(B) = x, P(C) = 2x. Find x.", answer: "0.2" },
    { prompt: "A train is on time with 0.8 and early with 0.05. P(late)?", answer: "0.15" },
  ],
};

export const y8DataPlans: TeachPlan[] = [
  barCharts,
  pieCharts,
  lineCharts,
  scatter,
  correlation,
  missingProbability,
];
