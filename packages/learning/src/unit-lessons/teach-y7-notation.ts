// Teacher plans for Year 7, Algebra notation: products, powers, fractions and brackets, and the
// words of algebra. See teach-plan.ts for the stages.
import type { TeachPlan } from "./teach-plan.ts";

const products: TeachPlan = {
  lesson: "y7-notation/products",
  preflight: [
    {
      prompt: "One pen costs 30p. How much do 4 pens cost?",
      answer: "120p",
      reteach: "Four lots of 30: $4 \\times 30 = 120$. The number of pens times the price.",
    },
    { prompt: "What is $3 \\times 5$?", answer: "$15$", reteach: "Three lots of 5: 5, 10, 15." },
    {
      prompt: "What is $2 \\times 3 \\times 4$?",
      answer: "$24$",
      reteach: "Two at a time: $2 \\times 3 = 6$, then $6 \\times 4 = 24$.",
    },
  ],
  problem: {
    title: "Pens and pencils",
    context:
      "Pens cost p pence each and pencils cost q pence each. Amir buys 4 pens and 3 pencils.",
    find: "How to write the cost of the pens, and of the pencils, the short way.",
    steps: [
      { step: "Write it with × signs", result: "$4 \\times p$ and $3 \\times q$" },
      { step: "Leave out every × sign", result: "$4p$ and $3q$" },
      { step: "The number first, then the letter", result: "$4p$, not $p4$" },
    ],
    answer: "$4p$ pence for the pens and $3q$ pence for the pencils.",
  },
  nonExample: {
    text: "$4 + p$",
    why: "That is adding, not timesing: it stays $4 + p$. Only × signs are left out.",
  },
  hinge: {
    prompt: "Write $3 \\times a \\times 2 \\times b$ the short way.",
    options: [
      { text: "$3a2b$", means: "Left out the signs but did not times the numbers." },
      {
        text: "$6ab$",
        correct: true,
        means: "Times the numbers first, then the letters in order.",
      },
      { text: "$5ab$", means: "Added the numbers instead of timesing." },
      { text: "$ab6$", means: "Wrote the number last: it goes first." },
    ],
  },
  faded: [
    {
      problem: "Write $5 \\times y$ the short way.",
      steps: [
        { step: "Leave out the × sign", result: "$5y$" },
        { step: "Number first, then the letter", result: "$5y$" },
      ],
      answer: "$5y$",
    },
    {
      problem: "Write $b \\times 4 \\times a$ the short way.",
      steps: [
        { step: "Times the numbers, and write them first", result: "$4$" },
        { step: "Then the letters, in order", result: "$4ab$" },
      ],
      answer: "$4ab$",
    },
    {
      problem: "Write $2 \\times x \\times 7 \\times y$ the short way.",
      steps: [
        { step: "Times the numbers, and write them first", result: "$14$" },
        { step: "Then the letters, in order", result: "$14xy$" },
      ],
      answer: "$14xy$",
    },
  ],
  youDo: {
    problem: "Write $3 \\times m \\times n$ and $6 \\times c \\times 2$ the short way.",
    steps: [
      { step: "Leave out the × signs", result: "$3 \\times m \\times n = 3mn$" },
      { step: "Times the numbers, then the letter", result: "$6 \\times c \\times 2 = 12c$" },
    ],
    answer: "$3mn$ and $12c$",
  },
  change: [
    { prompt: "Write $3 \\times a$ the short way.", answer: "$3a$" },
    {
      prompt: "Write $a \\times 3$ the short way.",
      changed: "The number comes second.",
      answer: "$3a$",
    },
    {
      prompt: "Write $3 \\times a \\times b$ the short way.",
      changed: "A second letter.",
      answer: "$3ab$",
    },
    {
      prompt: "Write $3 \\times a \\times 4$ the short way.",
      changed: "A second number.",
      answer: "$12a$",
    },
    { prompt: "Write $1 \\times a$ the short way.", changed: "The number is 1.", answer: "$a$" },
  ],
  unknown: [
    { prompt: "Write $5xy$ with × signs.", answer: "$5 \\times x \\times y$" },
    { prompt: "$\\square \\times a \\times 3 = 12a$. What is in the box?", answer: "$4$" },
    { prompt: "$2 \\times \\square \\times 5 = 10t$. What is in the box?", answer: "$t$" },
    { prompt: "If $a = 2$, what is $5a$?", answer: "$10$" },
  ],
  contexts: [
    {
      problem: "A cinema ticket costs t pounds. Write the cost of 6 tickets.",
      steps: [
        { step: "Write it with a × sign", result: "$6 \\times t$" },
        { step: "Leave out the × sign", result: "$6t$" },
      ],
      answer: "$6t$ pounds",
    },
    {
      problem:
        "A box holds b biscuits. A crate holds 4 boxes, and a van holds 5 crates. How many biscuits in a van?",
      steps: [
        { step: "Write it with × signs", result: "$5 \\times 4 \\times b$" },
        { step: "Times the numbers, then the letter", result: "$20b$" },
      ],
      answer: "$20b$ biscuits",
    },
  ],
  exit: [
    { prompt: "Write $4 \\times x \\times y$ the short way.", answer: "$4xy$" },
    { prompt: "$\\square \\times m \\times 2 = 14m$. What is in the box?", answer: "$7$" },
    { prompt: "Apples cost a pence each. Write the cost of 8 apples.", answer: "$8a$ pence" },
  ],
};

const powers: TeachPlan = {
  lesson: "y7-notation/powers",
  preflight: [
    {
      prompt: "What is $5 \\times 5$?",
      answer: "$25$",
      reteach: "Five lots of 5: 5, 10, 15, 20, 25.",
    },
    {
      prompt: "What is $4^2$?",
      answer: "$16$",
      reteach: "Squared means times itself: $4 \\times 4 = 16$, not $4 \\times 2$.",
    },
    {
      prompt: "What is $3^3$?",
      answer: "$27$",
      reteach: "Three 3s multiplied: $3 \\times 3 = 9$, then $9 \\times 3 = 27$.",
    },
  ],
  problem: {
    title: "A square garden",
    context: "A square garden has sides of s metres. Its area is $s \\times s$.",
    find: "How to write the area the short way, and the area when $s = 7$.",
    steps: [
      { step: "Count how many of each letter are multiplied", result: "two s's" },
      { step: "Write the count as a power", result: "$s^2$" },
      { step: "Put in $s = 7$", result: "$7^2 = 49$" },
    ],
    answer: "$s^2$ square metres: 49 m² when $s = 7$.",
  },
  nonExample: {
    text: "$s + s$",
    why: "That is adding, not multiplying: $s + s = 2s$. Powers are for letters multiplied together.",
  },
  hinge: {
    prompt: "Write $x \\times x \\times x$ the short way.",
    options: [
      { text: "$3x$", means: "Wrote $x + x + x$: added instead of multiplied." },
      { text: "$x^3$", correct: true, means: "Three x's multiplied." },
      { text: "$xxx$", means: "Left out the signs but did not use a power." },
      { text: "$x^2$", means: "Counted one x too few." },
    ],
  },
  faded: [
    {
      problem: "Write $y \\times y$ with a power.",
      steps: [
        { step: "Count the y's", result: "two" },
        { step: "Write the count as a power", result: "$y^2$" },
      ],
      answer: "$y^2$",
    },
    {
      problem: "Write $a \\times a \\times a \\times b$ with powers.",
      steps: [
        { step: "Count each letter", result: "three a's, one b" },
        { step: "Write the counts as powers", result: "$a^3b$" },
      ],
      answer: "$a^3b$",
    },
    {
      problem: "Write $5 \\times x \\times x \\times y \\times y$ with powers.",
      steps: [
        { step: "Count each letter", result: "two x's, two y's" },
        { step: "The number stays in front", result: "$5x^2y^2$" },
      ],
      answer: "$5x^2y^2$",
    },
  ],
  youDo: {
    problem: "Write $p \\times p \\times q$ and $4 \\times m \\times m$ with powers.",
    steps: [
      { step: "Two p's, one q", result: "$p^2q$" },
      { step: "The number stays in front", result: "$4m^2$" },
    ],
    answer: "$p^2q$ and $4m^2$",
  },
  change: [
    { prompt: "Write $a \\times a$ with a power.", answer: "$a^2$" },
    {
      prompt: "Write $a \\times a \\times a$ with a power.",
      changed: "One more a.",
      answer: "$a^3$",
    },
    {
      prompt: "Write $a + a + a$ the short way.",
      changed: "Adding, not multiplying.",
      answer: "$3a$",
    },
    {
      prompt: "Write $3 \\times a \\times a$ with a power.",
      changed: "A number in front.",
      answer: "$3a^2$",
    },
    {
      prompt: "Write $3a \\times 3a$ with a power.",
      changed: "Both parts are squared.",
      answer: "$9a^2$",
    },
  ],
  unknown: [
    { prompt: "Write $x^3$ without a power.", answer: "$x \\times x \\times x$" },
    { prompt: "If $n = 3$, what is $n^2$?", answer: "$9$" },
    { prompt: "If $n = 3$, what is $2n^2$?", answer: "$18$" },
    {
      prompt: "$a^{\\square} = a \\times a \\times a \\times a$. What is in the box?",
      answer: "$4$",
    },
  ],
  contexts: [
    {
      problem:
        "A cube has edges of e cm. Write its volume, $e \\times e \\times e$, the short way.",
      steps: [
        { step: "Count the e's", result: "three" },
        { step: "Write the count as a power", result: "$e^3$" },
      ],
      answer: "$e^3$ cm³",
    },
    {
      problem: "A square tile has sides of t cm. Write the area of 4 tiles.",
      steps: [
        { step: "One tile is $t \\times t$", result: "$t^2$" },
        { step: "The number stays in front", result: "$4t^2$" },
      ],
      answer: "$4t^2$ cm²",
    },
  ],
  exit: [
    { prompt: "Write $b \\times b \\times b$ with a power.", answer: "$b^3$" },
    { prompt: "If $k = 5$, what is $k^2$?", answer: "$25$" },
    { prompt: "A square has sides of x m. Write its area.", answer: "$x^2$ m²" },
  ],
};

const fractionsBrackets: TeachPlan = {
  lesson: "y7-notation/fractions-brackets",
  preflight: [
    {
      prompt: "What is $20 \\div 4$?",
      answer: "$5$",
      reteach: "How many 4s make 20? $5 \\times 4 = 20$.",
    },
    {
      prompt: "What is $3 \\times (2 + 5)$?",
      answer: "$21$",
      reteach: "Brackets first: $2 + 5 = 7$, then $3 \\times 7$.",
    },
    {
      prompt: "What is $(6 + 4) \\div 2$?",
      answer: "$5$",
      reteach: "Brackets first: 10, then halve it.",
    },
  ],
  problem: {
    title: "Sharing the bill",
    context:
      "A bill of b pounds is shared by 4 friends. Another time, each of 3 friends pays n pounds plus a £2 tip.",
    find: "Each friend's share in the first case, and the total in the second, the short way.",
    steps: [
      { step: "Dividing: write it as a fraction", result: "$\\frac{b}{4}$" },
      { step: "Something done first? Put it in brackets", result: "$(n + 2)$" },
      { step: "Leave out the × before a bracket", result: "$3(n + 2)$" },
    ],
    answer: "$\\frac{b}{4}$ pounds each; $3(n + 2)$ pounds in all.",
  },
  nonExample: {
    text: "'Times n by 3, then add 2'",
    why: "The timesing comes first anyway, so no brackets are needed: $3n + 2$.",
  },
  hinge: {
    prompt: "Which means 'add 5 to x, then times by 4'?",
    options: [
      { text: "$4x + 5$", means: "Timesed first: the adding must come first." },
      {
        text: "$4(x + 5)$",
        correct: true,
        means: "The adding comes first, so it goes in brackets.",
      },
      { text: "$x + 5 \\times 4$", means: "No brackets: the × would be done first." },
      { text: "$\\frac{x + 5}{4}$", means: "Divided instead of timesing." },
    ],
  },
  faded: [
    {
      problem: "Write 'halve y'.",
      steps: [
        { step: "Dividing: write it as a fraction", result: "$y \\div 2$" },
        { step: "As a fraction", result: "$\\frac{y}{2}$" },
      ],
      answer: "$\\frac{y}{2}$",
    },
    {
      problem: "Write 'take 1 from m, then times by 6'.",
      steps: [
        { step: "Something done first? Brackets", result: "$(m - 1)$" },
        { step: "Leave out the × before the bracket", result: "$6(m - 1)$" },
      ],
      answer: "$6(m - 1)$",
    },
    {
      problem: "Write 'add 3 to k, then divide by 5'.",
      steps: [
        { step: "The adding comes first", result: "$k + 3$" },
        { step: "Dividing: write it as a fraction", result: "$\\frac{k + 3}{5}$" },
      ],
      answer: "$\\frac{k + 3}{5}$",
    },
  ],
  youDo: {
    problem: "Write 'add 4 to p, then times by 3', and 'divide q by 10'.",
    steps: [
      { step: "The adding comes first: brackets", result: "$3(p + 4)$" },
      { step: "Dividing: a fraction", result: "$\\frac{q}{10}$" },
    ],
    answer: "$3(p + 4)$ and $\\frac{q}{10}$",
  },
  change: [
    { prompt: "Write 'times x by 2, then add 3'.", answer: "$2x + 3$" },
    {
      prompt: "Write 'add 3 to x, then times by 2'.",
      changed: "The order swaps.",
      answer: "$2(x + 3)$",
    },
    {
      prompt: "Write 'add 3 to x, then divide by 2'.",
      changed: "Divide, not times.",
      answer: "$\\frac{x + 3}{2}$",
    },
    {
      prompt: "Write 'divide x by 2, then add 3'.",
      changed: "The order swaps again.",
      answer: "$\\frac{x}{2} + 3$",
    },
    {
      prompt: "Write 'take 3 from x, then times by 2'.",
      changed: "Take away, not add.",
      answer: "$2(x - 3)$",
    },
  ],
  unknown: [
    { prompt: "Say $5(y - 2)$ in words.", answer: "Take 2 from y, then times by 5" },
    { prompt: "Say $\\frac{n}{3} + 1$ in words.", answer: "Divide n by 3, then add 1" },
    { prompt: "If $x = 4$, what is $2(x + 3)$?", answer: "$14$" },
    { prompt: "If $x = 4$, what is $\\frac{x + 8}{3}$?", answer: "$4$" },
  ],
  contexts: [
    {
      problem: "A pizza of p slices is shared between 3 people. Write each person's share.",
      steps: [{ step: "Dividing: write it as a fraction", result: "$\\frac{p}{3}$" }],
      answer: "$\\frac{p}{3}$ slices",
    },
    {
      problem: "Each of 5 bags holds c sweets plus 2 lollies. Write the total number of items.",
      steps: [
        { step: "One bag: done first, so brackets", result: "$(c + 2)$" },
        { step: "Leave out the × before the bracket", result: "$5(c + 2)$" },
      ],
      answer: "$5(c + 2)$ items",
    },
  ],
  exit: [
    { prompt: "Write 'add 2 to n, then times by 7'.", answer: "$7(n + 2)$" },
    { prompt: "If $y = 6$, what is $\\frac{y + 4}{2}$?", answer: "$5$" },
    {
      prompt: "£d is shared equally by 6 people. Write each share.",
      answer: "$\\frac{d}{6}$ pounds",
    },
  ],
};

const words: TeachPlan = {
  lesson: "y7-notation/words",
  preflight: [
    {
      prompt: "If $x = 3$, what is $3x + 2$?",
      answer: "$11$",
      reteach: "$3x$ means $3 \\times 3 = 9$, then add 2.",
    },
    {
      prompt: "Which sign means 'is greater than'?",
      answer: "$>$",
      reteach: "The open end faces the bigger number: $5 > 2$.",
    },
    {
      prompt: "Is $3 + 4 = 7$ true?",
      answer: "Yes",
      reteach: "Work out each side: $3 + 4$ is 7, and 7 is 7. Both sides match.",
    },
  ],
  problem: {
    title: "Phone plans",
    context:
      "A phone plan costs £10 plus £2 for each GB. Ana writes $10 + 2g$. Ben writes $10 + 2g = 16$. Cal writes $10 + 2g \\le 20$.",
    find: "What each person has written: an expression, an equation or an inequality.",
    steps: [
      { step: "No sign? It's an expression", result: "Ana: $10 + 2g$" },
      { step: "An = sign? It's an equation", result: "Ben: $10 + 2g = 16$" },
      { step: "$<$, $>$, $\\le$ or $\\ge$? An inequality", result: "Cal: $10 + 2g \\le 20$" },
    ],
    answer: "Ana an expression, Ben an equation, Cal an inequality.",
  },
  nonExample: {
    text: "$3 + 4 = 7$",
    why: "It has an = sign but no letter to find: it is a fact about numbers, not an equation to solve.",
  },
  hinge: {
    prompt: "Which is an equation?",
    options: [
      { text: "$4y - 1$", means: "No sign comparing two sides: an expression." },
      { text: "$4y - 1 = 7$", correct: true, means: "It has an = sign." },
      { text: "$4y - 1 \\le 7$", means: "That sign makes it an inequality." },
      { text: "$4y$", means: "A single term: an expression." },
    ],
  },
  faded: [
    {
      problem: "Name $2x + 5$.",
      steps: [
        { step: "Look for a sign comparing two sides", result: "none" },
        { step: "No sign? It's an expression", result: "an expression" },
      ],
      answer: "An expression",
    },
    {
      problem: "Name $3a > 12$.",
      steps: [
        { step: "Look for a sign comparing two sides", result: "$>$" },
        { step: "An inequality sign", result: "an inequality" },
      ],
      answer: "An inequality",
    },
    {
      problem: "How many terms are in $5p - 2q + 7$?",
      steps: [
        { step: "Terms are split by + and −", result: "$5p$, $-2q$, $+7$" },
        { step: "Count them", result: "3 terms" },
      ],
      answer: "3 terms",
    },
  ],
  youDo: {
    problem: "Name each one: $6m + 2$, $6m + 2 = 14$, $6m + 2 > 14$.",
    steps: [
      { step: "No sign", result: "$6m + 2$: an expression" },
      { step: "An = sign", result: "$6m + 2 = 14$: an equation" },
      { step: "A $>$ sign", result: "$6m + 2 > 14$: an inequality" },
    ],
    answer: "Expression, equation, inequality",
  },
  change: [
    { prompt: "Name $x + 4$.", answer: "An expression" },
    { prompt: "Name $x + 4 = 9$.", changed: "An = sign now.", answer: "An equation" },
    { prompt: "Name $x + 4 < 9$.", changed: "A < sign now.", answer: "An inequality" },
    { prompt: "How many terms in $x + 4$?", changed: "Count the terms.", answer: "2" },
    { prompt: "How many terms in $3x^2 - x + 4$?", changed: "More terms.", answer: "3" },
  ],
  unknown: [
    { prompt: "Make $2y + 1$ into an equation.", answer: "Such as $2y + 1 = 9$" },
    { prompt: "Make $2y + 1$ into an inequality.", answer: "Such as $2y + 1 > 9$" },
    { prompt: "Write an expression with 3 terms.", answer: "Such as $a + 2b - 5$" },
    { prompt: "Which term in $7 - 3k + k^2$ has a minus sign?", answer: "$-3k$" },
  ],
  contexts: [
    {
      problem:
        "A lift holds at most 600 kg. Eight people of mass m kg each get in. Write this as an inequality.",
      steps: [
        { step: "The total mass is an expression", result: "$8m$" },
        { step: "At most is $\\le$: an inequality", result: "$8m \\le 600$" },
      ],
      answer: "$8m \\le 600$",
    },
    {
      problem: "Tickets cost £t each. 5 tickets cost £45. Write this as an equation.",
      steps: [
        { step: "The cost is an expression", result: "$5t$" },
        { step: "It equals 45: an equation", result: "$5t = 45$" },
      ],
      answer: "$5t = 45$",
    },
  ],
  exit: [
    { prompt: "Name $3n - 2 \\ge 10$.", answer: "An inequality" },
    { prompt: "Make $4k$ into an equation.", answer: "Such as $4k = 20$" },
    {
      prompt: "A bag holds b marbles. 3 bags hold 36 marbles. Write an equation.",
      answer: "$3b = 36$",
    },
  ],
};

export const y7NotationPlans: TeachPlan[] = [products, powers, fractionsBrackets, words];
