// Teacher plans for Year 9, Compound change and inverse proportion: compound interest,
// depreciation, and more workers in less time. See teach-plan.ts for the stages.
import type { TeachPlan } from "./teach-plan.ts";
import { tn, round, reject, an, gbp } from "./vary.ts";

const compoundInterest: TeachPlan = {
  lesson: "y9-percentages/compound-interest",
  preflight: [
    { prompt: "What is 10% of £200?", answer: "£20", reteach: "10% is a tenth: divide by 10." },
    { prompt: "Increase £200 by 10%.", answer: "£220", reteach: "Times by the multiplier 1.1." },
    { prompt: "Work out $1.1^2$.", answer: "1.21", reteach: "$1.1 \\times 1.1$: 1.1 plus 0.11." },
  ],
  problem: {
    title: "Gran's savings",
    context:
      "Gran puts £1000 in an account paying 10% compound interest. Grandad says she'll earn £300 in 3 years.",
    find: "Whether he is right.",
    steps: [
      { step: "Find the multiplier: 100% + the rate", result: "1.1" },
      { step: "Raise it to the number of years", result: "$1.1^3 = 1.331$" },
      { step: "Multiply the start by it", result: "$1000 \\times 1.331 = £1331$" },
    ],
    answer: "No: she earns £331, £31 more than he said",
  },
  nonExample: {
    text: "Simple interest: the same £100 every year.",
    why: "Simple interest is always on the first amount. Compound interest earns on the interest too.",
  },
  hinge: {
    prompt: "£600 at 5% compound interest for 3 years is…",
    options: [
      { text: "£690", means: "Simple interest: £30 a year." },
      { text: "£694.58", correct: true, means: "$600 \\times 1.05^3$." },
      { text: "£630", means: "One year only." },
      { text: "£2025", means: "Used 1.5 as the multiplier for 5%." },
    ],
  },
  faded: [
    {
      problem: "£500 at 3% compound interest for 2 years.",
      steps: [
        { step: "Multiplier and power", result: "$1.03^2 = 1.0609$" },
        { step: "Multiply", result: "£530.45" },
      ],
      answer: "£530.45",
    },
    {
      problem: "£1000 at 10% for 2 years.",
      steps: [
        { step: "Multiplier and power", result: "$1.1^2 = 1.21$" },
        { step: "Multiply", result: "£1210" },
      ],
      answer: "£1210",
    },
    {
      problem: "£500 at 2% for 2 years.",
      steps: [
        { step: "Multiplier", result: "1.02" },
        { step: "Power", result: "$1.02^2 = 1.0404$" },
        { step: "Multiply", result: "£520.20" },
      ],
      answer: "£520.20",
    },
  ],
  youDo: {
    problem: "£2000 at 4% compound interest for 3 years.",
    steps: [
      { step: "Find the multiplier: 100% + the rate", result: "1.04" },
      { step: "Raise it to the number of years", result: "$1.04^3 = 1.124864$" },
      { step: "Multiply the start by it", result: "£2249.73" },
    ],
    answer: "£2249.73",
  },
  change: [
    {
      prompt: "£600 at 5% for 1 year?",
      answer: "£630",
      vary: (r) => {
        const [p, k] = [100 * r.int(2, 20), r.pick([2, 3, 4, 5, 10])];
        return { prompt: `£${p} at ${k}% for 1 year?`, answer: gbp(p * (100 + k)) };
      },
    },
    {
      prompt: "£600 at 5% for 3 years?",
      changed: "More years.",
      answer: "£694.58",
      vary: (r) => {
        const [p, k, n] = [100 * r.int(2, 20), r.pick([2, 3, 4, 5, 10]), r.int(2, 4)];
        return {
          prompt: `£${p} at ${k}% for ${n} years?`,
          answer: gbp(p * 100 * (1 + k / 100) ** n),
        };
      },
    },
    {
      prompt: "£600 at 10% for 3 years?",
      changed: "Double the rate.",
      answer: "£798.60",
      vary: (r) => {
        const [p, k, n] = [100 * r.int(2, 20), r.pick([2, 3, 4, 5, 10]), r.int(2, 4)];
        return {
          prompt: `£${p} at ${k}% for ${n} years?`,
          answer: gbp(p * 100 * (1 + k / 100) ** n),
        };
      },
    },
    {
      prompt: "£1200 at 5% for 3 years?",
      changed: "Double the money.",
      answer: "£1389.15",
      vary: (r) => {
        const [p, k, n] = [100 * r.int(2, 20), r.pick([2, 3, 4, 5, 10]), r.int(2, 4)];
        return {
          prompt: `£${p} at ${k}% for ${n} years?`,
          answer: gbp(p * 100 * (1 + k / 100) ** n),
        };
      },
    },
    {
      prompt: "£600 at 5% for 3 years, simple?",
      changed: "Simple interest.",
      answer: "£690",
      vary: (r) => {
        const [p, k, n] = [100 * r.int(2, 20), r.pick([2, 3, 4, 5, 10]), r.int(2, 5)];
        return { prompt: `£${p} at ${k}% for ${n} years, simple?`, answer: gbp(p * (100 + k * n)) };
      },
    },
  ],
  unknown: [
    {
      prompt: "The multiplier for a 6% increase?",
      answer: "1.06",
      vary: (r) => {
        const k = r.int(1, 40);
        return { prompt: `The multiplier for ${an(k)} ${k}% increase?`, answer: tn(1 + k / 100) };
      },
    },
    {
      prompt: "£x at 10% for 2 years gives £1210. Find x.",
      answer: "£1000",
      vary: (r) => {
        const [p, k] = [100 * r.int(2, 20), r.pick([10, 20])];
        return {
          prompt: `£x at ${k}% for 2 years gives ${gbp(p * 100 * (1 + k / 100) ** 2)}. Find x.`,
          answer: `£${p}`,
        };
      },
    },
    {
      prompt: "£1000 at 10%: how many years to pass £1300?",
      answer: "3 years",
      vary: (r) => {
        const [p, k, f] = [100 * r.int(5, 20), r.pick([5, 10, 20]), r.pick([1.3, 1.5, 2])];
        let n = 1;
        while ((1 + k / 100) ** n <= f) n++;
        return {
          prompt: `£${p} at ${k}%: how many years to pass £${tn(p * f)}?`,
          answer: `${n} years`,
        };
      },
    },
    { prompt: "Does compound interest earn the same each year?", answer: "No: more each year" },
  ],
  contexts: [
    {
      problem: "A house worth £200 000 rises 5% a year. Its value after 2 years?",
      steps: [
        { step: "Multiplier and power", result: "$1.05^2 = 1.1025$" },
        { step: "Multiply", result: "£220 500" },
      ],
      answer: "£220 500",
    },
    {
      problem: "A town of 40 000 grows 2% a year. Its size after 3 years, to the nearest person?",
      steps: [
        { step: "Multiplier and power", result: "$1.02^3 = 1.061208$" },
        { step: "Multiply", result: "42 448" },
      ],
      answer: "42 448",
    },
  ],
  exit: [
    { prompt: "£1000 at 10% compound for 2 years?", answer: "£1210" },
    { prompt: "£x at 10% for 2 years gives £605. Find x.", answer: "£500" },
    {
      prompt: "A £5000 savings bond pays 3% compound a year. Its value after 2 years?",
      answer: "£5304.50",
    },
  ],
};

const depreciation: TeachPlan = {
  lesson: "y9-percentages/depreciation",
  preflight: [
    {
      prompt: "What is 15% of £100?",
      answer: "£15",
      reteach: "15% means 15 out of every 100: £15.",
    },
    { prompt: "Decrease £200 by 10%.", answer: "£180", reteach: "Times by 0.9: what's left." },
    {
      prompt: "Work out $0.9^2$.",
      answer: "0.81",
      reteach: "$0.9 \\times 0.9$: 9 × 9 = 81, two decimal places.",
    },
  ],
  problem: {
    title: "A car's value",
    context:
      "A £12 000 car loses 15% of its value each year. Dad says that's 30% off after 2 years.",
    find: "What it is really worth then.",
    steps: [
      { step: "Find what's left: 100% − the rate", result: "0.85" },
      { step: "Raise it to the number of years", result: "$0.85^2 = 0.7225$" },
      { step: "Multiply the start by it", result: "$12\\,000 \\times 0.7225 = £8670$" },
    ],
    answer: "£8670: Dad's £8400 is £270 too low",
  },
  nonExample: {
    text: "Losing a fixed £1800 every year.",
    why: "That's the same amount, not the same percentage: no multiplier, just take away.",
  },
  hinge: {
    prompt: "A £20 000 car loses 10% a year. After 2 years it is worth…",
    options: [
      { text: "£16 000", means: "Took 20% off at once." },
      { text: "£16 200", correct: true, means: "$20\\,000 \\times 0.9^2$." },
      { text: "£18 000", means: "One year only." },
    ],
  },
  faded: [
    {
      problem: "A £20 000 van loses 10% a year. After 3 years?",
      steps: [
        { step: "Multiplier and power", result: "$0.9^3 = 0.729$" },
        { step: "Multiply", result: "£14 580" },
      ],
      answer: "£14 580",
    },
    {
      problem: "£1000 loses 10% a year. After 2 years?",
      steps: [
        { step: "Multiplier and power", result: "$0.9^2 = 0.81$" },
        { step: "Multiply", result: "£810" },
      ],
      answer: "£810",
    },
    {
      problem: "£400 halves in value each year. After 3 years?",
      steps: [
        { step: "What's left", result: "0.5" },
        { step: "Power", result: "$0.5^3 = 0.125$" },
        { step: "Multiply", result: "£50" },
      ],
      answer: "£50",
    },
  ],
  youDo: {
    problem: "A £15 000 car loses 20% a year. Its value after 3 years?",
    steps: [
      { step: "Find what's left: 100% − the rate", result: "0.8" },
      { step: "Raise it to the number of years", result: "$0.8^3 = 0.512$" },
      { step: "Multiply the start by it", result: "£7680" },
    ],
    answer: "£7680",
  },
  change: [
    {
      prompt: "£20 000, 10% a year, 2 years?",
      answer: "£16 200",
      vary: (r) => {
        const [p, k, n] = [
          r.pick([10000, 12000, 15000, 20000, 25000, 30000]),
          r.pick([5, 10, 15, 20, 25]),
          r.int(2, 3),
        ];
        return {
          prompt: `£${tn(p)}, ${k}% a year, ${n} years?`,
          answer: gbp(p * 100 * (1 - k / 100) ** n),
        };
      },
    },
    {
      prompt: "£20 000, 20% a year, 2 years?",
      changed: "Double the rate.",
      answer: "£12 800",
      vary: (r) => {
        const [p, k, n] = [
          r.pick([10000, 12000, 15000, 20000, 25000, 30000]),
          r.pick([5, 10, 15, 20, 25]),
          r.int(2, 3),
        ];
        return {
          prompt: `£${tn(p)}, ${k}% a year, ${n} years?`,
          answer: gbp(p * 100 * (1 - k / 100) ** n),
        };
      },
    },
    {
      prompt: "£20 000, 10% a year, 4 years?",
      changed: "More years.",
      answer: "£13 122",
      vary: (r) => {
        const [p, k, n] = [r.pick([10000, 20000, 30000]), r.pick([10, 20]), r.int(3, 5)];
        return {
          prompt: `£${tn(p)}, ${k}% a year, ${n} years?`,
          answer: gbp(p * 100 * (1 - k / 100) ** n),
        };
      },
    },
    {
      prompt: "£20 000, 50% a year, 2 years?",
      changed: "Half each year.",
      answer: "£5000",
      vary: (r) => {
        const [p, k, n] = [
          r.pick([8000, 12000, 16000, 20000, 24000]),
          r.pick([50, 25, 75]),
          r.int(2, 3),
        ];
        return {
          prompt: `£${tn(p)}, ${k}% a year, ${n} years?`,
          answer: gbp(p * 100 * (1 - k / 100) ** n),
        };
      },
    },
    {
      prompt: "£20 000, up 10% a year, 2 years?",
      changed: "Growth, not loss.",
      answer: "£24 200",
      vary: (r) => {
        const [p, k, n] = [
          r.pick([10000, 12000, 15000, 20000, 25000, 30000]),
          r.pick([5, 10, 15, 20]),
          r.int(2, 3),
        ];
        return {
          prompt: `£${tn(p)}, up ${k}% a year, ${n} years?`,
          answer: gbp(p * 100 * (1 + k / 100) ** n),
        };
      },
    },
  ],
  unknown: [
    {
      prompt: "The multiplier for a 20% decrease?",
      answer: "0.8",
      vary: (r) => {
        const k = r.int(1, 60);
        return { prompt: `The multiplier for ${an(k)} ${k}% decrease?`, answer: tn(1 - k / 100) };
      },
    },
    {
      prompt: "A car is worth £8100 after 2 years losing 10% a year. Its first price?",
      answer: "£10 000",
      vary: (r) => {
        const [p, k] = [r.pick([5000, 10000, 20000, 30000, 40000]), r.pick([10, 20])];
        return {
          prompt: `A car is worth ${gbp(p * 100 * (1 - k / 100) ** 2)} after 2 years losing ${k}% a year. Its first price?`,
          answer: `£${tn(p)}`,
        };
      },
    },
    {
      prompt: "Losing 10% a year: how many years until worth under half?",
      answer: "7 years",
      vary: (r) => {
        const k = r.pick([5, 10, 15, 20, 25, 30]);
        const [part, f] = r.pick([
          ["half", 0.5],
          ["a quarter", 0.25],
        ] as const);
        let n = 1;
        while ((1 - k / 100) ** n >= f) n++;
        return {
          prompt: `Losing ${k}% a year: how many years until worth under ${part}?`,
          answer: `${n} year${n === 1 ? "" : "s"}`,
        };
      },
    },
    {
      prompt: "Two years at 15% off: is that 30% off?",
      answer: "No: 27.75% off",
      vary: (r) => {
        const k = r.pick([5, 10, 15, 20, 25, 30, 40, 50]);
        return {
          prompt: `Two years at ${k}% off: is that ${2 * k}% off?`,
          answer: `No: ${tn(round(100 - (100 - k) ** 2 / 100, 2))}% off`,
        };
      },
    },
  ],
  contexts: [
    {
      problem: "A £900 phone loses 25% a year. Its value after 2 years?",
      steps: [
        { step: "Multiplier and power", result: "$0.75^2 = 0.5625$" },
        { step: "Multiply", result: "£506.25" },
      ],
      answer: "£506.25",
    },
    {
      problem:
        "A lake has 2000 fish; 5% die each year. How many after 3 years, to the nearest fish?",
      steps: [
        { step: "Multiplier and power", result: "$0.95^3 = 0.857375$" },
        { step: "Multiply", result: "1714.75" },
      ],
      answer: "1715 fish",
    },
  ],
  exit: [
    { prompt: "The multiplier for a 20% decrease?", answer: "0.8" },
    { prompt: "After 2 years losing 10%, a bike is worth £405. Its first price?", answer: "£500" },
    { prompt: "A £30 000 machine loses 10% a year. Its value after 2 years?", answer: "£24 300" },
  ],
};

const inverseProportion: TeachPlan = {
  lesson: "y9-percentages/inverse-proportion",
  preflight: [
    { prompt: "What is $4 \\times 6$?", answer: "24", reteach: "Four sixes: 6, 12, 18, 24." },
    {
      prompt: "3 pens cost £6. What do 6 pens cost?",
      answer: "£12",
      reteach: "Twice as many, twice the cost: direct proportion.",
    },
    {
      prompt: "What is $36 \\div 6$?",
      answer: "6",
      reteach: "How many 6s make 36? $6 \\times 6 = 36$, so 6.",
    },
  ],
  problem: {
    title: "Beat the deadline",
    context: "5 painters take 12 days to paint a school. It must be done in 10 days.",
    find: "How many painters are needed.",
    steps: [
      {
        step: "Multiply to find the total: workers × time",
        result: "$5 \\times 12 = 60$ painter-days",
      },
      { step: "Divide by the new number", result: "$60 \\div 10 = 6$" },
      { step: "Check: more workers, less time", result: "✓" },
    ],
    answer: "6 painters",
  },
  nonExample: {
    text: "3 pens cost £6; how much for 6 pens?",
    why: "More pens, more cost: that's direct proportion. Find one and multiply.",
  },
  hinge: {
    prompt: "8 workers take 6 days. How long would 4 workers take?",
    options: [
      { text: "3 days", means: "Halved the time: fewer workers take longer." },
      { text: "12 days", correct: true, means: "48 worker-days ÷ 4." },
      { text: "10 days", means: "Added the 4 fewer workers." },
    ],
  },
  faded: [
    {
      problem: "4 workers take 9 hours. How long for 6?",
      steps: [
        { step: "The total", result: "36 worker-hours" },
        { step: "Divide", result: "6 hours" },
      ],
      answer: "6 hours",
    },
    {
      problem: "6 machines take 8 hours. How long for 4?",
      steps: [
        { step: "The total", result: "48 machine-hours" },
        { step: "Divide", result: "12 hours" },
      ],
      answer: "12 hours",
    },
    {
      problem: "A journey takes 3 hours at 60 km/h. How long at 90 km/h?",
      steps: [
        { step: "The total", result: "180 km" },
        { step: "Divide", result: "$180 \\div 90$" },
        { step: "Check: faster, less time", result: "2 hours" },
      ],
      answer: "2 hours",
    },
  ],
  youDo: {
    problem: "3 pumps empty a pool in 10 hours. How long would 5 pumps take?",
    steps: [
      { step: "Multiply to find the total", result: "30 pump-hours" },
      { step: "Divide by the new number", result: "6 hours" },
      { step: "Check: more pumps, less time", result: "✓" },
    ],
    answer: "6 hours",
  },
  change: [
    {
      prompt: "6 people take 4 hours. How long for 12?",
      answer: "2 hours",
      vary: (r) => {
        const [p, t, m] = [r.int(2, 8), r.int(2, 8), r.int(2, 16)];
        if ((p * t) % m !== 0 || m === p) reject();
        const h = (p * t) / m;
        return {
          prompt: `${p} people take ${t} hours. How long for ${m}?`,
          answer: `${h} hour${h === 1 ? "" : "s"}`,
        };
      },
    },
    {
      prompt: "How long for 3?",
      changed: "Fewer people.",
      answer: "8 hours",
      vary: (r) => {
        const [p, t, m] = [r.int(2, 8), r.int(2, 8), r.int(1, 8)];
        if ((p * t) % m !== 0 || m >= p) reject();
        return {
          prompt: `${p} people take ${t} hours. How long for ${m}?`,
          answer: `${(p * t) / m} hours`,
        };
      },
    },
    {
      prompt: "How long for 8?",
      changed: "Not a factor of 6.",
      answer: "3 hours",
      vary: (r) => {
        const [p, t, m] = [r.int(2, 8), r.int(2, 8), r.int(2, 16)];
        if ((p * t) % m !== 0 || m === p) reject();
        const h = (p * t) / m;
        return {
          prompt: `${p} people take ${t} hours. How long for ${m}?`,
          answer: `${h} hour${h === 1 ? "" : "s"}`,
        };
      },
    },
    {
      prompt: "How long for 1?",
      changed: "Just one.",
      answer: "24 hours",
      vary: (r) => {
        const [p, t] = [r.int(2, 9), r.int(2, 9)];
        return { prompt: `${p} people take ${t} hours. How long for 1?`, answer: `${p * t} hours` };
      },
    },
    {
      prompt: "How many people for 6 hours?",
      changed: "The unknown moves.",
      answer: "4",
      vary: (r) => {
        const [p, t, h] = [r.int(2, 8), r.int(2, 8), r.int(1, 12)];
        if ((p * t) % h !== 0 || h === t) reject();
        return {
          prompt: `${p} people take ${t} hours. How many people for ${h} hour${h === 1 ? "" : "s"}?`,
          answer: `${(p * t) / h}`,
        };
      },
    },
  ],
  unknown: [
    {
      prompt: "Which is inverse proportion: speed and journey time, or pens and cost?",
      answer: "Speed and journey time",
    },
    {
      prompt: "10 workers take 6 days. How many for 4 days?",
      answer: "15",
      vary: (r) => {
        const [w, d, e] = [r.int(2, 12), r.int(2, 12), r.int(1, 12)];
        if ((w * d) % e !== 0 || e === d) reject();
        return {
          prompt: `${w} workers take ${d} days. How many for ${e} day${e === 1 ? "" : "s"}?`,
          answer: `${(w * d) / e}`,
        };
      },
    },
    { prompt: "Workers × time stays the same. Why?", answer: "It's the size of the job" },
    {
      prompt: "Twice the workers means…",
      answer: "Half the time",
      vary: (r) => {
        const [more, answer] = r.pick([
          ["Twice the workers", "Half the time"],
          ["Three times the workers", "A third of the time"],
          ["Four times the workers", "A quarter of the time"],
          ["Half the workers", "Twice the time"],
        ] as const);
        return { prompt: `${more} means…`, answer };
      },
    },
  ],
  contexts: [
    {
      problem: "Food for 20 animals lasts 15 days. How long for 25 animals?",
      steps: [
        { step: "The total", result: "300 animal-days" },
        { step: "Divide", result: "12 days" },
      ],
      answer: "12 days",
    },
    {
      problem: "4 taps fill a tank in 45 minutes. How long for 3 taps?",
      steps: [
        { step: "The total", result: "180 tap-minutes" },
        { step: "Divide", result: "60 minutes" },
      ],
      answer: "1 hour",
    },
  ],
  exit: [
    { prompt: "4 people take 6 hours. How long for 8?", answer: "3 hours" },
    { prompt: "12 workers take 5 days. How many for 3 days?", answer: "20" },
    { prompt: "A trip takes 4 hours at 50 mph. How long at 80 mph?", answer: "2.5 hours" },
  ],
};

export const y9PercentagesPlans: TeachPlan[] = [compoundInterest, depreciation, inverseProportion];
