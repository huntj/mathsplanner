// Teacher plans for Year 8, Rates: speed, best buys, and density. See teach-plan.ts for the
// stages.
import type { TeachPlan } from "./teach-plan.ts";
import { tn, dec, range, draw, an, An, gbp } from "./vary.ts";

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
    {
      prompt: "150 km in 1 hour 30 minutes. Speed?",
      answer: "100 km/h",
      vary: (r) => {
        const [h, s] = [r.int(1, 3), r.pick([20, 40, 50, 60, 80, 90, 100])];
        const t = h + 0.5;
        return {
          prompt: `${tn(s * t)} km in ${h} hour${h > 1 ? "s" : ""} 30 minutes. Speed?`,
          answer: `${s} km/h`,
        };
      },
    },
    {
      prompt: "150 km in 3 hours?",
      changed: "Twice the time.",
      answer: "50 km/h",
      vary: (r) => {
        const [t, s] = [r.int(2, 6), r.pick([20, 30, 40, 45, 50, 60, 70, 80])];
        return { prompt: `${s * t} km in ${t} hours?`, answer: `${s} km/h` };
      },
    },
    {
      prompt: "150 km in 30 minutes?",
      changed: "Less than an hour.",
      answer: "300 km/h",
      vary: (r) => {
        const [m, s] = r.pick([
          [15, 4],
          [20, 3],
          [30, 2],
          [45, 4 / 3],
        ] as const);
        const d = r.pick(
          range(1, 30)
            .map((k) => k * 10)
            .filter((x) => Number.isInteger(x * s)),
        );
        return { prompt: `${d} km in ${m} minutes?`, answer: `${tn(d * s)} km/h` };
      },
    },
    {
      prompt: "At 50 km/h for 3 hours, how far?",
      changed: "Find the distance.",
      answer: "150 km",
      vary: (r) => {
        const [s, t] = [r.pick([20, 30, 40, 45, 50, 60, 70, 80, 90]), r.int(2, 6)];
        return { prompt: `At ${s} km/h for ${t} hours, how far?`, answer: `${s * t} km` };
      },
    },
    {
      prompt: "150 km at 50 km/h. How long?",
      changed: "Find the time.",
      answer: "3 hours",
      vary: (r) => {
        const [s, t] = [r.pick([20, 30, 40, 45, 50, 60, 70, 80, 90]), r.int(2, 6)];
        return { prompt: `${s * t} km at ${s} km/h. How long?`, answer: `${t} hours` };
      },
    },
  ],
  unknown: [
    {
      prompt: "A car goes 90 km at 60 km/h. How long?",
      answer: "1.5 hours",
      vary: (r) => {
        const [s, t] = [r.pick([20, 30, 40, 50, 60, 70, 80, 90]), r.pick([0.5, 1.5, 2.5, 3.5])];
        return {
          prompt: `A car goes ${s * t} km at ${s} km/h. How long?`,
          answer: `${tn(t)} hours`,
        };
      },
    },
    {
      prompt: "At 4 km/h for 45 minutes, how far?",
      answer: "3 km",
      vary: (r) => {
        const [m, s] = r.pick([
          [15, 4],
          [15, 8],
          [20, 3],
          [20, 6],
          [30, 5],
          [30, 7],
          [40, 6],
          [45, 4],
          [45, 8],
        ] as const);
        return {
          prompt: `At ${s} km/h for ${m} minutes, how far?`,
          answer: `${tn((s * m) / 60)} km`,
        };
      },
    },
    {
      prompt: "Which is faster: 1 km in 3 minutes or 25 km/h?",
      answer: "25 km/h: 1 km in 3 minutes is only 20 km/h",
      vary: (r) => {
        const m = r.pick([2, 3, 4, 5, 6]);
        const v = 60 / m + r.pick([-5, -3, -2, 2, 3, 5]);
        return {
          prompt: `Which is faster: 1 km in ${m} minutes or ${v} km/h?`,
          answer:
            v > 60 / m
              ? `${v} km/h: 1 km in ${m} minutes is only ${60 / m} km/h`
              : `1 km in ${m} minutes: that's ${60 / m} km/h`,
        };
      },
    },
    {
      prompt: "A runner does 100 m in 12.5 s. Her speed in m/s?",
      answer: "8 m/s",
      vary: (r) => {
        const [d, v] = [r.pick([100, 200, 400]), r.pick([4, 5, 8, 10])];
        return {
          prompt: `A runner does ${d} m in ${tn(d / v)} s. Her speed in m/s?`,
          answer: `${v} m/s`,
        };
      },
    },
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
    {
      prompt: "3 for £1.50, or 5 for £2.40?",
      answer: "5 for £2.40",
      vary: (r) => {
        const [n1, n2] = draw(r, range(2, 8), 2);
        const [p1, p2] = draw(
          r,
          range(30, 90).filter((p) => p % 5 === 0),
          2,
        );
        const [wn, wp] = p1 < p2 ? [n1, p1] : [n2, p2];
        return {
          prompt: `${n1} for ${gbp(n1 * p1, true)}, or ${n2} for ${gbp(n2 * p2, true)}?`,
          answer: `${wn} for ${gbp(wn * wp, true)}`,
        };
      },
    },
    {
      prompt: "3 for £1.50, or 5 for £2.60?",
      changed: "The big pack costs more.",
      answer: "3 for £1.50",
      vary: (r) => {
        const [n1, n2] = draw(r, range(2, 8), 2);
        const [p1, p2] = draw(
          r,
          range(30, 90).filter((p) => p % 5 === 0),
          2,
        );
        const [wn, wp] = p1 < p2 ? [n1, p1] : [n2, p2];
        return {
          prompt: `${n1} for ${gbp(n1 * p1, true)}, or ${n2} for ${gbp(n2 * p2, true)}?`,
          answer: `${wn} for ${gbp(wn * wp, true)}`,
        };
      },
    },
    {
      prompt: "3 for £1.50, or 6 for £3.00?",
      changed: "Double, at double the price.",
      answer: "The same",
      vary: (r) => {
        const n = r.int(2, 5);
        const p = r.pick(range(30, 90).filter((x) => x % 5 === 0));
        return {
          prompt: `${n} for ${gbp(n * p)}, or ${2 * n} for £${((2 * n * p) / 100).toFixed(2)}?`,
          answer: "The same",
        };
      },
    },
    {
      prompt: "3 for £1.50, or 5 for £2.50?",
      changed: "Another price.",
      answer: "The same: 50p each",
      vary: (r) => {
        const [n1, n2] = draw(r, range(2, 8), 2);
        const p = r.pick(range(30, 90).filter((x) => x % 5 === 0));
        return {
          prompt: `${n1} for ${gbp(n1 * p, true)}, or ${n2} for ${gbp(n2 * p, true)}?`,
          answer: `The same: ${p}p each`,
        };
      },
    },
    {
      prompt: "300 g for £1.50, or 1 kg for £4.80?",
      changed: "Different units.",
      answer: "1 kg for £4.80",
      vary: (r) => {
        const g = r.pick([200, 250, 400, 500]);
        const [a, b] = draw(
          r,
          range(15, 40).map((k) => 2 * k),
          2,
        );
        return {
          prompt: `${g} g for ${gbp((a * g) / 100)}, or 1 kg for ${gbp(b * 10)}?`,
          answer: a < b ? `${g} g for ${gbp((a * g) / 100)}` : `1 kg for ${gbp(b * 10)}`,
        };
      },
    },
  ],
  unknown: [
    {
      prompt: "5 litres of paint cost £20. Price per litre?",
      answer: "£4",
      vary: (r) => {
        const [n, p] = [r.int(2, 10), r.int(2, 9)];
        return { prompt: `${n} litres of paint cost £${n * p}. Price per litre?`, answer: `£${p}` };
      },
    },
    {
      prompt: "Apples are 35p each. What do 8 cost?",
      answer: "£2.80",
      vary: (r) => {
        const [p, n] = [r.pick(range(15, 95).filter((x) => x % 5 === 0)), r.int(3, 12)];
        return { prompt: `Apples are ${p}p each. What do ${n} cost?`, answer: gbp(p * n) };
      },
    },
    {
      prompt: "A 6-pack is the same value as 4 for £2. What does it cost?",
      answer: "£3",
      vary: (r) => {
        const [n, m] = draw(r, [2, 3, 4, 5, 6, 8, 10, 12], 2);
        const p = r.pick([20, 25, 30, 40, 50, 60, 75]);
        return {
          prompt: `${An(m)} ${m}-pack is the same value as ${n} for ${gbp(n * p)}. What does it cost?`,
          answer: gbp(m * p),
        };
      },
    },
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
    {
      prompt: "Density 8 g/cm³, volume 10 cm³. Mass?",
      answer: "80 g",
      vary: (r) => {
        const [d, v] = [r.int(2, 12), r.int(2, 20)];
        return { prompt: `Density ${d} g/cm³, volume ${v} cm³. Mass?`, answer: `${d * v} g` };
      },
    },
    {
      prompt: "Density 8 g/cm³, mass 80 g. Volume?",
      changed: "Find the volume.",
      answer: "10 cm³",
      vary: (r) => {
        const [d, v] = [r.int(2, 12), r.int(2, 20)];
        return { prompt: `Density ${d} g/cm³, mass ${d * v} g. Volume?`, answer: `${v} cm³` };
      },
    },
    {
      prompt: "Density 0.8 g/cm³, volume 10 cm³. Mass?",
      changed: "A smaller density.",
      answer: "8 g",
      vary: (r) => {
        const [d, v] = [r.int(1, 9), r.pick([10, 20, 30, 50, 100])];
        return {
          prompt: `Density ${tn(dec(d, 1))} g/cm³, volume ${v} cm³. Mass?`,
          answer: `${tn((d * v) / 10)} g`,
        };
      },
    },
    {
      prompt: "Mass 80 g, volume 10 cm³. Density?",
      changed: "Find the density.",
      answer: "8 g/cm³",
      vary: (r) => {
        const [d, v] = [r.int(2, 12), r.int(2, 20)];
        return { prompt: `Mass ${d * v} g, volume ${v} cm³. Density?`, answer: `${d} g/cm³` };
      },
    },
    {
      prompt: "Does a 0.8 g/cm³ block float on water (1 g/cm³)?",
      changed: "Compare with water.",
      answer: "Yes: it's less dense",
      vary: (r) => {
        const d = r.pick([2, 3, 4, 5, 6, 7, 9, 11, 12, 13, 15, 19]);
        return {
          prompt: `Does ${an(d / 10)} ${tn(dec(d, 1))} g/cm³ block float on water (1 g/cm³)?`,
          answer: d < 10 ? "Yes: it's less dense" : "No: it's more dense",
        };
      },
    },
  ],
  unknown: [
    {
      prompt: "A 5 cm cube has mass 1000 g. Its density?",
      answer: "8 g/cm³",
      vary: (r) => {
        const [s, d] = [r.int(2, 5), r.int(1, 9)];
        return {
          prompt: `${An(s)} ${s} cm cube has mass ${tn(d * s ** 3)} g. Its density?`,
          answer: `${d} g/cm³`,
        };
      },
    },
    {
      prompt: "Water is 1 g/cm³. What does 1 litre (1000 cm³) weigh?",
      answer: "1000 g = 1 kg",
      vary: (r) => {
        const k = r.int(2, 9);
        return {
          prompt: `Water is 1 g/cm³. What does ${k} litres (${tn(k * 1000)} cm³) weigh?`,
          answer: `${tn(k * 1000)} g = ${k} kg`,
        };
      },
    },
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
