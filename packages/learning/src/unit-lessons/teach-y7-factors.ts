// Teacher plans for Year 7, Factors, multiples and primes: factors and primes, prime factors, the
// highest common factor and the lowest common multiple. See teach-plan.ts for the stages.
import type { TeachPlan } from "./teach-plan.ts";
import { hcfOf, lcmOf, range, reject, draw, pf, factors, isPrime, list } from "./vary.ts";

const primes: TeachPlan = {
  lesson: "y7-factors/primes",
  preflight: [
    { prompt: "What is $4 \\times 6$?", answer: "$24$", reteach: "Four lots of 6: 6, 12, 18, 24." },
    {
      prompt: "What is $24 \\div 3$?",
      answer: "$8$",
      reteach: "How many 3s make 24? $8 \\times 3 = 24$.",
    },
    {
      prompt: "Is 15 in the 5 times table?",
      answer: "Yes",
      reteach: "Count in 5s: 5, 10, 15. So $3 \\times 5 = 15$.",
    },
  ],
  problem: {
    title: "Arranging chairs",
    context: "24 chairs are set out in equal rows for the school play.",
    find: "Every way to set them out in rows and columns.",
    steps: [
      { step: "Start with 1 times the number", result: "$1 \\times 24$" },
      {
        step: "Try 2, 3, 4… and write each pair",
        result: "$2 \\times 12$, $3 \\times 8$, $4 \\times 6$",
      },
      { step: "5 does not divide 24, and 6 is found: stop", result: "the pairs have met" },
    ],
    answer: "1 × 24, 2 × 12, 3 × 8, 4 × 6, and each the other way round: 8 ways.",
  },
  nonExample: {
    text: "Is 48 a factor of 24?",
    why: "No: 48 is bigger than 24, so it can't divide into it. 48 is a multiple of 24.",
  },
  hinge: {
    prompt: "Which of these is prime?",
    options: [
      { text: "$21$", means: "Thinks odd numbers are prime: $21 = 3 \\times 7$." },
      { text: "$1$", means: "1 has only one factor; a prime has exactly two." },
      { text: "$23$", correct: true, means: "Its only factors are 1 and 23." },
      { text: "$27$", means: "Missed $27 = 3 \\times 9$." },
    ],
  },
  faded: [
    {
      problem: "Find all the factors of 12.",
      steps: [
        { step: "Start with 1 times the number", result: "$1 \\times 12$" },
        { step: "Try 2, 3, 4…", result: "$2 \\times 6$, $3 \\times 4$" },
        { step: "The pairs have met: list them", result: "1, 2, 3, 4, 6, 12" },
      ],
      answer: "1, 2, 3, 4, 6, 12",
    },
    {
      problem: "Find all the factors of 30.",
      steps: [
        { step: "Start with 1 times the number", result: "$1 \\times 30$" },
        { step: "Try 2, 3, 4…", result: "$2 \\times 15$, $3 \\times 10$, $5 \\times 6$" },
        { step: "The pairs have met: list them", result: "1, 2, 3, 5, 6, 10, 15, 30" },
      ],
      answer: "1, 2, 3, 5, 6, 10, 15, 30",
    },
    {
      problem: "Find all the factors of 36.",
      steps: [
        { step: "Start with 1 times the number", result: "$1 \\times 36$" },
        {
          step: "Try 2, 3, 4…",
          result: "$2 \\times 18$, $3 \\times 12$, $4 \\times 9$, $6 \\times 6$",
        },
        { step: "The pairs have met: list them", result: "1, 2, 3, 4, 6, 9, 12, 18, 36" },
      ],
      answer: "1, 2, 3, 4, 6, 9, 12, 18, 36",
    },
  ],
  youDo: {
    problem: "Find all the factors of 28.",
    steps: [
      { step: "Start with 1 times the number", result: "$1 \\times 28$" },
      { step: "Try 2, 3, 4…", result: "$2 \\times 14$, $4 \\times 7$" },
      { step: "The pairs have met: list them", result: "1, 2, 4, 7, 14, 28" },
    ],
    answer: "1, 2, 4, 7, 14, 28",
  },
  change: [
    { prompt: "Is 1 a prime number?", answer: "No: it has only one factor" },
    {
      prompt: "Is 2 a prime number?",
      changed: "An even number.",
      answer: "Yes: the only even prime",
    },
    {
      prompt: "Is 9 a prime number?",
      changed: "An odd number.",
      answer: "No: $3 \\times 3$",
      vary: (r) => {
        const n = r.pick([9, 15, 21, 25, 27, 33, 35, 39, 45, 49, 55, 63, 65, 77]);
        const p = factors(n)[1] ?? n;
        return { prompt: `Is ${n} a prime number?`, answer: `No: $${p} \\times ${n / p}$` };
      },
    },
    {
      prompt: "Is 11 a prime number?",
      changed: "Another odd number.",
      answer: "Yes",
      vary: (r) => {
        const n = r.pick(range(13, 97).filter(isPrime));
        return { prompt: `Is ${n} a prime number?`, answer: "Yes" };
      },
    },
    {
      prompt: "Is 51 a prime number?",
      changed: "A bigger odd number.",
      answer: "No: $3 \\times 17$",
      vary: (r) => {
        const n = r.pick([51, 57, 69, 87, 91, 93, 111, 117, 119, 133, 143, 161]);
        const p = factors(n)[1] ?? n;
        return { prompt: `Is ${n} a prime number?`, answer: `No: $${p} \\times ${n / p}$` };
      },
    },
  ],
  unknown: [
    {
      prompt: "Write the first four multiples of 7.",
      answer: "7, 14, 21, 28",
      vary: (r) => {
        const n = r.int(3, 15);
        return {
          prompt: `Write the first four multiples of ${n}.`,
          answer: [1, 2, 3, 4].map((k) => k * n).join(", "),
        };
      },
    },
    {
      prompt: "Which number has the factors 1, 2, 4 and 8?",
      answer: "$8$",
      vary: (r) => {
        const n = r.int(6, 50);
        const fs = factors(n);
        if (fs.length < 4 || fs.length > 6) reject();
        return { prompt: `Which number has the factors ${list(fs, "and")}?`, answer: `$${n}$` };
      },
    },
    {
      prompt: "Find a number with exactly three factors.",
      answer: "A prime squared, such as 4, 9 or 25",
    },
    {
      prompt: "6 is a factor of a number, and that number is a factor of 30. What could it be?",
      answer: "6 or 30",
      vary: (r) => {
        const a = r.int(2, 9);
        const k = r.pick([2, 3, 4, 5, 6]);
        const can = factors(k).map((x) => x * a);
        return {
          prompt: `${a} is a factor of a number, and that number is a factor of ${a * k}. What could it be?`,
          answer: list(can),
        };
      },
    },
  ],
  contexts: [
    {
      problem:
        "36 pupils split into equal teams of more than 2 and fewer than 10. What team sizes work?",
      steps: [
        {
          step: "Write the factor pairs of 36",
          result: "$1 \\times 36$, $2 \\times 18$, $3 \\times 12$, $4 \\times 9$, $6 \\times 6$",
        },
        { step: "Keep the factors between 2 and 10", result: "3, 4, 6, 9" },
      ],
      answer: "Teams of 3, 4, 6 or 9.",
    },
    {
      problem: "Biscuits are packed 6 to a pack. Can 45 biscuits fill packs with none left?",
      steps: [
        { step: "Is 6 a factor of 45?", result: "$45 \\div 6 = 7.5$" },
        { step: "Not a whole number", result: "6 is not a factor" },
      ],
      answer: "No: 7 packs, with 3 biscuits left over.",
    },
  ],
  exit: [
    { prompt: "Which is a factor of 30: 4, 6 or 60?", answer: "$6$" },
    { prompt: "Find a prime number between 20 and 30.", answer: "23 or 29" },
    {
      prompt: "18 sweets are shared equally, with none left. How many people could share them?",
      answer: "1, 2, 3, 6, 9 or 18",
    },
  ],
};

const primeFactors: TeachPlan = {
  lesson: "y7-factors/prime-factors",
  preflight: [
    {
      prompt: "Which is prime: 5 or 6?",
      answer: "$5$",
      reteach: "A prime has exactly two factors: 5 has 1 and 5, but 6 is $2 \\times 3$.",
    },
    {
      prompt: "What is $2 \\times 2 \\times 3$?",
      answer: "$12$",
      reteach: "Work left to right: $2 \\times 2 = 4$, then $4 \\times 3 = 12$.",
    },
    {
      prompt: "Write $2 \\times 2 \\times 2$ with a power.",
      answer: "$2^3$",
      reteach: "Three 2s times together is 2 to the power 3.",
    },
  ],
  problem: {
    title: "Stacking cans",
    context:
      "A shop stacks 72 cans in a solid block. To find every way to do it, the manager first writes 72 as a product of primes.",
    find: "72 as a product of primes.",
    steps: [
      { step: "Split the number into any two factors", result: "$72 = 8 \\times 9$" },
      {
        step: "Keep splitting until every branch is prime",
        result: "$8 = 2 \\times 2 \\times 2$, $9 = 3 \\times 3$",
      },
      { step: "Multiply the primes, with powers for repeats", result: "$72 = 2^3 \\times 3^2$" },
    ],
    answer: "$72 = 2^3 \\times 3^2$",
  },
  nonExample: {
    text: "Write 13 as a product of primes.",
    why: "13 is prime already: there is nothing to split.",
  },
  hinge: {
    prompt: "Which is 40 as a product of primes?",
    options: [
      { text: "$4 \\times 10$", means: "Stopped too soon: 4 and 10 are not prime." },
      { text: "$2^3 \\times 5$", correct: true, means: "$2 \\times 2 \\times 2 \\times 5 = 40$." },
      { text: "$2 \\times 4 \\times 5$", means: "4 is not prime: split it." },
      { text: "$2^2 \\times 5$", means: "Lost a 2: that makes 20." },
    ],
  },
  faded: [
    {
      problem: "Write 20 as a product of primes.",
      steps: [
        { step: "Split into two factors", result: "$20 = 4 \\times 5$" },
        { step: "Keep splitting", result: "$4 = 2 \\times 2$" },
        { step: "Powers for repeats", result: "$20 = 2^2 \\times 5$" },
      ],
      answer: "$2^2 \\times 5$",
    },
    {
      problem: "Write 50 as a product of primes.",
      steps: [
        { step: "Split into two factors", result: "$50 = 5 \\times 10$" },
        { step: "Keep splitting", result: "$10 = 2 \\times 5$" },
        { step: "Powers for repeats", result: "$50 = 2 \\times 5^2$" },
      ],
      answer: "$2 \\times 5^2$",
    },
    {
      problem: "Write 84 as a product of primes.",
      steps: [
        { step: "Split into two factors", result: "$84 = 4 \\times 21$" },
        { step: "Keep splitting", result: "$4 = 2 \\times 2$, $21 = 3 \\times 7$" },
        { step: "Powers for repeats", result: "$84 = 2^2 \\times 3 \\times 7$" },
      ],
      answer: "$2^2 \\times 3 \\times 7$",
    },
  ],
  youDo: {
    problem: "Write 100 as a product of primes.",
    steps: [
      { step: "Split into two factors", result: "$100 = 4 \\times 25$" },
      { step: "Keep splitting", result: "$4 = 2 \\times 2$, $25 = 5 \\times 5$" },
      { step: "Powers for repeats", result: "$100 = 2^2 \\times 5^2$" },
    ],
    answer: "$2^2 \\times 5^2$",
  },
  change: [
    {
      prompt: "Write 12 as a product of primes.",
      answer: "$2^2 \\times 3$",
      vary: (r) => {
        const [p, q] = draw(r, [2, 3, 5, 7], 2);
        const n = p * p * q;
        return { prompt: `Write ${n} as a product of primes.`, answer: `$${pf(n)}$` };
      },
    },
    {
      prompt: "Write 24 as a product of primes.",
      changed: "Double it.",
      answer: "$2^3 \\times 3$",
      vary: (r) => {
        const p = r.pick([2, 3, 5]);
        const q = r.pick([2, 3, 5, 7, 11, 13].filter((x) => x !== p));
        const n = p ** 3 * q;
        if (n > 400) reject();
        return { prompt: `Write ${n} as a product of primes.`, answer: `$${pf(n)}$` };
      },
    },
    {
      prompt: "Write 48 as a product of primes.",
      changed: "Double again.",
      answer: "$2^4 \\times 3$",
      vary: (r) => {
        const p = r.pick([2, 2, 3]);
        const q = r.pick([2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31].filter((x) => x !== p));
        const n = p ** 4 * q;
        if (n > 500) reject();
        return { prompt: `Write ${n} as a product of primes.`, answer: `$${pf(n)}$` };
      },
    },
    {
      prompt: "Write 72 as a product of primes.",
      changed: "24 times 3 instead.",
      answer: "$2^3 \\times 3^2$",
      vary: (r) => {
        const [p, q] = draw(r, [2, 3, 5, 7, 11], 2, (x, y) => x < y);
        const [i, j] = r.pick([
          [3, 2],
          [2, 2],
          [2, 3],
        ] as const);
        const n = p ** i * q ** j;
        if (n > 500) reject();
        return { prompt: `Write ${n} as a product of primes.`, answer: `$${pf(n)}$` };
      },
    },
    {
      prompt: "Write 7 as a product of primes.",
      changed: "A prime.",
      answer: "$7$: it is prime",
      vary: (r) => {
        const n = r.pick(range(2, 97).filter(isPrime));
        return { prompt: `Write ${n} as a product of primes.`, answer: `$${n}$: it is prime` };
      },
    },
  ],
  unknown: [
    {
      prompt: "What number is $2^2 \\times 3 \\times 7$?",
      answer: "$84$",
      vary: (r) => {
        const n = r.pick([2, 4, 8]) * r.pick([3, 9]) * r.pick([1, 5, 7, 11]);
        if (n > 400) reject();
        return { prompt: `What number is $${pf(n)}$?`, answer: `$${n}$` };
      },
    },
    {
      prompt: "$2^3 \\times \\square = 40$. What is in the box?",
      answer: "$5$",
      vary: (r) => {
        const [base, power] = r.pick([
          [2, 2],
          [2, 3],
          [3, 2],
          [2, 4],
          [5, 2],
        ] as const);
        const p = r.pick([3, 5, 7, 11].filter((x) => x !== base));
        return {
          prompt: `$${base}^${power} \\times \\square = ${base ** power * p}$. What is in the box?`,
          answer: `$${p}$`,
        };
      },
    },
    {
      prompt: "$\\square^2 \\times 3 = 75$. What is in the box?",
      answer: "$5$",
      vary: (r) => {
        const [p, q] = draw(r, [2, 3, 5, 7], 2);
        return {
          prompt: `$\\square^2 \\times ${q} = ${p * p * q}$. What is in the box?`,
          answer: `$${p}$`,
        };
      },
    },
    {
      prompt: "A number is $2 \\times 3^2 \\times 5$. What is it?",
      answer: "$90$",
      vary: (r) => {
        const n = r.pick([2, 4]) * r.pick([3, 9]) * r.pick([5, 7, 25]);
        if (n > 500) reject();
        return { prompt: `A number is $${pf(n)}$. What is it?`, answer: `$${n}$` };
      },
    },
  ],
  contexts: [
    {
      problem: "A gardener plants 90 bulbs in a block. Write 90 as a product of primes.",
      steps: [
        { step: "Split into two factors", result: "$90 = 9 \\times 10$" },
        { step: "Keep splitting", result: "$9 = 3 \\times 3$, $10 = 2 \\times 5$" },
        { step: "Powers for repeats", result: "$90 = 2 \\times 3^2 \\times 5$" },
      ],
      answer: "$2 \\times 3^2 \\times 5$",
    },
    {
      problem: "A locker code is the product of the primes 2, 2, 3, 3 and 5. What is the code?",
      steps: [
        { step: "Write it with powers", result: "$2^2 \\times 3^2 \\times 5$" },
        { step: "Multiply", result: "$4 \\times 9 \\times 5 = 180$" },
      ],
      answer: "180",
    },
  ],
  exit: [
    { prompt: "Write 45 as a product of primes.", answer: "$3^2 \\times 5$" },
    { prompt: "$2^2 \\times \\square = 28$. What is in the box?", answer: "$7$" },
    {
      prompt: "Eggs are packed in trays of $2 \\times 3 \\times 5$. How many eggs is that?",
      answer: "30",
    },
  ],
};

const hcf: TeachPlan = {
  lesson: "y7-factors/hcf",
  preflight: [
    {
      prompt: "How many factors does 18 have?",
      answer: "$6$",
      reteach: "Pairs: $1 \\times 18$, $2 \\times 9$, $3 \\times 6$. That makes 6 factors.",
    },
    {
      prompt: "What is $30 \\div 6$?",
      answer: "$5$",
      reteach: "How many 6s make 30? $5 \\times 6 = 30$.",
    },
    {
      prompt: "Is 4 a factor of 18?",
      answer: "No",
      reteach: "$4 \\times 4 = 16$ and $4 \\times 5 = 20$: 18 is not in the 4 times table.",
    },
  ],
  problem: {
    title: "Party bags",
    context: "18 sweets and 30 stickers go into identical party bags, with none left over.",
    find: "The most bags you can make, and what goes in each.",
    steps: [
      {
        step: "List the factors of each number",
        result: "18: 1, 2, 3, 6, 9, 18; 30: 1, 2, 3, 5, 6, 10, 15, 30",
      },
      { step: "Ring the factors in both lists", result: "1, 2, 3, 6" },
      { step: "The biggest is the HCF", result: "$6$" },
    ],
    answer: "6 bags, each with 3 sweets and 5 stickers.",
  },
  nonExample: {
    text: "Buses leave every 6 and every 8 minutes. When do they next leave together?",
    why: "A 'together again' question needs a common multiple (the LCM), not a factor.",
  },
  hinge: {
    prompt: "What is the HCF of 12 and 18?",
    options: [
      { text: "$3$", means: "A common factor, but not the highest." },
      { text: "$6$", correct: true, means: "6 divides both, and nothing bigger does." },
      { text: "$36$", means: "Found the LCM: a multiple, not a factor." },
      { text: "$216$", means: "Multiplied them." },
    ],
  },
  faded: [
    {
      problem: "Find the HCF of 8 and 12.",
      steps: [
        { step: "List the factors of each", result: "8: 1, 2, 4, 8; 12: 1, 2, 3, 4, 6, 12" },
        { step: "Ring those in both", result: "1, 2, 4" },
        { step: "The biggest is the HCF", result: "$4$" },
      ],
      answer: "$4$",
    },
    {
      problem: "Find the HCF of 15 and 25.",
      steps: [
        { step: "List the factors of each", result: "15: 1, 3, 5, 15; 25: 1, 5, 25" },
        { step: "Ring those in both", result: "1, 5" },
        { step: "The biggest is the HCF", result: "$5$" },
      ],
      answer: "$5$",
    },
    {
      problem: "Find the HCF of 16 and 40.",
      steps: [
        {
          step: "List the factors of each",
          result: "16: 1, 2, 4, 8, 16; 40: 1, 2, 4, 5, 8, 10, 20, 40",
        },
        { step: "Ring those in both", result: "1, 2, 4, 8" },
        { step: "The biggest is the HCF", result: "$8$" },
      ],
      answer: "$8$",
    },
  ],
  youDo: {
    problem: "Find the HCF of 20 and 30.",
    steps: [
      {
        step: "List the factors of each",
        result: "20: 1, 2, 4, 5, 10, 20; 30: 1, 2, 3, 5, 6, 10, 15, 30",
      },
      { step: "Ring those in both", result: "1, 2, 5, 10" },
      { step: "The biggest is the HCF", result: "$10$" },
    ],
    answer: "$10$",
  },
  change: [
    {
      prompt: "What is the HCF of 8 and 12?",
      answer: "$4$",
      vary: (r) => {
        const h = r.int(2, 6);
        const [a, b] = draw(r, range(2, 5), 2, (x, y) => x < y && hcfOf(x, y) === 1);
        return { prompt: `What is the HCF of ${h * a} and ${h * b}?`, answer: `$${h}$` };
      },
    },
    {
      prompt: "What is the HCF of 8 and 16?",
      changed: "One divides the other.",
      answer: "$8$",
      vary: (r) => {
        const [a, k] = [r.int(3, 15), r.int(2, 4)];
        return { prompt: `What is the HCF of ${a} and ${a * k}?`, answer: `$${a}$` };
      },
    },
    {
      prompt: "What is the HCF of 7 and 13?",
      changed: "Two primes.",
      answer: "$1$",
      vary: (r) => {
        const [a, b] = draw(r, range(5, 30), 2, (x, y) => x < y && hcfOf(x, y) === 1 && y - x > 2);
        return { prompt: `What is the HCF of ${a} and ${b}?`, answer: "$1$" };
      },
    },
    {
      prompt: "What is the HCF of 14 and 21?",
      changed: "Both in the 7 times table.",
      answer: "$7$",
      vary: (r) => {
        const h = r.pick([5, 7, 11, 13]);
        const [a, b] = draw(r, range(2, 5), 2, (x, y) => x < y && hcfOf(x, y) === 1);
        return { prompt: `What is the HCF of ${h * a} and ${h * b}?`, answer: `$${h}$` };
      },
    },
    {
      prompt: "What is the HCF of 28 and 42?",
      changed: "Double each number.",
      answer: "$14$",
      vary: (r) => {
        const h = r.pick([12, 14, 15, 18, 21]);
        const [a, b] = draw(r, range(2, 5), 2, (x, y) => x < y && hcfOf(x, y) === 1);
        return { prompt: `What is the HCF of ${h * a} and ${h * b}?`, answer: `$${h}$` };
      },
    },
  ],
  unknown: [
    {
      prompt: "The HCF of 12 and a number is 4. What could the number be?",
      answer: "Such as 8, 16 or 20",
      vary: (r) => {
        const h = r.int(2, 9);
        const a = r.pick([2, 3, 5]);
        const others = range(1, 12)
          .filter((x) => hcfOf(x, a) === 1)
          .slice(0, 4)
          .map((x) => x * h);
        return {
          prompt: `The HCF of ${h * a} and a number is ${h}. What could the number be?`,
          answer: `Such as ${list(others.slice(1, 4))}`,
        };
      },
    },
    {
      prompt: "Two numbers under 20 have an HCF of 5. Give a pair.",
      answer: "Such as 10 and 15",
      vary: (r) => {
        const h = r.int(2, 12);
        return {
          prompt: `Two numbers under ${4 * h} have an HCF of ${h}. Give a pair.`,
          answer: `Such as ${2 * h} and ${3 * h}`,
        };
      },
    },
    {
      prompt: "The HCF of 18 and a number is 9. What could the number be?",
      answer: "Such as 9, 27 or 45",
      vary: (r) => {
        const h = r.int(3, 15);
        return {
          prompt: `The HCF of ${2 * h} and a number is ${h}. What could the number be?`,
          answer: `Such as ${h}, ${3 * h} or ${5 * h}`,
        };
      },
    },
    { prompt: "Write two numbers with an HCF of 1.", answer: "Such as 8 and 9" },
  ],
  contexts: [
    {
      problem:
        "A garden 12 m by 18 m is split into the largest equal squares with whole-metre sides. How wide is each square?",
      steps: [
        {
          step: "List the factors of each",
          result: "12: 1, 2, 3, 4, 6, 12; 18: 1, 2, 3, 6, 9, 18",
        },
        { step: "Ring those in both", result: "1, 2, 3, 6" },
        { step: "The biggest is the HCF", result: "$6$" },
      ],
      answer: "6 m squares: 6 of them.",
    },
    {
      problem:
        "24 red and 40 blue counters go into identical groups, with none left. What is the most groups?",
      steps: [
        {
          step: "List the factors of each",
          result: "24: 1, 2, 3, 4, 6, 8, 12, 24; 40: 1, 2, 4, 5, 8, 10, 20, 40",
        },
        { step: "Ring those in both", result: "1, 2, 4, 8" },
        { step: "The biggest is the HCF", result: "$8$" },
      ],
      answer: "8 groups, each with 3 red and 5 blue.",
    },
  ],
  exit: [
    { prompt: "What is the HCF of 14 and 35?", answer: "$7$" },
    { prompt: "The HCF of 10 and a number is 5. Give the number.", answer: "Such as 15 or 25" },
    {
      prompt:
        "20 apples and 28 oranges go into identical bags, with none left. What is the most bags?",
      answer: "4",
    },
  ],
};

const lcm: TeachPlan = {
  lesson: "y7-factors/lcm",
  preflight: [
    {
      prompt: "What is the 4th multiple of 6?",
      answer: "$24$",
      reteach: "Count in 6s: 6, 12, 18, 24. The 4th one is 24.",
    },
    {
      prompt: "What is the 3rd multiple of 8?",
      answer: "$24$",
      reteach: "Count in 8s: 8, 16, 24.",
    },
    {
      prompt: "Is 36 a multiple of 9?",
      answer: "Yes",
      reteach: "Count in 9s: 9, 18, 27, 36. So $4 \\times 9 = 36$.",
    },
  ],
  problem: {
    title: "Buses and trams",
    context:
      "A bus leaves the station every 6 minutes and a tram every 8 minutes. Both leave at 9:00.",
    find: "When they next leave together.",
    steps: [
      { step: "List the multiples of the bigger number", result: "8, 16, 24, 32, …" },
      { step: "Find the first one the other number divides", result: "6 divides 24" },
      { step: "That's the LCM", result: "$24$" },
    ],
    answer: "24 minutes later: at 9:24.",
  },
  nonExample: {
    text: "18 sweets and 30 stickers in identical bags: what is the most bags?",
    why: "That is sharing into equal groups: it needs the HCF, not the LCM.",
  },
  hinge: {
    prompt: "What is the LCM of 6 and 9?",
    options: [
      { text: "$54$", means: "Multiplied: a common multiple, but not the lowest." },
      { text: "$3$", means: "Found the HCF." },
      { text: "$18$", correct: true, means: "Multiples of 9: 9, 18. 6 divides 18." },
      { text: "$15$", means: "Added them." },
    ],
  },
  faded: [
    {
      problem: "Find the LCM of 4 and 6.",
      steps: [
        { step: "List the multiples of the bigger number", result: "6, 12, …" },
        { step: "The first one the other divides", result: "$12$" },
      ],
      answer: "$12$",
    },
    {
      problem: "Find the LCM of 5 and 8.",
      steps: [
        { step: "List the multiples of the bigger number", result: "8, 16, 24, 32, 40" },
        { step: "The first one the other divides", result: "$40$" },
      ],
      answer: "$40$",
    },
    {
      problem: "Find the LCM of 6 and 10.",
      steps: [
        { step: "List the multiples of the bigger number", result: "10, 20, 30" },
        { step: "The first one the other divides", result: "$30$" },
      ],
      answer: "$30$",
    },
  ],
  youDo: {
    problem: "Find the LCM of 8 and 12.",
    steps: [
      { step: "List the multiples of the bigger number", result: "12, 24, …" },
      { step: "The first one the other divides", result: "$24$" },
    ],
    answer: "$24$",
  },
  change: [
    {
      prompt: "What is the LCM of 4 and 6?",
      answer: "$12$",
      vary: (r) => {
        const h = r.int(2, 4);
        const [a, b] = draw(r, range(2, 5), 2, (x, y) => x < y && hcfOf(x, y) === 1);
        return { prompt: `What is the LCM of ${h * a} and ${h * b}?`, answer: `$${h * a * b}$` };
      },
    },
    {
      prompt: "What is the LCM of 6 and 10?",
      changed: "Multiplying gives 60: is that the lowest?",
      answer: "$30$",
      vary: (r) => {
        const h = r.int(2, 5);
        const [a, b] = draw(r, range(2, 7), 2, (x, y) => x < y && hcfOf(x, y) === 1);
        return { prompt: `What is the LCM of ${h * a} and ${h * b}?`, answer: `$${h * a * b}$` };
      },
    },
    {
      prompt: "What is the LCM of 3 and 5?",
      changed: "Two primes.",
      answer: "$15$",
      vary: (r) => {
        const [a, b] = draw(r, range(2, 12), 2, (x, y) => x < y && hcfOf(x, y) === 1);
        return { prompt: `What is the LCM of ${a} and ${b}?`, answer: `$${a * b}$` };
      },
    },
    {
      prompt: "What is the LCM of 4 and 8?",
      changed: "One divides the other.",
      answer: "$8$",
      vary: (r) => {
        const [a, k] = [r.int(2, 12), r.int(2, 4)];
        return { prompt: `What is the LCM of ${a} and ${a * k}?`, answer: `$${a * k}$` };
      },
    },
    {
      prompt: "What is the LCM of 4, 6 and 8?",
      changed: "Three numbers.",
      answer: "$24$",
      vary: (r) => {
        const [a, b, c] = draw(r, range(2, 12), 3, (x, y, z) => x < y && y < z);
        const l = lcmOf(lcmOf(a, b), c);
        if (l > 120 || l === a * b * c) reject();
        return { prompt: `What is the LCM of ${a}, ${b} and ${c}?`, answer: `$${l}$` };
      },
    },
  ],
  unknown: [
    {
      prompt: "The LCM of 3 and a number is 12. What could the number be?",
      answer: "4 or 12",
      vary: (r) => {
        const a = r.int(2, 9);
        const l = a * r.int(2, 5);
        const can = factors(l).filter((n) => lcmOf(a, n) === l);
        if (can.length < 2) reject();
        return {
          prompt: `The LCM of ${a} and a number is ${l}. What could the number be?`,
          answer: list(can),
        };
      },
    },
    {
      prompt: "Give two numbers with an LCM of 20.",
      answer: "Such as 4 and 5",
      vary: (r) => {
        const [a, b] = draw(r, range(2, 9), 2, (x, y) => x < y && hcfOf(x, y) === 1);
        return {
          prompt: `Give two numbers with an LCM of ${a * b}.`,
          answer: `Such as ${a} and ${b}`,
        };
      },
    },
    {
      prompt: "The LCM of 6 and a number is 30. What could the number be?",
      answer: "5, 10, 15 or 30",
      vary: (r) => {
        const a = r.pick([4, 6, 8, 9, 10, 12]);
        const l = a * r.pick([2, 3, 5, 7]);
        const can = factors(l).filter((n) => lcmOf(a, n) === l);
        if (can.length < 2) reject();
        return {
          prompt: `The LCM of ${a} and a number is ${l}. What could the number be?`,
          answer: list(can),
        };
      },
    },
    {
      prompt: "Is 36 a common multiple of 4 and 6? Is it the lowest?",
      answer: "Yes; no, the lowest is 12",
      vary: (r) => {
        const [a, b] = draw(r, range(2, 10), 2, (x, y) => x < y && hcfOf(x, y) > 1 && y % x !== 0);
        const l = lcmOf(a, b);
        const m = l * r.int(2, 4);
        return {
          prompt: `Is ${m} a common multiple of ${a} and ${b}? Is it the lowest?`,
          answer: `Yes; no, the lowest is ${l}`,
        };
      },
    },
  ],
  contexts: [
    {
      problem:
        "Hot dogs come in packs of 8 and buns in packs of 6. What is the fewest of each, with none left over?",
      steps: [
        { step: "List the multiples of the bigger number", result: "8, 16, 24" },
        { step: "The first one the other divides", result: "$24$" },
      ],
      answer: "24 of each: 3 packs of hot dogs and 4 packs of buns.",
    },
    {
      problem:
        "Two lighthouses flash every 10 s and every 15 s. They flash together at midnight. When next?",
      steps: [
        { step: "List the multiples of the bigger number", result: "15, 30" },
        { step: "The first one the other divides", result: "$30$" },
      ],
      answer: "30 seconds after midnight.",
    },
  ],
  exit: [
    { prompt: "What is the LCM of 4 and 10?", answer: "$20$" },
    { prompt: "The LCM of 5 and a number is 15. What could the number be?", answer: "3 or 15" },
    {
      prompt:
        "Lights flash every 4 s and every 6 s. They flash together. When are they together again?",
      answer: "After 12 s",
    },
  ],
};

export const y7FactorsPlans: TeachPlan[] = [primes, primeFactors, hcf, lcm];
