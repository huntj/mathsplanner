// Teacher plans for GCSE Foundation, Measures: standard units, compound measures, and area and
// volume units. Each opens with the pupil lesson's real-world problem.
import type { TeachPlan } from "./teach-plan.ts";
import { tn, reject } from "./vary.ts";

const units: TeachPlan = {
  lesson: "gf-measures/units",
  preflight: [
    {
      prompt: "3.6 km in metres?",
      answer: "3600",
      reteach: "1000 m in a kilometre: $3.6 \\times 1000$.",
    },
    {
      prompt: "45 minutes as a decimal of an hour?",
      answer: "0.75",
      reteach: "$45 \\div 60 = \\frac34 = 0.75$.",
    },
    { prompt: "190 cm in metres?", answer: "1.9", reteach: "100 cm in a metre: divide by 100." },
  ],
  problem: {
    title: "The road trip",
    context: "A journey is 3.6 km, then 850 m, then 1.2 km.",
    find: "How far it is in metres.",
    steps: [
      { step: "Know the conversion", result: "1 km = 1000 m" },
      { step: "Big to small: ×", result: "3600 m and 1200 m" },
      { step: "Add", result: "$3600 + 850 + 1200 = 5650$" },
    ],
    answer: "5650 m",
  },
  nonExample: {
    text: "3600 m, 850 m and 1200 m.",
    why: "All in metres already: just add.",
  },
  hinge: {
    prompt: "1 h 45 min in hours is…",
    options: [
      { text: "1.45", means: "Wrote the minutes as a decimal." },
      { text: "1.75", correct: true, means: "$45 \\div 60 = 0.75$." },
      { text: "1.4", means: "Guessed." },
    ],
  },
  faded: [
    {
      problem: "2.7 kg in grams.",
      steps: [
        { step: "Big to small", result: "× 1000" },
        { step: "So", result: "2700" },
      ],
      answer: "2700 g",
    },
    {
      problem: "450 cm in metres.",
      steps: [
        { step: "Small to big", result: "÷ 100" },
        { step: "So", result: "4.5" },
      ],
      answer: "4.5 m",
    },
    {
      problem: "1.2 hours in minutes.",
      steps: [
        { step: "× 60", result: "$1.2 \\times 60$" },
        { step: "Work out", result: "72" },
        { step: "Check", result: "1 h 12 min ✓" },
      ],
      answer: "72 minutes",
    },
  ],
  youDo: {
    problem: "A recipe uses 1.25 kg flour, 400 g sugar and 0.3 kg butter. The total mass in grams?",
    steps: [
      { step: "Know the conversion", result: "1 kg = 1000 g" },
      { step: "Big to small: ×", result: "1250 g and 300 g" },
      { step: "Add", result: "$1250 + 400 + 300 = 1950$" },
    ],
    answer: "1950 g",
  },
  change: [
    {
      prompt: "1 h 45 min in hours?",
      answer: "1.75",
      vary: (r) => {
        const [h, m] = [r.int(1, 5), r.pick([6, 12, 15, 18, 24, 30, 36, 42, 45, 48, 54])];
        return { prompt: `${h} h ${m} min in hours?`, answer: tn(h + m / 60) };
      },
    },
    {
      prompt: "1 h 15 min?",
      changed: "15 min.",
      answer: "1.25",
      vary: (r) => {
        const [h, m] = [r.int(1, 5), r.pick([15, 30, 45])];
        return { prompt: `${h} h ${m} min in hours?`, answer: tn(h + m / 60) };
      },
    },
    {
      prompt: "1 h 6 min?",
      changed: "6 min.",
      answer: "1.1",
      vary: (r) => {
        const [h, m] = [r.int(1, 5), r.pick([6, 12, 18, 24, 36, 42, 48, 54])];
        return { prompt: `${h} h ${m} min in hours?`, answer: tn(h + m / 60) };
      },
    },
    {
      prompt: "1.6 h in minutes?",
      changed: "Back.",
      answer: "96",
      vary: (r) => {
        const x = r.int(11, 59) / 10;
        if (Number.isInteger(x)) reject();
        return { prompt: `${tn(x)} h in minutes?`, answer: tn(x * 60) };
      },
    },
    {
      prompt: "0.5 h in minutes?",
      changed: "Half.",
      answer: "30",
      vary: (r) => {
        const x = r.pick([0.1, 0.2, 0.25, 0.3, 0.4, 0.5, 0.6, 0.75, 0.8, 0.9]);
        return { prompt: `${tn(x)} h in minutes?`, answer: tn(x * 60) };
      },
    },
  ],
  unknown: [
    {
      prompt: "□ ml = 2.5 litres.",
      answer: "2500",
      vary: (r) => {
        const x = r.int(2, 99) / 10;
        return { prompt: `□ ml = ${tn(x)} litres.`, answer: tn(x * 1000) };
      },
    },
    {
      prompt: "3.2 hours is 3 h □ min.",
      answer: "12",
      vary: (r) => {
        const [h, d] = [r.int(1, 9), r.int(1, 9)];
        return { prompt: `${tn(h + d / 10)} hours is ${h} h □ min.`, answer: `${d * 6}` };
      },
    },
    {
      prompt: "Which is longer: 0.8 km or 750 m?",
      answer: "0.8 km",
      vary: (r) => {
        const a = r.int(2, 19) / 10;
        const b = Math.round(a * 1000) + r.pick([-150, -50, -20, 30, 80, 200]);
        return {
          prompt: `Which is longer: ${tn(a)} km or ${tn(b)} m?`,
          answer: a * 1000 > b ? `${tn(a)} km` : `${tn(b)} m`,
        };
      },
    },
    {
      prompt: "6500 g in kg?",
      answer: "6.5",
      vary: (r) => {
        const g = 100 * r.int(11, 99);
        return { prompt: `${tn(g)} g in kg?`, answer: tn(g / 1000) };
      },
    },
  ],
  contexts: [
    {
      problem: "A film is 135 minutes. In hours and minutes?",
      steps: [
        { step: "÷ 60", result: "2 remainder 15" },
        { step: "So", result: "2 h 15 min" },
      ],
      answer: "2 h 15 min",
    },
    {
      problem: "A bottle holds 1.5 litres. How many 250 ml glasses?",
      steps: [
        { step: "Same units", result: "1500 ml" },
        { step: "Divide", result: "6" },
      ],
      answer: "6",
    },
  ],
  exit: [
    { prompt: "2.7 kg in grams", answer: "2700" },
    { prompt: "1.2 hours in minutes", answer: "72" },
    { prompt: "A walk: 2.4 km then 650 m. Total in metres?", answer: "3050 m" },
  ],
};

const compound: TeachPlan = {
  lesson: "gf-measures/compound",
  preflight: [
    {
      prompt: "40 minutes as a fraction of an hour?",
      answer: "$\\frac23$",
      reteach: "$\\frac{40}{60}$: divide top and bottom by 20.",
    },
    {
      prompt: "$12 \\div \\frac23$",
      answer: "18",
      reteach: "Flip and multiply: $12 \\times \\frac32$.",
    },
    {
      prompt: "Speed = …",
      answer: "distance ÷ time",
      reteach: "How far you go in each unit of time.",
    },
  ],
  problem: {
    title: "Which is faster?",
    context: "A cyclist goes 12 km in 40 minutes. A runner goes 100 m in 12.5 seconds.",
    find: "Who is faster.",
    steps: [
      { step: "Pick the formula", result: "speed = distance ÷ time" },
      { step: "Matching units: km/h", result: "cyclist: $12 \\div \\frac23 = 18$" },
      { step: "The runner in km/h", result: "8 m/s × 3.6 = 28.8" },
    ],
    answer: "The runner: 28.8 km/h beats 18 km/h",
  },
  nonExample: {
    text: "Two cyclists, both in km/h.",
    why: "Same units already: just compare.",
  },
  hinge: {
    prompt: "90 km at 60 km/h takes…",
    options: [
      { text: "1 h 50 min", means: "Read 0.5 h as 50 minutes." },
      { text: "1 h 30 min", correct: true, means: "1.5 h; 0.5 h is 30 min." },
      { text: "5400 h", means: "Multiplied." },
    ],
  },
  faded: [
    {
      problem: "150 km in 2 h. Speed?",
      steps: [
        { step: "Divide", result: "$150 \\div 2$" },
        { step: "So", result: "75 km/h" },
      ],
      answer: "75 km/h",
    },
    {
      problem: "36 km/h in m/s.",
      steps: [
        { step: "Metres an hour", result: "36 000" },
        { step: "÷ 3600", result: "10 m/s" },
      ],
      answer: "10 m/s",
    },
    {
      problem: "A metal block: 400 g, 50 cm³. Its density?",
      steps: [
        { step: "Formula", result: "mass ÷ volume" },
        { step: "Divide", result: "$400 \\div 50$" },
        { step: "So", result: "8 g/cm³" },
      ],
      answer: "8 g/cm³",
    },
  ],
  youDo: {
    problem: "A tap fills 60 litres in 4 minutes. How long for 165 litres?",
    steps: [
      { step: "Pick the formula: rate", result: "litres per minute" },
      { step: "Rate", result: "$60 \\div 4 = 15$" },
      { step: "Divide to go back", result: "$165 \\div 15 = 11$" },
    ],
    answer: "11 minutes",
  },
  change: [
    {
      prompt: "90 km at 60 km/h: time?",
      answer: "1.5 h",
      vary: (r) => {
        const [s, t] = [10 * r.int(3, 12), r.pick([0.5, 1.5, 2.5, 3.5, 1.25, 2.25])];
        return { prompt: `${tn(s * t)} km at ${s} km/h: time?`, answer: `${tn(t)} h` };
      },
    },
    {
      prompt: "90 km at 45 km/h?",
      changed: "Slower.",
      answer: "2 h",
      vary: (r) => {
        const [s, t] = [5 * r.int(6, 24), r.int(2, 5)];
        return { prompt: `${s * t} km at ${s} km/h?`, answer: `${t} h` };
      },
    },
    {
      prompt: "90 km at 120 km/h?",
      changed: "Faster.",
      answer: "45 min",
      vary: (r) => {
        const [s, m] = [20 * r.int(2, 6), r.pick([15, 30, 45])];
        return { prompt: `${(s * m) / 60} km at ${s} km/h?`, answer: `${m} min` };
      },
    },
    {
      prompt: "45 km at 60 km/h?",
      changed: "Shorter.",
      answer: "45 min",
      vary: (r) => {
        const [s, m] = [20 * r.int(2, 6), r.pick([15, 30, 45])];
        return { prompt: `${(s * m) / 60} km at ${s} km/h?`, answer: `${m} min` };
      },
    },
    {
      prompt: "60 km/h for 2.5 h: distance?",
      changed: "Distance.",
      answer: "150 km",
      vary: (r) => {
        const [s, t] = [10 * r.int(3, 12), r.pick([0.5, 1.5, 2.5, 3.5, 4])];
        return { prompt: `${s} km/h for ${tn(t)} h: distance?`, answer: `${tn(s * t)} km` };
      },
    },
  ],
  unknown: [
    {
      prompt: "Time for 45 km at 30 km/h?",
      answer: "1.5 h",
      vary: (r) => {
        const [s, t] = [10 * r.int(2, 12), r.pick([0.5, 1.5, 2.5, 3.5])];
        return { prompt: `Time for ${tn(s * t)} km at ${s} km/h?`, answer: `${tn(t)} h` };
      },
    },
    {
      prompt: "Density 2 g/cm³, volume 30 cm³. Mass?",
      answer: "60 g",
      vary: (r) => {
        const [d, v] = [r.int(2, 12), 10 * r.int(1, 10)];
        return { prompt: `Density ${d} g/cm³, volume ${v} cm³. Mass?`, answer: `${d * v} g` };
      },
    },
    {
      prompt: "10 m/s in km/h?",
      answer: "36 km/h",
      vary: (r) => {
        const v = 5 * r.int(1, 8);
        return { prompt: `${v} m/s in km/h?`, answer: `${18 * (v / 5)} km/h` };
      },
    },
    { prompt: "Pressure = force ÷ …", answer: "Area" },
  ],
  contexts: [
    {
      problem: "A train goes 240 km in 1 h 30 min. Its speed?",
      steps: [
        { step: "Hours", result: "1.5" },
        { step: "Divide", result: "160 km/h" },
      ],
      answer: "160 km/h",
    },
    {
      problem: "A printer prints 18 pages a minute. How long for 270 pages?",
      steps: [
        { step: "Divide", result: "$270 \\div 18$" },
        { step: "So", result: "15" },
      ],
      answer: "15 minutes",
    },
  ],
  exit: [
    { prompt: "150 km in 2 h. Speed?", answer: "75 km/h" },
    { prompt: "36 km/h in m/s", answer: "10 m/s" },
    { prompt: "A bus averages 30 km/h for 20 minutes. How far?", answer: "10 km" },
  ],
};

const areaVolumeUnits: TeachPlan = {
  lesson: "gf-measures/area-volume-units",
  preflight: [
    { prompt: "1 m in cm?", answer: "100", reteach: "Centi means a hundredth: 100 cm in a metre." },
    { prompt: "$100 \\times 100$", answer: "10 000", reteach: "Count the zeros: 2 + 2 = 4 zeros." },
    {
      prompt: "1 litre in cm³?",
      answer: "1000",
      reteach: "A 10 cm cube holds a litre: $10 \\times 10 \\times 10$.",
    },
  ],
  problem: {
    title: "The carpet",
    context: "A room's floor is 12 m². The carpet tiles are measured in cm².",
    find: "The floor in cm².",
    steps: [
      { step: "Length conversion", result: "k = 100" },
      { step: "Area: × k²", result: "1 m² = 10 000 cm²" },
      { step: "Multiply", result: "$12 \\times 10\\,000 = 120\\,000$" },
    ],
    answer: "120 000 cm²",
  },
  nonExample: {
    text: "12 m in cm.",
    why: "A length: just × 100. No squaring.",
  },
  hinge: {
    prompt: "2 m³ in cm³ is…",
    options: [
      { text: "200", means: "Used the length factor." },
      { text: "20 000", means: "Squared, not cubed." },
      { text: "2 000 000", correct: true, means: "$100^3 = 1\\,000\\,000$." },
    ],
  },
  faded: [
    {
      problem: "1 m² in cm².",
      steps: [
        { step: "k = 100", result: "$k^2$" },
        { step: "So", result: "10 000" },
      ],
      answer: "10 000",
    },
    {
      problem: "1 m³ in cm³.",
      steps: [
        { step: "k = 100", result: "$k^3$" },
        { step: "So", result: "1 000 000" },
      ],
      answer: "1 000 000",
    },
    {
      problem: "6 litres in cm³.",
      steps: [
        { step: "1 litre", result: "1000 cm³" },
        { step: "× 6", result: "6000" },
        { step: "So", result: "6000 cm³" },
      ],
      answer: "6000 cm³",
    },
  ],
  youDo: {
    problem: "A fish tank holds 0.24 m³. How many litres?",
    steps: [
      { step: "Length conversion", result: "k = 100" },
      { step: "Volume: × k³", result: "240 000 cm³" },
      { step: "1 litre = 1000 cm³", result: "240 litres" },
    ],
    answer: "240 litres",
  },
  change: [
    {
      prompt: "4 m in cm?",
      answer: "400",
      vary: (r) => {
        const n = r.int(2, 15);
        return { prompt: `${n} m in cm?`, answer: tn(100 * n) };
      },
    },
    {
      prompt: "4 m² in cm²?",
      changed: "Area.",
      answer: "40 000",
      vary: (r) => {
        const n = r.int(2, 15);
        return { prompt: `${n} m² in cm²?`, answer: tn(10000 * n) };
      },
    },
    {
      prompt: "4 m³ in cm³?",
      changed: "Volume.",
      answer: "4 000 000",
      vary: (r) => {
        const n = r.int(2, 9);
        return { prompt: `${n} m³ in cm³?`, answer: tn(1000000 * n) };
      },
    },
    {
      prompt: "4 cm³ in mm³?",
      changed: "cm to mm.",
      answer: "4000",
      vary: (r) => {
        const n = r.int(2, 15);
        return { prompt: `${n} cm³ in mm³?`, answer: tn(1000 * n) };
      },
    },
    {
      prompt: "4 cm² in mm²?",
      changed: "Area in mm.",
      answer: "400",
      vary: (r) => {
        const n = r.int(2, 15);
        return { prompt: `${n} cm² in mm²?`, answer: tn(100 * n) };
      },
    },
  ],
  unknown: [
    {
      prompt: "50 000 cm² in m²?",
      answer: "5",
      vary: (r) => {
        const n = r.int(2, 15);
        return { prompt: `${tn(10000 * n)} cm² in m²?`, answer: `${n}` };
      },
    },
    {
      prompt: "3500 cm³ in litres?",
      answer: "3.5",
      vary: (r) => {
        const x = r.int(11, 99) / 10;
        return { prompt: `${tn(x * 1000)} cm³ in litres?`, answer: tn(x) };
      },
    },
    {
      prompt: "1 km² in m²?",
      answer: "1 000 000",
      vary: (r) => {
        const n = r.int(2, 9);
        return { prompt: `${n} km² in m²?`, answer: tn(1000000 * n) };
      },
    },
    { prompt: "Why × 10 000, not × 100, for m² to cm²?", answer: "Both lengths change" },
  ],
  contexts: [
    {
      problem: "A garden pond holds 2.5 m³. How many litres?",
      steps: [
        { step: "cm³", result: "2 500 000" },
        { step: "÷ 1000", result: "2500 litres" },
      ],
      answer: "2500 litres",
    },
    {
      problem: "A poster is 6000 cm². In m²?",
      steps: [
        { step: "÷ 10 000", result: "0.6" },
        { step: "So", result: "0.6 m²" },
      ],
      answer: "0.6 m²",
    },
  ],
  exit: [
    { prompt: "1 m² in cm²", answer: "10 000" },
    { prompt: "6 litres in cm³", answer: "6000" },
    { prompt: "A box holds 0.05 m³. How many litres?", answer: "50" },
  ],
};

export const gfMeasuresPlans: TeachPlan[] = [units, compound, areaVolumeUnits];
