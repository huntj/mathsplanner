// Teacher plans for Year 7, Units and measures: metric units, area and volume units, and time.
// See teach-plan.ts for the stages.
import type { TeachPlan } from "./teach-plan.ts";
import { tn, dec, reject } from "./vary.ts";

const metric: TeachPlan = {
  lesson: "y7-measures/metric",
  preflight: [
    {
      prompt: "What is $3.2 \\times 1000$?",
      answer: "$3200$",
      reteach: "Times 1000: every digit moves three columns left.",
    },
    {
      prompt: "What is $450 \\div 1000$?",
      answer: "$0.45$",
      reteach: "Divide by 1000: every digit moves three columns right.",
    },
    {
      prompt: "How many centimetres in 1 metre?",
      answer: "100 cm",
      reteach: "Centi means a hundredth: 100 centimetres make a metre.",
    },
  ],
  problem: {
    title: "Packing a bag",
    context:
      "A rucksack must weigh no more than 5 kg. It holds a 1.8 kg tent, a 750 g sleeping bag and two 1.5 kg bottles of water.",
    find: "Whether the bag is under the limit.",
    steps: [
      { step: "Find how many small units make one big one", result: "1 kg = 1000 g" },
      { step: "Small to big: divide by it", result: "750 g = 0.75 kg" },
      { step: "Add, all in kg", result: "$1.8 + 0.75 + 3 = 5.55$ kg" },
    ],
    answer: "5.55 kg: 0.55 kg over the limit.",
  },
  nonExample: {
    text: "Convert 2 hours to minutes.",
    why: "Time isn't metric: there are 60 minutes in an hour, not 10, 100 or 1000.",
  },
  hinge: {
    prompt: "Convert 2.5 m to centimetres.",
    options: [
      { text: "25 cm", means: "Timesed by 10: there are 100 cm in a metre." },
      { text: "250 cm", correct: true, means: "Big to small: $2.5 \\times 100$." },
      { text: "0.025 cm", means: "Divided instead of multiplying." },
      { text: "2500 cm", means: "Timesed by 1000: that is millimetres." },
    ],
  },
  faded: [
    {
      problem: "Convert 4 km to metres.",
      steps: [
        { step: "How many small in one big", result: "1 km = 1000 m" },
        { step: "Big to small: multiply", result: "$4 \\times 1000 = 4000$ m" },
      ],
      answer: "4000 m",
    },
    {
      problem: "Convert 350 cm to metres.",
      steps: [
        { step: "How many small in one big", result: "1 m = 100 cm" },
        { step: "Small to big: divide", result: "$350 \\div 100 = 3.5$ m" },
      ],
      answer: "3.5 m",
    },
    {
      problem: "Convert 0.6 litres to millilitres.",
      steps: [
        { step: "How many small in one big", result: "1 l = 1000 ml" },
        { step: "Big to small: multiply", result: "$0.6 \\times 1000 = 600$ ml" },
      ],
      answer: "600 ml",
    },
  ],
  youDo: {
    problem: "Convert 4.5 kg to grams.",
    steps: [
      { step: "How many small in one big", result: "1 kg = 1000 g" },
      { step: "Big to small: multiply", result: "$4.5 \\times 1000 = 4500$ g" },
    ],
    answer: "4500 g",
  },
  change: [
    {
      prompt: "Convert 3 m to centimetres.",
      answer: "300 cm",
      vary: (r) => {
        const x = r.bool() ? r.int(2, 15) : dec(r.int(11, 99), 1);
        return {
          prompt: `Convert ${tn(x)} m to centimetres.`,
          answer: `${tn(Number((x * 100).toFixed(6)))} cm`,
        };
      },
    },
    {
      prompt: "Convert 3 km to metres.",
      changed: "Kilometres now.",
      answer: "3000 m",
      vary: (r) => {
        const x = r.bool() ? r.int(2, 15) : dec(r.int(11, 99), 1);
        return {
          prompt: `Convert ${tn(x)} km to metres.`,
          answer: `${tn(Number((x * 1000).toFixed(6)))} m`,
        };
      },
    },
    {
      prompt: "Convert 3 kg to grams.",
      changed: "Mass, not length.",
      answer: "3000 g",
      vary: (r) => {
        const x = r.bool() ? r.int(2, 15) : dec(r.int(11, 99), 1);
        return {
          prompt: `Convert ${tn(x)} kg to grams.`,
          answer: `${tn(Number((x * 1000).toFixed(6)))} g`,
        };
      },
    },
    {
      prompt: "Convert 3 mm to centimetres.",
      changed: "Small to big.",
      answer: "0.3 cm",
      vary: (r) => {
        const n = r.int(1, 99);
        if (n % 10 === 0) reject();
        return { prompt: `Convert ${n} mm to centimetres.`, answer: `${tn(dec(n, 1))} cm` };
      },
    },
    {
      prompt: "Convert 3000 ml to litres.",
      changed: "Small to big again.",
      answer: "3 l",
      vary: (r) => {
        const n = r.int(2, 30) * 500;
        return { prompt: `Convert ${tn(n)} ml to litres.`, answer: `${tn(n / 1000)} l` };
      },
    },
  ],
  unknown: [
    {
      prompt: "□ cm = 2.4 m. What is in the box?",
      answer: "240",
      vary: (r) => {
        const n = r.int(11, 99);
        if (n % 10 === 0) reject();
        return { prompt: `□ cm = ${tn(dec(n, 1))} m. What is in the box?`, answer: `${n * 10}` };
      },
    },
    {
      prompt: "5000 g = □ kg. What is in the box?",
      answer: "5",
      vary: (r) => {
        const n = r.int(2, 40) * 500;
        return { prompt: `${tn(n)} g = □ kg. What is in the box?`, answer: tn(n / 1000) };
      },
    },
    {
      prompt: "Which is longer: 0.5 km or 450 m?",
      answer: "0.5 km, which is 500 m",
      vary: (r) => {
        const k = r.int(1, 9);
        const m = k * 100 + r.pick([-50, -40, -30, 30, 40, 50]);
        const longer =
          k * 100 > m ? `0.${k} km, which is ${k * 100} m` : `${m} m: 0.${k} km is ${k * 100} m`;
        return { prompt: `Which is longer: 0.${k} km or ${m} m?`, answer: longer };
      },
    },
    {
      prompt: "1.2 litres take away 350 ml. How much is left?",
      answer: "850 ml",
      vary: (r) => {
        const l = r.int(11, 30);
        const ml = r.int(1, 9) * 50;
        const left = l * 100 - ml;
        return {
          prompt: `${tn(dec(l, 1))} litres take away ${ml} ml. How much is left?`,
          answer: `${tn(left)} ml`,
        };
      },
    },
  ],
  contexts: [
    {
      problem: "A recipe needs 0.25 kg of flour. How many grams is that?",
      steps: [
        { step: "How many small in one big", result: "1 kg = 1000 g" },
        { step: "Big to small: multiply", result: "$0.25 \\times 1000 = 250$ g" },
      ],
      answer: "250 g",
    },
    {
      problem: "A 2-litre bottle fills cups of 250 ml. How many cups?",
      steps: [
        { step: "Same units: big to small", result: "2 l = 2000 ml" },
        { step: "Share it out", result: "$2000 \\div 250 = 8$" },
      ],
      answer: "8 cups",
    },
  ],
  exit: [
    { prompt: "Convert 7 cm to millimetres.", answer: "70 mm" },
    { prompt: "□ m = 3.5 km. What is in the box?", answer: "3500" },
    { prompt: "A 1.5 l jug fills 300 ml glasses. How many glasses?", answer: "5" },
  ],
};

const areaVolume: TeachPlan = {
  lesson: "y7-measures/area-volume",
  preflight: [
    {
      prompt: "How many centimetres in 1 metre?",
      answer: "100 cm",
      reteach: "A metre stick has 100 centimetre marks.",
    },
    { prompt: "What is $10 \\times 10$?", answer: "$100$", reteach: "Ten tens make a hundred." },
    {
      prompt: "What is $10 \\times 10 \\times 10$?",
      answer: "$1000$",
      reteach: "$10 \\times 10 = 100$, then $100 \\times 10 = 1000$.",
    },
  ],
  problem: {
    title: "Carpet tiles",
    context: "A floor has an area of 3 m². Sam says that's 300 cm².",
    find: "The area in cm².",
    steps: [
      { step: "Find the length conversion", result: "1 m = 100 cm" },
      { step: "Area: square it", result: "1 m² = $100 \\times 100 = 10\\,000$ cm²" },
      { step: "Then multiply", result: "$3 \\times 10\\,000 = 30\\,000$ cm²" },
    ],
    answer: "30 000 cm². Sam used 100, not $100 \\times 100$.",
  },
  nonExample: {
    text: "Convert 3 m to centimetres.",
    why: "A length: just times by 100. Squaring is only for area units.",
  },
  hinge: {
    prompt: "How many mm² make 1 cm²?",
    options: [
      { text: "$10$", means: "Used the length conversion." },
      { text: "$1000$", means: "Cubed it: that's for volume." },
      { text: "$100$", correct: true, means: "$10 \\times 10$: a 10 mm by 10 mm square." },
    ],
  },
  faded: [
    {
      problem: "Convert 5 cm² to mm².",
      steps: [
        { step: "The length conversion", result: "1 cm = 10 mm" },
        { step: "Area: square it", result: "1 cm² = 100 mm²" },
        { step: "Multiply", result: "$5 \\times 100 = 500$ mm²" },
      ],
      answer: "500 mm²",
    },
    {
      problem: "Convert 2 m³ to cm³.",
      steps: [
        { step: "The length conversion", result: "1 m = 100 cm" },
        { step: "Volume: cube it", result: "1 m³ = 1 000 000 cm³" },
        { step: "Multiply", result: "2 000 000 cm³" },
      ],
      answer: "2 000 000 cm³",
    },
    {
      problem: "Convert 40 000 cm² to m².",
      steps: [
        { step: "The length conversion", result: "1 m = 100 cm" },
        { step: "Area: square it", result: "1 m² = 10 000 cm²" },
        { step: "Small to big: divide", result: "$40\\,000 \\div 10\\,000 = 4$ m²" },
      ],
      answer: "4 m²",
    },
  ],
  youDo: {
    problem: "Convert 6 cm² to mm².",
    steps: [
      { step: "The length conversion", result: "1 cm = 10 mm" },
      { step: "Area: square it", result: "1 cm² = 100 mm²" },
      { step: "Multiply", result: "$6 \\times 100 = 600$ mm²" },
    ],
    answer: "600 mm²",
  },
  change: [
    {
      prompt: "How many cm in 1 m?",
      answer: "100",
      vary: (r) => {
        const n = r.int(2, 12);
        return { prompt: `How many cm in ${n} m?`, answer: tn(n * 100) };
      },
    },
    {
      prompt: "How many cm² in 1 m²?",
      changed: "Area now.",
      answer: "10 000",
      vary: (r) => {
        const n = r.int(2, 12);
        return { prompt: `How many cm² in ${n} m²?`, answer: tn(n * 10000) };
      },
    },
    {
      prompt: "How many cm³ in 1 m³?",
      changed: "Volume now.",
      answer: "1 000 000",
      vary: (r) => {
        const n = r.int(2, 9);
        return { prompt: `How many cm³ in ${n} m³?`, answer: tn(n * 1000000) };
      },
    },
    {
      prompt: "How many mm² in 1 cm²?",
      changed: "Smaller units.",
      answer: "100",
      vary: (r) => {
        const n = r.int(2, 20);
        return { prompt: `How many mm² in ${n} cm²?`, answer: tn(n * 100) };
      },
    },
    {
      prompt: "How many mm³ in 1 cm³?",
      changed: "Volume in small units.",
      answer: "1000",
      vary: (r) => {
        const n = r.int(2, 20);
        return { prompt: `How many mm³ in ${n} cm³?`, answer: tn(n * 1000) };
      },
    },
  ],
  unknown: [
    {
      prompt: "□ cm² = 1 m². What is in the box?",
      answer: "10 000",
      vary: (r) => {
        const n = r.int(2, 12);
        return { prompt: `□ cm² = ${n} m². What is in the box?`, answer: tn(n * 10000) };
      },
    },
    {
      prompt: "3000 mm² = □ cm². What is in the box?",
      answer: "30",
      vary: (r) => {
        const n = r.int(2, 90);
        return { prompt: `${tn(n * 100)} mm² = □ cm². What is in the box?`, answer: `${n}` };
      },
    },
    {
      prompt: "1 litre is 1000 cm³. How many litres are in 1 m³?",
      answer: "1000",
      vary: (r) => {
        const n = r.int(2, 9);
        return {
          prompt: `1 litre is 1000 cm³. How many litres are in ${n} m³?`,
          answer: tn(n * 1000),
        };
      },
    },
    {
      prompt: "Which is bigger: 2 m² or 15 000 cm²?",
      answer: "2 m², which is 20 000 cm²",
      vary: (r) => {
        const a = r.int(1, 9);
        const b = a * 10000 + r.pick([-5000, -3000, 3000, 5000, 8000]);
        const answer =
          a * 10000 > b
            ? `${a} m², which is ${tn(a * 10000)} cm²`
            : `${tn(b)} cm²: ${a} m² is ${tn(a * 10000)} cm²`;
        return { prompt: `Which is bigger: ${a} m² or ${tn(b)} cm²?`, answer };
      },
    },
  ],
  contexts: [
    {
      problem: "A water tank holds 0.5 m³. How many cm³ is that?",
      steps: [
        { step: "Volume: cube the conversion", result: "1 m³ = 1 000 000 cm³" },
        { step: "Multiply", result: "500 000 cm³" },
      ],
      answer: "500 000 cm³",
    },
    {
      problem: "A poster has an area of 6000 cm². How many m² is that?",
      steps: [
        { step: "Area: square the conversion", result: "1 m² = 10 000 cm²" },
        { step: "Small to big: divide", result: "$6000 \\div 10\\,000 = 0.6$ m²" },
      ],
      answer: "0.6 m²",
    },
  ],
  exit: [
    { prompt: "Convert 2 cm² to mm².", answer: "200 mm²" },
    { prompt: "□ cm³ = 3 m³. What is in the box?", answer: "3 000 000" },
    { prompt: "A rug is 2.5 m². How many cm² is that?", answer: "25 000 cm²" },
  ],
};

const time: TeachPlan = {
  lesson: "y7-measures/time",
  preflight: [
    {
      prompt: "How many minutes in an hour?",
      answer: "$60$",
      reteach: "A clock face: 60 small marks for the minute hand to pass in an hour.",
    },
    {
      prompt: "What is half of 60?",
      answer: "$30$",
      reteach: "Half an hour is 30 minutes: the minute hand points to 6.",
    },
    {
      prompt: "What is $0.25 \\times 60$?",
      answer: "$15$",
      reteach: "0.25 is a quarter: a quarter of 60 is 15.",
    },
  ],
  problem: {
    title: "Film time",
    context: "A film starts at 7:45 pm and lasts 2.5 hours.",
    find: "When the film ends.",
    steps: [
      {
        step: "Hours to minutes: times by 60",
        result: "$0.5 \\times 60 = 30$: 2 hours 30 minutes",
      },
      { step: "Count on to the next hour", result: "7:45 + 15 min = 8:00" },
      { step: "Then the rest", result: "2 hours 15 minutes more: 10:15" },
    ],
    answer: "10:15 pm",
  },
  nonExample: {
    text: "Add 2.5 kg and 1.5 kg.",
    why: "Kilograms are metric: add them as decimals, 4 kg. Time works in 60s, not tens.",
  },
  hinge: {
    prompt: "How long is 2.25 hours?",
    options: [
      { text: "2 hours 25 minutes", means: "Read the .25 as 25 minutes." },
      { text: "2 hours 15 minutes", correct: true, means: "$0.25 \\times 60 = 15$ minutes." },
      { text: "225 minutes", means: "Lost the point: it's 135 minutes." },
    ],
  },
  faded: [
    {
      problem: "Write 1.5 hours in hours and minutes.",
      steps: [
        { step: "The whole hours", result: "1 hour" },
        { step: "The decimal part, times 60", result: "$0.5 \\times 60 = 30$ minutes" },
      ],
      answer: "1 hour 30 minutes",
    },
    {
      problem: "Write 150 minutes in hours and minutes.",
      steps: [
        { step: "Minutes to hours: divide by 60", result: "2 hours, 30 left over" },
        { step: "Write it", result: "2 hours 30 minutes" },
      ],
      answer: "2 hours 30 minutes",
    },
    {
      problem: "A lesson starts at 9:40 and lasts 1 hour 35 minutes. When does it end?",
      steps: [
        { step: "Count on to the next hour", result: "9:40 + 20 min = 10:00" },
        { step: "Then the rest", result: "1 hour 15 minutes more: 11:15" },
      ],
      answer: "11:15",
    },
  ],
  youDo: {
    problem: "Write 4.3 hours in hours and minutes.",
    steps: [
      { step: "The whole hours", result: "4 hours" },
      { step: "The decimal part, times 60", result: "$0.3 \\times 60 = 18$ minutes" },
    ],
    answer: "4 hours 18 minutes",
  },
  change: [
    {
      prompt: "Write 1.5 hours in hours and minutes.",
      answer: "1 h 30 min",
      vary: (r) => {
        const h = r.int(1, 9);
        return { prompt: `Write ${h}.5 hours in hours and minutes.`, answer: `${h} h 30 min` };
      },
    },
    {
      prompt: "Write 1.25 hours in hours and minutes.",
      changed: "A quarter, not a half.",
      answer: "1 h 15 min",
      vary: (r) => {
        const h = r.int(1, 9);
        return { prompt: `Write ${h}.25 hours in hours and minutes.`, answer: `${h} h 15 min` };
      },
    },
    {
      prompt: "Write 1.75 hours in hours and minutes.",
      changed: "Three quarters.",
      answer: "1 h 45 min",
      vary: (r) => {
        const h = r.int(1, 9);
        return { prompt: `Write ${h}.75 hours in hours and minutes.`, answer: `${h} h 45 min` };
      },
    },
    {
      prompt: "Write 1.1 hours in hours and minutes.",
      changed: "A tenth.",
      answer: "1 h 6 min",
      vary: (r) => {
        const [h, t] = [r.int(1, 9), r.pick([1, 2, 3, 4, 6, 7, 8, 9])];
        return {
          prompt: `Write ${h}.${t} hours in hours and minutes.`,
          answer: `${h} h ${6 * t} min`,
        };
      },
    },
    {
      prompt: "Write 90 minutes in hours.",
      changed: "The other way round.",
      answer: "1.5 hours",
      vary: (r) => {
        const m = r.pick([30, 45, 75, 105, 120, 135, 150, 165, 180, 210, 225, 36, 84]);
        return { prompt: `Write ${m} minutes in hours.`, answer: `${tn(m / 60)} hours` };
      },
    },
  ],
  unknown: [
    {
      prompt: "□ minutes = 2.5 hours. What is in the box?",
      answer: "150",
      vary: (r) => {
        const q = r.pick([0.5, 1.5, 2.5, 3.5, 1.25, 2.75, 0.75, 1.2, 3.25, 4.5, 0.1]);
        return {
          prompt: `□ minutes = ${tn(q)} hours. What is in the box?`,
          answer: `${Math.round(q * 60)}`,
        };
      },
    },
    {
      prompt: "45 minutes = □ hours. What is in the box?",
      answer: "0.75",
      vary: (r) => {
        const m = r.pick([15, 30, 45, 6, 12, 18, 24, 36, 42, 48, 54, 90]);
        return { prompt: `${m} minutes = □ hours. What is in the box?`, answer: tn(m / 60) };
      },
    },
    {
      prompt: "A train leaves at 10:50 and arrives at 12:15. How long is the journey?",
      answer: "1 h 25 min",
      vary: (r) => {
        const start = r.int(6 * 12, 20 * 12) * 5;
        const length = r.int(7, 40) * 5;
        const clock = (t: number) => `${Math.floor(t / 60)}:${String(t % 60).padStart(2, "0")}`;
        if (Math.floor(start / 60) === Math.floor((start + length) / 60)) reject();
        const h = Math.floor(length / 60);
        const mins = length % 60;
        return {
          prompt: `A train leaves at ${clock(start)} and arrives at ${clock(start + length)}. How long is the journey?`,
          answer: h ? `${h} h ${mins} min` : `${mins} min`,
        };
      },
    },
    {
      prompt: "A walk ends at 3:10 after 1 hour 45 minutes. When did it start?",
      answer: "1:25",
      vary: (r) => {
        const end = r.int(2 * 12, 11 * 12) * 5;
        const [h, mins] = [r.int(1, 2), r.pick([15, 20, 25, 35, 40, 45, 50])];
        const start = end - h * 60 - mins;
        const clock = (t: number) => `${Math.floor(t / 60)}:${String(t % 60).padStart(2, "0")}`;
        if (start < 60 || end % 60 >= mins) reject();
        return {
          prompt: `A walk ends at ${clock(end)} after ${h} hour${h > 1 ? "s" : ""} ${mins} minutes. When did it start?`,
          answer: clock(start),
        };
      },
    },
  ],
  contexts: [
    {
      problem: "A bus leaves at 11:35. The journey takes 50 minutes. When does it arrive?",
      steps: [
        { step: "Count on to the next hour", result: "11:35 + 25 min = 12:00" },
        { step: "Then the rest", result: "25 minutes more: 12:25" },
      ],
      answer: "12:25",
    },
    {
      problem: "A swimmer trains for 1.2 hours. How many minutes is that?",
      steps: [
        { step: "Hours to minutes: times by 60", result: "$1.2 \\times 60 = 72$" },
        { step: "In hours and minutes", result: "1 hour 12 minutes" },
      ],
      answer: "72 minutes",
    },
  ],
  exit: [
    { prompt: "Write 2.5 hours in hours and minutes.", answer: "2 h 30 min" },
    { prompt: "0.4 hours = □ minutes. What is in the box?", answer: "24" },
    { prompt: "A match starts at 8:50 and lasts 1 h 20 min. When does it end?", answer: "10:10" },
  ],
};

export const y7MeasuresPlans: TeachPlan[] = [metric, areaVolume, time];
