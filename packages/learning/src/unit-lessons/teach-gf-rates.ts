// Teacher plans for GCSE Foundation, Compound measures and rates: converting compound units,
// speed, pay and unit pricing, density, pressure and gradient as a rate. Each opens with the pupil
// lesson's real-world problem.
import type { TeachPlan } from "./teach-plan.ts";
import { tn, round, fixed, hcfOf, range, reject, draw, gbp } from "./vary.ts";

const units: TeachPlan = {
  lesson: "gf-rates/units",
  preflight: [
    {
      prompt: "1 hour in seconds?",
      answer: "3600",
      reteach: "60 minutes of 60 seconds: $60 \\times 60$.",
    },
    { prompt: "30 m in km?", answer: "0.03", reteach: "1000 m in a kilometre: divide by 1000." },
    {
      prompt: "$30 \\times 3.6$",
      answer: "108",
      reteach: "$30 \\times 3 = 90$, $30 \\times 0.6 = 18$.",
    },
  ],
  problem: {
    title: "The cheetah",
    context: "A cheetah runs at 30 m/s. A car on the motorway goes 110 km/h.",
    find: "Which is faster.",
    steps: [
      { step: "Shortcut: m/s to km/h × 3.6", result: "$30 \\times 3.6 = 108$ km/h" },
      { step: "Compare", result: "108 < 110" },
    ],
    answer: "The car",
  },
  nonExample: {
    text: "Two cars at 100 km/h and 110 km/h.",
    why: "Same units: compare at once.",
  },
  hinge: {
    prompt: "54 km/h in m/s is…",
    options: [
      { text: "900", means: "Used 60 seconds in an hour." },
      { text: "15", correct: true, means: "$54 \\div 3.6$." },
      { text: "194.4", means: "Multiplied by 3.6." },
    ],
  },
  faded: [
    {
      problem: "10 m/s in km/h.",
      steps: [
        { step: "× 3.6", result: "36" },
        { step: "So", result: "36 km/h" },
      ],
      answer: "36 km/h",
    },
    {
      problem: "36 km/h in m/s.",
      steps: [
        { step: "÷ 3.6", result: "10" },
        { step: "So", result: "10 m/s" },
      ],
      answer: "10 m/s",
    },
    {
      problem: "5 litres per minute in litres per hour.",
      steps: [
        { step: "Top", result: "stays litres" },
        { step: "Bottom", result: "60 minutes in an hour" },
        { step: "× 60", result: "300" },
      ],
      answer: "300 litres per hour",
    },
  ],
  youDo: {
    problem: "A horse gallops at 15 m/s. A cyclist rides at 50 km/h. Which is faster?",
    steps: [
      { step: "Shortcut: × 3.6", result: "$15 \\times 3.6 = 54$ km/h" },
      { step: "Compare", result: "54 > 50" },
    ],
    answer: "The horse",
  },
  change: [
    {
      prompt: "20 m/s or 70 km/h?",
      answer: "20 m/s (72 km/h)",
      vary: (r) => {
        const v = r.int(5, 40);
        const k = round(3.6 * v, 1);
        const o = Math.round(k) + r.pick([-6, -4, -2, 2, 4, 6]);
        return {
          prompt: `${v} m/s or ${o} km/h?`,
          answer: k > o ? `${v} m/s (${tn(k)} km/h)` : `${o} km/h`,
        };
      },
    },
    {
      prompt: "20 m/s or 75 km/h?",
      changed: "75.",
      answer: "75 km/h",
      vary: (r) => {
        const v = r.int(5, 40);
        const k = round(3.6 * v, 1);
        const o = Math.round(k) + r.pick([-6, -4, -2, 2, 4, 6]);
        return {
          prompt: `${v} m/s or ${o} km/h?`,
          answer: k > o ? `${v} m/s (${tn(k)} km/h)` : `${o} km/h`,
        };
      },
    },
    {
      prompt: "20 m/s or 72 km/h?",
      changed: "72.",
      answer: "The same",
      vary: (r) => {
        const v = 5 * r.int(1, 8);
        return { prompt: `${v} m/s or ${18 * (v / 5)} km/h?`, answer: "The same" };
      },
    },
    {
      prompt: "15 m/s or 50 km/h?",
      changed: "15 m/s.",
      answer: "15 m/s (54 km/h)",
      vary: (r) => {
        const v = r.int(5, 40);
        const k = round(3.6 * v, 1);
        const o = Math.round(k) + r.pick([-6, -4, -2, 2, 4, 6]);
        return {
          prompt: `${v} m/s or ${o} km/h?`,
          answer: k > o ? `${v} m/s (${tn(k)} km/h)` : `${o} km/h`,
        };
      },
    },
    {
      prompt: "25 m/s or 90 km/h?",
      changed: "25.",
      answer: "The same",
      vary: (r) => {
        const v = 5 * r.int(1, 8);
        return { prompt: `${v} m/s or ${18 * (v / 5)} km/h?`, answer: "The same" };
      },
    },
  ],
  unknown: [
    { prompt: "m/s to km/h:", answer: "× 3.6" },
    {
      prompt: "□ m/s = 72 km/h.",
      answer: "20",
      vary: (r) => {
        const v = 5 * r.int(1, 8);
        return { prompt: `□ m/s = ${18 * (v / 5)} km/h.`, answer: `${v}` };
      },
    },
    { prompt: "Why 3.6?", answer: "3600 s in an hour ÷ 1000 m in a km" },
    {
      prompt: "1 g/cm³ in kg/m³?",
      answer: "1000",
      vary: (r) => {
        const d = r.pick([0.5, 0.8, 0.9, 1.5, 2, 2.7, 7.8, 11.3, 19.3]);
        return { prompt: `${tn(d)} g/cm³ in kg/m³?`, answer: tn(d * 1000) };
      },
    },
  ],
  contexts: [
    {
      problem: "A lift rises 2 m/s. How many km/h?",
      steps: [
        { step: "× 3.6", result: "7.2" },
        { step: "So", result: "7.2 km/h" },
      ],
      answer: "7.2 km/h",
    },
    {
      problem: "A tap drips 0.5 ml a second. How many litres a day?",
      steps: [
        { step: "Seconds a day", result: "86 400" },
        { step: "× 0.5 ÷ 1000", result: "43.2" },
      ],
      answer: "43.2 litres",
    },
  ],
  exit: [
    { prompt: "10 m/s in km/h", answer: "36" },
    { prompt: "36 km/h in m/s", answer: "10" },
    {
      prompt: "A runner goes 6 m/s. A scooter 20 km/h. Which is faster?",
      answer: "The runner (21.6 km/h)",
    },
  ],
};

const speed: TeachPlan = {
  lesson: "gf-rates/speed",
  preflight: [
    {
      prompt: "From 09:40 to 11:25, in minutes?",
      answer: "105",
      reteach: "To 10:40 is 60; to 11:25 is 45 more.",
    },
    {
      prompt: "105 minutes in hours?",
      answer: "1.75",
      reteach: "$105 \\div 60$: 1 hour and 45 minutes, 1.75.",
    },
    { prompt: "$210 \\div 1.75$", answer: "120", reteach: "Times both by 4: $840 \\div 7 = 120$." },
  ],
  problem: {
    title: "The train timetable",
    context: "A train leaves at 09:40 and arrives at 11:25. It goes 210 km.",
    find: "Its average speed.",
    steps: [
      { step: "Minutes to hours: ÷ 60", result: "105 min = 1.75 h" },
      { step: "Pick the version", result: "speed = distance ÷ time" },
      { step: "km and hours give km/h", result: "$210 \\div 1.75 = 120$" },
    ],
    answer: "120 km/h",
  },
  nonExample: {
    text: "A train goes 210 km in 2 hours.",
    why: "Time already in hours: divide straight away.",
  },
  hinge: {
    prompt: "90 km at 60 km/h takes…",
    options: [
      { text: "1 h 50 min", means: "Read 0.5 h as 50 minutes." },
      { text: "1 h 30 min", correct: true, means: "0.5 h is 30 min." },
      { text: "1.5 min", means: "Lost the hours." },
    ],
  },
  faded: [
    {
      problem: "100 km in 2 h. Speed?",
      steps: [
        { step: "÷", result: "$100 \\div 2$" },
        { step: "So", result: "50 km/h" },
      ],
      answer: "50 km/h",
    },
    {
      problem: "70 km/h for 30 min. Distance?",
      steps: [
        { step: "Hours", result: "0.5" },
        { step: "×", result: "35 km" },
      ],
      answer: "35 km",
    },
    {
      problem: "120 km at 80 km/h. Time?",
      steps: [
        { step: "÷", result: "$120 \\div 80$" },
        { step: "Hours", result: "1.5" },
        { step: "In words", result: "1 h 30 min" },
      ],
      answer: "1.5 h",
    },
  ],
  youDo: {
    problem: "A coach leaves at 13:50 and arrives at 16:05, covering 180 km. Its average speed?",
    steps: [
      { step: "Minutes to hours: ÷ 60", result: "135 min = 2.25 h" },
      { step: "Pick the version", result: "distance ÷ time" },
      { step: "km and hours give km/h", result: "$180 \\div 2.25 = 80$" },
    ],
    answer: "80 km/h",
  },
  change: [
    {
      prompt: "90 km at 60 km/h?",
      answer: "1 h 30 min",
      vary: (r) => {
        const [s, m] = [10 * r.int(3, 12), 15 * r.int(2, 16)];
        const d = (s * m) / 60;
        if (!Number.isInteger(d)) reject();
        const [h, rest] = [Math.floor(m / 60), m % 60];
        return {
          prompt: `${d} km at ${s} km/h?`,
          answer: [h ? `${h} h` : "", rest ? `${rest} min` : ""].filter(Boolean).join(" "),
        };
      },
    },
    {
      prompt: "90 km at 40 km/h?",
      changed: "Slower.",
      answer: "2 h 15 min",
      vary: (r) => {
        const [s, m] = [10 * r.int(3, 12), 15 * r.int(2, 16)];
        const d = (s * m) / 60;
        if (!Number.isInteger(d)) reject();
        const [h, rest] = [Math.floor(m / 60), m % 60];
        return {
          prompt: `${d} km at ${s} km/h?`,
          answer: [h ? `${h} h` : "", rest ? `${rest} min` : ""].filter(Boolean).join(" "),
        };
      },
    },
    {
      prompt: "90 km at 120 km/h?",
      changed: "Faster.",
      answer: "45 min",
      vary: (r) => {
        const [s, m] = [10 * r.int(3, 12), 15 * r.int(1, 3)];
        const d = (s * m) / 60;
        if (!Number.isInteger(d)) reject();
        return { prompt: `${d} km at ${s} km/h?`, answer: `${m} min` };
      },
    },
    {
      prompt: "45 km at 60 km/h?",
      changed: "Shorter.",
      answer: "45 min",
      vary: (r) => {
        const [s, m] = [10 * r.int(3, 12), 5 * r.int(2, 11)];
        const d = (s * m) / 60;
        if (!Number.isInteger(d)) reject();
        return { prompt: `${d} km at ${s} km/h?`, answer: `${m} min` };
      },
    },
    {
      prompt: "90 km at 45 km/h?",
      changed: "45.",
      answer: "2 h",
      vary: (r) => {
        const [s, h] = [5 * r.int(6, 24), r.int(2, 5)];
        return { prompt: `${s * h} km at ${s} km/h?`, answer: `${h} h` };
      },
    },
  ],
  unknown: [
    { prompt: "Distance = …", answer: "Speed × time" },
    {
      prompt: "20 minutes as a decimal of an hour?",
      answer: "0.333…",
      vary: (r) => {
        const m = 5 * r.int(1, 11);
        const recurring = (60 / hcfOf(m, 60)) % 3 === 0;
        return {
          prompt: `${m} minutes as a decimal of an hour?`,
          answer: recurring ? `${fixed(m / 60, 3)}…` : tn(m / 60),
        };
      },
    },
    {
      prompt: "60 km/h for 20 min. Distance?",
      answer: "20 km",
      vary: (r) => {
        const [s, m] = [6 * r.int(5, 20), 10 * r.int(1, 5)];
        return { prompt: `${s} km/h for ${m} min. Distance?`, answer: `${tn((s * m) / 60)} km` };
      },
    },
    {
      prompt: "A 3-hour trip at 50 km/h. Distance?",
      answer: "150 km",
      vary: (r) => {
        const [h, s] = [r.int(2, 6), 5 * r.int(6, 24)];
        return { prompt: `A ${h}-hour trip at ${s} km/h. Distance?`, answer: `${h * s} km` };
      },
    },
  ],
  contexts: [
    {
      problem: "A plane flies 1500 km at 600 km/h. Leaves 14:00. Arrives?",
      steps: [
        { step: "Time", result: "2.5 h" },
        { step: "Add", result: "16:30" },
      ],
      answer: "16:30",
    },
    {
      problem: "A walker does 5 km/h for 1 h 24 min. Distance?",
      steps: [
        { step: "Hours", result: "1.4" },
        { step: "×", result: "7 km" },
      ],
      answer: "7 km",
    },
  ],
  exit: [
    { prompt: "100 km in 2 h", answer: "50 km/h" },
    { prompt: "70 km/h for 30 min", answer: "35 km" },
    {
      prompt: "A bus leaves 08:15 and arrives 09:00, covering 30 km. Average speed?",
      answer: "40 km/h",
    },
  ],
};

const payPricing: TeachPlan = {
  lesson: "gf-rates/pay-pricing",
  preflight: [
    { prompt: "$432 \\div 36$", answer: "12", reteach: "$36 \\times 12 = 432$: count up in 36s." },
    { prompt: "$11.75 \\times 4$", answer: "47", reteach: "Double twice: 23.50, then 47." },
    { prompt: "Cheaper each: 70p or 75p?", answer: "70p", reteach: "Fewer pence means cheaper." },
  ],
  problem: {
    title: "The job offer",
    context: "Job A pays £432 for a 36-hour week. Job B pays £11.75 an hour.",
    find: "Which pays more per hour.",
    steps: [
      { step: "Divide: total ÷ hours", result: "$432 \\div 36 = £12$" },
      { step: "Same units", result: "£12 vs £11.75 an hour" },
      { step: "Compare", result: "A" },
    ],
    answer: "Job A: £12 an hour",
  },
  nonExample: {
    text: "Job A £12 an hour, Job B £11.75 an hour.",
    why: "Already per hour: compare straight away.",
  },
  hinge: {
    prompt: "Better value: 4 for £3, or 6 for £4.20?",
    options: [
      { text: "4 for £3", means: "Picked the higher price each." },
      { text: "6 for £4.20", correct: true, means: "70p each vs 75p." },
      { text: "The same", means: "They differ by 5p each." },
    ],
  },
  faded: [
    {
      problem: "£300 for 25 hours. Per hour?",
      steps: [
        { step: "÷", result: "$300 \\div 25$" },
        { step: "So", result: "£12" },
      ],
      answer: "£12",
    },
    {
      problem: "Better: 3 for £1.50 or 5 for £2.40?",
      steps: [
        { step: "Each", result: "50p; 48p" },
        { step: "Cheaper", result: "5 for £2.40" },
      ],
      answer: "5 for £2.40",
    },
    {
      problem: "£10 an hour; double time for 3 hours.",
      steps: [
        { step: "Double time", result: "£20 an hour" },
        { step: "× 3", result: "£60" },
        { step: "So", result: "£60" },
      ],
      answer: "£60",
    },
  ],
  youDo: {
    problem: "Squash: 1.5 litres for £1.80, or 2 litres for £2.30. Which is better value?",
    steps: [
      { step: "Divide: cost ÷ amount", result: "£1.20 a litre; £1.15 a litre" },
      { step: "Same units", result: "both per litre" },
      { step: "Less per unit", result: "2 litres" },
    ],
    answer: "2 litres for £2.30",
  },
  change: [
    {
      prompt: "4 for £3, or 6 for £4.20?",
      answer: "6 for £4.20",
      vary: (r) => {
        const [n1, n2] = draw(r, range(2, 10), 2);
        const [e1, e2] = draw(
          r,
          range(10, 30).map((k) => 5 * k),
          2,
        );
        const [one, two] = [`${n1} for ${gbp(n1 * e1)}`, `${n2} for ${gbp(n2 * e2)}`];
        return { prompt: `${one}, or ${two}?`, answer: e1 < e2 ? one : two };
      },
    },
    {
      prompt: "4 for £3, or 6 for £4.80?",
      changed: "£4.80.",
      answer: "4 for £3",
      vary: (r) => {
        const [n1, n2] = draw(r, range(2, 10), 2);
        const [e1, e2] = draw(
          r,
          range(10, 30).map((k) => 5 * k),
          2,
        );
        const [one, two] = [`${n1} for ${gbp(n1 * e1)}`, `${n2} for ${gbp(n2 * e2)}`];
        return { prompt: `${one}, or ${two}?`, answer: e1 < e2 ? one : two };
      },
    },
    {
      prompt: "4 for £3, or 6 for £4.50?",
      changed: "£4.50.",
      answer: "The same",
      vary: (r) => {
        const [n1, n2] = draw(r, range(2, 10), 2);
        const e = 5 * r.int(10, 30);
        return {
          prompt: `${n1} for ${gbp(n1 * e)}, or ${n2} for ${gbp(n2 * e)}?`,
          answer: "The same",
        };
      },
    },
    {
      prompt: "4 for £3, or 8 for £5.60?",
      changed: "8.",
      answer: "8 for £5.60",
      vary: (r) => {
        const [n1, n2] = draw(r, range(2, 10), 2);
        const [e1, e2] = draw(
          r,
          range(10, 30).map((k) => 5 * k),
          2,
        );
        const [one, two] = [`${n1} for ${gbp(n1 * e1)}`, `${n2} for ${gbp(n2 * e2)}`];
        return { prompt: `${one}, or ${two}?`, answer: e1 < e2 ? one : two };
      },
    },
    {
      prompt: "4 for £3, or 10 for £8?",
      changed: "10.",
      answer: "4 for £3",
      vary: (r) => {
        const [n1, n2] = draw(r, range(2, 10), 2);
        const [e1, e2] = draw(
          r,
          range(10, 30).map((k) => 5 * k),
          2,
        );
        const [one, two] = [`${n1} for ${gbp(n1 * e1)}`, `${n2} for ${gbp(n2 * e2)}`];
        return { prompt: `${one}, or ${two}?`, answer: e1 < e2 ? one : two };
      },
    },
  ],
  unknown: [
    {
      prompt: "£9.50 an hour for □ hours is £152.",
      answer: "16",
      vary: (r) => {
        const [p, h] = [50 * r.int(16, 30), r.int(4, 40)];
        return { prompt: `${gbp(p)} an hour for □ hours is ${gbp(p * h)}.`, answer: `${h}` };
      },
    },
    {
      prompt: "Time and a half on £12 an hour?",
      answer: "£18 an hour",
      vary: (r) => {
        const p = 50 * r.int(16, 30);
        const double = r.bool();
        return {
          prompt: `${double ? "Double time" : "Time and a half"} on ${gbp(p)} an hour?`,
          answer: `${gbp(double ? 2 * p : 1.5 * p)} an hour`,
        };
      },
    },
    { prompt: "Which unit makes comparing easy?", answer: "The same unit: per item, per kg…" },
    {
      prompt: "£2.40 for 500 g: price per kg?",
      answer: "£4.80",
      vary: (r) => {
        const [g, p] = [r.pick([100, 200, 250, 500]), 10 * r.int(5, 40)];
        return { prompt: `${gbp(p, true)} for ${g} g: price per kg?`, answer: gbp((p * 1000) / g) };
      },
    },
  ],
  contexts: [
    {
      problem:
        "A plumber charges £135 for 3 hours; another £40 an hour. Which is cheaper per hour?",
      steps: [
        { step: "First", result: "£45 an hour" },
        { step: "Compare", result: "£40 is less" },
      ],
      answer: "The £40 an hour plumber",
    },
    {
      problem: "Rice: 2 kg for £3.50, or 5 kg for £8. Better value?",
      steps: [
        { step: "Per kg", result: "£1.75; £1.60" },
        { step: "Cheaper", result: "5 kg" },
      ],
      answer: "5 kg for £8",
    },
  ],
  exit: [
    { prompt: "£300 for 25 hours: per hour?", answer: "£12" },
    { prompt: "Better: 3 for £1.50 or 5 for £2.40?", answer: "5 for £2.40" },
    { prompt: "Cereal: 500 g for £2.10 or 750 g for £3. Better value?", answer: "750 g for £3" },
  ],
};

const density: TeachPlan = {
  lesson: "gf-rates/density",
  preflight: [
    {
      prompt: "Volume of a 2 × 5 × 10 cm bar?",
      answer: "100 cm³",
      reteach: "Length × width × height: $2 \\times 5 \\times 10$.",
    },
    {
      prompt: "$1930 \\div 100$",
      answer: "19.3",
      reteach: "Divide by 100: digits move two places right.",
    },
    {
      prompt: "$0.7 \\times 40$",
      answer: "28",
      reteach: "$7 \\times 4 = 28$, and $0.7 \\times 40$ is the same.",
    },
  ],
  problem: {
    title: "The gold bar",
    context: "A gold bar is 2 cm by 5 cm by 10 cm. Its mass is 1930 g.",
    find: "Its density.",
    steps: [
      { step: "Volume", result: "100 cm³" },
      { step: "Density = mass ÷ volume", result: "$1930 \\div 100$" },
      { step: "Units", result: "19.3 g/cm³" },
    ],
    answer: "19.3 g/cm³",
  },
  nonExample: {
    text: "Find the bar's mass on a scale.",
    why: "Just a reading: no volume, no density.",
  },
  hinge: {
    prompt: "Oak: 0.7 g/cm³. Mass of 40 cm³?",
    options: [
      { text: "2.8 g", means: "Slipped a decimal place." },
      { text: "28 g", correct: true, means: "$0.7 \\times 40$." },
      { text: "57.1 g", means: "Divided." },
    ],
  },
  faded: [
    {
      problem: "Mass 60 g, volume 20 cm³. Density?",
      steps: [
        { step: "÷", result: "$60 \\div 20$" },
        { step: "So", result: "3 g/cm³" },
      ],
      answer: "3 g/cm³",
    },
    {
      problem: "Density 4, volume 15. Mass?",
      steps: [
        { step: "×", result: "$4 \\times 15$" },
        { step: "So", result: "60 g" },
      ],
      answer: "60 g",
    },
    {
      problem: "Density 5, mass 40. Volume?",
      steps: [
        { step: "Volume = mass ÷ density", result: "$40 \\div 5$" },
        { step: "So", result: "8" },
        { step: "Units", result: "8 cm³" },
      ],
      answer: "8 cm³",
    },
  ],
  youDo: {
    problem:
      "A stone has mass 270 g and volume 100 cm³. Its density? Will it float in water (1 g/cm³)?",
    steps: [
      { step: "Density = mass ÷ volume", result: "2.7 g/cm³" },
      { step: "Compare", result: "2.7 > 1" },
      { step: "So", result: "it sinks" },
    ],
    answer: "2.7 g/cm³; it sinks",
  },
  change: [
    {
      prompt: "0.7 g/cm³, 40 cm³: mass?",
      answer: "28 g",
      vary: (r) => {
        const [d, v] = [r.int(2, 99) / 10, 10 * r.int(1, 10)];
        return { prompt: `${tn(d)} g/cm³, ${v} cm³: mass?`, answer: `${tn(d * v)} g` };
      },
    },
    {
      prompt: "80 cm³?",
      changed: "Double.",
      answer: "56 g",
      vary: (r) => {
        const [d, v] = [r.int(2, 99) / 10, 10 * r.int(1, 10)];
        return { prompt: `${tn(d)} g/cm³, ${v} cm³: mass?`, answer: `${tn(d * v)} g` };
      },
    },
    {
      prompt: "0.7, 35 g: volume?",
      changed: "Volume.",
      answer: "50 cm³",
      vary: (r) => {
        const [d, v] = [r.int(2, 9) / 10, 10 * r.int(1, 10)];
        return { prompt: `${tn(d)} g/cm³, ${tn(d * v)} g: volume?`, answer: `${v} cm³` };
      },
    },
    {
      prompt: "2, 35 g: volume?",
      changed: "Density 2.",
      answer: "17.5 cm³",
      vary: (r) => {
        const [d, m] = [r.int(2, 8), r.int(5, 60)];
        if (m % d === 0) reject();
        return { prompt: `${d} g/cm³, ${m} g: volume?`, answer: `${tn(round(m / d, 2))} cm³` };
      },
    },
    {
      prompt: "35 g, 50 cm³: density?",
      changed: "Density.",
      answer: "0.7 g/cm³",
      vary: (r) => {
        const [d, v] = [r.int(2, 99) / 10, 10 * r.int(1, 10)];
        return { prompt: `${tn(d * v)} g, ${v} cm³: density?`, answer: `${tn(d)} g/cm³` };
      },
    },
  ],
  unknown: [
    { prompt: "Two objects, same size: denser one is…", answer: "Heavier" },
    {
      prompt: "Density 8, mass 400. Volume?",
      answer: "50 cm³",
      vary: (r) => {
        const [d, v] = [r.int(2, 12), 10 * r.int(1, 20)];
        return { prompt: `Density ${d}, mass ${d * v}. Volume?`, answer: `${v} cm³` };
      },
    },
    {
      prompt: "Which floats in water: 0.9 or 1.2 g/cm³?",
      answer: "0.9",
      vary: (r) => {
        const [a, b] = [r.int(1, 9) / 10, r.int(11, 30) / 10];
        const [one, two] = r.bool() ? [a, b] : [b, a];
        return { prompt: `Which floats in water: ${tn(one)} or ${tn(two)} g/cm³?`, answer: tn(a) };
      },
    },
    {
      prompt: "1 kg of feathers or 1 kg of iron: heavier?",
      answer: "Neither",
      vary: (r) => {
        const [n, unit] = [r.int(1, 20), r.pick(["kg", "g"])];
        const [a, b] = r.pick([
          ["feathers", "iron"],
          ["cotton wool", "lead"],
          ["popcorn", "bricks"],
        ] as const);
        return {
          prompt: `${n} ${unit} of ${a} or ${n} ${unit} of ${b}: heavier?`,
          answer: "Neither",
        };
      },
    },
  ],
  contexts: [
    {
      problem: "A 500 cm³ block of ice has density 0.92 g/cm³. Its mass?",
      steps: [
        { step: "×", result: "$0.92 \\times 500$" },
        { step: "So", result: "460 g" },
      ],
      answer: "460 g",
    },
    {
      problem: "Petrol has density 0.75 kg/litre. A 40-litre tank holds what mass?",
      steps: [
        { step: "×", result: "$0.75 \\times 40$" },
        { step: "So", result: "30 kg" },
      ],
      answer: "30 kg",
    },
  ],
  exit: [
    { prompt: "Mass 60 g, volume 20 cm³: density?", answer: "3 g/cm³" },
    { prompt: "Density 5, mass 40: volume?", answer: "8 cm³" },
    { prompt: "A 3 cm³ silver ring has density 10.5 g/cm³. Its mass?", answer: "31.5 g" },
  ],
};

const pressure: TeachPlan = {
  lesson: "gf-rates/pressure",
  preflight: [
    { prompt: "$600 \\div 0.2$", answer: "3000", reteach: "Times both by 10: $6000 \\div 2$." },
    {
      prompt: "$600 \\div 0.03$",
      answer: "20 000",
      reteach: "Times both by 100: $60\\,000 \\div 3$.",
    },
    { prompt: "$300 \\div 0.5$", answer: "600", reteach: "Dividing by a half doubles." },
  ],
  problem: {
    title: "Snowshoes",
    context: "A 600 N walker sinks into snow in boots (0.03 m²) but not in snowshoes (0.2 m²).",
    find: "The pressure each time.",
    steps: [
      { step: "Pressure = force ÷ area", result: "for each" },
      { step: "Boots", result: "$600 \\div 0.03 = 20\\,000$" },
      { step: "Snowshoes", result: "$600 \\div 0.2 = 3000$" },
    ],
    answer: "20 000 N/m² and 3000 N/m²",
  },
  nonExample: {
    text: "The walker's weight: 600 N.",
    why: "That's force, not pressure: no area.",
  },
  hinge: {
    prompt: "300 N on 0.5 m². The pressure is…",
    options: [
      { text: "150 N/m²", means: "Multiplied by 0.5." },
      { text: "600 N/m²", correct: true, means: "Dividing by 0.5 doubles." },
      { text: "0.0017 N/m²", means: "Divided area by force." },
    ],
  },
  faded: [
    {
      problem: "100 N on 2 m².",
      steps: [
        { step: "÷", result: "$100 \\div 2$" },
        { step: "So", result: "50 N/m²" },
      ],
      answer: "50 N/m²",
    },
    {
      problem: "Pressure 40, area 5. Force?",
      steps: [
        { step: "×", result: "$40 \\times 5$" },
        { step: "So", result: "200 N" },
      ],
      answer: "200 N",
    },
    {
      problem: "Pressure 600 N/m² from 1500 N. Area?",
      steps: [
        { step: "Area = force ÷ pressure", result: "$1500 \\div 600$" },
        { step: "So", result: "2.5" },
        { step: "Units", result: "2.5 m²" },
      ],
      answer: "2.5 m²",
    },
  ],
  youDo: {
    problem: "A 12 000 N car rests on 4 tyres, each touching 0.015 m². The pressure on the road?",
    steps: [
      { step: "Pressure = force ÷ area", result: "total area 0.06 m²" },
      { step: "Divide", result: "$12\\,000 \\div 0.06$" },
      { step: "So", result: "200 000 N/m²" },
    ],
    answer: "200 000 N/m²",
  },
  change: [
    {
      prompt: "300 N on 0.5 m²: pressure?",
      answer: "600 N/m²",
      vary: (r) => {
        const [a, p] = [r.pick([0.25, 0.5, 2, 4, 5]), 50 * r.int(1, 20)];
        return { prompt: `${tn(a * p)} N on ${tn(a)} m²: pressure?`, answer: `${tn(p)} N/m²` };
      },
    },
    {
      prompt: "600 N/m² on 2 m²: force?",
      changed: "Force.",
      answer: "1200 N",
      vary: (r) => {
        const [a, p] = [r.pick([0.5, 1.5, 2, 3, 4]), 50 * r.int(1, 20)];
        return { prompt: `${tn(p)} N/m² on ${tn(a)} m²: force?`, answer: `${tn(a * p)} N` };
      },
    },
    {
      prompt: "600 N/m² from 300 N: area?",
      changed: "Area.",
      answer: "0.5 m²",
      vary: (r) => {
        const [a, p] = [r.pick([0.25, 0.5, 2, 4, 5]), 50 * r.int(1, 20)];
        return { prompt: `${tn(p)} N/m² from ${tn(a * p)} N: area?`, answer: `${tn(a)} m²` };
      },
    },
    {
      prompt: "600 N/m² from 1500 N: area?",
      changed: "More force.",
      answer: "2.5 m²",
      vary: (r) => {
        const [a, p] = [r.pick([1.5, 2.5, 3.5, 0.75]), 100 * r.int(1, 10)];
        return { prompt: `${tn(p)} N/m² from ${tn(a * p)} N: area?`, answer: `${tn(a)} m²` };
      },
    },
    {
      prompt: "300 N on 1 m²?",
      changed: "Bigger area.",
      answer: "300 N/m²",
      vary: (r) => {
        const f = 50 * r.int(1, 30);
        return { prompt: `${tn(f)} N on 1 m²?`, answer: `${tn(f)} N/m²` };
      },
    },
  ],
  unknown: [
    {
      prompt: "Bigger area, same force: pressure…",
      answer: "Smaller",
      vary: (r) => {
        const [what, answer] = r.pick([
          ["Bigger area, same force", "Smaller"],
          ["Smaller area, same force", "Bigger"],
          ["Bigger force, same area", "Bigger"],
          ["Smaller force, same area", "Smaller"],
        ] as const);
        return { prompt: `${what}: pressure…`, answer };
      },
    },
    { prompt: "Why do knives cut better when sharp?", answer: "Small area, big pressure" },
    {
      prompt: "Pressure 50, force 400. Area?",
      answer: "8 m²",
      vary: (r) => {
        const [p, a] = [10 * r.int(1, 10), r.int(2, 12)];
        return { prompt: `Pressure ${p}, force ${p * a}. Area?`, answer: `${a} m²` };
      },
    },
    { prompt: "Units of pressure?", answer: "N/m²" },
  ],
  contexts: [
    {
      problem: "A 700 N person stands on one foot (0.02 m²). Pressure?",
      steps: [
        { step: "÷", result: "$700 \\div 0.02$" },
        { step: "So", result: "35 000 N/m²" },
      ],
      answer: "35 000 N/m²",
    },
    {
      problem: "A box presses 400 N/m² on 0.25 m². Its weight?",
      steps: [
        { step: "×", result: "$400 \\times 0.25$" },
        { step: "So", result: "100 N" },
      ],
      answer: "100 N",
    },
  ],
  exit: [
    { prompt: "100 N on 2 m²", answer: "50 N/m²" },
    { prompt: "Pressure 40, area 5: force?", answer: "200 N" },
    {
      prompt: "A 900 N table stands on 4 legs, each 0.003 m². Pressure on the floor?",
      answer: "75 000 N/m²",
    },
  ],
};

const rateOfChange: TeachPlan = {
  lesson: "gf-rates/rate-of-change",
  preflight: [
    { prompt: "$10 \\div 5$", answer: "2", reteach: "How many 5s make 10? Two." },
    {
      prompt: "Speed is…",
      answer: "Distance per unit time",
      reteach: "How far you go each hour, or each second.",
    },
    {
      prompt: "Change from 5 to 35?",
      answer: "30",
      reteach: "Take the start from the end: $35 - 5$.",
    },
  ],
  problem: {
    title: "The cyclist",
    context:
      "A distance–time graph for a cyclist is a straight line through (0, 0) and (5, 10): km against hours.",
    find: "How fast the cyclist is going.",
    steps: [
      { step: "Two points on the line", result: "(0, 0), (5, 10)" },
      { step: "Change in y ÷ change in x", result: "$10 \\div 5 = 2$" },
      { step: "Give the units", result: "2 km per hour" },
    ],
    answer: "2 km/h",
  },
  nonExample: {
    text: "A curved distance–time graph.",
    why: "The speed keeps changing: no single gradient.",
  },
  hinge: {
    prompt: "A tank fills from 5 to 35 litres in 6 minutes. The rate is…",
    options: [
      { text: "0.2 l/min", means: "Divided time by change." },
      { text: "5 l/min", correct: true, means: "$30 \\div 6$." },
      { text: "35 l/min", means: "Used the final amount." },
    ],
  },
  faded: [
    {
      problem: "Distance–time gradient is…",
      steps: [
        { step: "Distance ÷ time", result: "per hour" },
        { step: "So", result: "speed" },
      ],
      answer: "Speed",
    },
    {
      problem: "From (0, 0) to (3, 12), km and h.",
      steps: [
        { step: "Gradient", result: "4" },
        { step: "Units", result: "4 km/h" },
      ],
      answer: "4 km/h",
    },
    {
      problem: "£12 for 8 kg on a cost graph. The gradient means?",
      steps: [
        { step: "Gradient", result: "$12 \\div 8 = 1.5$" },
        { step: "Units", result: "£ per kg" },
        { step: "So", result: "£1.50 per kg" },
      ],
      answer: "£1.50 per kg",
    },
  ],
  youDo: {
    problem: "A phone charges from 20% to 80% in 40 minutes, steadily. The rate?",
    steps: [
      { step: "Two points", result: "(0, 20), (40, 80)" },
      { step: "Change ÷ change", result: "$60 \\div 40 = 1.5$" },
      { step: "Units", result: "1.5% per minute" },
    ],
    answer: "1.5% per minute",
  },
  change: [
    {
      prompt: "30 litres in 6 minutes?",
      answer: "5 l/min",
      vary: (r) => {
        const [t, k] = [r.int(2, 12), r.int(2, 12)];
        return { prompt: `${t * k} litres in ${t} minutes?`, answer: `${k} l/min` };
      },
    },
    {
      prompt: "30 litres in 3 minutes?",
      changed: "Faster.",
      answer: "10 l/min",
      vary: (r) => {
        const [t, k] = [r.int(2, 12), r.int(2, 12)];
        return { prompt: `${t * k} litres in ${t} minutes?`, answer: `${k} l/min` };
      },
    },
    {
      prompt: "45 km in 3 hours?",
      changed: "Distance.",
      answer: "15 km/h",
      vary: (r) => {
        const [t, k] = [r.int(2, 6), 5 * r.int(2, 16)];
        return { prompt: `${t * k} km in ${t} hours?`, answer: `${k} km/h` };
      },
    },
    {
      prompt: "£12 for 8 kg?",
      changed: "Cost.",
      answer: "£1.50 per kg",
      vary: (r) => {
        const [kg, p] = [r.int(2, 10), 10 * r.int(5, 40)];
        return { prompt: `${gbp(kg * p)} for ${kg} kg?`, answer: `${gbp(p, true)} per kg` };
      },
    },
    {
      prompt: "From 50 litres to 20 in 6 min?",
      changed: "Draining.",
      answer: "−5 l/min",
      vary: (r) => {
        const [t, k, end] = [r.int(2, 10), r.int(2, 9), r.int(0, 30)];
        return {
          prompt: `From ${end + t * k} litres to ${end} in ${t} min?`,
          answer: `−${k} l/min`,
        };
      },
    },
  ],
  unknown: [
    { prompt: "Flat section on distance–time:", answer: "Stationary" },
    { prompt: "Steeper line on distance–time:", answer: "Faster" },
    {
      prompt: "Gradient 60 on km against hours:",
      answer: "60 km/h",
      vary: (r) => {
        const [up, along, unit] = r.pick([
          ["km", "hours", "km/h"],
          ["litres", "minutes", "l/min"],
          ["m", "seconds", "m/s"],
          ["£", "hours", "£ per hour"],
        ] as const);
        const k = r.int(2, 80);
        return {
          prompt: `Gradient ${k} on ${up} against ${along}:`,
          answer: unit === "£ per hour" ? `£${k} per hour` : `${k} ${unit}`,
        };
      },
    },
    { prompt: "A negative rate means…", answer: "It's going down" },
  ],
  contexts: [
    {
      problem: "A candle: 20 cm to 14 cm in 3 hours. Rate?",
      steps: [
        { step: "Change", result: "−6" },
        { step: "÷ 3", result: "−2 cm per hour" },
      ],
      answer: "Burns 2 cm an hour",
    },
    {
      problem: "Savings: £50 to £170 in 8 weeks. Rate?",
      steps: [
        { step: "Change", result: "£120" },
        { step: "÷ 8", result: "£15 a week" },
      ],
      answer: "£15 a week",
    },
  ],
  exit: [
    { prompt: "Distance–time gradient is…", answer: "Speed" },
    { prompt: "From (0, 0) to (3, 12), km and h", answer: "4 km/h" },
    {
      prompt: "A bath drains from 120 to 30 litres in 9 minutes. Rate?",
      answer: "10 litres a minute",
    },
  ],
};

export const gfRatesPlans: TeachPlan[] = [
  units,
  speed,
  payPricing,
  density,
  pressure,
  rateOfChange,
];
