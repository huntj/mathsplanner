// Teacher plans for Year 8, Rates: speed, best buys, and density. See teach-plan.ts for the
// stages.
import type { TeachPlan } from "./teach-plan.ts";

const speed: TeachPlan = {
  lesson: "y8-rates/speed",
  preflight: [
    { prompt: "Work out $240 \\div 3$.", answer: "$80$", reteach: "24 ÷ 3 = 8, so 240 ÷ 3 = 80." },
    {
      prompt: "How many minutes are in half an hour?",
      answer: "30",
      reteach: "60 minutes in an hour; half of 60.",
    },
    {
      prompt: "20 minutes is what fraction of an hour?",
      answer: "$\\frac13$",
      reteach: "$\\frac{20}{60} = \\frac13$.",
    },
  ],
  problem: {
    title: "Train or car?",
    context: "A train goes 240 km in 3 hours. A car goes 30 km in 20 minutes.",
    find: "Which is faster.",
    steps: [
      { step: "Write the time in hours", result: "3 h and $\\frac13$ h" },
      { step: "Speed = distance ÷ time", result: "train: $240 \\div 3 = 80$ km/h" },
      { step: "The car", result: "$30 \\div \\frac13 = 90$ km/h" },
    ],
    answer: "The car: 90 km/h beats 80 km/h",
  },
  nonExample: {
    text: "The train goes further, so it's faster.",
    why: "Distance alone isn't speed: it depends on the time too.",
  },
  hinge: {
    prompt: "120 km in 2 hours. The speed is…",
    options: [
      { text: "0.017 km/h", means: "Did time ÷ distance." },
      { text: "240 km/h", means: "Multiplied." },
      { text: "60 km/h", correct: true, means: "$120 \\div 2$." },
    ],
  },
  faded: [
    {
      problem: "A train travels 240 km in 3 hours. Its speed?",
      steps: [
        { step: "Distance ÷ time", result: "$240 \\div 3$" },
        { step: "Units", result: "80 km/h" },
      ],
      answer: "80 km/h",
    },
    {
      problem: "10 km in 30 minutes. The speed in km/h?",
      steps: [
        { step: "Time in hours", result: "0.5 h" },
        { step: "Distance ÷ time", result: "20 km/h" },
      ],
      answer: "20 km/h",
    },
    {
      problem: "At 40 km/h for 2.5 hours, how far?",
      steps: [
        { step: "Which formula?", result: "distance = speed × time" },
        { step: "Multiply", result: "$40 \\times 2.5 = 100$" },
        { step: "Units", result: "100 km" },
      ],
      answer: "100 km",
    },
  ],
  youDo: {
    problem: "A cyclist rides 45 km in 1 hour 30 minutes. Her average speed?",
    steps: [
      { step: "Write the time in hours", result: "1.5 h" },
      { step: "Speed = distance ÷ time", result: "$45 \\div 1.5 = 30$" },
      { step: "Units", result: "30 km/h" },
    ],
    answer: "30 km/h",
  },
  change: [
    { prompt: "150 km in 1 hour 30 minutes. Speed?", answer: "100 km/h" },
    { prompt: "150 km in 3 hours?", changed: "Twice the time.", answer: "50 km/h" },
    { prompt: "150 km in 30 minutes?", changed: "Less than an hour.", answer: "300 km/h" },
    { prompt: "At 50 km/h for 3 hours, how far?", changed: "Find the distance.", answer: "150 km" },
    { prompt: "150 km at 50 km/h. How long?", changed: "Find the time.", answer: "3 hours" },
  ],
  unknown: [
    { prompt: "A car goes 90 km at 60 km/h. How long?", answer: "1.5 hours" },
    { prompt: "At 4 km/h for 45 minutes, how far?", answer: "3 km" },
    {
      prompt: "Which is faster: 1 km in 3 minutes or 25 km/h?",
      answer: "25 km/h: 1 km in 3 minutes is only 20 km/h",
    },
    { prompt: "A runner does 100 m in 12.5 s. Her speed in m/s?", answer: "8 m/s" },
  ],
  contexts: [
    {
      problem: "A train leaves at 09:40 and arrives at 11:10, covering 180 km. Its average speed?",
      steps: [
        { step: "Time in hours", result: "1.5 h" },
        { step: "Distance ÷ time", result: "120 km/h" },
      ],
      answer: "120 km/h",
    },
    {
      problem: "A walk is 12 km. You walk at 4 km/h. If you leave at 10:00, when do you finish?",
      steps: [
        { step: "Time = distance ÷ speed", result: "3 hours" },
        { step: "Add it on", result: "13:00" },
      ],
      answer: "13:00",
    },
  ],
  exit: [
    { prompt: "200 km in 4 hours. Speed?", answer: "50 km/h" },
    { prompt: "At 60 km/h, how long to go 150 km?", answer: "2.5 hours" },
    { prompt: "A bus goes 18 km in 45 minutes. Its speed in km/h?", answer: "24 km/h" },
  ],
};

const bestBuy: TeachPlan = {
  lesson: "y8-rates/best-buy",
  preflight: [
    {
      prompt: "How many pence is £2.40?",
      answer: "240p",
      reteach: "£1 is 100p: $2.40 \\times 100$.",
    },
    {
      prompt: "6 rolls cost 180p. One roll?",
      answer: "30p",
      reteach: "Share 180p between 6 rolls: 180 ÷ 6 = 30p each.",
    },
    {
      prompt: "Which is cheaper: 46p or 48p?",
      answer: "46p",
      reteach: "Lower is cheaper: 46p costs less than 48p.",
    },
  ],
  problem: {
    title: "Best buy",
    context: "A 500 g box of cereal costs £2.40. A 750 g box costs £3.45.",
    find: "Which is better value.",
    steps: [
      { step: "Use the same units", result: "240p and 345p" },
      { step: "Find each unit price: cost ÷ amount", result: "0.48p and 0.46p a gram" },
      { step: "The lower unit price is better value", result: "the 750 g box" },
    ],
    answer: "750 g: 0.46p a gram",
  },
  nonExample: {
    text: "The 500 g box is cheaper, so it's better value.",
    why: "It costs less, but you get less. Compare the price per gram.",
  },
  hinge: {
    prompt: "3 for £1.50 or 5 for £2.40: which is the better buy?",
    options: [
      { text: "3 for £1.50", means: "Picked the cheaper total, not the cheaper each." },
      { text: "5 for £2.40", correct: true, means: "48p each beats 50p." },
      { text: "The same", means: "Didn't work out unit prices." },
    ],
  },
  faded: [
    {
      problem: "1 litre of juice for £1.20, or 1.5 litres for £1.65?",
      steps: [
        { step: "Unit prices", result: "120p and 110p a litre" },
        { step: "The lower", result: "1.5 litres" },
      ],
      answer: "1.5 litres",
    },
    {
      problem: "6 for £3, or 10 for £4.50?",
      steps: [
        { step: "Unit prices", result: "50p and 45p each" },
        { step: "The lower", result: "10 for £4.50" },
      ],
      answer: "10 for £4.50",
    },
    {
      problem: "300 g for £1.50, or 1 kg for £4.80?",
      steps: [
        { step: "Same units", result: "300 g and 1000 g" },
        { step: "Unit prices", result: "0.5p and 0.48p a gram" },
        { step: "The lower", result: "1 kg" },
      ],
      answer: "1 kg for £4.80",
    },
  ],
  youDo: {
    problem: "Shampoo: 250 ml for £2, or 400 ml for £3?",
    steps: [
      { step: "Use the same units", result: "200p and 300p" },
      { step: "Find each unit price: cost ÷ amount", result: "0.8p and 0.75p a ml" },
      { step: "The lower unit price is better value", result: "400 ml" },
    ],
    answer: "400 ml for £3",
  },
  change: [
    { prompt: "3 for £1.50, or 5 for £2.40?", answer: "5 for £2.40" },
    {
      prompt: "3 for £1.50, or 5 for £2.60?",
      changed: "The big pack costs more.",
      answer: "3 for £1.50",
    },
    {
      prompt: "3 for £1.50, or 6 for £3.00?",
      changed: "Double, at double the price.",
      answer: "The same",
    },
    {
      prompt: "3 for £1.50, or 5 for £2.50?",
      changed: "Another price.",
      answer: "The same: 50p each",
    },
    {
      prompt: "300 g for £1.50, or 1 kg for £4.80?",
      changed: "Different units.",
      answer: "1 kg for £4.80",
    },
  ],
  unknown: [
    { prompt: "5 litres of paint cost £20. Price per litre?", answer: "£4" },
    { prompt: "Apples are 35p each. What do 8 cost?", answer: "£2.80" },
    { prompt: "A 6-pack is the same value as 4 for £2. What does it cost?", answer: "£3" },
    { prompt: "Unit price is…", answer: "Cost ÷ amount" },
  ],
  contexts: [
    {
      problem: "A phone plan: 5 GB for £8 or 12 GB for £18. Better value per GB?",
      steps: [
        { step: "Per GB", result: "£1.60 and £1.50" },
        { step: "The lower", result: "12 GB" },
      ],
      answer: "12 GB for £18",
    },
    {
      problem: "Petrol station A: 40 litres for £58. Station B: £1.42 a litre. Which is cheaper?",
      steps: [
        { step: "A per litre", result: "£1.45" },
        { step: "Compare", result: "B is 3p cheaper" },
      ],
      answer: "Station B",
    },
  ],
  exit: [
    { prompt: "Better value: 6 for £3 or 10 for £4.50?", answer: "10 for £4.50" },
    { prompt: "A 400 g bag is the same value as 100 g for 60p. Its price?", answer: "£2.40" },
    {
      prompt: "Rice: 1 kg for £1.80 or 2.5 kg for £4.25. Better value?",
      answer: "2.5 kg (£1.70 a kg)",
    },
  ],
};

const density: TeachPlan = {
  lesson: "y8-rates/density",
  preflight: [
    {
      prompt: "Work out $600 \\div 75$.",
      answer: "$8$",
      reteach: "How many 75s in 600? $75 \\times 8 = 600$, so 8.",
    },
    {
      prompt: "Volume of a 5 cm by 2 cm by 2 cm cuboid?",
      answer: "20 cm³",
      reteach: "Multiply the three lengths.",
    },
    {
      prompt: "Read 'g/cm³' aloud.",
      answer: "grams per cubic centimetre",
      reteach: "Per means divided by: grams ÷ cm³.",
    },
  ],
  problem: {
    title: "The ring",
    context: "A ring weighs 38 g. Its volume is 2 cm³. Gold is about 19 g per cm³.",
    find: "Whether the ring is real gold.",
    steps: [
      { step: "Density = mass ÷ volume", result: "$38 \\div 2$" },
      { step: "Work it out, with units", result: "19 g/cm³" },
      { step: "Compare", result: "the same as gold" },
    ],
    answer: "Yes: 19 g/cm³, like gold",
  },
  nonExample: {
    text: "A heavier ring must be denser.",
    why: "Not if it's bigger too. Density compares mass with volume.",
  },
  hinge: {
    prompt: "300 g, 100 cm³. The density is…",
    options: [
      { text: "0.33 g/cm³", means: "Did volume ÷ mass." },
      { text: "3 g/cm³", correct: true, means: "$300 \\div 100$." },
      { text: "30 000 g/cm³", means: "Multiplied." },
    ],
  },
  faded: [
    {
      problem: "Mass 600 g, volume 75 cm³. Density?",
      steps: [
        { step: "Mass ÷ volume", result: "$600 \\div 75$" },
        { step: "With units", result: "8 g/cm³" },
      ],
      answer: "8 g/cm³",
    },
    {
      problem: "Density 3 g/cm³, volume 12 cm³. Mass?",
      steps: [
        { step: "Density × volume", result: "$3 \\times 12$" },
        { step: "With units", result: "36 g" },
      ],
      answer: "36 g",
    },
    {
      problem: "Density 4 g/cm³, mass 20 g. Volume?",
      steps: [
        { step: "Which formula?", result: "volume = mass ÷ density" },
        { step: "Divide", result: "$20 \\div 4$" },
        { step: "With units", result: "5 cm³" },
      ],
      answer: "5 cm³",
    },
  ],
  youDo: {
    problem: "A stone has mass 270 g and volume 100 cm³. Its density?",
    steps: [
      { step: "Density = mass ÷ volume", result: "$270 \\div 100$" },
      { step: "Work it out", result: "2.7" },
      { step: "Check the units", result: "2.7 g/cm³" },
    ],
    answer: "2.7 g/cm³",
  },
  change: [
    { prompt: "Density 8 g/cm³, volume 10 cm³. Mass?", answer: "80 g" },
    {
      prompt: "Density 8 g/cm³, mass 80 g. Volume?",
      changed: "Find the volume.",
      answer: "10 cm³",
    },
    {
      prompt: "Density 0.8 g/cm³, volume 10 cm³. Mass?",
      changed: "A smaller density.",
      answer: "8 g",
    },
    {
      prompt: "Mass 80 g, volume 10 cm³. Density?",
      changed: "Find the density.",
      answer: "8 g/cm³",
    },
    {
      prompt: "Does a 0.8 g/cm³ block float on water (1 g/cm³)?",
      changed: "Compare with water.",
      answer: "Yes: it's less dense",
    },
  ],
  unknown: [
    { prompt: "A 5 cm cube has mass 1000 g. Its density?", answer: "8 g/cm³" },
    { prompt: "Water is 1 g/cm³. What does 1 litre (1000 cm³) weigh?", answer: "1000 g = 1 kg" },
    { prompt: "Two blocks: same volume, one twice the mass. Its density?", answer: "Twice as big" },
    { prompt: "Mass = density × …", answer: "volume" },
  ],
  contexts: [
    {
      problem: "A gold bar is 2 cm by 5 cm by 10 cm, mass 1930 g. Its density?",
      steps: [
        { step: "Volume", result: "100 cm³" },
        { step: "Mass ÷ volume", result: "19.3 g/cm³" },
      ],
      answer: "19.3 g/cm³",
    },
    {
      problem: "Oak is 0.75 g/cm³. What is the mass of a 2000 cm³ oak block?",
      steps: [
        { step: "Density × volume", result: "$0.75 \\times 2000$" },
        { step: "With units", result: "1500 g" },
      ],
      answer: "1.5 kg",
    },
  ],
  exit: [
    { prompt: "Mass 50 g, volume 10 cm³. Density?", answer: "5 g/cm³" },
    { prompt: "Density 4 g/cm³, mass 20 g. Volume?", answer: "5 cm³" },
    {
      prompt: "Silver is 10.5 g/cm³. A ring is 2 cm³ and 21 g. Is it silver?",
      answer: "Yes: 10.5 g/cm³",
    },
  ],
};

export const y8RatesPlans: TeachPlan[] = [speed, bestBuy, density];
