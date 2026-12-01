// Teacher plans for GCSE Foundation, Proportion: direct and inverse proportion, their graphs and
// equations, and reading proportion statements. Each opens with the pupil lesson's real-world
// problem.
import type { TeachPlan } from "./teach-plan.ts";

const direct: TeachPlan = {
  lesson: "gf-proportion/direct",
  preflight: [
    { prompt: "$4.20 \\div 6$", answer: "0.7", reteach: "$42 \\div 6 = 7$, then ÷ 10." },
    {
      prompt: "$0.7 \\times 10$",
      answer: "7",
      reteach: "Times 10 moves each digit one place left.",
    },
    { prompt: "$30 \\times 5$", answer: "150", reteach: "$3 \\times 5 = 15$, then add the zero." },
  ],
  problem: {
    title: "Pens",
    context: "6 pens cost £4.20.",
    find: "What 10 pens cost.",
    steps: [
      { step: "Divide to find one", result: "$4.20 \\div 6 = £0.70$" },
      { step: "Multiply up", result: "$0.70 \\times 10 = £7$" },
      { step: "Check: more pens, more cost", result: "✓" },
    ],
    answer: "£7",
  },
  nonExample: {
    text: "6 painters take 4 hours; how long for 10?",
    why: "More painters, less time: inverse, not direct.",
  },
  hinge: {
    prompt: "3 workers lay 90 bricks an hour. 5 workers lay…",
    options: [
      { text: "35", means: "Added 5 to one worker's 30." },
      { text: "150", correct: true, means: "$30 \\times 5$." },
      { text: "92", means: "Added 2 more." },
    ],
  },
  faded: [
    {
      problem: "4 cost £10. 6 cost?",
      steps: [
        { step: "One", result: "£2.50" },
        { step: "× 6", result: "£15" },
      ],
      answer: "£15",
    },
    {
      problem: "200 g for 5 people. For 8?",
      steps: [
        { step: "One", result: "40 g" },
        { step: "× 8", result: "320 g" },
      ],
      answer: "320 g",
    },
    {
      problem: "Better value: 3 for £2.40 or 5 for £3.75?",
      steps: [
        { step: "Each, first", result: "80p" },
        { step: "Each, second", result: "75p" },
        { step: "Cheaper each", result: "5 for £3.75" },
      ],
      answer: "5 for £3.75",
    },
  ],
  youDo: {
    problem: "A car uses 18 litres for 240 km. How much for 400 km?",
    steps: [
      { step: "Divide to find one", result: "per km: 0.075 litres" },
      { step: "Multiply up", result: "$0.075 \\times 400 = 30$" },
      { step: "Check: further, more fuel", result: "✓" },
    ],
    answer: "30 litres",
  },
  change: [
    { prompt: "3 workers, 90 bricks. 5 workers?", answer: "150" },
    { prompt: "6 workers?", changed: "Double.", answer: "180" },
    { prompt: "1 worker?", changed: "One.", answer: "30" },
    { prompt: "3 workers, 75 bricks. 5 workers?", changed: "75.", answer: "125" },
    { prompt: "3 workers, 90 bricks. 2 hours?", changed: "Time.", answer: "180" },
  ],
  unknown: [
    { prompt: "5 tickets cost £□; 8 cost £40. Find □.", answer: "25" },
    { prompt: "A recipe for 4 uses 300 g. For 6?", answer: "450 g" },
    { prompt: "Better value: 500 g for £2 or 750 g for £2.85?", answer: "750 g for £2.85" },
    { prompt: "Direct: double one, the other…", answer: "Doubles" },
  ],
  contexts: [
    {
      problem: "Exchange: £50 = €58. How many euros for £75?",
      steps: [
        { step: "£1", result: "€1.16" },
        { step: "× 75", result: "€87" },
      ],
      answer: "€87",
    },
    {
      problem: "A printer prints 12 pages in 30 s. How long for 50 pages?",
      steps: [
        { step: "One page", result: "2.5 s" },
        { step: "× 50", result: "125 s" },
      ],
      answer: "125 s",
    },
  ],
  exit: [
    { prompt: "4 cost £10. 6 cost?", answer: "£15" },
    { prompt: "200 g for 5 people. For 8?", answer: "320 g" },
    { prompt: "7 notebooks cost £10.50. Cost of 4?", answer: "£6" },
  ],
};

const inverse: TeachPlan = {
  lesson: "gf-proportion/inverse",
  preflight: [
    { prompt: "$4 \\times 6$", answer: "24", reteach: "Four sixes: 6, 12, 18, 24." },
    { prompt: "$24 \\div 3$", answer: "8", reteach: "How many 3s make 24? Eight." },
    {
      prompt: "More workers on a job: more time or less?",
      answer: "Less",
      reteach: "Sharing the work makes it quicker.",
    },
  ],
  problem: {
    title: "Painting a fence",
    context: "4 painters take 6 hours to paint a fence.",
    find: "How long 3 painters would take.",
    steps: [
      { step: "Multiply: the total work", result: "$4 \\times 6 = 24$ painter-hours" },
      { step: "Divide by the new amount", result: "$24 \\div 3 = 8$" },
      { step: "Check: fewer painters, more time", result: "✓" },
    ],
    answer: "8 hours",
  },
  nonExample: {
    text: "4 pens cost £6; what do 3 cost?",
    why: "Fewer pens, less cost: direct, not inverse.",
  },
  hinge: {
    prompt: "6 taps fill a tank in 10 minutes. 4 taps take…",
    options: [
      { text: "6.7 minutes", means: "Fewer taps can't be quicker." },
      { text: "15 minutes", correct: true, means: "$60 \\div 4$." },
      { text: "12 minutes", means: "Added 2 minutes." },
    ],
  },
  faded: [
    {
      problem: "3 workers, 8 days. 6 workers?",
      steps: [
        { step: "Total", result: "24 worker-days" },
        { step: "÷ 6", result: "4 days" },
      ],
      answer: "4 days",
    },
    {
      problem: "At 30 mph, 4 h. At 40 mph?",
      steps: [
        { step: "Distance", result: "120 miles" },
        { step: "÷ 40", result: "3 h" },
      ],
      answer: "3 h",
    },
    {
      problem: "Food lasts 12 dogs for 5 days. How long for 10 dogs?",
      steps: [
        { step: "Total", result: "60 dog-days" },
        { step: "÷ 10", result: "6" },
        { step: "Check", result: "fewer dogs, longer ✓" },
      ],
      answer: "6 days",
    },
  ],
  youDo: {
    problem: "5 pumps empty a pool in 12 hours. How long with 6 pumps?",
    steps: [
      { step: "Multiply: the total work", result: "60 pump-hours" },
      { step: "Divide by the new amount", result: "$60 \\div 6 = 10$" },
      { step: "Check: more pumps, less time", result: "✓" },
    ],
    answer: "10 hours",
  },
  change: [
    { prompt: "6 taps, 10 min. 4 taps?", answer: "15 min" },
    { prompt: "12 taps?", changed: "Double.", answer: "5 min" },
    { prompt: "5 taps?", changed: "5.", answer: "12 min" },
    { prompt: "6 taps, 20 min. 4 taps?", changed: "Slower tank.", answer: "30 min" },
    { prompt: "6 taps, 10 min. 1 tap?", changed: "One.", answer: "60 min" },
  ],
  unknown: [
    { prompt: "Inverse proportion keeps…", answer: "The product the same" },
    { prompt: "□ people take 6 days; 4 people take 9 days. Find □.", answer: "6" },
    { prompt: "Halve the speed: the time…", answer: "Doubles" },
    { prompt: "Inverse: double one, the other…", answer: "Halves" },
  ],
  contexts: [
    {
      problem: "A prize is shared equally: £20 each between 6. How much each between 8?",
      steps: [
        { step: "Total", result: "£120" },
        { step: "÷ 8", result: "£15" },
      ],
      answer: "£15",
    },
    {
      problem: "8 people take 3 hours to pack boxes. How long for 12?",
      steps: [
        { step: "Total", result: "24 person-hours" },
        { step: "÷ 12", result: "2" },
      ],
      answer: "2 hours",
    },
  ],
  exit: [
    { prompt: "3 workers, 8 days. 6 workers?", answer: "4 days" },
    { prompt: "At 30 mph, 4 h. At 40 mph?", answer: "3 h" },
    { prompt: "2 diggers clear a site in 15 days. How long with 5?", answer: "6 days" },
  ],
};

const graphs: TeachPlan = {
  lesson: "gf-proportion/graphs",
  preflight: [
    {
      prompt: "Does $y = 2x$ go through (0, 0)?",
      answer: "Yes",
      reteach: "Put in $x = 0$: $y = 0$.",
    },
    { prompt: "$15 \\div 3$", answer: "5", reteach: "How many 3s make 15? Five." },
    {
      prompt: "$y = \\frac{12}{x}$ at $x = 4$?",
      answer: "3",
      reteach: "Swap x for 4: $12 \\div 4$.",
    },
  ],
  problem: {
    title: "The spring",
    context:
      "A spring's stretch is in direct proportion to the mass on it. 3 kg stretches it 15 cm.",
    find: "How far 7 kg stretches it.",
    steps: [
      { step: "Write $y = kx$", result: "$s = km$" },
      { step: "Put in the pair to find k", result: "$15 = 3k$, $k = 5$" },
      { step: "Use the equation", result: "$s = 5 \\times 7 = 35$" },
    ],
    answer: "35 cm",
  },
  nonExample: {
    text: "A taxi: $C = 2m + 3$.",
    why: "The + 3 means it isn't $y = kx$: not direct proportion.",
  },
  hinge: {
    prompt: "$y \\propto x$; $y = 8$ when $x = 2$. Then k is…",
    options: [
      { text: "16", means: "Multiplied instead of dividing." },
      { text: "4", correct: true, means: "$8 \\div 2$." },
      { text: "6", means: "Took away." },
    ],
  },
  faded: [
    {
      problem: "$y \\propto x$: $y = 10$ at $x = 2$. At $x = 6$?",
      steps: [
        { step: "k", result: "5" },
        { step: "y", result: "30" },
      ],
      answer: "30",
    },
    {
      problem: "$y = \\frac{k}{x}$: $y = 4$ at $x = 3$. At $x = 6$?",
      steps: [
        { step: "k", result: "12" },
        { step: "y", result: "2" },
      ],
      answer: "2",
    },
    {
      problem: "$y \\propto \\frac1x$: $y = 8$ at $x = 2$. At $x = 4$?",
      steps: [
        { step: "Write", result: "$y = \\frac{k}{x}$" },
        { step: "k", result: "16" },
        { step: "y", result: "4" },
      ],
      answer: "4",
    },
  ],
  youDo: {
    problem:
      "The cost of fuel is proportional to the litres. 40 litres cost £60. Cost of 25 litres?",
    steps: [
      { step: "Write $y = kx$", result: "$C = kl$" },
      { step: "Put in the pair to find k", result: "$60 = 40k$, $k = 1.5$" },
      { step: "Use the equation", result: "$1.5 \\times 25 = 37.5$" },
    ],
    answer: "£37.50",
  },
  change: [
    { prompt: "$y \\propto x$, $y = 8$ at $x = 2$. At $x = 5$?", answer: "20" },
    { prompt: "At $x = 10$?", changed: "Double.", answer: "40" },
    {
      prompt: "$y \\propto \\frac1x$, $y = 8$ at $x = 2$. At $x = 4$?",
      changed: "Inverse.",
      answer: "4",
    },
    { prompt: "At $x = 8$?", changed: "Double again.", answer: "2" },
    { prompt: "At $x = 1$?", changed: "Halved.", answer: "16" },
  ],
  unknown: [
    { prompt: "The graph of $y = kx$:", answer: "A straight line through 0" },
    { prompt: "The graph of $y = \\frac{k}{x}$:", answer: "A curve that never meets the axes" },
    { prompt: "$y = kx$ through (4, 10). Find k.", answer: "2.5" },
    { prompt: "$y = \\frac{k}{x}$ through (5, 6). Find k.", answer: "30" },
  ],
  contexts: [
    {
      problem: "Wages are proportional to hours. 8 hours pays £96. Pay for 30 hours?",
      steps: [
        { step: "k", result: "12" },
        { step: "× 30", result: "£360" },
      ],
      answer: "£360",
    },
    {
      problem: "Time is inversely proportional to speed. 2 h at 60 km/h. Time at 40 km/h?",
      steps: [
        { step: "k", result: "120" },
        { step: "÷ 40", result: "3 h" },
      ],
      answer: "3 hours",
    },
  ],
  exit: [
    { prompt: "$y \\propto x$: $y = 10$ at $x = 2$. At $x = 6$?", answer: "30" },
    { prompt: "$y = \\frac{k}{x}$: $y = 4$ at $x = 3$. At $x = 6$?", answer: "2" },
    {
      prompt: "Fabric costs are proportional to length: 3 m cost £12. Cost of 5 m?",
      answer: "£20",
    },
  ],
};

const interpret: TeachPlan = {
  lesson: "gf-proportion/interpret",
  preflight: [
    {
      prompt: "$\\propto$ means…",
      answer: "Is proportional to",
      reteach: "It links two amounts that change together by a rule.",
    },
    {
      prompt: "$\\frac{12}{2 \\times 3}$",
      answer: "2",
      reteach: "Bottom first: 6. Then $12 \\div 6$.",
    },
    { prompt: "Double 6, then halve it.", answer: "6", reteach: "Halving undoes doubling." },
  ],
  problem: {
    title: "The balloon",
    context: "The pressure of the gas in a balloon is inversely proportional to its volume.",
    find: "What happens to the pressure when the volume doubles.",
    steps: [
      { step: "The multiplier on V", result: "× 2" },
      { step: "Inverse: the opposite to P", result: "÷ 2" },
      { step: "So", result: "the pressure halves" },
    ],
    answer: "It halves",
  },
  nonExample: {
    text: "“y goes up by 3 each time x goes up by 1.”",
    why: "Adding, not multiplying: a linear rule, not proportion.",
  },
  hinge: {
    prompt: "$y \\propto x$; $y = 6$ when $x = 2$. x becomes 6. Then y is…",
    options: [
      { text: "2", means: "Treated it as inverse." },
      { text: "18", correct: true, means: "x × 3, so y × 3." },
      { text: "10", means: "Added 4." },
    ],
  },
  faded: [
    {
      problem: "$y \\propto x$, x × 4. What happens to y?",
      steps: [
        { step: "Direct", result: "same" },
        { step: "So", result: "× 4" },
      ],
      answer: "× 4",
    },
    {
      problem: "$y \\propto \\frac1x$, x × 3. What happens to y?",
      steps: [
        { step: "Inverse", result: "opposite" },
        { step: "So", result: "÷ 3" },
      ],
      answer: "÷ 3",
    },
    {
      problem: "Write “m is directly proportional to n” as an equation.",
      steps: [
        { step: "Direct", result: "$m \\propto n$" },
        { step: "With k", result: "$m = kn$" },
        { step: "So", result: "$m = kn$" },
      ],
      answer: "$m = kn$",
    },
  ],
  youDo: {
    problem:
      "The time to do a job is inversely proportional to the number of workers. Workers are tripled. Time?",
    steps: [
      { step: "The multiplier on workers", result: "× 3" },
      { step: "Inverse: the opposite", result: "÷ 3" },
      { step: "So", result: "a third of the time" },
    ],
    answer: "÷ 3",
  },
  change: [
    { prompt: "$y \\propto \\frac1x$, x × 2: y?", answer: "÷ 2" },
    { prompt: "x × 4?", changed: "4.", answer: "÷ 4" },
    { prompt: "x ÷ 3?", changed: "Divide.", answer: "× 3" },
    { prompt: "x halved?", changed: "Halved.", answer: "× 2" },
    { prompt: "$y \\propto x$, x halved?", changed: "Direct.", answer: "÷ 2" },
  ],
  unknown: [
    { prompt: "y is × 5 when x is × 5. Direct or inverse?", answer: "Direct" },
    { prompt: "y halves when x doubles. Direct or inverse?", answer: "Inverse" },
    { prompt: "“p is inversely proportional to q” as an equation?", answer: "$p = \\frac{k}{q}$" },
    { prompt: "$y \\propto x$: y = 0 when x = …", answer: "0" },
  ],
  contexts: [
    {
      problem: "Cost is proportional to weight. The weight is × 1.5. The cost?",
      steps: [
        { step: "Direct", result: "same" },
        { step: "So", result: "× 1.5" },
      ],
      answer: "× 1.5",
    },
    {
      problem:
        "Each share is inversely proportional to the number of people. People go from 4 to 8. Each share?",
      steps: [
        { step: "People", result: "× 2" },
        { step: "Inverse", result: "÷ 2" },
      ],
      answer: "Halves",
    },
  ],
  exit: [
    { prompt: "$y \\propto x$, x × 4: y?", answer: "× 4" },
    { prompt: "$y \\propto \\frac1x$, x × 3: y?", answer: "÷ 3" },
    { prompt: "Speed is doubled for the same journey. Time?", answer: "Halves" },
  ],
};

export const gfProportionPlans: TeachPlan[] = [direct, inverse, graphs, interpret];
