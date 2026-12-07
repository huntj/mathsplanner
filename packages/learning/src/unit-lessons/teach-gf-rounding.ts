// Teacher plans for GCSE Foundation, Rounding and standard form: estimating, decimal places,
// significant figures, error intervals, truncation, limits of accuracy, and standard form. Each
// opens with the pupil lesson's real-world problem.
import type { TeachPlan } from "./teach-plan.ts";
import { tn, ln, fr, round, fixed, hcfOf, range, reject, draw, sf, sform } from "./vary.ts";

const estimate: TeachPlan = {
  lesson: "gf-rounding/estimate",
  preflight: [
    {
      prompt: "Round 48.7 to the nearest 10.",
      answer: "50",
      reteach: "48.7 is between 40 and 50, nearer 50.",
    },
    {
      prompt: "Work out $150 \\div 0.5$.",
      answer: "300",
      reteach: "How many halves in 150? Twice as many: 300.",
    },
    {
      prompt: "Round 0.52 to 1 s.f.",
      answer: "0.5",
      reteach: "Keep the first non-zero digit, 5; the next is 2.",
    },
  ],
  problem: {
    title: "Is the calculator right?",
    context:
      "A builder works out $\\dfrac{48.7 \\times 3.1}{0.52}$ for some tiles. The calculator says 290.3.",
    find: "Whether that's about right.",
    steps: [
      { step: "Round each number to 1 s.f.", result: "$\\dfrac{50 \\times 3}{0.5}$" },
      { step: "Work out the easy calculation", result: "$150 \\div 0.5 = 300$" },
      { step: "Write ≈, not =", result: "≈ 300: 290.3 is close" },
    ],
    answer: "Yes: about 300",
  },
  nonExample: {
    text: "$50 \\times 3$",
    why: "Already easy numbers: just work it out. No rounding needed.",
  },
  hinge: {
    prompt: "Estimate $\\frac{21.3 + 9.8}{4.1}$.",
    options: [
      { text: "22.5", means: "Divided only the 10." },
      { text: "7.5", correct: true, means: "$30 \\div 4$." },
      { text: "120", means: "Multiplied by 4." },
    ],
  },
  faded: [
    {
      problem: "Estimate $19.7 \\times 5.2$.",
      steps: [
        { step: "1 s.f.", result: "$20 \\times 5$" },
        { step: "So", result: "≈ 100" },
      ],
      answer: "≈ 100",
    },
    {
      problem: "Estimate $\\frac{8.9 \\times 6.1}{2.9}$.",
      steps: [
        { step: "1 s.f.", result: "$\\frac{9 \\times 6}{3}$" },
        { step: "So", result: "≈ 18" },
      ],
      answer: "≈ 18",
    },
    {
      problem: "Estimate $\\frac{396}{0.21}$.",
      steps: [
        { step: "1 s.f.", result: "$\\frac{400}{0.2}$" },
        { step: "Dividing by 0.2: × 5", result: "2000" },
        { step: "So", result: "≈ 2000" },
      ],
      answer: "≈ 2000",
    },
  ],
  youDo: {
    problem: "Petrol is £1.47 a litre. Estimate the cost of 38.6 litres.",
    steps: [
      { step: "Round each number to 1 s.f.", result: "$1 \\times 40$" },
      { step: "Work out the easy calculation", result: "40" },
      { step: "Write ≈, not =", result: "≈ £40 (an underestimate)" },
    ],
    answer: "≈ £40",
  },
  change: [
    {
      prompt: "$\\frac{19.6 + 10.2}{5.1}$",
      answer: "≈ 6",
      vary: (r) => {
        const nudge = (x: number, by: number) =>
          round(x + by * r.pick([-4, -3, -2, -1, 1, 2, 3, 4]), 2);
        const [a, b, c] = [10 * r.int(1, 9), 10 * r.int(1, 9), r.int(2, 9)];
        if ((a + b) % c !== 0) reject();
        return {
          prompt: `$\\frac{${ln(nudge(a, 0.1))} + ${ln(nudge(b, 0.1))}}{${ln(nudge(c, 0.1))}}$`,
          answer: `≈ ${(a + b) / c}`,
        };
      },
    },
    {
      prompt: "$\\frac{19.6 \\times 10.2}{5.1}$",
      changed: "Times.",
      answer: "≈ 40",
      vary: (r) => {
        const nudge = (x: number, by: number) =>
          round(x + by * r.pick([-4, -3, -2, -1, 1, 2, 3, 4]), 2);
        const [a, b, c] = [10 * r.int(1, 9), r.int(2, 9), r.int(2, 9)];
        if ((a * b) % c !== 0) reject();
        return {
          prompt: `$\\frac{${ln(nudge(a, 0.1))} \\times ${ln(nudge(b, 0.05))}}{${ln(nudge(c, 0.1))}}$`,
          answer: `≈ ${(a * b) / c}`,
        };
      },
    },
    {
      prompt: "$19.6 + \\frac{10.2}{5.1}$",
      changed: "Only 10.2 divided.",
      answer: "≈ 22",
      vary: (r) => {
        const nudge = (x: number, by: number) =>
          round(x + by * r.pick([-4, -3, -2, -1, 1, 2, 3, 4]), 2);
        const [a, c, k] = [10 * r.int(1, 9), r.int(2, 9), r.int(2, 9)];
        const b = c * k;
        if (b < 10 || b % 10 !== 0) reject();
        return {
          prompt: `$${ln(nudge(a, 0.1))} + \\frac{${ln(nudge(b, 0.1))}}{${ln(nudge(c, 0.1))}}$`,
          answer: `≈ ${a + k}`,
        };
      },
    },
    {
      prompt: "$\\frac{19.6 - 10.2}{5.1}$",
      changed: "Minus.",
      answer: "≈ 2",
      vary: (r) => {
        const nudge = (x: number, by: number) =>
          round(x + by * r.pick([-4, -3, -2, -1, 1, 2, 3, 4]), 2);
        const [b, a] = draw(
          r,
          range(1, 9).map((k) => 10 * k),
          2,
          (p, q) => p < q,
        );
        const c = r.int(2, 9);
        if ((a - b) % c !== 0) reject();
        return {
          prompt: `$\\frac{${ln(nudge(a, 0.1))} - ${ln(nudge(b, 0.1))}}{${ln(nudge(c, 0.1))}}$`,
          answer: `≈ ${(a - b) / c}`,
        };
      },
    },
    {
      prompt: "$\\frac{19.6 \\times 10.2}{0.51}$",
      changed: "0.51.",
      answer: "≈ 400",
      vary: (r) => {
        const nudge = (x: number, by: number) =>
          round(x + by * r.pick([-4, -3, -2, -1, 1, 2, 3, 4]), 3);
        const [a, b, c] = [10 * r.int(1, 9), r.int(2, 9), r.pick([0.2, 0.4, 0.5])];
        if (!Number.isInteger((a * b) / c)) reject();
        return {
          prompt: `$\\frac{${ln(nudge(a, 0.1))} \\times ${ln(nudge(b, 0.05))}}{${ln(nudge(c, 0.01))}}$`,
          answer: `≈ ${tn((a * b) / c)}`,
        };
      },
    },
  ],
  unknown: [
    {
      prompt: "0.0067 to 1 s.f.",
      answer: "0.007",
      vary: (r) => {
        const [n, k] = [r.int(11, 99), r.int(2, 5)];
        if (n % 10 === 0 || n % 10 === 5) reject();
        return { prompt: `${tn(n / 10 ** k)} to 1 s.f.`, answer: tn(sf(n / 10 ** k, 1)) };
      },
    },
    {
      prompt: "Is the estimate for $19.7 \\times 5.2$ too big or too small?",
      answer: "About right: one up, one down",
      vary: (r) => {
        const [a, b] = [10 * r.int(1, 9), r.int(2, 9)];
        const [da, db] = [
          r.pick([-0.4, -0.3, -0.2, 0.2, 0.3, 0.4]),
          r.pick([-0.3, -0.2, 0.2, 0.3]),
        ];
        const answer =
          da < 0 && db < 0
            ? "Too big: both rounded up"
            : da > 0 && db > 0
              ? "Too small: both rounded down"
              : "About right: one up, one down";
        return {
          prompt: `Is the estimate for $${ln(round(a + da, 1))} \\times ${ln(round(b + db, 1))}$ too big or too small?`,
          answer,
        };
      },
    },
    {
      prompt: "Estimate $\\sqrt{63}$.",
      answer: "≈ 8",
      vary: (r) => {
        const [k, d] = [r.int(3, 12), r.pick([-2, -1, 1, 2])];
        return { prompt: `Estimate $\\sqrt{${k * k + d}}$.`, answer: `≈ ${k}` };
      },
    },
    { prompt: "Why write ≈?", answer: "It isn't exact" },
  ],
  contexts: [
    {
      problem: "A school trip: 58 pupils at £11.80 each. Estimate the total.",
      steps: [
        { step: "1 s.f.", result: "$60 \\times 10$" },
        { step: "So", result: "≈ £600" },
      ],
      answer: "≈ £600",
    },
    {
      problem: "A 3.9 km run in 21 minutes. Estimate the minutes per km.",
      steps: [
        { step: "1 s.f.", result: "$20 \\div 4$" },
        { step: "So", result: "≈ 5" },
      ],
      answer: "≈ 5 minutes",
    },
  ],
  exit: [
    { prompt: "Estimate $19.7 \\times 5.2$.", answer: "≈ 100" },
    { prompt: "Estimate $\\frac{8.9 \\times 6.1}{2.9}$.", answer: "≈ 18" },
    { prompt: "A phone costs £18.95 a month for 24 months. Estimate the total.", answer: "≈ £400" },
  ],
};

const decimalPlaces: TeachPlan = {
  lesson: "gf-rounding/decimal-places",
  preflight: [
    {
      prompt: "Round 3.7 to the nearest whole number.",
      answer: "4",
      reteach: "The tenths digit, 7, is 5 or more: round up.",
    },
    {
      prompt: "Round 12.4 to the nearest whole number.",
      answer: "12",
      reteach: "The tenths digit, 4, is under 5: keep 12.",
    },
    {
      prompt: "Which digit is in the second decimal place of 15.678?",
      answer: "7",
      reteach: "After the point: tenths 6, hundredths 7.",
    },
  ],
  problem: {
    title: "The bill",
    context: "Three friends split a £47 bill. The calculator shows 15.666666…",
    find: "How much each pays.",
    steps: [
      { step: "Find the last digit you keep", result: "2nd d.p.: 6" },
      { step: "Look at the next digit", result: "6" },
      { step: "5 or more: round up", result: "15.67" },
    ],
    answer: "£15.67",
  },
  nonExample: {
    text: "£15.50",
    why: "Already 2 d.p.: nothing to round.",
  },
  hinge: {
    prompt: "6.098 to 2 d.p. is…",
    options: [
      { text: "6.1", means: "Dropped a place you need." },
      { text: "6.10", correct: true, means: "Keep both places." },
      { text: "6.09", means: "Didn't round up." },
    ],
  },
  faded: [
    {
      problem: "2.346 to 2 d.p.",
      steps: [
        { step: "Next digit", result: "6" },
        { step: "Round up", result: "2.35" },
      ],
      answer: "2.35",
    },
    {
      problem: "0.6666 to 1 d.p.",
      steps: [
        { step: "Next digit", result: "6" },
        { step: "Round up", result: "0.7" },
      ],
      answer: "0.7",
    },
    {
      problem: "3.996 to 2 d.p.",
      steps: [
        { step: "Next digit", result: "6: round up" },
        { step: "The 9s roll over", result: "4.00" },
        { step: "Keep the zeros", result: "4.00" },
      ],
      answer: "4.00",
    },
  ],
  youDo: {
    problem: "£100 is shared between 7. Each share to the nearest penny?",
    steps: [
      { step: "Work it out", result: "14.285714…" },
      { step: "Look at the next digit", result: "5" },
      { step: "5 or more: round up", result: "14.29" },
    ],
    answer: "£14.29",
  },
  change: [
    {
      prompt: "6.098 to 2 d.p.",
      answer: "6.10",
      vary: (r) => {
        const [w, d, e] = [r.int(1, 9), r.int(0, 8), r.int(5, 9)];
        const x = round(w + d / 10 + 0.09 + e / 1000, 3);
        return { prompt: `${tn(x)} to 2 d.p.`, answer: fixed(x, 2) };
      },
    },
    {
      prompt: "6.098 to 1 d.p.",
      changed: "1 d.p.",
      answer: "6.1",
      vary: (r) => {
        const x = r.int(1001, 9999) / 1000;
        if (Math.round(x * 1000) % 10 === 0) reject();
        return { prompt: `${tn(x)} to 1 d.p.`, answer: fixed(x, 1) };
      },
    },
    {
      prompt: "6.995 to 2 d.p.",
      changed: "Rolls over.",
      answer: "7.00",
      vary: (r) => {
        const [w, e] = [r.int(1, 9), r.int(5, 9)];
        const x = round(w + 0.99 + e / 1000, 3);
        return { prompt: `${tn(x)} to 2 d.p.`, answer: fixed(x, 2) };
      },
    },
    {
      prompt: "6.0049 to 2 d.p.",
      changed: "Round down.",
      answer: "6.00",
      vary: (r) => {
        const [w, d, e] = [r.int(1, 9), r.int(0, 9), r.int(1, 9)];
        const x = round(w + d / 100 + 0.004 + e / 10000, 4);
        return { prompt: `${tn(x)} to 2 d.p.`, answer: fixed(x, 2) };
      },
    },
    {
      prompt: "6.0051 to 2 d.p.",
      changed: "Just over.",
      answer: "6.01",
      vary: (r) => {
        const [w, d, e] = [r.int(1, 9), r.int(0, 8), r.int(1, 9)];
        const x = round(w + d / 100 + 0.005 + e / 10000, 4);
        return { prompt: `${tn(x)} to 2 d.p.`, answer: fixed(x, 2) };
      },
    },
  ],
  unknown: [
    {
      prompt: "A number rounds to 4.3 (1 d.p.). Give one it could be.",
      answer: "Such as 4.28",
      vary: (r) => {
        const v = r.int(11, 99) / 10;
        return {
          prompt: `A number rounds to ${tn(v)} (1 d.p.). Give one it could be.`,
          answer: `Such as ${tn(round(v - 0.02, 2))}`,
        };
      },
    },
    {
      prompt: "Is 2.5 rounded to 0 d.p. 2 or 3?",
      answer: "3",
      vary: (r) => {
        const n = r.int(1, 20);
        return {
          prompt: `Is ${tn(n + 0.5)} rounded to 0 d.p. ${n} or ${n + 1}?`,
          answer: `${n + 1}`,
        };
      },
    },
    {
      prompt: "$\\frac23$ to 3 d.p.",
      answer: "0.667",
      vary: (r) => {
        const q = r.pick([3, 6, 7, 9, 11, 12]);
        const p = r.pick(range(1, q - 1).filter((x) => hcfOf(x, q) === 1));
        return { prompt: `$${fr(p, q)}$ to 3 d.p.`, answer: fixed(p / q, 3) };
      },
    },
    { prompt: "Why write 4.00, not 4?", answer: "It shows 2 d.p." },
  ],
  contexts: [
    {
      problem: "A 2 m pipe is cut into 3 equal pieces. Each, to 2 d.p.?",
      steps: [
        { step: "Divide", result: "0.6666…" },
        { step: "Round", result: "0.67 m" },
      ],
      answer: "0.67 m",
    },
    {
      problem: "Petrol at £1.459 a litre. To the nearest penny?",
      steps: [
        { step: "Next digit", result: "9" },
        { step: "Round up", result: "£1.46" },
      ],
      answer: "£1.46",
    },
  ],
  exit: [
    { prompt: "2.346 to 2 d.p.", answer: "2.35" },
    { prompt: "3.996 to 2 d.p.", answer: "4.00" },
    { prompt: "£50 split between 3. Each share to the nearest penny?", answer: "£16.67" },
  ],
};

const significantFigures: TeachPlan = {
  lesson: "gf-rounding/significant-figures",
  preflight: [
    {
      prompt: "Round 54 837 to the nearest thousand.",
      answer: "55 000",
      reteach: "The hundreds digit, 8, is 5 or more: round up.",
    },
    {
      prompt: "In 0.000674, the first non-zero digit?",
      answer: "6",
      reteach: "Skip the zeros at the front: 6 is first.",
    },
    {
      prompt: "Round 8352 to 1 s.f.",
      answer: "8000",
      reteach: "Keep the 8; the next digit, 3, is under 5.",
    },
  ],
  problem: {
    title: "Big and small",
    context: "A stadium holds 54 837 people. A grain of sand weighs 0.000674 g.",
    find: "Each to 2 significant figures.",
    steps: [
      { step: "Find the first non-zero digit", result: "5; and 6" },
      { step: "Keep two; look at the next", result: "5, 4 then 8; 6, 7 then 4" },
      { step: "Fill with zeros", result: "55 000; 0.00067" },
    ],
    answer: "55 000 and 0.00067",
  },
  nonExample: {
    text: "54 837 to 2 d.p.",
    why: "Decimal places count after the point: it has none to round.",
  },
  hinge: {
    prompt: "0.0306 to 2 s.f. is…",
    options: [
      { text: "0.03", means: "Only kept 1 s.f.: the 0 after 3 counts." },
      { text: "0.031", correct: true, means: "3, 0, then 6 rounds up." },
      { text: "0.0", means: "Counted the leading zeros." },
    ],
  },
  faded: [
    {
      problem: "4562 to 2 s.f.",
      steps: [
        { step: "Keep 4, 5; next 6", result: "round up" },
        { step: "Zeros", result: "4600" },
      ],
      answer: "4600",
    },
    {
      problem: "0.006 25 to 2 s.f.",
      steps: [
        { step: "Keep 6, 2; next 5", result: "round up" },
        { step: "So", result: "0.0063" },
      ],
      answer: "0.0063",
    },
    {
      problem: "39.96 to 3 s.f.",
      steps: [
        { step: "Keep 3, 9, 9; next 6", result: "round up" },
        { step: "Roll over", result: "40.0" },
        { step: "Keep 3 figures", result: "40.0" },
      ],
      answer: "40.0",
    },
  ],
  youDo: {
    problem: "A town has 128 450 people. To 3 s.f.?",
    steps: [
      { step: "Find the first non-zero digit", result: "1" },
      { step: "Keep three; look at the next", result: "1, 2, 8; next 4" },
      { step: "Fill with zeros", result: "128 000" },
    ],
    answer: "128 000",
  },
  change: [
    {
      prompt: "8352 to 2 s.f.",
      answer: "8400",
      vary: (r) => {
        const n = r.int(1001, 9999);
        if (n % 100 === 0) reject();
        return { prompt: `${n} to 2 s.f.`, answer: tn(sf(n, 2)) };
      },
    },
    {
      prompt: "835.2?",
      changed: "Ten times smaller.",
      answer: "840",
      vary: (r) => {
        const n = r.int(1001, 9999);
        if (n % 10 === 0) reject();
        return { prompt: `${tn(n / 10)} to 2 s.f.?`, answer: tn(sf(n / 10, 2)) };
      },
    },
    {
      prompt: "8.352?",
      changed: "Smaller again.",
      answer: "8.4",
      vary: (r) => {
        const n = r.int(1001, 9999);
        if (n % 10 === 0) reject();
        return { prompt: `${tn(n / 1000)} to 2 s.f.?`, answer: tn(sf(n / 1000, 2)) };
      },
    },
    {
      prompt: "0.083 52?",
      changed: "Below 1.",
      answer: "0.084",
      vary: (r) => {
        const n = r.int(1001, 9999);
        if (n % 10 === 0) reject();
        return { prompt: `${tn(n / 100000)} to 2 s.f.?`, answer: tn(sf(n / 100000, 2)) };
      },
    },
    {
      prompt: "8352 to 1 s.f.?",
      changed: "1 s.f.",
      answer: "8000",
      vary: (r) => {
        const n = r.int(1001, 9999);
        if (n % 100 === 0) reject();
        return { prompt: `${n} to 1 s.f.?`, answer: tn(sf(n, 1)) };
      },
    },
  ],
  unknown: [
    {
      prompt: "How many s.f. in 0.050?",
      answer: "2",
      vary: (r) => {
        const [z, k] = [r.int(1, 3), r.int(1, 3)];
        const digits = `${r.int(1, 9)}${range(2, k)
          .map(() => r.int(0, 9))
          .join("")}${k === 1 || r.bool() ? "0" : ""}`;
        return {
          prompt: `How many s.f. in 0.${"0".repeat(z)}${digits}?`,
          answer: `${digits.length}`,
        };
      },
    },
    {
      prompt: "A number is 300 to 1 s.f. The smallest it could be?",
      answer: "250",
      vary: (r) => {
        const [d, p] = [r.int(1, 9), r.pick([10, 100, 1000])];
        return {
          prompt: `A number is ${tn(d * p)} to 1 s.f. The smallest it could be?`,
          answer: tn(d * p - p / 2),
        };
      },
    },
    { prompt: "Is 2.0 the same as 2 to 2 s.f.?", answer: "Same value; 2.0 shows 2 s.f." },
    {
      prompt: "6 024 to 2 s.f.",
      answer: "6000",
      vary: (r) => {
        const n = 1000 * r.int(1, 9) + r.int(1, 49);
        return { prompt: `${n} to 2 s.f.`, answer: tn(sf(n, 2)) };
      },
    },
  ],
  contexts: [
    {
      problem: "Earth is 149 597 870 km from the Sun. To 3 s.f.?",
      steps: [
        { step: "Keep 1, 4, 9; next 5", result: "round up" },
        { step: "So", result: "150 000 000" },
      ],
      answer: "150 000 000 km",
    },
    {
      problem: "A hair is 0.0817 mm wide. To 1 s.f.?",
      steps: [
        { step: "First figure 8; next 1", result: "keep" },
        { step: "So", result: "0.08" },
      ],
      answer: "0.08 mm",
    },
  ],
  exit: [
    { prompt: "4562 to 2 s.f.", answer: "4600" },
    { prompt: "0.006 25 to 2 s.f.", answer: "0.0063" },
    { prompt: "A crowd of 23 716. To 2 s.f.?", answer: "24 000" },
  ],
};

const errorIntervals: TeachPlan = {
  lesson: "gf-rounding/error-intervals",
  preflight: [
    {
      prompt: "Half of 0.1?",
      answer: "0.05",
      reteach: "One tenth shared into two: five hundredths.",
    },
    {
      prompt: "Work out $2.4 - 0.05$.",
      answer: "2.35",
      reteach: "Write 2.40, then take 0.05: 2.35.",
    },
    {
      prompt: "Does $x < 5$ include 5?",
      answer: "No",
      reteach: "< means strictly less: 5 itself is left out.",
    },
  ],
  problem: {
    title: "The plank",
    context: "A plank is 2.4 m long, to 1 decimal place.",
    find: "How long it could really be.",
    steps: [
      { step: "The unit it was rounded to", result: "0.1" },
      { step: "Halve it", result: "0.05" },
      { step: "Lower ≤ l < upper", result: "$2.35 \\le l < 2.45$" },
    ],
    answer: "$2.35 \\le l < 2.45$",
  },
  nonExample: {
    text: "Exactly 24 pupils.",
    why: "Counted, not rounded: it's exactly 24. No interval.",
  },
  hinge: {
    prompt: "80, to the nearest 10. The error interval is…",
    options: [
      { text: "$75 \\le x < 80$", means: "Forgot the upper half." },
      { text: "$75 \\le x < 85$", correct: true, means: "Half of 10 each way." },
      { text: "$70 \\le x < 90$", means: "Used the whole unit." },
    ],
  },
  faded: [
    {
      problem: "7, to the nearest whole.",
      steps: [
        { step: "Half", result: "0.5" },
        { step: "Interval", result: "$6.5 \\le x < 7.5$" },
      ],
      answer: "$6.5 \\le x < 7.5$",
    },
    {
      problem: "5.8 to 1 d.p.: the lower bound?",
      steps: [
        { step: "Half", result: "0.05" },
        { step: "Lower", result: "5.75" },
      ],
      answer: "5.75",
    },
    {
      problem: "500, to the nearest 100.",
      steps: [
        { step: "Unit", result: "100" },
        { step: "Half", result: "50" },
        { step: "Interval", result: "$450 \\le x < 550$" },
      ],
      answer: "$450 \\le x < 550$",
    },
  ],
  youDo: {
    problem: "A bag weighs 3.6 kg to 1 d.p. Its error interval?",
    steps: [
      { step: "Find the unit it was rounded to", result: "0.1" },
      { step: "Halve it", result: "0.05" },
      { step: "Lower ≤ m < upper", result: "$3.55 \\le m < 3.65$" },
    ],
    answer: "$3.55 \\le m < 3.65$",
  },
  change: [
    {
      prompt: "80, nearest 10?",
      answer: "$75 \\le x < 85$",
      vary: (r) => {
        const n = 10 * r.int(2, 30);
        return { prompt: `${n}, nearest 10?`, answer: `$${n - 5} \\le x < ${n + 5}$` };
      },
    },
    {
      prompt: "80, nearest 5?",
      changed: "5.",
      answer: "$77.5 \\le x < 82.5$",
      vary: (r) => {
        const n = 5 * r.int(2, 40);
        return { prompt: `${n}, nearest 5?`, answer: `$${ln(n - 2.5)} \\le x < ${ln(n + 2.5)}$` };
      },
    },
    {
      prompt: "80, nearest 20?",
      changed: "20.",
      answer: "$70 \\le x < 90$",
      vary: (r) => {
        const n = 20 * r.int(1, 20);
        return { prompt: `${n}, nearest 20?`, answer: `$${n - 10} \\le x < ${n + 10}$` };
      },
    },
    {
      prompt: "80.0, 1 d.p.?",
      changed: "1 d.p.",
      answer: "$79.95 \\le x < 80.05$",
      vary: (r) => {
        const v = r.int(10, 999) / 10;
        return {
          prompt: `${fixed(v, 1)}, 1 d.p.?`,
          answer: `$${ln(v - 0.05)} \\le x < ${ln(v + 0.05)}$`,
        };
      },
    },
    {
      prompt: "80, nearest whole?",
      changed: "Whole.",
      answer: "$79.5 \\le x < 80.5$",
      vary: (r) => {
        const n = r.int(2, 200);
        return {
          prompt: `${n}, nearest whole?`,
          answer: `$${ln(n - 0.5)} \\le x < ${ln(n + 0.5)}$`,
        };
      },
    },
  ],
  unknown: [
    {
      prompt: "$6.5 \\le x < 7.5$. Rounded to…",
      answer: "7, nearest whole",
      vary: (r) => {
        const [u, name] = r.pick([
          [1, "nearest whole"],
          [10, "nearest 10"],
          [100, "nearest 100"],
          [0.1, "1 d.p."],
          [5, "nearest 5"],
        ] as const);
        const n = round(u * r.int(2, 30), 1);
        return {
          prompt: `$${ln(n - u / 2)} \\le x < ${ln(n + u / 2)}$. Rounded to…`,
          answer: `${tn(n)}, ${name}`,
        };
      },
    },
    {
      prompt: "$45 \\le x < 55$. Rounded to…",
      answer: "50, nearest 10",
      vary: (r) => {
        const [u, name] = r.pick([
          [1, "nearest whole"],
          [10, "nearest 10"],
          [100, "nearest 100"],
          [0.1, "1 d.p."],
          [5, "nearest 5"],
        ] as const);
        const n = round(u * r.int(2, 30), 1);
        return {
          prompt: `$${ln(n - u / 2)} \\le x < ${ln(n + u / 2)}$. Rounded to…`,
          answer: `${tn(n)}, ${name}`,
        };
      },
    },
    { prompt: "Why < for the upper bound?", answer: "It would round up" },
    {
      prompt: "120 cm to 2 s.f.: the interval?",
      answer: "$115 \\le x < 125$",
      vary: (r) => {
        const [n, unit] = [10 * r.int(10, 99), r.pick(["cm", "g", "m", "ml"])];
        if (n % 100 === 0) reject();
        return {
          prompt: `${n} ${unit} to 2 s.f.: the interval?`,
          answer: `$${n - 5} \\le x < ${n + 5}$`,
        };
      },
    },
  ],
  contexts: [
    {
      problem: "A runner's time is 12.3 s to 1 d.p. Its interval?",
      steps: [
        { step: "Half of 0.1", result: "0.05" },
        { step: "Interval", result: "$12.25 \\le t < 12.35$" },
      ],
      answer: "$12.25 \\le t < 12.35$",
    },
    {
      problem: "A crowd is 2000, to the nearest 100. The interval?",
      steps: [
        { step: "Half", result: "50" },
        { step: "Interval", result: "$1950 \\le n < 2050$" },
      ],
      answer: "$1950 \\le n < 2050$",
    },
  ],
  exit: [
    { prompt: "7 to the nearest whole: interval?", answer: "$6.5 \\le x < 7.5$" },
    { prompt: "500 to the nearest 100: interval?", answer: "$450 \\le x < 550$" },
    { prompt: "A parcel is 1.5 kg to 1 d.p. Its interval?", answer: "$1.45 \\le m < 1.55$" },
  ],
};

const truncation: TeachPlan = {
  lesson: "gf-rounding/truncation",
  preflight: [
    {
      prompt: "Round 3.89 to 1 d.p.",
      answer: "3.9",
      reteach: "The next digit, 9, is 5 or more: round up.",
    },
    {
      prompt: "Chop 3.89 after 1 decimal place.",
      answer: "3.8",
      reteach: "Cut off the rest: no rounding.",
    },
    {
      prompt: "Does $x < 3.9$ include 3.9?",
      answer: "No",
      reteach: "< means strictly less: 3.9 itself is left out.",
    },
  ],
  problem: {
    title: "The chopped number",
    context:
      "A scale's display chops off digits after 1 decimal place, so 3.89 shows as 3.8. It shows 3.8.",
    find: "What the weight could be.",
    steps: [
      { step: "Cut off digits: no rounding", result: "anything from 3.8…" },
      { step: "Lower bound: the value shown", result: "3.8" },
      { step: "Upper: one unit more, not included", result: "$3.8 \\le x < 3.9$" },
    ],
    answer: "$3.8 \\le x < 3.9$",
  },
  nonExample: {
    text: "3.8, rounded to 1 d.p.",
    why: "Rounded, not chopped: half a unit each way, $3.75 \\le x < 3.85$.",
  },
  hinge: {
    prompt: "25, truncated to a whole number. The interval is…",
    options: [
      { text: "$25 \\le x < 25.5$", means: "Used half a unit." },
      { text: "$25 \\le x < 26$", correct: true, means: "Up a whole unit." },
      { text: "$24.5 \\le x < 25.5$", means: "That's rounding." },
    ],
  },
  faded: [
    {
      problem: "Truncated to a whole: 9.",
      steps: [
        { step: "Lower", result: "9" },
        { step: "Upper", result: "$9 \\le x < 10$" },
      ],
      answer: "$9 \\le x < 10$",
    },
    {
      problem: "Truncated to 1 d.p.: 2.7.",
      steps: [
        { step: "Lower", result: "2.7" },
        { step: "Upper", result: "$2.7 \\le x < 2.8$" },
      ],
      answer: "$2.7 \\le x < 2.8$",
    },
    {
      problem: "Truncate 6.999 to 1 d.p.",
      steps: [
        { step: "Keep", result: "6.9" },
        { step: "Cut", result: "the 99" },
        { step: "So", result: "6.9" },
      ],
      answer: "6.9",
    },
  ],
  youDo: {
    problem: "A timer chops to whole seconds and shows 14. Its error interval?",
    steps: [
      { step: "Cut off digits: no rounding", result: "14.something" },
      { step: "Lower bound: the value shown", result: "14" },
      { step: "Upper: one unit more, not included", result: "$14 \\le t < 15$" },
    ],
    answer: "$14 \\le t < 15$",
  },
  change: [
    {
      prompt: "25, truncated to a whole?",
      answer: "$25 \\le x < 26$",
      vary: (r) => {
        const n = r.int(2, 99);
        return { prompt: `${n}, truncated to a whole?`, answer: `$${n} \\le x < ${n + 1}$` };
      },
    },
    {
      prompt: "25, rounded to a whole?",
      changed: "Rounded.",
      answer: "$24.5 \\le x < 25.5$",
      vary: (r) => {
        const n = r.int(2, 99);
        return {
          prompt: `${n}, rounded to a whole?`,
          answer: `$${ln(n - 0.5)} \\le x < ${ln(n + 0.5)}$`,
        };
      },
    },
    {
      prompt: "2.5, truncated to 1 d.p.?",
      changed: "1 d.p.",
      answer: "$2.5 \\le x < 2.6$",
      vary: (r) => {
        const v = r.int(11, 99) / 10;
        return {
          prompt: `${tn(v)}, truncated to 1 d.p.?`,
          answer: `$${ln(v)} \\le x < ${ln(v + 0.1)}$`,
        };
      },
    },
    {
      prompt: "2.5, rounded to 1 d.p.?",
      changed: "Rounded.",
      answer: "$2.45 \\le x < 2.55$",
      vary: (r) => {
        const v = r.int(11, 99) / 10;
        return {
          prompt: `${tn(v)}, rounded to 1 d.p.?`,
          answer: `$${ln(v - 0.05)} \\le x < ${ln(v + 0.05)}$`,
        };
      },
    },
    {
      prompt: "2.50, truncated to 2 d.p.?",
      changed: "2 d.p.",
      answer: "$2.5 \\le x < 2.51$",
      vary: (r) => {
        const v = r.int(101, 999) / 100;
        return {
          prompt: `${fixed(v, 2)}, truncated to 2 d.p.?`,
          answer: `$${ln(v)} \\le x < ${ln(v + 0.01)}$`,
        };
      },
    },
  ],
  unknown: [
    {
      prompt: "Truncate 4.78 to 1 d.p.",
      answer: "4.7",
      vary: (r) => {
        const [w, d, e] = [r.int(1, 9), r.int(0, 8), r.int(5, 9)];
        return { prompt: `Truncate ${tn(w + d / 10 + e / 100)} to 1 d.p.`, answer: tn(w + d / 10) };
      },
    },
    {
      prompt: "Round 4.78 to 1 d.p.",
      answer: "4.8",
      vary: (r) => {
        const [w, d, e] = [r.int(1, 9), r.int(0, 8), r.int(5, 9)];
        return {
          prompt: `Round ${tn(w + d / 10 + e / 100)} to 1 d.p.`,
          answer: tn(w + (d + 1) / 10),
        };
      },
    },
    {
      prompt: "Truncated: $12 \\le x < 13$. To what?",
      answer: "A whole number",
      vary: (r) => {
        const whole = r.bool();
        const v = whole ? r.int(2, 99) : r.int(11, 99) / 10;
        const step = whole ? 1 : 0.1;
        return {
          prompt: `Truncated: $${ln(v)} \\le x < ${ln(v + step)}$. To what?`,
          answer: whole ? "A whole number" : "1 d.p.",
        };
      },
    },
    { prompt: "An age of 15: truncated or rounded?", answer: "Truncated" },
  ],
  contexts: [
    {
      problem: "Kim says “I'm 13”. Ages are truncated. The interval?",
      steps: [
        { step: "Lower", result: "13" },
        { step: "Upper", result: "$13 \\le a < 14$" },
      ],
      answer: "$13 \\le a < 14$",
    },
    {
      problem: "A pump shows 25.3 litres, chopped to 1 d.p. The interval?",
      steps: [
        { step: "Lower", result: "25.3" },
        { step: "Upper", result: "$25.3 \\le v < 25.4$" },
      ],
      answer: "$25.3 \\le v < 25.4$",
    },
  ],
  exit: [
    { prompt: "Truncated to whole: 9. Interval?", answer: "$9 \\le x < 10$" },
    { prompt: "Truncating 6.999 to 1 d.p.", answer: "6.9" },
    { prompt: "A clock shows 7 minutes, chopped. The interval?", answer: "$7 \\le t < 8$" },
  ],
};

const limits: TeachPlan = {
  lesson: "gf-rounding/limits",
  preflight: [
    {
      prompt: "The upper bound of 1.8 (to 1 d.p.)?",
      answer: "1.85",
      reteach: "Half of 0.1 is 0.05: add it on.",
    },
    {
      prompt: "Work out $1.85 \\times 10$.",
      answer: "18.5",
      reteach: "Times 10: each digit moves one place left.",
    },
    {
      prompt: "The lower bound of 3 (nearest whole)?",
      answer: "2.5",
      reteach: "Half of 1 is 0.5: take it off.",
    },
  ],
  problem: {
    title: "The fence",
    context: "A fence panel is 1.8 m long, to 1 d.p. You put 10 in a row.",
    find: "The greatest the fence could be.",
    steps: [
      { step: "Find each bound", result: "1.75 and 1.85" },
      { step: "Greatest: use upper bounds", result: "1.85" },
      { step: "Then do the calculation", result: "$10 \\times 1.85 = 18.5$" },
    ],
    answer: "18.5 m",
  },
  nonExample: {
    text: "10 panels of exactly 1.8 m.",
    why: "Exact lengths: no bounds, just 18 m.",
  },
  hinge: {
    prompt: "A rug is 3 m by 2 m, to the nearest m. Its greatest area is…",
    options: [
      { text: "6 m²", means: "Used the rounded values." },
      { text: "8.75 m²", correct: true, means: "$3.5 \\times 2.5$." },
      { text: "3.75 m²", means: "That's the least." },
    ],
  },
  faded: [
    {
      problem: "5 items, 3.2 kg each (1 d.p.). Greatest total?",
      steps: [
        { step: "Upper bound", result: "3.25" },
        { step: "× 5", result: "16.25 kg" },
      ],
      answer: "16.25 kg",
    },
    {
      problem: "A square, side 8 cm (nearest cm). Least area?",
      steps: [
        { step: "Lower bound", result: "7.5" },
        { step: "Square", result: "56.25 cm²" },
      ],
      answer: "56.25 cm²",
    },
    {
      problem: "A rectangle 4 m by 3 m (nearest m). Greatest perimeter?",
      steps: [
        { step: "Upper bounds", result: "4.5 and 3.5" },
        { step: "Add", result: "8" },
        { step: "Double", result: "16 m" },
      ],
      answer: "16 m",
    },
  ],
  youDo: {
    problem: "A lift holds 8 people of 75 kg each (nearest kg). The greatest total?",
    steps: [
      { step: "Find each bound", result: "74.5 and 75.5" },
      { step: "Greatest: use upper bounds", result: "75.5" },
      { step: "Then do the calculation", result: "$8 \\times 75.5 = 604$" },
    ],
    answer: "604 kg",
  },
  change: [
    {
      prompt: "3 m by 2 m (nearest m). Greatest area?",
      answer: "8.75",
      vary: (r) => {
        const [a, b] = [r.int(2, 9), r.int(2, 9)];
        return {
          prompt: `${a} m by ${b} m (nearest m). Greatest area?`,
          answer: tn((a + 0.5) * (b + 0.5)),
        };
      },
    },
    {
      prompt: "Least area?",
      changed: "Least.",
      answer: "3.75",
      vary: (r) => {
        const [a, b] = [r.int(2, 9), r.int(2, 9)];
        return {
          prompt: `${a} m by ${b} m (nearest m). Least area?`,
          answer: tn((a - 0.5) * (b - 0.5)),
        };
      },
    },
    {
      prompt: "4 m by 3 m. Greatest area?",
      changed: "Bigger.",
      answer: "15.75",
      vary: (r) => {
        const [a, b] = [r.int(2, 12), r.int(2, 12)];
        return {
          prompt: `${a} m by ${b} m (nearest m). Greatest area?`,
          answer: tn((a + 0.5) * (b + 0.5)),
        };
      },
    },
    {
      prompt: "Least perimeter?",
      changed: "Perimeter.",
      answer: "12",
      vary: (r) => {
        const [a, b] = [r.int(2, 12), r.int(2, 12)];
        return {
          prompt: `${a} m by ${b} m (nearest m). Least perimeter?`,
          answer: `${2 * (a + b) - 2}`,
        };
      },
    },
    {
      prompt: "Greatest perimeter?",
      changed: "Greatest.",
      answer: "16",
      vary: (r) => {
        const [a, b] = [r.int(2, 12), r.int(2, 12)];
        return {
          prompt: `${a} m by ${b} m (nearest m). Greatest perimeter?`,
          answer: `${2 * (a + b) + 2}`,
        };
      },
    },
  ],
  unknown: [
    {
      prompt: "For the greatest total, use…",
      answer: "Upper bounds",
      vary: (r) => {
        const [most, what] = [
          r.pick(["greatest", "least"]),
          r.pick(["total", "area", "perimeter"]),
        ];
        return {
          prompt: `For the ${most} ${what}, use…`,
          answer: most === "greatest" ? "Upper bounds" : "Lower bounds",
        };
      },
    },
    {
      prompt: "For the least total, use…",
      answer: "Lower bounds",
      vary: (r) => {
        const [most, what] = [
          r.pick(["greatest", "least"]),
          r.pick(["total", "area", "perimeter"]),
        ];
        return {
          prompt: `For the ${most} ${what}, use…`,
          answer: most === "greatest" ? "Upper bounds" : "Lower bounds",
        };
      },
    },
    {
      prompt: "10 bricks, 20 cm each (nearest cm). Least length?",
      answer: "195 cm",
      vary: (r) => {
        const [n, len, least] = [r.int(2, 12), r.int(10, 30), r.bool()];
        return {
          prompt: `${n} bricks, ${len} cm each (nearest cm). ${least ? "Least" : "Greatest"} length?`,
          answer: `${tn(n * (least ? len - 0.5 : len + 0.5))} cm`,
        };
      },
    },
    { prompt: "Can the total equal the greatest bound exactly?", answer: "No: it's not included" },
  ],
  contexts: [
    {
      problem: "A van carries 20 boxes of 15 kg (nearest kg). Greatest load?",
      steps: [
        { step: "Upper", result: "15.5" },
        { step: "× 20", result: "310 kg" },
      ],
      answer: "310 kg",
    },
    {
      problem: "A square room, 4 m sides (nearest m). Least carpet area?",
      steps: [
        { step: "Lower", result: "3.5" },
        { step: "Square", result: "12.25 m²" },
      ],
      answer: "12.25 m²",
    },
  ],
  exit: [
    { prompt: "5 items, 3.2 kg each (1 d.p.). Greatest total?", answer: "16.25 kg" },
    { prompt: "Square, side 8 cm (nearest cm). Least area?", answer: "56.25 cm²" },
    { prompt: "12 tiles, each 30 cm (nearest cm), in a row. Greatest length?", answer: "366 cm" },
  ],
};

const standardForm: TeachPlan = {
  lesson: "gf-rounding/standard-form",
  preflight: [
    { prompt: "Work out $10^4$.", answer: "10 000", reteach: "A 1 followed by four zeros." },
    {
      prompt: "Work out $1.5 \\times 100$.",
      answer: "150",
      reteach: "Times 100: each digit moves two places left.",
    },
    { prompt: "Work out $10^{-2}$.", answer: "0.01", reteach: "One over $10^2$: one hundredth." },
  ],
  problem: {
    title: "The Sun",
    context: "The Sun is 150 000 000 km from Earth.",
    find: "That in standard form.",
    steps: [
      { step: "Point after the first non-zero digit", result: "1.5" },
      { step: "Count the places it moved", result: "8" },
      { step: "Bigger than 1: + power", result: "$1.5 \\times 10^8$" },
    ],
    answer: "$1.5 \\times 10^8$ km",
  },
  nonExample: {
    text: "$15 \\times 10^7$",
    why: "The same value, but 15 isn't from 1 to 10: not standard form.",
  },
  hinge: {
    prompt: "0.0076 in standard form is…",
    options: [
      { text: "$7.6 \\times 10^3$", means: "Small, so the power is negative." },
      { text: "$7.6 \\times 10^{-3}$", correct: true, means: "Moved 3 places; under 1." },
      { text: "$76 \\times 10^{-4}$", means: "76 isn't from 1 to 10." },
    ],
  },
  faded: [
    {
      problem: "7 200 000",
      steps: [
        { step: "Point", result: "7.2" },
        { step: "Moved 6", result: "$7.2 \\times 10^6$" },
      ],
      answer: "$7.2 \\times 10^6$",
    },
    {
      problem: "0.00058",
      steps: [
        { step: "Point", result: "5.8" },
        { step: "Moved 4; small", result: "$5.8 \\times 10^{-4}$" },
      ],
      answer: "$5.8 \\times 10^{-4}$",
    },
    {
      problem: "$2.5 \\times 10^3$ as an ordinary number.",
      steps: [
        { step: "+ power", result: "bigger" },
        { step: "Move 3 places", result: "2500" },
        { step: "So", result: "2500" },
      ],
      answer: "2500",
    },
  ],
  youDo: {
    problem: "A virus is 0.000 000 12 m across. In standard form?",
    steps: [
      { step: "Point after the first non-zero digit", result: "1.2" },
      { step: "Count the places it moved", result: "7" },
      { step: "Smaller than 1: − power", result: "$1.2 \\times 10^{-7}$" },
    ],
    answer: "$1.2 \\times 10^{-7}$ m",
  },
  change: [
    {
      prompt: "7600",
      answer: "$7.6 \\times 10^3$",
      vary: (r) => {
        const [m, k] = [r.int(11, 99), r.int(1, 4)];
        if (m % 10 === 0) reject();
        return { prompt: tn(m * 10 ** k), answer: `$${sform(m, k)}$` };
      },
    },
    {
      prompt: "76",
      changed: "Smaller.",
      answer: "$7.6 \\times 10^1$",
      vary: (r) => {
        const m = r.int(11, 99);
        if (m % 10 === 0) reject();
        return { prompt: `${m}`, answer: `$${sform(m)}$` };
      },
    },
    {
      prompt: "0.76",
      changed: "Under 1.",
      answer: "$7.6 \\times 10^{-1}$",
      vary: (r) => {
        const m = r.int(11, 99);
        if (m % 10 === 0) reject();
        return { prompt: tn(m / 100), answer: `$${sform(m, -2)}$` };
      },
    },
    {
      prompt: "0.0076",
      changed: "Smaller.",
      answer: "$7.6 \\times 10^{-3}$",
      vary: (r) => {
        const [m, k] = [r.int(11, 99), r.int(3, 6)];
        if (m % 10 === 0) reject();
        return { prompt: tn(m / 10 ** k), answer: `$${sform(m, -k)}$` };
      },
    },
    {
      prompt: "7.6",
      changed: "Already.",
      answer: "$7.6 \\times 10^0$",
      vary: (r) => {
        const m = r.int(11, 99);
        if (m % 10 === 0) reject();
        return { prompt: tn(m / 10), answer: `$${sform(m, -1)}$` };
      },
    },
  ],
  unknown: [
    {
      prompt: "$\\square \\times 10^4 = 32\\,000$. Find □.",
      answer: "3.2",
      vary: (r) => {
        const [m, k] = [r.int(11, 99), r.int(3, 6)];
        if (m % 10 === 0) reject();
        return {
          prompt: `$\\square \\times 10^{${k}} = ${ln(m * 10 ** (k - 1))}$. Find □.`,
          answer: tn(m / 10),
        };
      },
    },
    {
      prompt: "$4.1 \\times 10^\\square = 0.041$. Find □.",
      answer: "−2",
      vary: (r) => {
        const [m, k] = [r.int(11, 99), r.int(1, 5)];
        if (m % 10 === 0) reject();
        return {
          prompt: `$${ln(m / 10)} \\times 10^\\square = ${ln(m / 10 ** (k + 1))}$. Find □.`,
          answer: tn(-k),
        };
      },
    },
    {
      prompt: "Bigger: $3 \\times 10^5$ or $9 \\times 10^4$?",
      answer: "$3 \\times 10^5$",
      vary: (r) => {
        const [a, b, p] = [r.int(1, 5), r.int(5, 9), r.int(-4, 8)];
        const big = `$${a} \\times 10^{${p}}$`;
        const small = `$${b} \\times 10^{${p - 1}}$`;
        const [one, two] = r.bool() ? [big, small] : [small, big];
        return { prompt: `Bigger: ${one} or ${two}?`, answer: big };
      },
    },
    {
      prompt: "$6 \\times 10^{-1}$ as an ordinary number?",
      answer: "0.6",
      vary: (r) => {
        const [d, k] = [r.int(1, 9), r.int(1, 4)];
        return {
          prompt: `$${d} \\times 10^{-${k}}$ as an ordinary number?`,
          answer: tn(d / 10 ** k),
        };
      },
    },
  ],
  contexts: [
    {
      problem: "The UK has about 67 000 000 people. In standard form?",
      steps: [
        { step: "Point", result: "6.7" },
        { step: "Moved 7", result: "$6.7 \\times 10^7$" },
      ],
      answer: "$6.7 \\times 10^7$",
    },
    {
      problem: "A human hair is 0.00008 m thick. In standard form?",
      steps: [
        { step: "Point", result: "8" },
        { step: "Moved 5; small", result: "$8 \\times 10^{-5}$" },
      ],
      answer: "$8 \\times 10^{-5}$ m",
    },
  ],
  exit: [
    { prompt: "7 200 000", answer: "$7.2 \\times 10^6$" },
    { prompt: "0.00058", answer: "$5.8 \\times 10^{-4}$" },
    { prompt: "The Moon is 384 000 km away. In standard form?", answer: "$3.84 \\times 10^5$ km" },
  ],
};

const calculate: TeachPlan = {
  lesson: "gf-rounding/calculate",
  preflight: [
    { prompt: "Work out $3 \\times 5$.", answer: "15", reteach: "Three fives: 5, 10, 15." },
    {
      prompt: "$10^4 \\times 10^6 =$",
      answer: "$10^{10}$",
      reteach: "Same base, multiplying: add the powers.",
    },
    {
      prompt: "15 in standard form?",
      answer: "$1.5 \\times 10^1$",
      reteach: "Point after the 1: moved one place.",
    },
  ],
  problem: {
    title: "The stadium",
    context: "$3 \\times 10^4$ fans each have $5 \\times 10^6$ bytes of photos.",
    find: "How many bytes in all.",
    steps: [
      { step: "Multiply the numbers", result: "$3 \\times 5 = 15$" },
      { step: "Add the powers", result: "$10^{10}$" },
      { step: "Tidy up: 1 to 10", result: "$15 \\times 10^{10} = 1.5 \\times 10^{11}$" },
    ],
    answer: "$1.5 \\times 10^{11}$ bytes",
  },
  nonExample: {
    text: "$(3 \\times 10^4) + (5 \\times 10^6)$",
    why: "Adding: the powers differ, so you can't just add the numbers.",
  },
  hinge: {
    prompt: "$(9 \\times 10^8) \\div (3 \\times 10^2)$ is…",
    options: [
      { text: "$3 \\times 10^4$", means: "Divided the powers." },
      { text: "$3 \\times 10^6$", correct: true, means: "Subtract the powers." },
      { text: "$3 \\times 10^{10}$", means: "Added the powers." },
    ],
  },
  faded: [
    {
      problem: "$(3 \\times 10^2) \\times (2 \\times 10^4)$",
      steps: [
        { step: "Numbers", result: "6" },
        { step: "Powers", result: "$6 \\times 10^6$" },
      ],
      answer: "$6 \\times 10^6$",
    },
    {
      problem: "$(9 \\times 10^6) \\div (3 \\times 10^2)$",
      steps: [
        { step: "Numbers", result: "3" },
        { step: "Powers", result: "$3 \\times 10^4$" },
      ],
      answer: "$3 \\times 10^4$",
    },
    {
      problem: "$(5 \\times 10^3) \\times (4 \\times 10^2)$",
      steps: [
        { step: "Numbers", result: "20" },
        { step: "Powers", result: "$20 \\times 10^5$" },
        { step: "Tidy", result: "$2 \\times 10^6$" },
      ],
      answer: "$2 \\times 10^6$",
    },
  ],
  youDo: {
    problem: "Light travels $3 \\times 10^5$ km a second. How far in $6 \\times 10^2$ seconds?",
    steps: [
      { step: "Multiply the numbers", result: "18" },
      { step: "Add the powers", result: "$10^7$" },
      { step: "Tidy up: 1 to 10", result: "$1.8 \\times 10^8$" },
    ],
    answer: "$1.8 \\times 10^8$ km",
  },
  change: [
    {
      prompt: "$(8 \\times 10^9) \\div (2 \\times 10^3)$",
      answer: "$4 \\times 10^6$",
      vary: (r) => {
        const [b, c] = [r.int(2, 4), r.int(2, 4)];
        if (b * c >= 10) reject();
        const q = r.int(2, 7);
        const p = r.int(q + 1, 12);
        return {
          prompt: `$(${b * c} \\times 10^{${p}}) \\div (${b} \\times 10^{${q}})$`,
          answer: `$${sform(c, p - q)}$`,
        };
      },
    },
    {
      prompt: "$(8 \\times 10^9) \\times (2 \\times 10^3)$",
      changed: "Times.",
      answer: "$1.6 \\times 10^{13}$",
      vary: (r) => {
        const [a, b] = [r.int(2, 9), r.int(2, 9)];
        if (a * b < 10) reject();
        const [p, q] = [r.int(2, 9), r.int(2, 9)];
        return {
          prompt: `$(${a} \\times 10^{${p}}) \\times (${b} \\times 10^{${q}})$`,
          answer: `$${sform(a * b, p + q)}$`,
        };
      },
    },
    {
      prompt: "$(8 \\times 10^9) + (2 \\times 10^9)$",
      changed: "Add, same power.",
      answer: "$1 \\times 10^{10}$",
      vary: (r) => {
        const [a, b, p] = [r.int(1, 9), r.int(1, 9), r.int(2, 12)];
        return {
          prompt: `$(${a} \\times 10^{${p}}) + (${b} \\times 10^{${p}})$`,
          answer: `$${sform(a + b, p)}$`,
        };
      },
    },
    {
      prompt: "$(2 \\times 10^3) \\div (8 \\times 10^9)$",
      changed: "Swapped.",
      answer: "$2.5 \\times 10^{-7}$",
      vary: (r) => {
        const [a, b] = draw(r, range(1, 9), 2, (x, y) => x < y && (x * 1000) % y === 0);
        const p = r.int(2, 6);
        const q = r.int(p + 1, 12);
        return {
          prompt: `$(${a} \\times 10^{${p}}) \\div (${b} \\times 10^{${q}})$`,
          answer: `$${sform(a / b, p - q)}$`,
        };
      },
    },
    {
      prompt: "$(8 \\times 10^9) - (2 \\times 10^9)$",
      changed: "Minus.",
      answer: "$6 \\times 10^9$",
      vary: (r) => {
        const [b, a] = draw(r, range(1, 9), 2, (x, y) => x < y);
        const p = r.int(2, 12);
        return {
          prompt: `$(${a} \\times 10^{${p}}) - (${b} \\times 10^{${p}})$`,
          answer: `$${sform(a - b, p)}$`,
        };
      },
    },
  ],
  unknown: [
    {
      prompt: "$2 \\times 10^\\square$ times $3 \\times 10^4$ is $6 \\times 10^9$. Find □.",
      answer: "5",
      vary: (r) => {
        const [a, b] = [r.int(2, 4), r.int(2, 4)];
        if (a * b >= 10) reject();
        const [p, q] = [r.int(2, 9), r.int(2, 9)];
        return {
          prompt: `$${a} \\times 10^\\square$ times $${b} \\times 10^{${q}}$ is $${a * b} \\times 10^{${p + q}}$. Find □.`,
          answer: `${p}`,
        };
      },
    },
    {
      prompt: "$(4 \\times 10^5)^2$",
      answer: "$1.6 \\times 10^{11}$",
      vary: (r) => {
        const [a, p] = [r.int(2, 9), r.int(2, 8)];
        return { prompt: `$(${a} \\times 10^{${p}})^2$`, answer: `$${sform(a * a, 2 * p)}$` };
      },
    },
    {
      prompt: "$(6 \\times 10^4) \\div (3 \\times 10^{-2})$",
      answer: "$2 \\times 10^6$",
      vary: (r) => {
        const [b, c] = [r.int(2, 4), r.int(2, 4)];
        if (b * c >= 10) reject();
        const [p, q] = [r.int(2, 9), r.int(-6, -1)];
        return {
          prompt: `$(${b * c} \\times 10^{${p}}) \\div (${b} \\times 10^{${q}})$`,
          answer: `$${sform(c, p - q)}$`,
        };
      },
    },
    { prompt: "Why tidy $15 \\times 10^{10}$?", answer: "15 isn't from 1 to 10" },
  ],
  contexts: [
    {
      problem: "A cell is $2 \\times 10^{-5}$ m wide. How many fit across $1 \\times 10^{-2}$ m?",
      steps: [
        { step: "Divide", result: "$0.5 \\times 10^3$" },
        { step: "Tidy", result: "$5 \\times 10^2$" },
      ],
      answer: "500",
    },
    {
      problem:
        "A country of $6 \\times 10^7$ people each use $1.5 \\times 10^2$ litres a day. Total?",
      steps: [
        { step: "Multiply", result: "$9 \\times 10^9$" },
        { step: "Tidy?", result: "already" },
      ],
      answer: "$9 \\times 10^9$ litres",
    },
  ],
  exit: [
    { prompt: "$(3 \\times 10^2) \\times (2 \\times 10^4)$", answer: "$6 \\times 10^6$" },
    { prompt: "$(5 \\times 10^3) \\times (4 \\times 10^2)$", answer: "$2 \\times 10^6$" },
    {
      prompt: "A ship carries $2 \\times 10^4$ crates of $3 \\times 10^3$ kg. Total mass?",
      answer: "$6 \\times 10^7$ kg",
    },
  ],
};

export const gfRoundingPlans: TeachPlan[] = [
  estimate,
  decimalPlaces,
  significantFigures,
  errorIntervals,
  truncation,
  limits,
  standardForm,
  calculate,
];
