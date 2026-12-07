// Teacher plans for GCSE Foundation, Factors: primes, factors and multiples, products of primes,
// HCF and LCM, and listing systematically. Each opens with the pupil lesson's real-world problem.
import type { TeachPlan } from "./teach-plan.ts";
import { tn, hcfOf, lcmOf, range, reject, draw, pf, factors, isPrime } from "./vary.ts";

const primes: TeachPlan = {
  lesson: "gf-factors/primes",
  preflight: [
    {
      prompt: "Work out $6 \\times 4$.",
      answer: "24",
      reteach: "Six fours: 4, 8, 12, 16, 20, 24.",
    },
    {
      prompt: "Work out $36 \\div 12$.",
      answer: "3",
      reteach: "How many 12s make 36? 12, 24, 36: three.",
    },
    {
      prompt: "Is 1 a prime number?",
      answer: "No",
      reteach: "A prime has exactly two factors; 1 has only one.",
    },
  ],
  problem: {
    title: "Locker numbers",
    context:
      "Six lockers are numbered 9, 12, 17, 21, 24 and 29. Prime-numbered ones get a gold sticker.",
    find: "Which get a sticker.",
    steps: [
      { step: "Factors: find the pairs", result: "9 = 3 × 3; 12 = 3 × 4; 21 = 3 × 7; 24 = 4 × 6" },
      { step: "17 and 29", result: "only 1 × itself" },
      { step: "Prime: exactly two factors", result: "17 and 29" },
    ],
    answer: "17 and 29",
  },
  nonExample: {
    text: "Locker 21.",
    why: "It's odd, but $3 \\times 7 = 21$: four factors, so not prime.",
  },
  hinge: {
    prompt: "The factors of 20 are…",
    options: [
      { text: "2, 4, 5, 10", means: "Left out 1 and 20." },
      { text: "1, 2, 4, 5, 10, 20", correct: true, means: "Every pair: 1 × 20, 2 × 10, 4 × 5." },
      { text: "20, 40, 60", means: "Those are multiples." },
    ],
  },
  faded: [
    {
      problem: "List the factors of 36.",
      steps: [
        { step: "Pairs", result: "1 × 36, 2 × 18, 3 × 12, 4 × 9, 6 × 6" },
        { step: "List", result: "1, 2, 3, 4, 6, 9, 12, 18, 36" },
      ],
      answer: "1, 2, 3, 4, 6, 9, 12, 18, 36",
    },
    {
      problem: "The first five multiples of 7.",
      steps: [
        { step: "Up the times table", result: "7, 14, 21" },
        { step: "Keep going", result: "28, 35" },
      ],
      answer: "7, 14, 21, 28, 35",
    },
    {
      problem: "Is 51 prime?",
      steps: [
        { step: "Try 2", result: "odd: no" },
        { step: "Try 3", result: "$5 + 1 = 6$: yes, $3 \\times 17$" },
        { step: "So", result: "not prime" },
      ],
      answer: "No: $3 \\times 17$",
    },
  ],
  youDo: {
    problem: "Which of 15, 19, 27, 31, 33 are prime?",
    steps: [
      { step: "Factors: find the pairs", result: "15 = 3 × 5; 27 = 3 × 9; 33 = 3 × 11" },
      { step: "19 and 31", result: "only 1 × itself" },
      { step: "Prime: exactly two factors", result: "19 and 31" },
    ],
    answer: "19 and 31",
  },
  change: [
    {
      prompt: "Factors of 20?",
      answer: "1, 2, 4, 5, 10, 20",
      vary: (r) => {
        const n = r.int(6, 60);
        if (isPrime(n)) reject();
        return { prompt: `Factors of ${n}?`, answer: factors(n).join(", ") };
      },
    },
    {
      prompt: "Of 21?",
      changed: "Odd.",
      answer: "1, 3, 7, 21",
      vary: (r) => {
        const [p, q] = draw(r, [2, 3, 5, 7, 11, 13], 2, (a, b) => a < b);
        return { prompt: `Factors of ${p * q}?`, answer: factors(p * q).join(", ") };
      },
    },
    {
      prompt: "Of 23?",
      changed: "Prime.",
      answer: "1, 23",
      vary: (r) => {
        const p = r.pick(range(11, 97).filter(isPrime));
        return { prompt: `Factors of ${p}?`, answer: `1, ${p}` };
      },
    },
    {
      prompt: "Of 25?",
      changed: "Square.",
      answer: "1, 5, 25",
      vary: (r) => {
        const p = r.pick([2, 3, 5, 7, 11]);
        return { prompt: `Factors of ${p * p}?`, answer: `1, ${p}, ${p * p}` };
      },
    },
    { prompt: "Of 1?", changed: "One.", answer: "1" },
  ],
  unknown: [
    { prompt: "The only even prime?", answer: "2" },
    {
      prompt: "A factor of 45 between 10 and 20?",
      answer: "15",
      vary: (r) => {
        const [n, a] = [r.int(24, 120), 10 * r.int(1, 4)];
        const hits = factors(n).filter((f) => f > a && f < a + 10);
        if (hits.length !== 1) reject();
        return {
          prompt: `A factor of ${n} between ${a} and ${a + 10}?`,
          answer: `${hits[0] ?? ""}`,
        };
      },
    },
    {
      prompt: "A multiple of 9 between 50 and 60?",
      answer: "54",
      vary: (r) => {
        const [k, a] = [r.int(6, 12), 10 * r.int(2, 9)];
        const hits = range(a + 1, a + 9).filter((m) => m % k === 0);
        if (hits.length !== 1) reject();
        return {
          prompt: `A multiple of ${k} between ${a} and ${a + 10}?`,
          answer: `${hits[0] ?? ""}`,
        };
      },
    },
    { prompt: "Which numbers have an odd number of factors?", answer: "Square numbers" },
  ],
  contexts: [
    {
      problem:
        "24 chairs go in equal rows. How many ways, with more than one row and more than one chair a row?",
      steps: [
        { step: "Factor pairs", result: "2 × 12, 3 × 8, 4 × 6, and swapped" },
        { step: "Count", result: "6" },
      ],
      answer: "6 ways",
    },
    {
      problem: "Buns come in packs of 6. Can you buy exactly 45?",
      steps: [
        { step: "Multiples of 6", result: "…, 42, 48" },
        { step: "45?", result: "no" },
      ],
      answer: "No",
    },
  ],
  exit: [
    { prompt: "A factor of 45: 15 or 25?", answer: "15" },
    { prompt: "A multiple of 9: 54 or 64?", answer: "54" },
    { prompt: "Raffle tickets 31 to 36 win if prime. Which win?", answer: "31" },
  ],
};

const primeFactors: TeachPlan = {
  lesson: "gf-factors/prime-factors",
  preflight: [
    {
      prompt: "Work out $2 \\times 2 \\times 3$.",
      answer: "12",
      reteach: "Multiply left to right: $2 \\times 2 = 4$, then $4 \\times 3$.",
    },
    {
      prompt: "$2 \\times 2 \\times 2$ in index form?",
      answer: "$2^3$",
      reteach: "Three 2s multiplied: the power counts them.",
    },
    {
      prompt: "Name the primes below 10.",
      answer: "2, 3, 5, 7",
      reteach: "Each has exactly two factors: 1 and itself.",
    },
  ],
  problem: {
    title: "Stacking boxes",
    context: "A shop stacks 360 boxes in a block. The manager writes 360 as a product of primes.",
    find: "The product.",
    steps: [
      { step: "Split into any two factors", result: "$36 \\times 10$" },
      {
        step: "Keep splitting until every branch is prime",
        result: "$2 \\times 2 \\times 3 \\times 3 \\times 2 \\times 5$",
      },
      { step: "Smallest first, with powers", result: "$2^3 \\times 3^2 \\times 5$" },
    ],
    answer: "$2^3 \\times 3^2 \\times 5$",
  },
  nonExample: {
    text: "$360 = 36 \\times 10$",
    why: "A product, but not of primes: 36 and 10 split further.",
  },
  hinge: {
    prompt: "90 as a product of primes is…",
    options: [
      { text: "$3^2 \\times 2 \\times 5 \\times 10$", means: "Kept the 10 after splitting it." },
      { text: "$2 \\times 3^2 \\times 5$", correct: true, means: "Every branch prime." },
      { text: "$9 \\times 10$", means: "Not primes." },
    ],
  },
  faded: [
    {
      problem: "36 as primes.",
      steps: [
        { step: "Split", result: "$6 \\times 6$" },
        { step: "Primes", result: "$2^2 \\times 3^2$" },
      ],
      answer: "$2^2 \\times 3^2$",
    },
    {
      problem: "What is $2^2 \\times 3 \\times 5$?",
      steps: [
        { step: "Multiply", result: "$4 \\times 3 = 12$" },
        { step: "Then", result: "60" },
      ],
      answer: "60",
    },
    {
      problem: "150 as primes.",
      steps: [
        { step: "Split", result: "$15 \\times 10$" },
        { step: "Primes", result: "$3 \\times 5 \\times 2 \\times 5$" },
        { step: "Order, powers", result: "$2 \\times 3 \\times 5^2$" },
      ],
      answer: "$2 \\times 3 \\times 5^2$",
    },
  ],
  youDo: {
    problem: "Write 84 as a product of primes.",
    steps: [
      { step: "Split into any two factors", result: "$4 \\times 21$" },
      {
        step: "Keep splitting until every branch is prime",
        result: "$2 \\times 2 \\times 3 \\times 7$",
      },
      { step: "Smallest first, with powers", result: "$2^2 \\times 3 \\times 7$" },
    ],
    answer: "$2^2 \\times 3 \\times 7$",
  },
  change: [
    {
      prompt: "90?",
      answer: "$2 \\times 3^2 \\times 5$",
      vary: (r) => {
        const n = r.int(12, 200);
        const count = pf(n).split("\\times").length;
        if (count < 3 || factors(n).some((f) => f > 23 && isPrime(f))) reject();
        return { prompt: `${n} as primes?`, answer: `$${pf(n)}$` };
      },
    },
    {
      prompt: "180?",
      changed: "Doubled.",
      answer: "$2^2 \\times 3^2 \\times 5$",
      vary: (r) => {
        const n = r.int(100, 999);
        const count = pf(n).split("\\times").length;
        if (count < 3 || factors(n).some((f) => f > 23 && isPrime(f))) reject();
        return { prompt: `${n} as primes?`, answer: `$${pf(n)}$` };
      },
    },
    {
      prompt: "900?",
      changed: "Times 5.",
      answer: "$2^2 \\times 3^2 \\times 5^2$",
      vary: (r) => {
        const m = r.pick([6, 10, 12, 14, 15, 18, 20, 21, 30]);
        return { prompt: `${tn(m * m)} as primes?`, answer: `$${pf(m * m)}$` };
      },
    },
    {
      prompt: "9?",
      changed: "Small.",
      answer: "$3^2$",
      vary: (r) => {
        const n = r.pick([4, 8, 16, 27, 25, 32, 49, 64, 81, 121, 125]);
        return { prompt: `${n} as primes?`, answer: `$${pf(n)}$` };
      },
    },
    {
      prompt: "7?",
      changed: "Prime.",
      answer: "7",
      vary: (r) => {
        const p = r.pick(range(2, 97).filter(isPrime));
        return { prompt: `${p} as primes?`, answer: `${p}` };
      },
    },
  ],
  unknown: [
    {
      prompt: "$2^\\square \\times 3 = 24$. Find □.",
      answer: "3",
      vary: (r) => {
        const [p, q] = draw(r, [2, 3, 5, 7], 2);
        const k = r.int(2, p === 2 ? 6 : 3);
        return {
          prompt: `$${p}^\\square \\times ${q} = ${tn(p ** k * q)}$. Find □.`,
          answer: `${k}`,
        };
      },
    },
    {
      prompt: "$2 \\times 3 \\times \\square = 42$. Find □.",
      answer: "7",
      vary: (r) => {
        const [p, q, s] = draw(r, [2, 3, 5, 7, 11, 13], 3, (a, b) => a < b);
        return {
          prompt: `$${p} \\times ${q} \\times \\square = ${p * q * s}$. Find □.`,
          answer: `${s}`,
        };
      },
    },
    { prompt: "Does it matter which pair you split into first?", answer: "No: same primes" },
    {
      prompt: "100 as primes?",
      answer: "$2^2 \\times 5^2$",
      vary: (r) => {
        const n = r.int(20, 400);
        const count = pf(n).split("\\times").length;
        if (count < 2 || factors(n).some((f) => f > 23 && isPrime(f))) reject();
        return { prompt: `${n} as primes?`, answer: `$${pf(n)}$` };
      },
    },
  ],
  contexts: [
    {
      problem: "A garden is 72 tiles. Write 72 as primes to find its possible shapes.",
      steps: [
        { step: "Split", result: "$8 \\times 9$" },
        { step: "Primes", result: "$2^3 \\times 3^2$" },
      ],
      answer: "$2^3 \\times 3^2$",
    },
    {
      problem: "A code is the product $2^2 \\times 5 \\times 7$. The number?",
      steps: [
        { step: "Multiply", result: "$4 \\times 5 = 20$" },
        { step: "Then", result: "140" },
      ],
      answer: "140",
    },
  ],
  exit: [
    { prompt: "36 as primes", answer: "$2^2 \\times 3^2$" },
    { prompt: "$2^2 \\times 3 \\times 5 =$", answer: "60" },
    { prompt: "A box holds 120 pens. Write 120 as primes.", answer: "$2^3 \\times 3 \\times 5$" },
  ],
};

const hcfLcm: TeachPlan = {
  lesson: "gf-factors/hcf-lcm",
  preflight: [
    {
      prompt: "The biggest factor of both 12 and 18?",
      answer: "6",
      reteach: "List the factors of each; the biggest in both lists is 6.",
    },
    {
      prompt: "The first number in both the 4 and 6 times tables?",
      answer: "12",
      reteach: "4, 8, 12 and 6, 12: the first match is 12.",
    },
    {
      prompt: "12 as primes?",
      answer: "$2^2 \\times 3$",
      reteach: "Split into $4 \\times 3$, then 4 is $2 \\times 2$.",
    },
  ],
  problem: {
    title: "Two buses",
    context: "Bus A leaves every 12 minutes and bus B every 18 minutes. Both leave at 9 am.",
    find: "When they next leave together.",
    steps: [
      { step: "Write each as primes", result: "$12 = 2^2 \\times 3$; $18 = 2 \\times 3^2$" },
      { step: "Shared primes in the middle", result: "2 and 3" },
      { step: "LCM: multiply everything", result: "$2^2 \\times 3^2 = 36$" },
    ],
    answer: "9:36 am",
  },
  nonExample: {
    text: "Cutting 12 m and 18 m ropes into equal, longest pieces.",
    why: "Sharing into equal groups: that's the HCF, 6, not the LCM.",
  },
  hinge: {
    prompt: "The HCF of 40 and 60 is…",
    options: [
      { text: "40", means: "Used the higher power of 2." },
      { text: "20", correct: true, means: "$2^2 \\times 5$." },
      { text: "120", means: "That's the LCM." },
    ],
  },
  faded: [
    {
      problem: "The HCF of 16 and 24.",
      steps: [
        { step: "Primes", result: "$2^4$; $2^3 \\times 3$" },
        { step: "Shared", result: "$2^3 = 8$" },
      ],
      answer: "8",
    },
    {
      problem: "The LCM of 6 and 9.",
      steps: [
        { step: "Primes", result: "$2 \\times 3$; $3^2$" },
        { step: "Everything", result: "$2 \\times 3^2 = 18$" },
      ],
      answer: "18",
    },
    {
      problem: "The HCF and LCM of 30 and 45.",
      steps: [
        { step: "Primes", result: "$2 \\times 3 \\times 5$; $3^2 \\times 5$" },
        { step: "HCF: the middle", result: "$3 \\times 5 = 15$" },
        { step: "LCM: everything", result: "$2 \\times 3^2 \\times 5 = 90$" },
      ],
      answer: "15 and 90",
    },
  ],
  youDo: {
    problem:
      "Hot dogs come in packs of 8 and buns in packs of 6. The fewest of each to match exactly?",
    steps: [
      { step: "Write each as primes", result: "$8 = 2^3$; $6 = 2 \\times 3$" },
      { step: "Shared primes in the middle", result: "2" },
      { step: "LCM: multiply everything", result: "$2^3 \\times 3 = 24$" },
    ],
    answer: "24: 3 packs of hot dogs, 4 of buns",
  },
  change: [
    {
      prompt: "LCM of 6 and 8?",
      answer: "24",
      vary: (r) => {
        const [a, b] = draw(r, range(2, 15), 2, (x, y) => x < y && y % x !== 0 && hcfOf(x, y) > 1);
        return { prompt: `LCM of ${a} and ${b}?`, answer: `${lcmOf(a, b)}` };
      },
    },
    {
      prompt: "LCM of 6 and 10?",
      changed: "10.",
      answer: "30",
      vary: (r) => {
        const [a, b] = draw(r, range(2, 15), 2, (x, y) => x < y && y % x !== 0 && hcfOf(x, y) > 1);
        return { prompt: `LCM of ${a} and ${b}?`, answer: `${lcmOf(a, b)}` };
      },
    },
    {
      prompt: "LCM of 6 and 7?",
      changed: "Nothing shared.",
      answer: "42",
      vary: (r) => {
        const [a, b] = draw(r, range(2, 12), 2, (x, y) => x < y && hcfOf(x, y) === 1);
        return { prompt: `LCM of ${a} and ${b}?`, answer: `${a * b}` };
      },
    },
    {
      prompt: "LCM of 6 and 12?",
      changed: "A multiple.",
      answer: "12",
      vary: (r) => {
        const [a, k] = [r.int(2, 12), r.int(2, 5)];
        return { prompt: `LCM of ${a} and ${a * k}?`, answer: `${a * k}` };
      },
    },
    {
      prompt: "HCF of 6 and 12?",
      changed: "HCF.",
      answer: "6",
      vary: (r) => {
        const [a, k] = [r.int(2, 12), r.int(2, 5)];
        return { prompt: `HCF of ${a} and ${a * k}?`, answer: `${a}` };
      },
    },
  ],
  unknown: [
    {
      prompt: "Equal groups from 20 and 30: HCF or LCM?",
      answer: "HCF",
      vary: (r) => {
        const [a, b] = draw(
          r,
          range(2, 12).map((k) => 4 * k),
          2,
        );
        return { prompt: `Equal groups from ${a} and ${b}: HCF or LCM?`, answer: "HCF" };
      },
    },
    {
      prompt: "When things next happen together: HCF or LCM?",
      answer: "LCM",
      vary: (r) => {
        const [what, answer] = r.pick([
          ["When things next happen together", "LCM"],
          ["When two lights next flash together", "LCM"],
          ["The biggest equal groups", "HCF"],
          ["The longest equal lengths to cut", "HCF"],
          ["The smallest number both go into", "LCM"],
        ] as const);
        return { prompt: `${what}: HCF or LCM?`, answer };
      },
    },
    {
      prompt: "The HCF of two primes?",
      answer: "1",
      vary: (r) => {
        const [p, q] = draw(r, range(2, 31).filter(isPrime), 2);
        return { prompt: `The HCF of ${p} and ${q}?`, answer: "1" };
      },
    },
    {
      prompt: "HCF 4, LCM 24; one number is 8. The other?",
      answer: "12",
      vary: (r) => {
        const [m, n] = draw(r, range(1, 7), 2, (x, y) => hcfOf(x, y) === 1);
        const h = r.int(2, 6);
        return {
          prompt: `HCF ${h}, LCM ${h * m * n}; one number is ${h * m}. The other?`,
          answer: `${h * n}`,
        };
      },
    },
  ],
  contexts: [
    {
      problem: "40 apples and 56 pears go in identical bags, none left. The most bags?",
      steps: [
        { step: "HCF", result: "$2^3 = 8$" },
        { step: "So", result: "8 bags" },
      ],
      answer: "8 bags",
    },
    {
      problem: "Two lights flash every 15 s and 20 s, together now. Together again after?",
      steps: [
        { step: "LCM", result: "$2^2 \\times 3 \\times 5$" },
        { step: "So", result: "60 s" },
      ],
      answer: "60 seconds",
    },
  ],
  exit: [
    { prompt: "HCF of 16 and 24", answer: "8" },
    { prompt: "LCM of 6 and 9", answer: "18" },
    {
      prompt: "Runners lap in 4 and 6 minutes, starting together. Together again after?",
      answer: "12 minutes",
    },
  ],
};

const listing: TeachPlan = {
  lesson: "gf-factors/listing",
  preflight: [
    { prompt: "Work out $3 \\times 4$.", answer: "12", reteach: "Three fours: 4, 8, 12." },
    {
      prompt: "Work out $3 \\times 2 \\times 1$.",
      answer: "6",
      reteach: "Multiply left to right: $3 \\times 2 = 6$, then $\\times 1$.",
    },
    {
      prompt: "How many ways to choose one of 5 hats?",
      answer: "5",
      reteach: "One choice for each hat: 5 ways.",
    },
  ],
  problem: {
    title: "The menu",
    context: "A café has 3 starters and 4 mains.",
    find: "How many different two-course meals there are.",
    steps: [
      { step: "Fix the first choice", result: "starter 1" },
      { step: "Run through every second choice", result: "4 mains" },
      { step: "Move the first on; check by multiplying", result: "$3 \\times 4 = 12$" },
    ],
    answer: "12",
  },
  nonExample: {
    text: "Choose a starter or a main: how many choices?",
    why: "Or, not and: just add, $3 + 4 = 7$.",
  },
  hinge: {
    prompt: "2-digit numbers from 1, 2, 3, repeats allowed. How many?",
    options: [
      { text: "6", means: "Didn't allow repeats." },
      { text: "9", correct: true, means: "$3 \\times 3$." },
      { text: "5", means: "Added." },
    ],
  },
  faded: [
    {
      problem: "4 breads and 5 fillings. Sandwiches?",
      steps: [
        { step: "Each bread", result: "5 fillings" },
        { step: "Multiply", result: "20" },
      ],
      answer: "20",
    },
    {
      problem: "Arrange 3 different books on a shelf.",
      steps: [
        { step: "Choices", result: "3, then 2, then 1" },
        { step: "Multiply", result: "6" },
      ],
      answer: "6",
    },
    {
      problem: "List the codes using 1, 2, 3 once each.",
      steps: [
        { step: "Start with 1", result: "123, 132" },
        { step: "Start with 2 and 3", result: "213, 231, 312, 321" },
        { step: "Check", result: "$3 \\times 2 \\times 1 = 6$ ✓" },
      ],
      answer: "6 codes",
    },
  ],
  youDo: {
    problem: "A pizza has 1 of 3 bases, 1 of 2 sauces and 1 of 4 toppings. How many pizzas?",
    steps: [
      { step: "Fix the first choice", result: "one base" },
      { step: "Run through every second choice", result: "$2 \\times 4 = 8$ each" },
      { step: "Move the first on; check by multiplying", result: "$3 \\times 2 \\times 4 = 24$" },
    ],
    answer: "24",
  },
  change: [
    {
      prompt: "2-digit, from 4 digits, repeats allowed?",
      answer: "16",
      vary: (r) => {
        const [k, n] = [r.int(3, 6), r.int(2, 3)];
        return { prompt: `${n}-digit, from ${k} digits, repeats allowed?`, answer: `${k ** n}` };
      },
    },
    {
      prompt: "No repeats?",
      changed: "No repeats.",
      answer: "12",
      vary: (r) => {
        const [k, n] = [r.int(3, 6), r.int(2, 3)];
        return {
          prompt: `${n}-digit, from ${k} digits, no repeats?`,
          answer: `${range(k - n + 1, k).reduce((p, q) => p * q, 1)}`,
        };
      },
    },
    {
      prompt: "3-digit, no repeats?",
      changed: "3 digits.",
      answer: "24",
      vary: (r) => {
        const [k, n] = [r.int(3, 7), r.int(2, 3)];
        return {
          prompt: `${n}-digit, from ${k} digits, no repeats?`,
          answer: `${range(k - n + 1, k).reduce((p, q) => p * q, 1)}`,
        };
      },
    },
    {
      prompt: "3-digit, repeats allowed?",
      changed: "Repeats.",
      answer: "64",
      vary: (r) => {
        const [k, n] = [r.int(3, 6), r.int(2, 4)];
        return { prompt: `${n}-digit, from ${k} digits, repeats allowed?`, answer: tn(k ** n) };
      },
    },
    {
      prompt: "4-digit, no repeats?",
      changed: "4 digits.",
      answer: "24",
      vary: (r) => {
        const [k, n] = [r.int(4, 7), r.int(3, 4)];
        return {
          prompt: `${n}-digit, from ${k} digits, no repeats?`,
          answer: tn(range(k - n + 1, k).reduce((p, q) => p * q, 1)),
        };
      },
    },
  ],
  unknown: [
    {
      prompt: "3-digit codes, digits 0–9, repeats allowed?",
      answer: "1000",
      vary: (r) => {
        const n = r.int(2, 6);
        return { prompt: `${n}-digit codes, digits 0–9, repeats allowed?`, answer: tn(10 ** n) };
      },
    },
    {
      prompt: "Shirts × trousers = 15 outfits, 5 shirts. Trousers?",
      answer: "3",
      vary: (r) => {
        const [a, b] = [r.int(2, 9), r.int(2, 9)];
        return {
          prompt: `Shirts × trousers = ${a * b} outfits, ${a} shirts. Trousers?`,
          answer: `${b}`,
        };
      },
    },
    {
      prompt: "Ways to arrange 4 people in a line?",
      answer: "24",
      vary: (r) => {
        const n = r.int(2, 7);
        return {
          prompt: `Ways to arrange ${n} people in a line?`,
          answer: tn(range(1, n).reduce((p, q) => p * q, 1)),
        };
      },
    },
    { prompt: "Why fix the first choice?", answer: "So none are missed or repeated" },
  ],
  contexts: [
    {
      problem: "A padlock has 3 dials, each 0–9. How many codes?",
      steps: [
        { step: "Each dial", result: "10" },
        { step: "Multiply", result: "1000" },
      ],
      answer: "1000",
    },
    {
      problem: "4 runners: how many orders for 1st and 2nd?",
      steps: [
        { step: "1st", result: "4 choices" },
        { step: "2nd", result: "3: $4 \\times 3 = 12$" },
      ],
      answer: "12",
    },
  ],
  exit: [
    { prompt: "4 breads, 5 fillings: sandwiches?", answer: "20" },
    { prompt: "Arrange 3 different books", answer: "6" },
    {
      prompt: "An ice cream: 5 flavours and 3 toppings, one of each. How many choices?",
      answer: "15",
    },
  ],
};

export const gfFactorsPlans: TeachPlan[] = [primes, primeFactors, hcfLcm, listing];
