// Teacher plans for Year 7, Rounding and estimating: decimal places, significant figures,
// estimating, and error intervals. See teach-plan.ts for the stages.
import type { TeachPlan } from "./teach-plan.ts";
import { tn, ln, dec, fixed, reject, sf, near } from "./vary.ts";

const decimalPlaces: TeachPlan = {
  lesson: "y7-rounding/decimal-places",
  preflight: [
    {
      prompt: "Round 47 to the nearest 10.",
      answer: "$50$",
      reteach: "47 is between 40 and 50. The ones digit, 7, is 5 or more, so round up.",
    },
    {
      prompt: "Round 3.6 to the nearest whole number.",
      answer: "$4$",
      reteach: "3.6 is between 3 and 4. The tenths digit, 6, is 5 or more: 4.",
    },
    {
      prompt: "Which digit is in the hundredths column of 3.472?",
      answer: "$7$",
      reteach: "After the point: tenths (4), then hundredths (7), then thousandths (2).",
    },
  ],
  problem: {
    title: "Sharing a bill",
    context: "Three friends share a £20 bill equally. The calculator shows 6.666666667.",
    find: "Each share, to the nearest penny.",
    steps: [
      { step: "Draw a line after the places you need: 2 for pennies", result: "$6.66\\,|\\,6667$" },
      { step: "Look at the next digit", result: "$6$" },
      { step: "5 or more: round up", result: "$6.67$" },
    ],
    answer: "£6.67 each. Three of those is £20.01, so one pays a penny less.",
  },
  nonExample: {
    text: "Round 3.4 to 2 decimal places.",
    why: "3.4 has only one decimal place: write it as 3.40. There is nothing to round.",
  },
  hinge: {
    prompt: "Round 2.398 to 2 decimal places.",
    options: [
      { text: "$2.39$", means: "Did not round up: the next digit is 8." },
      { text: "$2.4$", means: "Dropped the 0 at the end: that is 1 decimal place." },
      { text: "$2.40$", correct: true, means: "Round up 2.39 to 2.40, and keep the 0." },
      { text: "$2.30$", means: "Made the 9 a 0 without carrying the 1." },
    ],
  },
  faded: [
    {
      problem: "Round 5.632 to 1 decimal place.",
      steps: [
        { step: "Draw a line after 1 place", result: "$5.6\\,|\\,32$" },
        { step: "Look at the next digit", result: "$3$" },
        { step: "Less than 5: keep it", result: "$5.6$" },
      ],
      answer: "$5.6$",
    },
    {
      problem: "Round 0.4581 to 2 decimal places.",
      steps: [
        { step: "Draw a line after 2 places", result: "$0.45\\,|\\,81$" },
        { step: "Look at the next digit", result: "$8$" },
        { step: "5 or more: round up", result: "$0.46$" },
      ],
      answer: "$0.46$",
    },
    {
      problem: "Round 7.996 to 2 decimal places.",
      steps: [
        { step: "Draw a line after 2 places", result: "$7.99\\,|\\,6$" },
        { step: "Look at the next digit", result: "$6$" },
        { step: "Round up, carrying, and keep every place", result: "$8.00$" },
      ],
      answer: "$8.00$",
    },
  ],
  youDo: {
    problem: "Round 8.6153 to 2 decimal places.",
    steps: [
      { step: "Draw a line after 2 places", result: "$8.61\\,|\\,53$" },
      { step: "Look at the next digit", result: "$5$" },
      { step: "5 or more: round up", result: "$8.62$" },
    ],
    answer: "$8.62$",
  },
  change: [
    {
      prompt: "Round 3.141 to 1 decimal place.",
      answer: "$3.1$",
      vary: (r) => {
        const [w, a, b, c] = [r.int(1, 20), r.int(0, 8), r.int(0, 4), r.int(1, 9)];
        const x = dec(w * 1000 + a * 100 + b * 10 + c, 3);
        return { prompt: `Round ${tn(x)} to 1 decimal place.`, answer: `$${fixed(x, 1)}$` };
      },
    },
    {
      prompt: "Round 3.141 to 2 decimal places.",
      changed: "One more place.",
      answer: "$3.14$",
      vary: (r) => {
        const [w, a, b, c] = [r.int(1, 20), r.int(0, 9), r.int(0, 9), r.int(1, 4)];
        const x = dec(w * 1000 + a * 100 + b * 10 + c, 3);
        return { prompt: `Round ${tn(x)} to 2 decimal places.`, answer: `$${fixed(x, 2)}$` };
      },
    },
    {
      prompt: "Round 3.146 to 2 decimal places.",
      changed: "The next digit is 6.",
      answer: "$3.15$",
      vary: (r) => {
        const [w, a, b, c] = [r.int(1, 20), r.int(0, 9), r.int(0, 8), r.int(5, 9)];
        const x = dec(w * 1000 + a * 100 + b * 10 + c, 3);
        return { prompt: `Round ${tn(x)} to 2 decimal places.`, answer: `$${fixed(x, 2)}$` };
      },
    },
    {
      prompt: "Round 3.196 to 2 decimal places.",
      changed: "Rounding up past a 9.",
      answer: "$3.20$",
      vary: (r) => {
        const [w, a, c] = [r.int(1, 20), r.int(0, 8), r.int(5, 9)];
        const x = dec(w * 1000 + a * 100 + 90 + c, 3);
        return { prompt: `Round ${tn(x)} to 2 decimal places.`, answer: `$${fixed(x, 2)}$` };
      },
    },
    {
      prompt: "Round 3.196 to 1 decimal place.",
      changed: "Fewer places.",
      answer: "$3.2$",
      vary: (r) => {
        const [w, a, c] = [r.int(1, 20), r.int(0, 8), r.int(0, 9)];
        const x = dec(w * 1000 + a * 100 + 90 + c, 3);
        return { prompt: `Round ${tn(x)} to 1 decimal place.`, answer: `$${fixed(x, 1)}$` };
      },
    },
  ],
  unknown: [
    {
      prompt: "A number rounds to 4.7 to 1 decimal place. Give one it could be.",
      answer: "Any from 4.65 up to (not including) 4.75",
      vary: (r) => {
        const n = r.int(11, 199);
        if (n % 10 === 0) reject();
        return {
          prompt: `A number rounds to ${tn(dec(n, 1))} to 1 decimal place. Give one it could be.`,
          answer: `Any from ${tn(dec(n * 10 - 5, 2))} up to (not including) ${tn(dec(n * 10 + 5, 2))}`,
        };
      },
    },
    {
      prompt: "4.3□ rounds to 4.4 to 1 decimal place. Which digits could go in the box?",
      answer: "5, 6, 7, 8 or 9",
      vary: (r) => {
        const [w, a] = [r.int(1, 20), r.int(0, 8)];
        const up = r.bool();
        const target = dec(w * 10 + a + (up ? 1 : 0), 1);
        return {
          prompt: `${w}.${a}□ rounds to ${fixed(target, 1)} to 1 decimal place. Which digits could go in the box?`,
          answer: up ? "5, 6, 7, 8 or 9" : "0, 1, 2, 3 or 4",
        };
      },
    },
    {
      prompt: "Round 12.04 to 1 decimal place.",
      answer: "$12.0$",
      vary: (r) => {
        const [w, c] = [r.int(1, 99), r.int(1, 4)];
        return { prompt: `Round ${w}.0${c} to 1 decimal place.`, answer: `$${w}.0$` };
      },
    },
    {
      prompt: "What is the biggest 2-decimal-place number that rounds to 0.3?",
      answer: "$0.34$",
      vary: (r) => {
        const n = r.int(1, 99);
        if (n % 10 === 0) reject();
        return {
          prompt: `What is the biggest 2-decimal-place number that rounds to ${tn(dec(n, 1))}?`,
          answer: `$${ln(dec(n * 10 + 4, 2))}$`,
        };
      },
    },
  ],
  contexts: [
    {
      problem: "A runner's time is 12.347 s. Round it to 2 decimal places.",
      steps: [
        { step: "Draw a line after 2 places", result: "$12.34\\,|\\,7$" },
        { step: "The next digit is 7: round up", result: "$12.35$" },
      ],
      answer: "12.35 s",
    },
    {
      problem: "£10 is shared equally between 3. How much each, to the nearest penny?",
      steps: [
        { step: "Divide", result: "$10 \\div 3 = 3.333\\ldots$" },
        { step: "Draw a line after 2 places", result: "$3.33\\,|\\,33$" },
        { step: "The next digit is 3: keep it", result: "$3.33$" },
      ],
      answer: "£3.33",
    },
  ],
  exit: [
    { prompt: "Round 4.567 to 1 decimal place.", answer: "$4.6$" },
    {
      prompt: "5.2□ rounds to 5.3 to 1 decimal place. Which digits could go in the box?",
      answer: "5, 6, 7, 8 or 9",
    },
    { prompt: "A plank is 2.996 m long. Round it to 2 decimal places.", answer: "3.00 m" },
  ],
};

const sigFigs: TeachPlan = {
  lesson: "y7-rounding/significant-figures",
  preflight: [
    {
      prompt: "Round 37 482 to the nearest 10 000.",
      answer: "$40\\,000$",
      reteach: "It's between 30 000 and 40 000. The next digit, 7, is 5 or more: up.",
    },
    {
      prompt: "What is the first digit that isn't 0 in 0.0526?",
      answer: "$5$",
      reteach: "Read from the left and skip the zeros: 0, 0, then 5.",
    },
    {
      prompt: "Round 0.68 to 1 decimal place.",
      answer: "$0.7$",
      reteach: "Line after the tenths: 0.6 | 8. The 8 is 5 or more: 0.7.",
    },
  ],
  problem: {
    title: "A crowd",
    context:
      "37 482 fans watched a match. One headline gives the crowd to 1 significant figure, another to 2.",
    find: "Both headline numbers.",
    steps: [
      { step: "Find the first digit that isn't 0", result: "the 3" },
      { step: "1 figure: the next digit is 7, so round up", result: "4" },
      { step: "Fill with zeros up to the point", result: "$40\\,000$" },
      { step: "2 figures: $37\\,|\\,482$, the next digit is 4", result: "$37\\,000$" },
    ],
    answer: "40 000 to 1 significant figure; 37 000 to 2.",
  },
  nonExample: {
    text: "Round 3.47 to 1 decimal place.",
    why: "Decimal places count from the point, not from the first non-zero digit: 3.5. That is a different rounding.",
  },
  hinge: {
    prompt: "Round 0.0472 to 1 significant figure.",
    options: [
      { text: "$0$", means: "Counted the first 0 as a significant figure." },
      { text: "$0.04$", means: "Did not round up: the next digit is 7." },
      { text: "$0.05$", correct: true, means: "The 4 is the first figure; the 7 rounds it up." },
      { text: "$5$", means: "Left out the zeros that hold its place." },
    ],
  },
  faded: [
    {
      problem: "Round 6843 to 1 significant figure.",
      steps: [
        { step: "The first digit that isn't 0", result: "the 6" },
        { step: "The next digit is 8: round up", result: "7" },
        { step: "Fill with zeros up to the point", result: "$7000$" },
      ],
      answer: "$7000$",
    },
    {
      problem: "Round 0.00382 to 2 significant figures.",
      steps: [
        { step: "The first digit that isn't 0", result: "the 3" },
        { step: "Count 2 figures", result: "$0.0038\\,|\\,2$" },
        { step: "The next digit is 2: keep it", result: "$0.0038$" },
      ],
      answer: "$0.0038$",
    },
    {
      problem: "Round 45 670 to 2 significant figures.",
      steps: [
        { step: "The first digit that isn't 0", result: "the 4" },
        { step: "Count 2 figures", result: "$45\\,|\\,670$" },
        { step: "The next digit is 6: round up, and fill with zeros", result: "$46\\,000$" },
      ],
      answer: "$46\\,000$",
    },
  ],
  youDo: {
    problem: "Round 0.0738 to 2 significant figures.",
    steps: [
      { step: "The first digit that isn't 0", result: "the 7" },
      { step: "Count 2 figures", result: "$0.073\\,|\\,8$" },
      { step: "The next digit is 8: round up", result: "$0.074$" },
    ],
    answer: "$0.074$",
  },
  change: [
    {
      prompt: "Round 4362 to 1 significant figure.",
      answer: "$4000$",
      vary: (r) => {
        const n = r.int(1001, 9949);
        return { prompt: `Round ${n} to 1 significant figure.`, answer: `$${ln(sf(n, 1))}$` };
      },
    },
    {
      prompt: "Round 4362 to 2 significant figures.",
      changed: "One more figure.",
      answer: "$4400$",
      vary: (r) => {
        const n = r.int(1001, 9949);
        return { prompt: `Round ${n} to 2 significant figures.`, answer: `$${ln(sf(n, 2))}$` };
      },
    },
    {
      prompt: "Round 4362 to 3 significant figures.",
      changed: "Another figure.",
      answer: "$4360$",
      vary: (r) => {
        const n = r.int(1001, 9994);
        return { prompt: `Round ${n} to 3 significant figures.`, answer: `$${ln(sf(n, 3))}$` };
      },
    },
    {
      prompt: "Round 0.4362 to 1 significant figure.",
      changed: "A decimal.",
      answer: "$0.4$",
      vary: (r) => {
        const x = dec(r.int(1001, 9499), 4);
        return { prompt: `Round ${tn(x)} to 1 significant figure.`, answer: `$${ln(sf(x, 1))}$` };
      },
    },
    {
      prompt: "Round 0.004362 to 1 significant figure.",
      changed: "Zeros come first.",
      answer: "$0.004$",
      vary: (r) => {
        const x = dec(r.int(1001, 9499), 6);
        return { prompt: `Round ${tn(x)} to 1 significant figure.`, answer: `$${ln(sf(x, 1))}$` };
      },
    },
  ],
  unknown: [
    {
      prompt: "A number rounds to 300 to 1 significant figure. Give one it could be.",
      answer: "Any from 250 up to (not including) 350",
      vary: (r) => {
        const d = r.int(2, 9);
        const size = r.pick([10, 100, 1000]);
        return {
          prompt: `A number rounds to ${tn(d * size)} to 1 significant figure. Give one it could be.`,
          answer: `Any from ${tn((d - 0.5) * size)} up to (not including) ${tn((d + 0.5) * size)}`,
        };
      },
    },
    {
      prompt: "Round 0.0999 to 1 significant figure.",
      answer: "$0.1$",
      vary: (r) => {
        const x = r.pick([
          0.0999, 0.096, 0.97, 9.8, 0.0097, 99.5, 0.98, 9.96, 0.0995, 96, 995, 0.00099, 0.95, 9.5,
        ]);
        return { prompt: `Round ${tn(x)} to 1 significant figure.`, answer: `$${ln(sf(x, 1))}$` };
      },
    },
    {
      prompt: "A number rounds to 5.6 to 2 significant figures. What is the smallest it could be?",
      answer: "$5.55$",
      vary: (r) => {
        const n = r.int(11, 99);
        const places = r.pick([0, 1, 2]);
        if (n % 10 === 0) reject();
        return {
          prompt: `A number rounds to ${tn(dec(n, places))} to 2 significant figures. What is the smallest it could be?`,
          answer: `$${ln(dec(n * 10 - 5, places + 1))}$`,
        };
      },
    },
    {
      prompt: "0.06□ rounds to 0.07 to 1 significant figure. Which digits could go in the box?",
      answer: "5, 6, 7, 8 or 9",
      vary: (r) => {
        const a = r.int(1, 8);
        const places = r.pick([1, 2, 3]);
        const up = r.bool();
        const shown = `0.${"0".repeat(places - 1)}${a}`;
        const target = dec(a + (up ? 1 : 0), places);
        return {
          prompt: `${shown}□ rounds to ${tn(target)} to 1 significant figure. Which digits could go in the box?`,
          answer: up ? "5, 6, 7, 8 or 9" : "0, 1, 2, 3 or 4",
        };
      },
    },
  ],
  contexts: [
    {
      problem: "A town has 84 615 people. Write this to 2 significant figures.",
      steps: [
        { step: "Count 2 figures", result: "$84\\,|\\,615$" },
        { step: "The next digit is 6: round up, and fill with zeros", result: "$85\\,000$" },
      ],
      answer: "85 000",
    },
    {
      problem: "A grain of sand is 0.00265 m wide. Round it to 1 significant figure.",
      steps: [
        { step: "The first digit that isn't 0", result: "the 2" },
        { step: "The next digit is 6: round up", result: "$0.003$" },
      ],
      answer: "0.003 m",
    },
  ],
  exit: [
    { prompt: "Round 7382 to 1 significant figure.", answer: "$7000$" },
    {
      prompt: "A number rounds to 0.5 to 1 significant figure. Give one it could be.",
      answer: "Any from 0.45 up to (not including) 0.55",
    },
    { prompt: "A town has 23 451 people. Round to 2 significant figures.", answer: "23 000" },
  ],
};

const estimating: TeachPlan = {
  lesson: "y7-rounding/estimating",
  preflight: [
    {
      prompt: "Round 29 to 1 significant figure.",
      answer: "$30$",
      reteach: "The first figure is the 2; the next digit, 9, rounds it up to 3: 30.",
    },
    {
      prompt: "Round 6.85 to 1 significant figure.",
      answer: "$7$",
      reteach: "The first figure is the 6; the next digit, 8, rounds it up: 7.",
    },
    {
      prompt: "Work out $30 \\times 7$.",
      answer: "$210$",
      reteach: "$3 \\times 7 = 21$, then times by 10: 210.",
    },
  ],
  problem: {
    title: "Is the bill right?",
    context: "A school buys 29 calculators at £6.85 each. The invoice says £1986.50.",
    find: "Whether the bill is about right.",
    steps: [
      { step: "Round every number to 1 significant figure", result: "$30 \\times 7$" },
      { step: "Work it out in your head", result: "$210$" },
      { step: "Write $\\approx$", result: "$29 \\times 6.85 \\approx £210$" },
    ],
    answer:
      "No: it should be about £210. The invoice is about ten times too big (it's really £198.65).",
  },
  nonExample: {
    text: "A pharmacist measures a dose of medicine.",
    why: "An estimate checks an answer; when the exact amount matters, work it out exactly.",
  },
  hinge: {
    prompt: "Estimate $48 \\times 21$.",
    options: [
      { text: "$100$", means: "Lost a zero: worked out $5 \\times 20$." },
      { text: "$1008$", means: "Worked it out exactly: not an estimate." },
      { text: "$1000$", correct: true, means: "$50 \\times 20 = 1000$." },
      { text: "$69$", means: "Added them." },
    ],
  },
  faded: [
    {
      problem: "Estimate $61 \\times 19$.",
      steps: [
        { step: "Round each to 1 significant figure", result: "$60 \\times 20$" },
        { step: "Work it out in your head", result: "$1200$" },
        { step: "Write $\\approx$", result: "$61 \\times 19 \\approx 1200$" },
      ],
      answer: "About 1200",
    },
    {
      problem: "Estimate $8.7 \\times 3.2$.",
      steps: [
        { step: "Round each to 1 significant figure", result: "$9 \\times 3$" },
        { step: "Work it out in your head", result: "$27$" },
        { step: "Write $\\approx$", result: "$8.7 \\times 3.2 \\approx 27$" },
      ],
      answer: "About 27",
    },
    {
      problem: "Estimate $789 \\div 39$.",
      steps: [
        { step: "Round each to 1 significant figure", result: "$800 \\div 40$" },
        { step: "Work it out in your head", result: "$20$" },
        { step: "Write $\\approx$", result: "$789 \\div 39 \\approx 20$" },
      ],
      answer: "About 20",
    },
  ],
  youDo: {
    problem: "Estimate $\\frac{612 \\times 4.9}{29.6}$.",
    steps: [
      { step: "Round each to 1 significant figure", result: "$\\frac{600 \\times 5}{30}$" },
      { step: "Work it out in your head", result: "$\\frac{3000}{30} = 100$" },
      { step: "Write $\\approx$", result: "$\\approx 100$" },
    ],
    answer: "About 100",
  },
  change: [
    {
      prompt: "Estimate $31 \\times 49$.",
      answer: "About 1500",
      vary: (r) => {
        const [a, b] = [r.int(2, 9) * 10, r.int(2, 9) * 10];
        return {
          prompt: `Estimate $${near(r, a)} \\times ${near(r, b)}$.`,
          answer: `About ${tn(a * b)}`,
        };
      },
    },
    {
      prompt: "Estimate $310 \\times 49$.",
      changed: "Ten times bigger.",
      answer: "About 15 000",
      vary: (r) => {
        const [a, b] = [r.int(2, 9) * 100, r.int(2, 9) * 10];
        return {
          prompt: `Estimate $${near(r, a)} \\times ${near(r, b)}$.`,
          answer: `About ${tn(a * b)}`,
        };
      },
    },
    {
      prompt: "Estimate $3.1 \\times 49$.",
      changed: "Ten times smaller.",
      answer: "About 150",
      vary: (r) => {
        const [a, b] = [r.int(2, 9), r.int(2, 9) * 10];
        return {
          prompt: `Estimate $${ln(near(r, a))} \\times ${near(r, b)}$.`,
          answer: `About ${tn(a * b)}`,
        };
      },
    },
    {
      prompt: "Estimate $31 \\times 0.49$.",
      changed: "A decimal.",
      answer: "About 15",
      vary: (r) => {
        const [a, b] = [r.int(2, 9) * 10, dec(r.int(2, 9), 1)];
        return {
          prompt: `Estimate $${near(r, a)} \\times ${ln(near(r, b))}$.`,
          answer: `About ${tn(Number((a * b).toFixed(6)))}`,
        };
      },
    },
    {
      prompt: "Estimate $31 \\div 0.49$.",
      changed: "Divide by the decimal.",
      answer: "About 60",
      vary: (r) => {
        const [a, b] = [r.int(2, 9) * 10, r.pick([0.2, 0.4, 0.5])];
        const q = Number((a / b).toFixed(6));
        if (!Number.isInteger(q)) reject();
        return {
          prompt: `Estimate $${near(r, a)} \\div ${ln(near(r, b))}$.`,
          answer: `About ${tn(q)}`,
        };
      },
    },
  ],
  unknown: [
    {
      prompt: "$19 \\times \\square \\approx 400$. What could the box be?",
      answer: "About 20",
      vary: (r) => {
        const [a, b] = [r.int(2, 9) * 10, r.int(2, 9) * 10];
        return {
          prompt: `$${near(r, a)} \\times \\square \\approx ${ln(a * b)}$. What could the box be?`,
          answer: `About ${b}`,
        };
      },
    },
    {
      prompt: "Which is the best estimate of $0.52 \\times 41$: 2, 20 or 200?",
      answer: "20",
      vary: (r) => {
        const [a, b] = [dec(r.int(2, 9), 1), r.int(2, 9) * 10];
        const e = Number((a * b).toFixed(6));
        const options = [e / 10, e, e * 10].map((x) => tn(Number(x.toFixed(6))));
        return {
          prompt: `Which is the best estimate of $${ln(near(r, a))} \\times ${near(r, b)}$: ${options[0] ?? ""}, ${options[1] ?? ""} or ${options[2] ?? ""}?`,
          answer: tn(e),
        };
      },
    },
    {
      prompt: "A product is about 3000. One number is 58. About what is the other?",
      answer: "About 50",
      vary: (r) => {
        const [a, b] = [r.int(2, 9) * 10, r.int(2, 9) * 10];
        return {
          prompt: `A product is about ${tn(a * b)}. One number is ${near(r, a)}. About what is the other?`,
          answer: `About ${b}`,
        };
      },
    },
    {
      prompt: "About what is $\\sqrt{99}$?",
      answer: "About 10",
      vary: (r) => {
        const k = r.int(3, 15);
        const n = k * k + r.pick([-2, -1, 1, 2]);
        return { prompt: `About what is $\\sqrt{${n}}$?`, answer: `About ${k}` };
      },
    },
  ],
  contexts: [
    {
      problem: "A coach holds 52 people. About how many people fit on 19 coaches?",
      steps: [
        { step: "Round each to 1 significant figure", result: "$50 \\times 20$" },
        { step: "Work it out in your head", result: "$1000$" },
      ],
      answer: "About 1000 people.",
    },
    {
      problem: "A car does 41 miles per gallon. About how far does it go on 9.8 gallons?",
      steps: [
        { step: "Round each to 1 significant figure", result: "$40 \\times 10$" },
        { step: "Work it out in your head", result: "$400$" },
      ],
      answer: "About 400 miles.",
    },
  ],
  exit: [
    { prompt: "Estimate $38 \\times 21$.", answer: "About 800" },
    { prompt: "$\\square \\times 49 \\approx 2000$. What could the box be?", answer: "About 40" },
    { prompt: "Tickets cost £8.95. About how much do 31 tickets cost?", answer: "About £270" },
  ],
};

const errorIntervals: TeachPlan = {
  lesson: "y7-rounding/error-intervals",
  preflight: [
    {
      prompt: "Round 4.4 to the nearest whole number.",
      answer: "$4$",
      reteach: "The tenths digit, 4, is less than 5: keep it, 4.",
    },
    {
      prompt: "Round 3.5 to the nearest whole number.",
      answer: "$4$",
      reteach: "5 or more rounds up: 3.5 goes up to 4.",
    },
    {
      prompt: "What is half of 0.1?",
      answer: "$0.05$",
      reteach: "0.1 is 10 hundredths; half is 5 hundredths, 0.05.",
    },
  ],
  problem: {
    title: "A low bridge",
    context:
      "A sign says a bridge's clearance is 4 m, to the nearest metre. A lorry is 4.4 m tall.",
    find: "Whether the driver can be sure the lorry fits.",
    steps: [
      { step: "Find the step it was rounded to", result: "1 m" },
      { step: "Halve the step", result: "0.5 m" },
      { step: "Take it off and add it on", result: "$4 - 0.5 = 3.5$, $4 + 0.5 = 4.5$" },
      { step: "Write lower $\\le c <$ upper", result: "$3.5 \\le c < 4.5$" },
    ],
    answer: "No: the bridge could be as low as 3.5 m, lower than the lorry.",
  },
  nonExample: {
    text: "A class has 28 pupils.",
    why: "An exact count, not a rounded measurement: there is no error interval.",
  },
  hinge: {
    prompt: "x is 8.4 to 1 decimal place. Which is its error interval?",
    options: [
      { text: "$8.3 \\le x < 8.5$", means: "Used the whole step, not half of it." },
      { text: "$8.35 \\le x \\le 8.45$", means: "8.45 rounds up to 8.5: the top needs <." },
      { text: "$8.35 \\le x < 8.45$", correct: true, means: "Half of 0.1 is 0.05, off and on." },
      { text: "$8 \\le x < 9$", means: "Thought it was rounded to a whole number." },
    ],
  },
  faded: [
    {
      problem: "n is 30 to the nearest 10. Write its error interval.",
      steps: [
        { step: "The step", result: "10" },
        { step: "Halve it", result: "5" },
        { step: "Off and on", result: "25 and 35" },
        { step: "Write it", result: "$25 \\le n < 35$" },
      ],
      answer: "$25 \\le n < 35$",
    },
    {
      problem: "m is 6.3 to 1 decimal place. Write its error interval.",
      steps: [
        { step: "The step", result: "0.1" },
        { step: "Halve it", result: "0.05" },
        { step: "Off and on", result: "6.25 and 6.35" },
        { step: "Write it", result: "$6.25 \\le m < 6.35$" },
      ],
      answer: "$6.25 \\le m < 6.35$",
    },
    {
      problem: "h is 1200 to the nearest 100. Write its error interval.",
      steps: [
        { step: "The step", result: "100" },
        { step: "Halve it", result: "50" },
        { step: "Off and on", result: "1150 and 1250" },
        { step: "Write it", result: "$1150 \\le h < 1250$" },
      ],
      answer: "$1150 \\le h < 1250$",
    },
  ],
  youDo: {
    problem: "p is 60 to the nearest 10. Write its error interval.",
    steps: [
      { step: "The step", result: "10" },
      { step: "Halve it", result: "5" },
      { step: "Off and on", result: "55 and 65" },
      { step: "Write it", result: "$55 \\le p < 65$" },
    ],
    answer: "$55 \\le p < 65$",
  },
  change: [
    {
      prompt: "x is 7 to the nearest whole number. Write its error interval.",
      answer: "$6.5 \\le x < 7.5$",
      vary: (r) => {
        const n = r.int(2, 30);
        return {
          prompt: `x is ${n} to the nearest whole number. Write its error interval.`,
          answer: `$${ln(n - 0.5)} \\le x < ${ln(n + 0.5)}$`,
        };
      },
    },
    {
      prompt: "x is 70 to the nearest 10. Write its error interval.",
      changed: "A bigger step.",
      answer: "$65 \\le x < 75$",
      vary: (r) => {
        const n = r.int(2, 30) * 10;
        return {
          prompt: `x is ${n} to the nearest 10. Write its error interval.`,
          answer: `$${n - 5} \\le x < ${n + 5}$`,
        };
      },
    },
    {
      prompt: "x is 700 to the nearest 100. Write its error interval.",
      changed: "Bigger again.",
      answer: "$650 \\le x < 750$",
      vary: (r) => {
        const n = r.int(2, 30) * 100;
        return {
          prompt: `x is ${tn(n)} to the nearest 100. Write its error interval.`,
          answer: `$${ln(n - 50)} \\le x < ${ln(n + 50)}$`,
        };
      },
    },
    {
      prompt: "x is 0.7 to 1 decimal place. Write its error interval.",
      changed: "A smaller step.",
      answer: "$0.65 \\le x < 0.75$",
      vary: (r) => {
        const n = r.int(1, 99);
        if (n % 10 === 0) reject();
        return {
          prompt: `x is ${tn(dec(n, 1))} to 1 decimal place. Write its error interval.`,
          answer: `$${ln(dec(n * 10 - 5, 2))} \\le x < ${ln(dec(n * 10 + 5, 2))}$`,
        };
      },
    },
    {
      prompt: "x is 7.0 to 1 decimal place. Write its error interval.",
      changed: "The 0 shows the step.",
      answer: "$6.95 \\le x < 7.05$",
      vary: (r) => {
        const n = r.int(1, 20);
        return {
          prompt: `x is ${n}.0 to 1 decimal place. Write its error interval.`,
          answer: `$${ln(dec(n * 100 - 5, 2))} \\le x < ${ln(dec(n * 100 + 5, 2))}$`,
        };
      },
    },
  ],
  unknown: [
    {
      prompt: "An error interval is $15 \\le x < 25$. What was x rounded to?",
      answer: "20, to the nearest 10",
      vary: (r) => {
        const size = r.pick([10, 100]);
        const n = r.int(2, 20) * size;
        return {
          prompt: `An error interval is $${ln(n - size / 2)} \\le x < ${ln(n + size / 2)}$. What was x rounded to?`,
          answer: `${tn(n)}, to the nearest ${size}`,
        };
      },
    },
    {
      prompt: "An error interval is $45 \\le y < 55$. What is the rounded value?",
      answer: "$50$",
      vary: (r) => {
        const size = r.pick([1, 10, 100]);
        const n = r.int(2, 20) * size;
        return {
          prompt: `An error interval is $${ln(n - size / 2)} \\le y < ${ln(n + size / 2)}$. What is the rounded value?`,
          answer: `$${ln(n)}$`,
        };
      },
    },
    {
      prompt: "What is the upper bound of 3.6, to 1 decimal place?",
      answer: "$3.65$",
      vary: (r) => {
        const n = r.int(11, 199);
        if (n % 10 === 0) reject();
        return {
          prompt: `What is the upper bound of ${tn(dec(n, 1))}, to 1 decimal place?`,
          answer: `$${ln(dec(n * 10 + 5, 2))}$`,
        };
      },
    },
    {
      prompt: "What is the lower bound of 200, to the nearest 100?",
      answer: "$150$",
      vary: (r) => {
        const size = r.pick([10, 100]);
        const n = r.int(2, 20) * size;
        return {
          prompt: `What is the lower bound of ${tn(n)}, to the nearest ${size}?`,
          answer: `$${ln(n - size / 2)}$`,
        };
      },
    },
  ],
  contexts: [
    {
      problem: "A bag of flour weighs 500 g, to the nearest 10 g. Write its error interval.",
      steps: [
        { step: "The step, then half of it", result: "10 g, so 5 g" },
        { step: "Off and on", result: "495 and 505" },
        { step: "Write it", result: "$495 \\le w < 505$" },
      ],
      answer: "$495 \\le w < 505$",
    },
    {
      problem:
        "A race was won in 12.4 s, to 1 decimal place. What is the fastest the time could have been?",
      steps: [
        { step: "The step, then half of it", result: "0.1, so 0.05" },
        { step: "Take it off for the lower bound", result: "$12.4 - 0.05 = 12.35$" },
      ],
      answer: "12.35 s",
    },
  ],
  exit: [
    { prompt: "n is 40 to the nearest 10. Write its error interval.", answer: "$35 \\le n < 45$" },
    {
      prompt: "An error interval is $2.45 \\le x < 2.55$. What is the rounded value?",
      answer: "2.5, to 1 decimal place",
    },
    {
      prompt: "A rope is 8 m long, to the nearest metre. What is the shortest it could be?",
      answer: "7.5 m",
    },
  ],
};

export const y7RoundingPlans: TeachPlan[] = [decimalPlaces, sigFigs, estimating, errorIntervals];
