// Teacher plans for GCSE Foundation, Percentages: percentage change, percentages over 100%,
// reverse percentages and simple interest. Each opens with the pupil lesson's real-world problem.
import type { TeachPlan } from "./teach-plan.ts";
import { tn, round, range, reject, draw, an, An, gbp } from "./vary.ts";

const change: TeachPlan = {
  lesson: "gf-percentages/change",
  preflight: [
    { prompt: "$516 - 480$", answer: "36", reteach: "Count on from 480: 20 to 500, then 16 more." },
    {
      prompt: "$36 \\div 480$ as a decimal?",
      answer: "0.075",
      reteach: "Simplify: $\\frac{36}{480} = \\frac{3}{40} = 0.075$.",
    },
    {
      prompt: "0.075 as a percentage?",
      answer: "7.5%",
      reteach: "Times by 100: move the digits two places left.",
    },
  ],
  problem: {
    title: "The price rise",
    context: "A season ticket rose from £480 to £516.",
    find: "The percentage increase.",
    steps: [
      { step: "Find the change", result: "$516 - 480 = 36$" },
      { step: "Divide by the original", result: "$36 \\div 480 = 0.075$" },
      { step: "× 100", result: "7.5% increase" },
    ],
    answer: "7.5%",
  },
  nonExample: {
    text: "Find 7.5% of £480.",
    why: "The percentage is given: just find it. Nothing to work back.",
  },
  hinge: {
    prompt: "60 down to 45. The percentage decrease is…",
    options: [
      { text: "33.3%", means: "Divided by the new value." },
      { text: "25%", correct: true, means: "$15 \\div 60$." },
      { text: "15%", means: "Used the change as the percentage." },
    ],
  },
  faded: [
    {
      problem: "From 50 to 60.",
      steps: [
        { step: "Change ÷ original", result: "$10 \\div 50$" },
        { step: "× 100", result: "20% increase" },
      ],
      answer: "20% increase",
    },
    {
      problem: "From 80 to 60.",
      steps: [
        { step: "Change ÷ original", result: "$20 \\div 80$" },
        { step: "× 100", result: "25% decrease" },
      ],
      answer: "25% decrease",
    },
    {
      problem: "A car bought for £12 000 sells for £9 000.",
      steps: [
        { step: "Change", result: "£3000" },
        { step: "÷ original", result: "0.25" },
        { step: "× 100", result: "25% decrease" },
      ],
      answer: "25% decrease",
    },
  ],
  youDo: {
    problem: "A plant grew from 40 cm to 52 cm. The percentage increase?",
    steps: [
      { step: "Find the change", result: "12" },
      { step: "Divide by the original", result: "$12 \\div 40 = 0.3$" },
      { step: "× 100", result: "30% increase" },
    ],
    answer: "30%",
  },
  change: [
    {
      prompt: "60 down to 45?",
      answer: "25% decrease",
      vary: (r) => {
        const [a, p] = [20 * r.int(1, 10), r.pick([10, 20, 25, 30, 40, 50, 60, 75])];
        return { prompt: `${a} down to ${a - (a * p) / 100}?`, answer: `${p}% decrease` };
      },
    },
    {
      prompt: "45 up to 60?",
      changed: "Reversed.",
      answer: "33.3% increase",
      vary: (r) => {
        const [a, b] = draw(r, range(10, 90), 2, (x, y) => x < y && y < 2 * x);
        const p = round(((b - a) / a) * 100, 1);
        if (Number.isInteger(p)) reject();
        return { prompt: `${a} up to ${b}?`, answer: `${tn(p)}% increase` };
      },
    },
    {
      prompt: "60 down to 30?",
      changed: "Halved.",
      answer: "50% decrease",
      vary: (r) => {
        const [a, p] = [20 * r.int(1, 10), r.pick([10, 20, 25, 30, 40, 50, 60, 75])];
        return { prompt: `${a} down to ${a - (a * p) / 100}?`, answer: `${p}% decrease` };
      },
    },
    {
      prompt: "60 up to 90?",
      changed: "Up.",
      answer: "50% increase",
      vary: (r) => {
        const [a, p] = [20 * r.int(1, 10), r.pick([10, 20, 25, 30, 40, 50, 60, 75])];
        return { prompt: `${a} up to ${a + (a * p) / 100}?`, answer: `${p}% increase` };
      },
    },
    {
      prompt: "60 up to 120?",
      changed: "Doubled.",
      answer: "100% increase",
      vary: (r) => {
        const [a, k] = [r.int(5, 90), r.int(2, 5)];
        return { prompt: `${a} up to ${a * k}?`, answer: `${(k - 1) * 100}% increase` };
      },
    },
  ],
  unknown: [
    { prompt: "Percentage change divides by…", answer: "The original" },
    {
      prompt: "A 20% rise from □ gives 60. Find □.",
      answer: "50",
      vary: (r) => {
        const p = r.pick([10, 20, 25, 50]);
        const x = r.pick(
          range(2, 40)
            .map((k) => 10 * k)
            .filter((v) => Number.isInteger((v * p) / 100)),
        );
        return {
          prompt: `${An(p)} ${p}% rise from □ gives ${x + (x * p) / 100}. Find □.`,
          answer: `${x}`,
        };
      },
    },
    {
      prompt: "Up 50%, then down 50%: back to the start?",
      answer: "No: 25% less",
      vary: (r) => {
        const p = r.pick([10, 20, 25, 30, 40, 50]);
        return {
          prompt: `Up ${p}%, then down ${p}%: back to the start?`,
          answer: `No: ${tn((p * p) / 100)}% less`,
        };
      },
    },
    {
      prompt: "£200 to £230: the percentage change?",
      answer: "15% increase",
      vary: (r) => {
        const [a, p, up] = [100 * r.int(1, 9), r.int(1, 40), r.bool()];
        const b = up ? a + p * (a / 100) : a - p * (a / 100);
        return {
          prompt: `£${a} to £${b}: the percentage change?`,
          answer: `${p}% ${up ? "increase" : "decrease"}`,
        };
      },
    },
  ],
  contexts: [
    {
      problem: "A town's population fell from 25 000 to 23 500. The percentage change?",
      steps: [
        { step: "Change ÷ original", result: "$1500 \\div 25\\,000$" },
        { step: "× 100", result: "6% decrease" },
      ],
      answer: "6% decrease",
    },
    {
      problem: "Rent went from £700 to £735 a month. Percentage rise?",
      steps: [
        { step: "Change", result: "£35" },
        { step: "÷ 700, × 100", result: "5%" },
      ],
      answer: "5%",
    },
  ],
  exit: [
    { prompt: "From 50 to 60", answer: "20% increase" },
    { prompt: "From 80 to 60", answer: "25% decrease" },
    {
      prompt: "A phone's price drops from £400 to £340. Percentage change?",
      answer: "15% decrease",
    },
  ],
};

const over100: TeachPlan = {
  lesson: "gf-percentages/over-100",
  preflight: [
    {
      prompt: "$150\\,000 \\times 1.6$",
      answer: "240 000",
      reteach: "$150\\,000 + 0.6 \\times 150\\,000 = 150\\,000 + 90\\,000$.",
    },
    { prompt: "200% as a decimal?", answer: "2", reteach: "Divide by 100: 200% is two wholes." },
    { prompt: "50% of 80?", answer: "40", reteach: "50% is a half: halve 80." },
  ],
  problem: {
    title: "The house",
    context: "A house was bought for £150 000. It is now worth 160% of that.",
    find: "What it's worth now.",
    steps: [
      { step: "The percentage as a multiplier", result: "$160 \\div 100 = 1.6$" },
      { step: "Multiply", result: "$150\\,000 \\times 1.6$" },
      { step: "So", result: "£240 000" },
    ],
    answer: "£240 000",
  },
  nonExample: {
    text: "Find 60% of £150 000.",
    why: "Under 100%: a part of it, not more than it.",
  },
  hinge: {
    prompt: "Increase 80 by 50%. The answer is…",
    options: [
      { text: "40", means: "Found 50% but didn't add it on." },
      { text: "120", correct: true, means: "150% of 80." },
      { text: "130", means: "Added 50, not 50%." },
    ],
  },
  faded: [
    {
      problem: "200% of 35.",
      steps: [
        { step: "Multiplier", result: "2" },
        { step: "× 35", result: "70" },
      ],
      answer: "70",
    },
    {
      problem: "The multiplier for 175%.",
      steps: [
        { step: "÷ 100", result: "1.75" },
        { step: "So", result: "1.75" },
      ],
      answer: "1.75",
    },
    {
      problem: "Increase 20 by 200%.",
      steps: [
        { step: "Add to 100%", result: "300%" },
        { step: "Multiplier", result: "3" },
        { step: "× 20", result: "60" },
      ],
      answer: "60",
    },
  ],
  youDo: {
    problem: "A painting bought for £800 rises by 250%. Its new value?",
    steps: [
      { step: "An increase: add to 100%", result: "350%" },
      { step: "As a multiplier", result: "3.5" },
      { step: "Multiply", result: "$800 \\times 3.5 = 2800$" },
    ],
    answer: "£2800",
  },
  change: [
    {
      prompt: "Increase 80 by 50%?",
      answer: "120",
      vary: (r) => {
        const [n, p] = [20 * r.int(1, 10), 5 * r.int(1, 19)];
        return { prompt: `Increase ${n} by ${p}%?`, answer: tn(n + (n * p) / 100) };
      },
    },
    {
      prompt: "50% of 80?",
      changed: "Of, not increase.",
      answer: "40",
      vary: (r) => {
        const [n, p] = [20 * r.int(1, 10), 5 * r.int(1, 19)];
        return { prompt: `${p}% of ${n}?`, answer: tn((n * p) / 100) };
      },
    },
    {
      prompt: "150% of 80?",
      changed: "150% of.",
      answer: "120",
      vary: (r) => {
        const [n, p] = [20 * r.int(1, 10), 10 * r.int(11, 30)];
        return { prompt: `${p}% of ${n}?`, answer: tn((n * p) / 100) };
      },
    },
    {
      prompt: "Increase 80 by 150%?",
      changed: "Increase by 150%.",
      answer: "200",
      vary: (r) => {
        const [n, p] = [20 * r.int(1, 10), 10 * r.int(11, 30)];
        return { prompt: `Increase ${n} by ${p}%?`, answer: tn(n + (n * p) / 100) };
      },
    },
    {
      prompt: "300% of 80?",
      changed: "300%.",
      answer: "240",
      vary: (r) => {
        const [n, p] = [r.int(5, 90), 100 * r.int(2, 5)];
        return { prompt: `${p}% of ${n}?`, answer: tn((n * p) / 100) };
      },
    },
  ],
  unknown: [
    {
      prompt: "Doubling is an increase of…",
      answer: "100%",
      vary: (r) => {
        const [word, p] = r.pick([
          ["Doubling", 100],
          ["Trebling", 200],
          ["Multiplying by 4", 300],
          ["Multiplying by 5", 400],
          ["Multiplying by 1.5", 50],
        ] as const);
        return { prompt: `${word} is an increase of…`, answer: `${p}%` };
      },
    },
    {
      prompt: "□% of 40 is 100. Find □.",
      answer: "250",
      vary: (r) => {
        const [n, p] = [20 * r.int(1, 10), 10 * r.int(11, 40)];
        return { prompt: `□% of ${n} is ${tn((n * p) / 100)}. Find □.`, answer: `${p}` };
      },
    },
    {
      prompt: "Is 120% of a number bigger than it?",
      answer: "Yes",
      vary: (r) => {
        const p = r.pick([80, 95, 99, 101, 105, 120, 150, 250]);
        return { prompt: `Is ${p}% of a number bigger than it?`, answer: p > 100 ? "Yes" : "No" };
      },
    },
    {
      prompt: "The multiplier to increase by 80%?",
      answer: "1.8",
      vary: (r) => {
        const p = 5 * r.int(2, 50);
        return { prompt: `The multiplier to increase by ${p}%?`, answer: tn(1 + p / 100) };
      },
    },
  ],
  contexts: [
    {
      problem: "A shop sells at 140% of cost. Cost £25. Price?",
      steps: [
        { step: "Multiplier", result: "1.4" },
        { step: "× 25", result: "£35" },
      ],
      answer: "£35",
    },
    {
      problem: "Followers grew by 300% from 1200. How many now?",
      steps: [
        { step: "400%", result: "× 4" },
        { step: "So", result: "4800" },
      ],
      answer: "4800",
    },
  ],
  exit: [
    { prompt: "200% of 35", answer: "70" },
    { prompt: "Multiplier for 175%", answer: "1.75" },
    { prompt: "A ticket resells at 180% of its £45 price. The resale price?", answer: "£81" },
  ],
};

const reverse: TeachPlan = {
  lesson: "gf-percentages/reverse",
  preflight: [
    { prompt: "$42 \\div 0.7$", answer: "60", reteach: "Times both by 10: $420 \\div 7 = 60$." },
    {
      prompt: "$270 \\div 1.2$",
      answer: "225",
      reteach: "Times both by 10: $2700 \\div 12 = 225$.",
    },
    {
      prompt: "30% off leaves what percentage?",
      answer: "70%",
      reteach: "Start from 100% and take 30% away.",
    },
  ],
  problem: {
    title: "Before the sale",
    context: "A coat costs £42 after 30% off. Most people add 30% back on.",
    find: "What it cost before the sale.",
    steps: [
      { step: "What percent is £42?", result: "$100 - 30 = 70\\%$" },
      { step: "As a multiplier", result: "0.7" },
      { step: "Divide the new amount by it", result: "$42 \\div 0.7 = 60$" },
    ],
    answer: "£60",
  },
  nonExample: {
    text: "£60, reduced by 30%.",
    why: "Forwards: the original is known. Just × 0.7.",
  },
  hinge: {
    prompt: "£96 includes 20% VAT. The price before VAT is…",
    options: [
      { text: "£76.80", means: "Took 20% of £96: the 20% is of the old price." },
      { text: "£80", correct: true, means: "$96 \\div 1.2$." },
      { text: "£115.20", means: "Added VAT again." },
    ],
  },
  faded: [
    {
      problem: "After 20% off: £48. Original?",
      steps: [
        { step: "£48 is", result: "80%" },
        { step: "÷ 0.8", result: "£60" },
      ],
      answer: "£60",
    },
    {
      problem: "After a 25% rise: £75. Original?",
      steps: [
        { step: "£75 is", result: "125%" },
        { step: "÷ 1.25", result: "£60" },
      ],
      answer: "£60",
    },
    {
      problem: "£144 includes 20% VAT. Before VAT?",
      steps: [
        { step: "£144 is", result: "120%" },
        { step: "Multiplier", result: "1.2" },
        { step: "Divide", result: "£120" },
      ],
      answer: "£120",
    },
  ],
  youDo: {
    problem: "A bike is £255 after 15% off. Its price before?",
    steps: [
      { step: "What percent is £255?", result: "85%" },
      { step: "As a multiplier", result: "0.85" },
      { step: "Divide", result: "$255 \\div 0.85 = 300$" },
    ],
    answer: "£300",
  },
  change: [
    {
      prompt: "£84 including 20% VAT?",
      answer: "£70",
      vary: (r) => {
        const x = 5 * r.int(2, 40);
        return { prompt: `${gbp(120 * x)} including 20% VAT?`, answer: gbp(100 * x) };
      },
    },
    {
      prompt: "£120 including 20% VAT?",
      changed: "£120.",
      answer: "£100",
      vary: (r) => {
        const x = 5 * r.int(2, 40);
        return { prompt: `${gbp(120 * x)} including 20% VAT?`, answer: gbp(100 * x) };
      },
    },
    {
      prompt: "£84 after 20% off?",
      changed: "A discount.",
      answer: "£105",
      vary: (r) => {
        const [x, p] = [5 * r.int(2, 40), r.pick([10, 20, 25, 30, 40, 50])];
        return { prompt: `${gbp(x * (100 - p))} after ${p}% off?`, answer: gbp(100 * x) };
      },
    },
    {
      prompt: "£84 including 5% VAT?",
      changed: "5%.",
      answer: "£80",
      vary: (r) => {
        const x = 20 * r.int(1, 20);
        return { prompt: `${gbp(105 * x)} including 5% VAT?`, answer: gbp(100 * x) };
      },
    },
    {
      prompt: "£84 after 30% off?",
      changed: "30%.",
      answer: "£120",
      vary: (r) => {
        const [x, p] = [5 * r.int(2, 40), r.pick([10, 20, 25, 30, 40, 50])];
        return { prompt: `${gbp(x * (100 - p))} after ${p}% off?`, answer: gbp(100 * x) };
      },
    },
  ],
  unknown: [
    { prompt: "Why not add 30% back on?", answer: "The 30% was of the original" },
    {
      prompt: "£50 is 125% of □.",
      answer: "£40",
      vary: (r) => {
        const [x, p] = [4 * r.int(2, 25), r.pick([110, 120, 125, 150, 175, 200])];
        return { prompt: `${gbp(x * p)} is ${p}% of □.`, answer: gbp(100 * x) };
      },
    },
    {
      prompt: "After a 10% rise: £66. Original?",
      answer: "£60",
      vary: (r) => {
        const [x, p] = [10 * r.int(2, 30), r.pick([5, 10, 20, 25, 50])];
        return {
          prompt: `After ${an(p)} ${p}% rise: ${gbp(x * (100 + p))}. Original?`,
          answer: gbp(100 * x),
        };
      },
    },
    {
      prompt: "Check: £60 less 30%?",
      answer: "£42 ✓",
      vary: (r) => {
        const [x, p] = [10 * r.int(2, 30), r.pick([10, 20, 25, 30, 40, 50])];
        return { prompt: `Check: ${gbp(100 * x)} less ${p}%?`, answer: `${gbp(x * (100 - p))} ✓` };
      },
    },
  ],
  contexts: [
    {
      problem: "A salary after a 4% rise is £26 000. Before?",
      steps: [
        { step: "104%", result: "÷ 1.04" },
        { step: "So", result: "£25 000" },
      ],
      answer: "£25 000",
    },
    {
      problem: "A town's population fell 10% to 13 500. Before?",
      steps: [
        { step: "90%", result: "÷ 0.9" },
        { step: "So", result: "15 000" },
      ],
      answer: "15 000",
    },
  ],
  exit: [
    { prompt: "After 20% off: £48. Original?", answer: "£60" },
    { prompt: "£144 including 20% VAT. Before VAT?", answer: "£120" },
    { prompt: "Shoes cost £36 in a 25% off sale. Their full price?", answer: "£48" },
  ],
};

const simpleInterest: TeachPlan = {
  lesson: "gf-percentages/simple-interest",
  preflight: [
    { prompt: "3% of £2500?", answer: "£75", reteach: "1% is £25; three of them make £75." },
    { prompt: "$75 \\times 4$", answer: "300", reteach: "Double 75 to 150, double again to 300." },
    {
      prompt: "$450 \\div 75$",
      answer: "6",
      reteach: "How many 75s make 450? 150 is two; 450 is six.",
    },
  ],
  problem: {
    title: "Saving up",
    context: "£2500 is saved at 3% simple interest a year.",
    find: "How long until it earns £450.",
    steps: [
      { step: "One year: the rate % of the original", result: "£75" },
      { step: "Years: interest ÷ one year", result: "$450 \\div 75$" },
      { step: "So", result: "6 years" },
    ],
    answer: "6 years",
  },
  nonExample: {
    text: "Interest added to the balance each year, then earning interest too.",
    why: "That's compound interest: each year's interest changes.",
  },
  hinge: {
    prompt: "£900 at 3% simple interest for 6 years. Interest?",
    options: [
      { text: "£33", means: "Added 6 years to £27." },
      { text: "£162", correct: true, means: "$27 \\times 6$." },
      { text: "£1062", means: "That's the total." },
    ],
  },
  faded: [
    {
      problem: "£500 at 4% for 3 years. Interest?",
      steps: [
        { step: "One year", result: "£20" },
        { step: "× 3", result: "£60" },
      ],
      answer: "£60",
    },
    {
      problem: "£1000 at 2% for 5 years. Total?",
      steps: [
        { step: "Interest", result: "£100" },
        { step: "Add", result: "£1100" },
      ],
      answer: "£1100",
    },
    {
      problem: "£400 earns £60 in 5 years. The rate?",
      steps: [
        { step: "Per year", result: "£12" },
        { step: "As a percentage", result: "$12 \\div 400 = 0.03$" },
        { step: "So", result: "3%" },
      ],
      answer: "3%",
    },
  ],
  youDo: {
    problem: "£1200 at 2.5% simple interest for 4 years. The total?",
    steps: [
      { step: "One year", result: "£30" },
      { step: "Times the number of years", result: "£120" },
      { step: "Total", result: "£1320" },
    ],
    answer: "£1320",
  },
  change: [
    {
      prompt: "£900 at 3% for 6 years?",
      answer: "£162",
      vary: (r) => {
        const [p, k, n] = [100 * r.int(1, 20), r.int(1, 8), r.int(2, 10)];
        return { prompt: `£${p} at ${k}% for ${n} years?`, answer: gbp(p * k * n) };
      },
    },
    {
      prompt: "10 years?",
      changed: "Longer.",
      answer: "£270",
      vary: (r) => {
        const [p, k, n] = [100 * r.int(1, 20), r.int(1, 8), r.int(2, 10)];
        return { prompt: `£${p} at ${k}% for ${n} years?`, answer: gbp(p * k * n) };
      },
    },
    {
      prompt: "£900 at 6% for 6 years?",
      changed: "Double rate.",
      answer: "£324",
      vary: (r) => {
        const [p, k, n] = [100 * r.int(1, 20), r.int(1, 8), r.int(2, 10)];
        return { prompt: `£${p} at ${k}% for ${n} years?`, answer: gbp(p * k * n) };
      },
    },
    {
      prompt: "£450 at 3% for 6 years?",
      changed: "Half the money.",
      answer: "£81",
      vary: (r) => {
        const [p, k, n] = [50 * r.int(3, 39), r.int(1, 8), r.int(2, 10)];
        return { prompt: `£${p} at ${k}% for ${n} years?`, answer: gbp(p * k * n) };
      },
    },
    {
      prompt: "£900 at 3% for 0 years?",
      changed: "No time.",
      answer: "£0",
      vary: (r) => {
        const [p, k] = [100 * r.int(1, 20), r.int(1, 8)];
        return { prompt: `£${p} at ${k}% for 0 years?`, answer: "£0" };
      },
    },
  ],
  unknown: [
    {
      prompt: "£800 at □% for 2 years earns £64. Find □.",
      answer: "4",
      vary: (r) => {
        const [p, k, n] = [100 * r.int(1, 20), r.int(1, 8), r.int(2, 6)];
        return {
          prompt: `£${p} at □% for ${n} years earns ${gbp(p * k * n)}. Find □.`,
          answer: `${k}`,
        };
      },
    },
    {
      prompt: "£2000 earns £300 at 5%. How many years?",
      answer: "3",
      vary: (r) => {
        const [p, k, n] = [100 * r.int(1, 30), r.int(1, 8), r.int(2, 10)];
        return {
          prompt: `£${tn(p)} earns ${gbp(p * k * n)} at ${k}%. How many years?`,
          answer: `${n}`,
        };
      },
    },
    {
      prompt: "□ at 5% for 1 year earns £15. Find □.",
      answer: "£300",
      vary: (r) => {
        const [p, k] = [100 * r.int(1, 20), r.int(1, 10)];
        return { prompt: `□ at ${k}% for 1 year earns ${gbp(p * k)}. Find □.`, answer: `£${p}` };
      },
    },
    { prompt: "Simple interest each year is…", answer: "The same amount" },
  ],
  contexts: [
    {
      problem: "A loan of £5000 at 7% simple interest for 2 years. Interest?",
      steps: [
        { step: "One year", result: "£350" },
        { step: "× 2", result: "£700" },
      ],
      answer: "£700",
    },
    {
      problem: "A bond pays 4% simple interest on £3000. Total after 5 years?",
      steps: [
        { step: "Interest", result: "$120 \\times 5 = 600$" },
        { step: "Add", result: "£3600" },
      ],
      answer: "£3600",
    },
  ],
  exit: [
    { prompt: "£500 at 4% for 3 years: interest?", answer: "£60" },
    { prompt: "£400 earns £60 in 5 years. Rate?", answer: "3%" },
    { prompt: "£1500 at 2% simple interest. Years to earn £90?", answer: "3" },
  ],
};

export const gfPercentagesPlans: TeachPlan[] = [change, over100, reverse, simpleInterest];
