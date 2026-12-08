// Teacher plans for GCSE Foundation, Representing data: pie charts, discrete charts, time series,
// grouped tables, frequency polygons, histograms with equal classes and sampling. Each opens with
// the pupil lesson's real-world problem.
import type { TeachPlan } from "./teach-plan.ts";
import { tn, fr, reject, pt } from "./vary.ts";
import type { Picture } from "./types.ts";

const GOALS: Picture = {
  kind: "bar-chart",
  lines: true,
  bars: [
    { label: "0", value: 4 },
    { label: "1", value: 7 },
    { label: "2", value: 5 },
    { label: "3", value: 3 },
    { label: "4", value: 1 },
  ],
  max: 8,
  step: 1,
  axis: "Matches",
};

const categorical: TeachPlan = {
  lesson: "gf-data/categorical",
  preflight: [
    { prompt: "Work out $360 \\div 60$.", answer: "6", reteach: "How many 60s make 360? Six." },
    {
      prompt: "Work out $24 \\times 6$.",
      answer: "144",
      reteach: "$20 \\times 6 = 120$, $4 \\times 6 = 24$.",
    },
    { prompt: "A full turn is…", answer: "360°", reteach: "Once all the way round: 360°." },
  ],
  problem: {
    title: "The survey",
    context: "60 pupils choose their favourite sport. 24 choose football.",
    find: "The size of football's slice of a pie chart.",
    steps: [
      { step: "Angle per item: 360° ÷ the total", result: "$360 \\div 60 = 6°$" },
      { step: "Its count × that", result: "$24 \\times 6 = 144°$" },
    ],
    answer: "144°",
  },
  nonExample: {
    text: "Pupils' heights in cm.",
    why: "Numbers on a scale, not categories: a pie chart doesn't suit them.",
  },
  hinge: {
    prompt: "30 people; 5 chose red. Red's angle is…",
    options: [
      { text: "5°", means: "Drew the count, not the angle." },
      { text: "60°", correct: true, means: "12° each × 5." },
      { text: "72°", means: "Used $360 \\div 5$." },
    ],
  },
  faded: [
    {
      problem: "36 people. The angle per person?",
      steps: [
        { step: "Divide", result: "$360 \\div 36$" },
        { step: "So", result: "10°" },
      ],
      answer: "10°",
    },
    {
      problem: "Total 20; 5 chose A. A's angle?",
      steps: [
        { step: "Per item", result: "18°" },
        { step: "× 5", result: "90°" },
      ],
      answer: "90°",
    },
    {
      problem: "30 people; red is 120°. How many chose red?",
      steps: [
        { step: "Per person", result: "12°" },
        { step: "Angle ÷ per person", result: "$120 \\div 12$" },
        { step: "So", result: "10" },
      ],
      answer: "10",
    },
  ],
  youDo: {
    problem: "90 shoppers pay by card (54), cash (27) or phone (9). The card angle?",
    steps: [
      { step: "Angle per item: 360° ÷ the total", result: "4°" },
      { step: "Its count × that", result: "$54 \\times 4 = 216°$" },
      { step: "Check: all angles", result: "216 + 108 + 36 = 360 ✓" },
    ],
    answer: "216°",
  },
  change: [
    {
      prompt: "30 people; 5 chose red. Angle?",
      answer: "60°",
      vary: (r) => {
        const n = r.pick([18, 20, 24, 30, 36, 40, 45, 60, 72, 90, 120]);
        const k = r.int(1, n - 1);
        if ((360 * k) % n) reject();
        return { prompt: `${n} people; ${k} chose red. Angle?`, answer: `${(360 * k) / n}°` };
      },
    },
    {
      prompt: "10 chose red?",
      changed: "More red.",
      answer: "120°",
      vary: (r) => {
        const n = r.pick([18, 20, 24, 30, 36, 40, 45, 60, 72, 90, 120]);
        const k = r.int(1, n - 1);
        if ((360 * k) % n) reject();
        return { prompt: `${n} people; ${k} chose red. Angle?`, answer: `${(360 * k) / n}°` };
      },
    },
    {
      prompt: "60 people; 10 red?",
      changed: "More people.",
      answer: "60°",
      vary: (r) => {
        const n = r.pick([18, 20, 24, 30, 36, 40, 45, 60, 72, 90, 120]);
        const k = r.int(1, n - 1);
        if ((360 * k) % n) reject();
        return { prompt: `${n} people; ${k} chose red. Angle?`, answer: `${(360 * k) / n}°` };
      },
    },
    {
      prompt: "30 people; red 120°. How many?",
      changed: "Backwards.",
      answer: "10",
      vary: (r) => {
        const n = r.pick([18, 20, 24, 30, 36, 40, 45, 60, 72, 90, 120]);
        const k = r.int(1, n - 1);
        if ((360 * k) % n) reject();
        return { prompt: `${n} people; red ${(360 * k) / n}°. How many?`, answer: `${k}` };
      },
    },
    {
      prompt: "30 people; red 90°. How many?",
      changed: "90°.",
      answer: "7.5: not possible",
      vary: (r) => {
        const [n, t] = [r.pick([18, 20, 30, 36, 40, 45, 60]), r.pick([30, 45, 60, 90, 120, 150])];
        if (Number.isInteger((t * n) / 360)) reject();
        return {
          prompt: `${n} people; red ${t}°. How many?`,
          answer: `${tn((t * n) / 360)}: not possible`,
        };
      },
    },
  ],
  unknown: [
    { prompt: "Categorical data is…", answer: "Names or types" },
    {
      prompt: "A slice is 90°. What fraction of the people?",
      answer: "$\\frac14$",
      vary: (r) => {
        const t = r.pick([30, 36, 40, 45, 60, 72, 90, 120, 135, 150, 180, 240, 270]);
        return {
          prompt: `A slice is ${t}°. What fraction of the people?`,
          answer: `$${fr(t, 360)}$`,
        };
      },
    },
    {
      prompt: "Two pie charts, same angle: same number of people?",
      answer: "Not unless the totals match",
    },
    {
      prompt: "Angle per person 8°. How many people?",
      answer: "45",
      vary: (r) => {
        const a = r.pick([2, 3, 4, 5, 6, 8, 9, 10, 12, 15, 18, 20, 24, 30]);
        return { prompt: `Angle per person ${a}°. How many people?`, answer: `${360 / a}` };
      },
    },
  ],
  contexts: [
    {
      problem: "A class of 24 voted: 8 for a trip to the zoo. The zoo angle?",
      steps: [
        { step: "Per pupil", result: "15°" },
        { step: "× 8", result: "120°" },
      ],
      answer: "120°",
    },
    {
      problem: "A pie chart of 120 cars: blue is 60°. How many blue cars?",
      steps: [
        { step: "Per car", result: "3°" },
        { step: "÷", result: "20" },
      ],
      answer: "20",
    },
  ],
  exit: [
    { prompt: "36 people: angle per person?", answer: "10°" },
    { prompt: "Total 20; 5 chose A. Angle?", answer: "90°" },
    { prompt: "180 votes; a party's slice is 100°. How many votes?", answer: "50" },
  ],
};

const discrete: TeachPlan = {
  lesson: "gf-data/discrete",
  preflight: [
    {
      prompt: "Work out $4 + 7 + 5 + 3 + 1$.",
      answer: "20",
      reteach: "Add in order: 11, 16, 19, 20.",
    },
    {
      prompt: "Work out $2 \\times 5$.",
      answer: "10",
      reteach: "Two fives make ten: count 5, 10.",
    },
    {
      prompt: "On a bar chart, what does a bar's height show?",
      answer: "The frequency",
      reteach: "How many times that value came up.",
    },
  ],
  problem: {
    title: "Goals per match",
    context: "A bar chart shows a team's goals in each of 20 matches.",
    find: "How many goals they scored in all.",
    picture: GOALS,
    steps: [
      { step: "Read each frequency", result: "4, 7, 5, 3, 1" },
      { step: "Value × frequency", result: "0, 7, 10, 9, 4" },
      { step: "Add them up", result: "30" },
    ],
    answer: "30 goals",
  },
  nonExample: {
    text: "Times to run 100 m.",
    why: "Continuous: any value on a scale. Group it; don't use single bars.",
  },
  hinge: {
    prompt: "Same chart. The total goals is…",
    picture: GOALS,
    options: [
      { text: "20", means: "That's the number of matches." },
      { text: "30", correct: true, means: "Value × frequency, added." },
      { text: "10", means: "Added the values 0 to 4." },
    ],
  },
  faded: [
    {
      problem: "Values 1, 2, 3 with frequencies 2, 3, 1. The total?",
      steps: [
        { step: "Value × frequency", result: "2, 6, 3" },
        { step: "Add", result: "11" },
      ],
      answer: "11",
    },
    {
      problem: "The goals chart: the mode?",
      picture: GOALS,
      steps: [
        { step: "Tallest bar", result: "frequency 7" },
        { step: "Its value", result: "1 goal" },
      ],
      answer: "1",
    },
    {
      problem: "The goals chart: matches with 3 or more goals?",
      picture: GOALS,
      steps: [
        { step: "3 goals", result: "3 matches" },
        { step: "4 goals", result: "1 match" },
        { step: "Add", result: "4" },
      ],
      answer: "4",
    },
  ],
  youDo: {
    problem: "Children per family: 0 (5 families), 1 (8), 2 (6), 3 (1). Total children?",
    steps: [
      { step: "Read each frequency", result: "5, 8, 6, 1" },
      { step: "Value × frequency", result: "0, 8, 12, 3" },
      { step: "Add them up", result: "23" },
    ],
    answer: "23",
  },
  change: [
    { prompt: "Goals chart: how many matches?", answer: "20" },
    { prompt: "Total goals?", changed: "× value.", answer: "30" },
    { prompt: "The mode?", changed: "Tallest.", answer: "1" },
    { prompt: "Matches with no goals?", changed: "Zero.", answer: "4" },
    { prompt: "Matches with 2 or fewer?", changed: "A range.", answer: "16" },
  ],
  unknown: [
    { prompt: "Discrete: shoe size or height?", answer: "Shoe size" },
    { prompt: "A bar for 2 goals has height 5. It means…", answer: "5 matches with 2 goals" },
    {
      prompt: "Total 30 goals in 20 matches. The mean?",
      answer: "1.5",
      vary: (r) => {
        const [m, g] = [r.pick([10, 16, 20, 25, 40, 50]), r.int(10, 80)];
        if (!Number.isInteger((g / m) * 100)) reject();
        return { prompt: `Total ${g} goals in ${m} matches. The mean?`, answer: tn(g / m) };
      },
    },
    { prompt: "Why multiply value × frequency?", answer: "To count every goal" },
  ],
  contexts: [
    {
      problem: "Pets: 0 (3 pupils), 1 (10), 2 (5), 3 (2). Total pets?",
      steps: [
        { step: "× value", result: "0, 10, 10, 6" },
        { step: "Add", result: "26" },
      ],
      answer: "26",
    },
    {
      problem: "Dice rolls: 6 came up 9 times out of 50. Total from the sixes?",
      steps: [
        { step: "× value", result: "$6 \\times 9$" },
        { step: "So", result: "54" },
      ],
      answer: "54",
    },
  ],
  exit: [
    { prompt: "Values 1, 2, 3 with frequencies 2, 3, 1. Total?", answer: "11" },
    { prompt: "Discrete: shoe size or height?", answer: "Shoe size" },
    { prompt: "Books read: 1 (4 pupils), 2 (5), 3 (1). Total books?", answer: "17" },
  ],
};

const timeSeries: TeachPlan = {
  lesson: "gf-data/time-series",
  preflight: [
    {
      prompt: "Q3 is…",
      answer: "July to September",
      reteach: "Quarters split the year into 3-month blocks: Q3 is the third.",
    },
    {
      prompt: "Ice cream sales are highest in…",
      answer: "Summer",
      reteach: "Hot weather, more ice creams.",
    },
    {
      prompt: "Which is later: Q4 of year 1 or Q1 of year 2?",
      answer: "Q1 of year 2",
      reteach: "Year 2 starts after year 1 ends.",
    },
  ],
  problem: {
    title: "Ice cream sales",
    context:
      "A café records ice cream sales every three months for two years. Year 1: 20, 35, 45, 25. Year 2: 25, 40, 50, 30.",
    find: "What sales do over time.",
    steps: [
      { step: "Read across time", result: "up and down each year" },
      { step: "Season: same quarter each year", result: "highest in Q3, lowest in Q1" },
      { step: "Trend: the general direction", result: "each quarter beats last year: rising" },
    ],
    answer: "Rising trend; peak in Q3",
  },
  nonExample: {
    text: "Pupils' favourite colours.",
    why: "No time order: a bar chart, not a time series.",
  },
  hinge: {
    prompt: "Sales go 25, 40, 50, 30 in year 2, up from last year. The trend is…",
    options: [
      { text: "None: up then down", means: "That's the season, not the trend." },
      { text: "Rising", correct: true, means: "Each quarter beats last year's." },
      { text: "Falling: Q4 drops", means: "Read one quarter only." },
    ],
  },
  faded: [
    {
      problem: "Sales: 50, 48, 45, 41, 38 over five years. The trend?",
      steps: [
        { step: "Direction", result: "down each year" },
        { step: "So", result: "falling" },
      ],
      answer: "Falling",
    },
    {
      problem: "Q1 sales: 20 in year 1, 25 in year 2. Compare.",
      steps: [
        { step: "Same quarter", result: "fair comparison" },
        { step: "So", result: "up by 5" },
      ],
      answer: "Up 5",
    },
    {
      problem: "Rain each quarter: 80, 50, 40, 90; then 82, 52, 41, 93. Describe it.",
      steps: [
        { step: "Season", result: "wettest Q4, driest Q3" },
        { step: "Same quarters", result: "each slightly up" },
        { step: "Trend", result: "rising slightly" },
      ],
      answer: "Wettest in Q4; rising slightly",
    },
  ],
  youDo: {
    problem:
      "Heating bills each quarter: 300, 150, 80, 250; then 280, 140, 75, 230. Describe them.",
    steps: [
      { step: "Read the values across time", result: "high in winter, low in summer" },
      { step: "Season: same quarter each year", result: "highest Q1, lowest Q3" },
      { step: "Trend: the general direction", result: "every quarter lower: falling" },
    ],
    answer: "Falling trend; highest in Q1",
  },
  change: [
    { prompt: "Each year's Q3 higher than the last: trend?", answer: "Rising" },
    { prompt: "Each lower?", changed: "Lower.", answer: "Falling" },
    { prompt: "About the same?", changed: "Same.", answer: "No trend" },
    { prompt: "Highest every Q3?", changed: "Pattern.", answer: "Seasonal peak in Q3" },
    { prompt: "One odd spike?", changed: "A spike.", answer: "An outlier, not the trend" },
  ],
  unknown: [
    { prompt: "A time series shows data…", answer: "Over time" },
    { prompt: "A trend is…", answer: "The general direction" },
    { prompt: "To see a trend, compare…", answer: "The same quarter, different years" },
    { prompt: "Why not compare Q3 with Q4?", answer: "Different seasons" },
  ],
  contexts: [
    {
      problem: "A town's population each year: 10 200, 10 450, 10 700. The trend?",
      steps: [
        { step: "Direction", result: "up 250 a year" },
        { step: "So", result: "rising" },
      ],
      answer: "Rising",
    },
    {
      problem: "A shop sells most coats in Q4 each year. What's that?",
      steps: [
        { step: "Repeats each year", result: "a pattern" },
        { step: "So", result: "seasonal" },
      ],
      answer: "A seasonal pattern",
    },
  ],
  exit: [
    { prompt: "A time series shows data…", answer: "Over time" },
    { prompt: "To see a trend, compare…", answer: "The same quarter, different years" },
    {
      prompt: "Umbrella sales: highest in Q4 every year, each year higher. Describe.",
      answer: "Rising trend; Q4 peak",
    },
  ],
};

const grouped: TeachPlan = {
  lesson: "gf-data/grouped",
  preflight: [
    {
      prompt: "Is 150 in $150 \\le h < 160$?",
      answer: "Yes",
      reteach: "≤ at the start: 150 is included.",
    },
    {
      prompt: "Is 160 in $150 \\le h < 160$?",
      answer: "No",
      reteach: "< at the end: 160 goes in the next class.",
    },
    { prompt: "Work out $12 + 5$.", answer: "17", reteach: "12 + 5: count on five." },
  ],
  problem: {
    title: "Pupil heights",
    context:
      "30 pupils' heights: $140 \\le h < 150$: 4; $150 \\le h < 160$: 9; $160 \\le h < 170$: 12; $170 \\le h < 180$: 5.",
    find: "How many are from 150 cm up to 170 cm.",
    steps: [
      { step: "Each value in exactly one class", result: "≤ start, < end" },
      { step: "The classes you need", result: "150–160 and 160–170" },
      { step: "Add their frequencies", result: "$9 + 12 = 21$" },
    ],
    answer: "21",
  },
  nonExample: {
    text: "Number of siblings: 0, 1, 2, 3.",
    why: "Few values: list each one. No need to group.",
  },
  hinge: {
    prompt: "The modal class of the heights is…",
    options: [
      { text: "12", means: "That's its frequency." },
      { text: "$160 \\le h < 170$", correct: true, means: "The class with frequency 12." },
      { text: "165", means: "That's its midpoint." },
    ],
  },
  faded: [
    {
      problem: "Which class holds 169.5?",
      steps: [
        { step: "Under 170", result: "yes" },
        { step: "So", result: "$160 \\le h < 170$" },
      ],
      answer: "$160 \\le h < 170$",
    },
    {
      problem: "Pupils 170 cm or taller?",
      steps: [
        { step: "Class", result: "$170 \\le h < 180$" },
        { step: "Frequency", result: "5" },
      ],
      answer: "5",
    },
    {
      problem: "Pupils at least 160 cm?",
      steps: [
        { step: "Classes", result: "160–170, 170–180" },
        { step: "Frequencies", result: "12, 5" },
        { step: "Add", result: "17" },
      ],
      answer: "17",
    },
  ],
  youDo: {
    problem:
      "Journey times: $0 \\le t < 10$: 6; $10 \\le t < 20$: 11; $20 \\le t < 30$: 8. How many took 10 minutes or more?",
    steps: [
      { step: "Each value in exactly one class", result: "10 is in 10–20" },
      { step: "The classes you need", result: "10–20, 20–30" },
      { step: "Add their frequencies", result: "19" },
    ],
    answer: "19",
  },
  change: [
    { prompt: "Heights: the modal class?", answer: "$160 \\le h < 170$" },
    { prompt: "Pupils under 150 cm?", changed: "Shortest.", answer: "4" },
    { prompt: "Pupils 160 cm or more?", changed: "Tallest two.", answer: "17" },
    { prompt: "Pupils in all?", changed: "Everyone.", answer: "30" },
    { prompt: "Pupils under 160 cm?", changed: "Bottom two.", answer: "13" },
  ],
  unknown: [
    { prompt: "Where does exactly 160 cm go?", answer: "$160 \\le h < 170$" },
    { prompt: "Can you find the tallest pupil's exact height?", answer: "No: the data is grouped" },
    { prompt: "Modal class means…", answer: "The class with the highest frequency" },
    { prompt: "Why ≤ then <?", answer: "So each value fits one class" },
  ],
  contexts: [
    {
      problem:
        "Weights: $0 \\le w < 2$: 7; $2 \\le w < 4$: 13; $4 \\le w < 6$: 5. The modal class?",
      steps: [
        { step: "Highest frequency", result: "13" },
        { step: "Its class", result: "$2 \\le w < 4$" },
      ],
      answer: "$2 \\le w < 4$",
    },
    {
      problem: "Same weights: parcels under 4 kg?",
      steps: [
        { step: "Classes", result: "0–2, 2–4" },
        { step: "Add", result: "20" },
      ],
      answer: "20",
    },
  ],
  exit: [
    { prompt: "Which class holds 169.5?", answer: "$160 \\le h < 170$" },
    { prompt: "Modal class means…", answer: "The class with the highest frequency" },
    { prompt: "Ages: 10–20: 8, 20–30: 15, 30–40: 7. How many 20 or over?", answer: "22" },
  ],
};

const frequencyPolygons: TeachPlan = {
  lesson: "gf-data/frequency-polygons",
  preflight: [
    {
      prompt: "The midpoint of 150 and 160?",
      answer: "155",
      reteach: "Add them and halve: $310 \\div 2$.",
    },
    { prompt: "The midpoint of 0 and 10?", answer: "5", reteach: "Halfway along: $10 \\div 2$." },
    {
      prompt: "Which is first in $(155, 9)$?",
      answer: "155: across",
      reteach: "Along the corridor, then up the stairs.",
    },
  ],
  problem: {
    title: "Two classes",
    context: "Two classes' test marks are drawn as frequency polygons on one grid.",
    find: "How to compare the classes.",
    steps: [
      { step: "Find each class midpoint", result: "5, 15, 25, …" },
      { step: "Plot (midpoint, frequency); join with lines", result: "two polygons" },
      { step: "Compare", result: "the peaks (average) and the spread" },
    ],
    answer: "Compare where they peak and how spread out they are",
  },
  nonExample: {
    text: "Favourite fruits.",
    why: "Categories have no midpoints: use a bar chart.",
  },
  hinge: {
    prompt: "Points (145, 4), (155, 9), (165, 12), (175, 5). After joining them, you…",
    options: [
      { text: "Join (175, 5) back to (145, 4)", means: "It's not a closed shape." },
      { text: "Stop: leave it open", correct: true, means: "A polygon of points, not a shape." },
      { text: "Draw bars too", means: "That's a histogram." },
    ],
  },
  faded: [
    {
      problem: "The midpoint of $30 \\le x < 40$.",
      steps: [
        { step: "Add and halve", result: "$70 \\div 2$" },
        { step: "So", result: "35" },
      ],
      answer: "35",
    },
    {
      problem: "$20 \\le t < 30$, frequency 7. The point?",
      steps: [
        { step: "Midpoint", result: "25" },
        { step: "Point", result: "(25, 7)" },
      ],
      answer: "(25, 7)",
    },
    {
      problem: "Heights: 140–150: 4; 150–160: 9; 160–170: 12; 170–180: 5. List the points.",
      steps: [
        { step: "Midpoints", result: "145, 155, 165, 175" },
        { step: "With frequencies", result: "(145, 4), (155, 9)" },
        { step: "And", result: "(165, 12), (175, 5)" },
      ],
      answer: "(145, 4), (155, 9), (165, 12), (175, 5)",
    },
  ],
  youDo: {
    problem: "Times: 0–10: 3; 10–20: 8; 20–30: 6. List the points to plot.",
    steps: [
      { step: "Find each class midpoint", result: "5, 15, 25" },
      { step: "Plot (midpoint, frequency)", result: "(5, 3), (15, 8), (25, 6)" },
      { step: "Join with straight lines", result: "leave it open" },
    ],
    answer: "(5, 3), (15, 8), (25, 6)",
  },
  change: [
    {
      prompt: "$20 \\le t < 30$, frequency 7?",
      answer: "(25, 7)",
      vary: (r) => {
        const [a, f] = [10 * r.int(0, 8), r.int(1, 15)];
        return { prompt: `$${a} \\le t < ${a + 10}$, frequency ${f}?`, answer: pt(a + 5, f) };
      },
    },
    {
      prompt: "$30 \\le t < 40$, frequency 7?",
      changed: "Next class.",
      answer: "(35, 7)",
      vary: (r) => {
        const [a, f] = [10 * r.int(0, 8), r.int(1, 15)];
        return { prompt: `$${a} \\le t < ${a + 10}$, frequency ${f}?`, answer: pt(a + 5, f) };
      },
    },
    {
      prompt: "$30 \\le t < 40$, frequency 2?",
      changed: "Frequency.",
      answer: "(35, 2)",
      vary: (r) => {
        const [a, f] = [10 * r.int(0, 8), r.int(1, 15)];
        return { prompt: `$${a} \\le t < ${a + 10}$, frequency ${f}?`, answer: pt(a + 5, f) };
      },
    },
    {
      prompt: "$30 \\le t < 50$, frequency 2?",
      changed: "Wider class.",
      answer: "(40, 2)",
      vary: (r) => {
        const [a, f] = [10 * r.int(0, 8), r.int(1, 15)];
        return { prompt: `$${a} \\le t < ${a + 20}$, frequency ${f}?`, answer: pt(a + 10, f) };
      },
    },
    {
      prompt: "$0 \\le t < 5$, frequency 9?",
      changed: "Narrow.",
      answer: "(2.5, 9)",
      vary: (r) => {
        const [a, f] = [5 * r.int(0, 8), r.int(1, 15)];
        return { prompt: `$${a} \\le t < ${a + 5}$, frequency ${f}?`, answer: pt(a + 2.5, f) };
      },
    },
  ],
  unknown: [
    { prompt: "Points are joined with…", answer: "Straight lines" },
    { prompt: "Polygon A peaks further right. A's values are…", answer: "Higher" },
    { prompt: "A flatter, wider polygon means…", answer: "More spread out" },
    { prompt: "Why use midpoints?", answer: "Each class's middle stands for it" },
  ],
  contexts: [
    {
      problem: "Class A peaks at 65 marks, class B at 45. Which did better?",
      steps: [
        { step: "Peaks", result: "A's is higher" },
        { step: "So", result: "A, on average" },
      ],
      answer: "Class A",
    },
    {
      problem: "Two cafés' wait times: X narrow, Y wide. Which is more consistent?",
      steps: [
        { step: "Narrow", result: "less spread" },
        { step: "So", result: "X" },
      ],
      answer: "Café X",
    },
  ],
  exit: [
    { prompt: "Midpoint of $30 \\le x < 40$", answer: "35" },
    { prompt: "Points are joined with…", answer: "Straight lines" },
    {
      prompt: "Boys' polygon peaks at 155 cm, girls' at 160 cm. Who is taller on average?",
      answer: "The girls",
    },
  ],
};

const histograms: TeachPlan = {
  lesson: "gf-data/histograms",
  preflight: [
    {
      prompt: "A bar chart for categories has…",
      answer: "Gaps between bars",
      reteach: "Separate categories, separate bars.",
    },
    {
      prompt: "The width of $150 \\le h < 160$?",
      answer: "10",
      reteach: "Take the start from the end: $160 - 150$.",
    },
    {
      prompt: "Is height discrete or continuous?",
      answer: "Continuous",
      reteach: "It can take any value on a scale.",
    },
  ],
  problem: {
    title: "The heights again",
    context:
      "The pupils' heights (4, 9, 12, 5 in classes 140–150, 150–160, 160–170, 170–180) go on a histogram.",
    find: "What it must have.",
    steps: [
      { step: "Continuous classes along the bottom", result: "height, 140 to 180" },
      { step: "Frequency up the side", result: "bars 4, 9, 12, 5 high" },
      { step: "Bars touch", result: "no gaps" },
    ],
    answer: "Touching bars, height scale across, frequency up",
  },
  nonExample: {
    text: "Favourite pets.",
    why: "Categories: a bar chart with gaps, not a histogram.",
  },
  hinge: {
    prompt: "The tallest bar, 160–170, is 12 high. It means…",
    options: [
      { text: "160 pupils are 160–170 cm", means: "Read the class as the count." },
      { text: "12 pupils are 160–170 cm", correct: true, means: "Height is frequency." },
      { text: "12 cm is the most common", means: "Mixed up the axes." },
    ],
  },
  faded: [
    {
      problem: "Pupils 140–150 cm?",
      steps: [
        { step: "Bar", result: "140–150" },
        { step: "Height", result: "4" },
      ],
      answer: "4",
    },
    {
      problem: "Pupils under 160 cm?",
      steps: [
        { step: "Bars", result: "4 and 9" },
        { step: "Add", result: "13" },
      ],
      answer: "13",
    },
    {
      problem: "Pupils 150 cm or more?",
      steps: [
        { step: "Bars", result: "9, 12, 5" },
        { step: "Add", result: "26" },
        { step: "Check", result: "$30 - 4 = 26$ ✓" },
      ],
      answer: "26",
    },
  ],
  youDo: {
    problem: "Run times: 10–12 s: 3; 12–14 s: 7; 14–16 s: 4. What goes on the histogram?",
    steps: [
      { step: "Continuous classes along the bottom", result: "time, 10 to 16 s" },
      { step: "Frequency up the side", result: "bars 3, 7, 4 high" },
      { step: "Bars touch", result: "no gaps" },
    ],
    answer: "Touching bars, 3, 7 and 4 high",
  },
  change: [
    { prompt: "Pupils 160–170 cm?", answer: "12" },
    { prompt: "Pupils 140–150 cm?", changed: "Shortest.", answer: "4" },
    { prompt: "Pupils under 160 cm?", changed: "Two bars.", answer: "13" },
    { prompt: "Pupils 150 cm or more?", changed: "Three bars.", answer: "26" },
    { prompt: "Pupils 170–180 cm?", changed: "Tallest.", answer: "5" },
  ],
  unknown: [
    { prompt: "Histograms show…", answer: "Continuous grouped data" },
    { prompt: "Equal classes: bar height shows…", answer: "Frequency" },
    { prompt: "Why no gaps?", answer: "The data is continuous" },
    { prompt: "From the histogram: pupils 170–180?", answer: "5" },
  ],
  contexts: [
    {
      problem: "A histogram of baby weights: 3–3.5 kg is 14 high. Meaning?",
      steps: [
        { step: "Height", result: "frequency" },
        { step: "So", result: "14 babies" },
      ],
      answer: "14 babies weighed 3–3.5 kg",
    },
    {
      problem: "Should shoe sizes go on a histogram?",
      steps: [
        { step: "Shoe sizes", result: "discrete" },
        { step: "So", result: "a bar chart" },
      ],
      answer: "No: use a bar chart",
    },
  ],
  exit: [
    { prompt: "Histograms show…", answer: "Continuous grouped data" },
    { prompt: "Equal classes: bar height shows…", answer: "Frequency" },
    { prompt: "Journey times: bars 6, 11, 8 high. How many journeys?", answer: "25" },
  ],
};

const sampling: TeachPlan = {
  lesson: "gf-data/sampling",
  preflight: [
    {
      prompt: "The population is…",
      answer: "Everyone you want to know about",
      reteach: "The whole group the question is about.",
    },
    {
      prompt: "$\\frac{30}{50}$ in simplest form?",
      answer: "$\\frac35$",
      reteach: "Divide top and bottom by 10.",
    },
    {
      prompt: "$\\frac35$ of 1200?",
      answer: "720",
      reteach: "Divide by 5 to get 240, then times by 3.",
    },
  ],
  problem: {
    title: "The dinner survey",
    context:
      "A school wants to know if pupils like the dinners. The head asks 20 pupils in the dinner queue.",
    find: "Whether that's fair.",
    steps: [
      { step: "Is it random and big enough?", result: "no: only dinner eaters; only 20" },
      { step: "Who's missed?", result: "pupils with packed lunches" },
      { step: "Fairer", result: "a random sample of, say, 50" },
    ],
    answer: "No: biased towards pupils who like dinners",
  },
  nonExample: {
    text: "Asking every pupil in the school.",
    why: "That's a census, not a sample: no estimate needed.",
  },
  hinge: {
    prompt: "15 of 60 sampled own a dog; 900 pupils. Estimate the dog owners.",
    options: [
      { text: "15", means: "Didn't scale to the population." },
      { text: "225", correct: true, means: "$\\frac14$ of 900." },
      { text: "60", means: "Used the sample size." },
    ],
  },
  faded: [
    {
      problem: "8 of 20 say yes; population 500. Estimate yes.",
      steps: [
        { step: "Fraction", result: "$\\frac25$" },
        { step: "× 500", result: "200" },
      ],
      answer: "200",
    },
    {
      problem: "30 of 50 like dinners; 1200 pupils. Estimate.",
      steps: [
        { step: "Fraction", result: "$\\frac35$" },
        { step: "× 1200", result: "720" },
      ],
      answer: "720",
    },
    {
      problem: "Is asking a football club's members a fair sample of the town's sport?",
      steps: [
        { step: "Random?", result: "no" },
        { step: "Who's in it?", result: "football fans" },
        { step: "So", result: "biased" },
      ],
      answer: "No: biased",
    },
  ],
  youDo: {
    problem:
      "A random sample: 12 of 80 bulbs fail. 2000 bulbs in the batch. Estimate the failures.",
    steps: [
      { step: "Is it random and big enough?", result: "yes" },
      { step: "Find the fraction in the sample", result: "$\\frac{12}{80} = \\frac{3}{20}$" },
      { step: "Multiply by the population", result: "300" },
    ],
    answer: "300",
  },
  change: [
    {
      prompt: "15 of 60 own a dog; 900 pupils?",
      answer: "225",
      vary: (r) => {
        const [n, k, N] = [r.pick([20, 25, 40, 50, 60, 80, 100]), r.int(1, 30), 100 * r.int(3, 15)];
        if (k >= n || (k * N) % n) reject();
        return { prompt: `${k} of ${n} own a dog; ${tn(N)} pupils?`, answer: tn((k * N) / n) };
      },
    },
    {
      prompt: "1200 pupils?",
      changed: "Bigger school.",
      answer: "300",
      vary: (r) => {
        const [n, k, N] = [r.pick([20, 25, 40, 50, 60, 80, 100]), r.int(1, 30), 100 * r.int(3, 15)];
        if (k >= n || (k * N) % n) reject();
        return { prompt: `${k} of ${n} own a dog; ${tn(N)} pupils?`, answer: tn((k * N) / n) };
      },
    },
    {
      prompt: "30 of 60; 900 pupils?",
      changed: "More dogs.",
      answer: "450",
      vary: (r) => {
        const [n, k, N] = [r.pick([20, 25, 40, 50, 60, 80, 100]), r.int(1, 30), 100 * r.int(3, 15)];
        if (k >= n || (k * N) % n) reject();
        return { prompt: `${k} of ${n} own a dog; ${tn(N)} pupils?`, answer: tn((k * N) / n) };
      },
    },
    {
      prompt: "15 of 50; 900 pupils?",
      changed: "Smaller sample.",
      answer: "270",
      vary: (r) => {
        const [n, k, N] = [r.pick([20, 25, 40, 50, 60, 80, 100]), r.int(1, 30), 100 * r.int(3, 15)];
        if (k >= n || (k * N) % n) reject();
        return { prompt: `${k} of ${n} own a dog; ${tn(N)} pupils?`, answer: tn((k * N) / n) };
      },
    },
    {
      prompt: "0 of 60; 900 pupils?",
      changed: "None.",
      answer: "0",
      vary: (r) => {
        const [n, N] = [r.pick([20, 25, 40, 50, 60, 80, 100]), 100 * r.int(3, 15)];
        return { prompt: `0 of ${n} own a dog; ${tn(N)} pupils?`, answer: "0" };
      },
    },
  ],
  unknown: [
    { prompt: "A random sample means…", answer: "Everyone has an equal chance" },
    { prompt: "Bigger samples are…", answer: "More reliable" },
    {
      prompt: "□ of 40 say yes; estimate 300 of 1000. Find □.",
      answer: "12",
      vary: (r) => {
        const [n, k, N] = [
          r.pick([20, 25, 40, 50, 60, 80, 100]),
          r.int(1, 30),
          r.pick([500, 1000, 1200, 2000]),
        ];
        if (k >= n || (k * N) % n) reject();
        return {
          prompt: `□ of ${n} say yes; estimate ${tn((k * N) / n)} of ${tn(N)}. Find □.`,
          answer: `${k}`,
        };
      },
    },
    { prompt: "How to pick 50 pupils at random?", answer: "Numbered names, random numbers" },
  ],
  contexts: [
    {
      problem: "A town of 8000. 40 of 200 surveyed cycle to work. Estimate cyclists.",
      steps: [
        { step: "Fraction", result: "$\\frac15$" },
        { step: "× 8000", result: "1600" },
      ],
      answer: "1600",
    },
    {
      problem: "A phone poll at 11 am on a weekday. Who is missed?",
      steps: [
        { step: "At that time", result: "most workers and pupils are busy" },
        { step: "So", result: "biased" },
      ],
      answer: "People at work or school",
    },
  ],
  exit: [
    { prompt: "The population is…", answer: "The whole group" },
    { prompt: "8 of 20 say yes; population 500. Estimate?", answer: "200" },
    {
      prompt: "A lake: 6 of 30 fish caught are trout. 450 fish. Estimate the trout.",
      answer: "90",
    },
  ],
};

export const gfDataPlans: TeachPlan[] = [
  categorical,
  discrete,
  timeSeries,
  grouped,
  frequencyPolygons,
  histograms,
  sampling,
];
