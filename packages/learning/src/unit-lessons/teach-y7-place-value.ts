// Teacher plans for Year 7, Place value and ordering: what a digit is worth, ordering negatives,
// ordering decimals, and the signs for comparing. See teach-plan.ts for the stages.
import type { TeachPlan } from "./teach-plan.ts";

const value: TeachPlan = {
  lesson: "y7-place-value/value",
  preflight: [
    {
      prompt: "What is the 3 worth in 345?",
      answer: "$300$",
      reteach: "Write H, T and O over 345. The 3 sits under H: 3 hundreds, which is 300.",
    },
    {
      prompt: "Work out $45 \\times 10$.",
      answer: "$450$",
      reteach: "Times 10 moves every digit one column left, and a 0 holds the ones.",
    },
    {
      prompt: "Write 7 hundredths as a decimal.",
      answer: "$0.07$",
      reteach: "After the point come tenths, then hundredths. No tenths and 7 hundredths: 0.07.",
    },
  ],
  problem: {
    title: "A house price",
    context: "A house is for sale at £1 250 000. Sam says the 2 is worth £2000.",
    picture: { kind: "place-value", number: "1250000", from: 6, to: 0, highlight: 5 },
    find: "What the 2 is really worth.",
    steps: [
      { step: "Find the digit's column", result: "hundred thousands" },
      { step: "Read what the column is worth", result: "$100\\,000$" },
      { step: "The digit times the column", result: "$2 \\times 100\\,000 = 200\\,000$" },
    ],
    answer: "The 2 is worth £200 000. Sam was out by 100 times.",
  },
  nonExample: {
    text: "In $3 \\times 5 = 15$, what is the 5 worth?",
    why: "Here 5 is a number on its own, not a digit in a column. Place value is about the digits inside one number.",
  },
  hinge: {
    prompt: "What is the 4 worth in 3.048?",
    options: [
      {
        text: "$0.4$",
        means: "Counted the 4 as the first digit after the point: the 0 holds the tenths.",
      },
      { text: "$0.04$", correct: true, means: "Tenths, hundredths: the 4 is in the hundredths." },
      { text: "$40$", means: "Read it as a whole number and lost the point." },
      { text: "$0.004$", means: "Counted one column too far: thousandths come after the 4." },
    ],
  },
  faded: [
    {
      problem: "What is the 7 worth in 3725?",
      picture: { kind: "place-value", number: "3725", from: 3, to: 0, highlight: 2 },
      steps: [
        { step: "Find the digit's column", result: "hundreds" },
        { step: "Read what the column is worth", result: "$100$" },
        { step: "The digit times the column", result: "$7 \\times 100 = 700$" },
      ],
      answer: "$700$",
    },
    {
      problem: "What is the 8 worth in 6.18?",
      picture: { kind: "place-value", number: "6.18", from: 0, to: -2, highlight: -2 },
      steps: [
        { step: "Find the digit's column", result: "hundredths" },
        { step: "Read what the column is worth", result: "$0.01$" },
        { step: "The digit times the column", result: "$8 \\times 0.01 = 0.08$" },
      ],
      answer: "$0.08$",
    },
    {
      problem: "What is the 4 worth in 2 403 000?",
      picture: { kind: "place-value", number: "2403000", from: 6, to: 0, highlight: 5 },
      steps: [
        { step: "Find the digit's column", result: "hundred thousands" },
        { step: "Read what the column is worth", result: "$100\\,000$" },
        { step: "The digit times the column", result: "$4 \\times 100\\,000 = 400\\,000$" },
      ],
      answer: "$400\\,000$",
    },
  ],
  youDo: {
    problem: "What is the 9 worth in 4.95?",
    picture: { kind: "place-value", number: "4.95", from: 0, to: -2, highlight: -1 },
    steps: [
      { step: "Find the digit's column", result: "tenths" },
      { step: "Read what the column is worth", result: "$0.1$" },
      { step: "The digit times the column", result: "$9 \\times 0.1 = 0.9$" },
    ],
    answer: "$0.9$",
  },
  change: [
    { prompt: "What is the 5 worth in 503?", answer: "$500$" },
    {
      prompt: "What is the 5 worth in 5.03?",
      changed: "The same digits, with a point.",
      answer: "$5$",
    },
    { prompt: "What is the 3 worth in 5.03?", changed: "Now the last digit.", answer: "$0.03$" },
    { prompt: "What is the 3 worth in 5.3?", changed: "The 0 has gone.", answer: "$0.3$" },
    { prompt: "What is the 3 worth in 53?", changed: "No point now.", answer: "$3$" },
  ],
  unknown: [
    { prompt: "What is the 6 worth in 3602?", answer: "$600$" },
    { prompt: "Which digit in 4.73 is worth 0.03?", answer: "The 3" },
    { prompt: "In 58 214, which column is the 8 in?", answer: "Thousands" },
    { prompt: "A 4 in a number is worth 400. Which column is it in?", answer: "Hundreds" },
    {
      prompt: "Write a number in which a 7 is worth 0.7.",
      answer: "Any with 7 tenths, such as 3.7",
    },
  ],
  contexts: [
    {
      problem: "A club paid £34 500 000 for a footballer. What is the 5 worth?",
      steps: [
        { step: "Find the digit's column", result: "hundred thousands" },
        { step: "Read what the column is worth", result: "$100\\,000$" },
        { step: "The digit times the column", result: "$5 \\times 100\\,000 = 500\\,000$" },
      ],
      answer: "£500 000",
    },
    {
      problem: "A sprinter runs 100 m in 9.58 seconds. What is the 8 worth?",
      steps: [
        { step: "Find the digit's column", result: "hundredths" },
        { step: "Read what the column is worth", result: "$0.01$" },
        { step: "The digit times the column", result: "$8 \\times 0.01 = 0.08$" },
      ],
      answer: "0.08 seconds: 8 hundredths of a second",
    },
  ],
  exit: [
    { prompt: "What is the 5 worth in 4 523 000?", answer: "$500\\,000$" },
    { prompt: "Which digit in 6.27 is worth 0.07?", answer: "The 7" },
    { prompt: "A bike costs £1349. What is the 3 worth?", answer: "£300" },
  ],
};

const tenToFive = {
  kind: "number-line" as const,
  min: -13,
  max: 4,
  step: 1,
  every: 1,
  marks: [
    { at: -12, label: "−12" },
    { at: -5, label: "−5" },
    { at: 0, label: "0" },
    { at: 3, label: "3" },
  ],
};

const negatives: TeachPlan = {
  lesson: "y7-place-value/negatives",
  preflight: [
    {
      prompt: "Which is bigger: 12 or 21?",
      answer: "$21$",
      reteach: "Compare the tens first: 2 tens is more than 1 ten.",
    },
    {
      prompt: "It's 2 °C. It drops 5 degrees. What is it now?",
      answer: "$-3$ °C",
      reteach: "Count down a thermometer in ones: 2, 1, 0, −1, −2, −3.",
    },
    {
      prompt: "Which is further from 0: 3 or 8?",
      answer: "$8$",
      reteach: "Count the steps from 0 on a number line: 8 steps beats 3.",
    },
  ],
  problem: {
    title: "Coldest to warmest",
    context: "One winter morning: Moscow −12 °C, London 3 °C, Oslo −5 °C, Paris 0 °C.",
    picture: tenToFive,
    find: "The cities in order, coldest first.",
    steps: [
      { step: "Picture the number line", result: "$-12$ is furthest left" },
      { step: "Negatives first, the furthest from 0 first", result: "$-12$, then $-5$" },
      { step: "Then 0, then the positives", result: "$0$, then $3$" },
    ],
    answer: "Moscow, Oslo, Paris, London.",
  },
  nonExample: {
    text: "Which is further from 0: −9 or 4?",
    why: "This asks for distance from 0, not size. −9 is further from 0, but it is the smaller number.",
  },
  hinge: {
    prompt: "Which list is in order, smallest first?",
    options: [
      { text: "$-3, -8, 0, 2$", means: "Ordered by the digits: thinks −3 is smaller than −8." },
      {
        text: "$-8, -3, 0, 2$",
        correct: true,
        means: "Furthest below 0 first, then 0, then the positives.",
      },
      { text: "$0, -3, -8, 2$", means: "Thinks 0 is the smallest number of all." },
      { text: "$2, 0, -3, -8$", means: "Put them largest first: read the question again." },
    ],
  },
  faded: [
    {
      problem: "Put −4, 6 and −1 in order, smallest first.",
      steps: [
        { step: "Furthest left", result: "$-4$" },
        { step: "Then", result: "$-1$" },
        { step: "Then the positives", result: "$6$" },
      ],
      answer: "$-4, -1, 6$",
    },
    {
      problem: "Put 3, −9, 0 and −2 in order, smallest first.",
      steps: [
        { step: "Furthest left", result: "$-9$" },
        { step: "Then", result: "$-2$" },
        { step: "Then 0, then the positives", result: "$0, 3$" },
      ],
      answer: "$-9, -2, 0, 3$",
    },
    {
      problem: "Put −5, −15, 8 and −10 in order, smallest first.",
      steps: [
        { step: "Furthest left", result: "$-15$" },
        { step: "Then", result: "$-10$, then $-5$" },
        { step: "Then the positives", result: "$8$" },
      ],
      answer: "$-15, -10, -5, 8$",
    },
  ],
  youDo: {
    problem: "Put −2, 5, −8, 0 and 3 in order, smallest first.",
    steps: [
      { step: "Furthest left", result: "$-8$" },
      { step: "Then", result: "$-2$, then $0$" },
      { step: "Then the positives", result: "$3, 5$" },
    ],
    answer: "$-8, -2, 0, 3, 5$",
  },
  change: [
    { prompt: "Which is smaller: −5 or −2?", answer: "$-5$" },
    { prompt: "Which is bigger: −5 or −2?", changed: "Now the bigger one.", answer: "$-2$" },
    {
      prompt: "Which is bigger: −50 or −2?",
      changed: "One is much further from 0.",
      answer: "$-2$",
    },
    { prompt: "Which is bigger: −5 or 2?", changed: "Now one is positive.", answer: "$2$" },
    { prompt: "Which is bigger: −0.5 or −2?", changed: "Now a decimal.", answer: "$-0.5$" },
  ],
  unknown: [
    { prompt: "Which is smallest: −6, 1 or −9?", answer: "$-9$" },
    { prompt: "Write a number between −7 and −4.", answer: "$-6$ or $-5$, or a decimal between" },
    {
      prompt: "Write a number that is smaller than −3.",
      answer: "Any further below 0, such as $-10$",
    },
    { prompt: "It is −2 °C. It gets 6 degrees colder. What is it now?", answer: "$-8$ °C" },
    {
      prompt: "Fill the gap so the list is in order: −7, ___, −1, 4",
      answer: "Any between −7 and −1, such as $-3$",
    },
  ],
  contexts: [
    {
      problem:
        "A diver is at −14 m, a fish at −9 m, a boat at 0 m and a gull at 6 m. Who is lowest?",
      steps: [
        { step: "Picture the number line", result: "$-14$ is furthest left" },
        { step: "Negatives first", result: "$-14$, then $-9$" },
      ],
      answer: "The diver, 14 m below the surface.",
    },
    {
      problem: "Bank balances: Ali −£20, Bea £5, Cal −£35. Order them, smallest first.",
      steps: [
        { step: "Negatives first, the furthest from 0 first", result: "$-35$, then $-20$" },
        { step: "Then the positives", result: "$5$" },
      ],
      answer: "Cal, Ali, Bea.",
    },
  ],
  exit: [
    { prompt: "Which is bigger: −4 or −9?", answer: "$-4$" },
    { prompt: "Put −1, −10, 3 and −6 in order, smallest first.", answer: "$-10, -6, -1, 3$" },
    { prompt: "It's −3 °C in Leeds and −7 °C in York. Which is colder?", answer: "York" },
  ],
};

const jumps = {
  kind: "table" as const,
  head: ["", "O", ".", "t", "h"],
  rows: [
    ["Amy", "4", ".", "5", "0"],
    ["Ben", "4", ".", "4", "5"],
    ["Cara", "4", ".", "0", "6"],
  ],
};

const decimals: TeachPlan = {
  lesson: "y7-place-value/decimals",
  preflight: [
    {
      prompt: "What is the 4 worth in 0.45?",
      answer: "4 tenths",
      reteach: "The first column after the point is tenths, the second hundredths.",
    },
    {
      prompt: "Write $\\frac12$ as a decimal.",
      answer: "$0.5$",
      reteach: "Half of 1 is 5 tenths: $1 \\div 2 = 0.5$.",
    },
    {
      prompt: "Which is bigger: 40 hundredths or 35 hundredths?",
      answer: "40 hundredths",
      reteach: "Both are hundredths, so compare 40 and 35, as you would whole numbers.",
    },
  ],
  problem: {
    title: "Who jumped furthest?",
    context: "Amy jumped 4.5 m, Ben 4.45 m and Cara 4.06 m. Ben says he won, as 45 is more than 5.",
    picture: jumps,
    find: "Who really jumped furthest, and the order.",
    steps: [
      { step: "Line up the points and fill with zeros", result: "4.50, 4.45, 4.06" },
      { step: "Compare from the left: the ones", result: "all 4" },
      { step: "Then the tenths", result: "5 beats 4, which beats 0" },
    ],
    answer: "Amy won with 4.5 m, then Ben, then Cara. Ben compared 45 with 5: wrong columns.",
  },
  nonExample: {
    text: "Put 2.5, 2.50 and 2.500 in order.",
    why: "Fill with zeros and they are all 2.500: the same number, so there is no order.",
  },
  hinge: {
    prompt: "Which is the biggest?",
    options: [
      { text: "$0.65$", means: "Compared 65 with 7: thinks more digits means bigger." },
      { text: "$0.7$", correct: true, means: "7 tenths beats 6 tenths: compare from the left." },
      { text: "$0.693$", means: "Picked the longest number: more digits means bigger." },
      { text: "$0.07$", means: "Missed that the 0 holds the tenths: 0.07 is 7 hundredths." },
    ],
  },
  faded: [
    {
      problem: "Which is bigger: 3.8 or 3.75?",
      steps: [
        { step: "Line up the points and fill with zeros", result: "3.80 and 3.75" },
        { step: "Compare the tenths", result: "8 beats 7" },
      ],
      answer: "$3.8$",
    },
    {
      problem: "Order 0.4, 0.09 and 0.35, smallest first.",
      steps: [
        { step: "Line up the points and fill with zeros", result: "0.40, 0.09, 0.35" },
        { step: "Compare the tenths", result: "0.09 has 0, so it's smallest" },
        { step: "Then 3 tenths, then 4 tenths", result: "0.35, then 0.4" },
      ],
      answer: "$0.09, 0.35, 0.4$",
    },
    {
      problem: "Order 1.2, 1.15, 1.05 and 1.5, smallest first.",
      steps: [
        { step: "Line up the points and fill with zeros", result: "1.20, 1.15, 1.05, 1.50" },
        { step: "Compare the tenths", result: "1.05 has 0, so it's smallest" },
        { step: "Then 1, 2 and 5 tenths", result: "1.15, 1.2, 1.5" },
      ],
      answer: "$1.05, 1.15, 1.2, 1.5$",
    },
  ],
  youDo: {
    problem: "Put 0.7, 0.07 and 0.75 in order, smallest first.",
    steps: [
      { step: "Line up the points and fill with zeros", result: "0.70, 0.07, 0.75" },
      { step: "Compare the tenths", result: "0.07 has 0, so it's smallest" },
      { step: "Compare the hundredths", result: "0.70 is less than 0.75" },
    ],
    answer: "$0.07, 0.7, 0.75$",
  },
  change: [
    { prompt: "Which is bigger: 0.6 or 0.56?", answer: "$0.6$" },
    { prompt: "Which is bigger: 0.6 or 0.65?", changed: "Now the tenths match.", answer: "$0.65$" },
    {
      prompt: "Which is bigger: 0.06 or 0.065?",
      changed: "Both are smaller now.",
      answer: "$0.065$",
    },
    { prompt: "Which is bigger: 6.5 or 6.45?", changed: "Ones in front.", answer: "$6.5$" },
    {
      prompt: "Which is bigger: 6.5 or 6.500?",
      changed: "Extra zeros.",
      answer: "Neither: they are equal",
    },
  ],
  unknown: [
    { prompt: "Which is smallest: 0.3, 0.28 or 0.305?", answer: "$0.28$" },
    { prompt: "Write a decimal between 0.4 and 0.5.", answer: "Any, such as $0.45$" },
    {
      prompt: "2.3_ is bigger than 2.35. Which digits could go in the gap?",
      answer: "6, 7, 8 or 9",
    },
    {
      prompt: "Fill the gap so the list is in order: 0.1, 0.15, ___, 0.3",
      answer: "Any between, such as $0.2$",
    },
  ],
  contexts: [
    {
      problem: "Bottles hold 1.5 litres, 1.25 litres and 1.05 litres. Which holds the most?",
      steps: [
        { step: "Line up the points and fill with zeros", result: "1.50, 1.25, 1.05" },
        { step: "Compare the tenths", result: "5 beats 2, which beats 0" },
      ],
      answer: "The 1.5 litre bottle.",
    },
    {
      problem:
        "Swim times: 32.4 s, 32.08 s and 32.35 s. The fastest is the smallest time. Which is fastest?",
      steps: [
        { step: "Line up the points and fill with zeros", result: "32.40, 32.08, 32.35" },
        { step: "Compare the tenths", result: "0 is the fewest" },
      ],
      answer: "32.08 s.",
    },
  ],
  exit: [
    { prompt: "Which is bigger: 0.6 or 0.56?", answer: "$0.6$" },
    { prompt: "Write a decimal between 2.3 and 2.4.", answer: "Any, such as $2.35$" },
    {
      prompt: "Bags weigh 0.8 kg, 0.75 kg and 0.09 kg. Order them, lightest first.",
      answer: "0.09 kg, 0.75 kg, 0.8 kg",
    },
  ],
};

const signs: TeachPlan = {
  lesson: "y7-place-value/signs",
  preflight: [
    {
      prompt: "Which is bigger: 7 or 4?",
      answer: "$7$",
      reteach: "On a number line, further right is bigger: 7 is right of 4.",
    },
    {
      prompt: "Is $3 + 4$ equal to 7?",
      answer: "Yes",
      reteach: "Equal means the same value: $3 + 4$ is 7, so $3 + 4 = 7$.",
    },
    {
      prompt: "Which is bigger: −3 or −7?",
      answer: "$-3$",
      reteach: "Mark both on a number line: −3 is further right, so it is bigger.",
    },
  ],
  problem: {
    title: "Tall enough?",
    context: "A ride says riders must be at least 120 cm tall. Mia is 120 cm. Leo is 118 cm.",
    find: "The rule for height h with a sign, and who can ride.",
    steps: [
      { step: "'At least 120' is 120 or more", result: "$h \\ge 120$" },
      { step: "Mia: is 120 at least 120?", result: "$120 \\ge 120$, yes" },
      { step: "Leo: is 118 at least 120?", result: "$118 < 120$, no" },
    ],
    answer: "$h \\ge 120$: Mia can ride, Leo can't.",
  },
  nonExample: {
    text: "Which sign goes between $3 + 4$ and 7?",
    why: "They are the same value, so it is $=$, not $<$ or $>$.",
  },
  hinge: {
    prompt: "Which is true?",
    options: [
      { text: "$-2 < -5$", means: "Compared the digits, 2 and 5, and forgot the signs." },
      { text: "$-5 > -2$", means: "Thinks a bigger digit makes a bigger negative." },
      {
        text: "$-2 > -5$",
        correct: true,
        means: "−2 is further right, and the open end faces it.",
      },
      { text: "$-2 = -5$", means: "Not sure what the signs mean: re-teach the open end." },
    ],
  },
  faded: [
    {
      problem: "Put $<$ or $>$ between 8 and 3.",
      steps: [
        { step: "Find the bigger number", result: "$8$" },
        { step: "The open end faces it", result: "$8 > 3$" },
      ],
      answer: "$8 > 3$",
    },
    {
      problem: "Put $<$ or $>$ between −6 and −1.",
      steps: [
        { step: "Find the bigger number", result: "$-1$, further right" },
        { step: "The open end faces it", result: "$-6 < -1$" },
      ],
      answer: "$-6 < -1$",
    },
    {
      problem: "Write 'at most 30' with a sign, for a number n.",
      steps: [
        { step: "At most 30 is 30 or less", result: "30 counts" },
        { step: "'At most' is $\\le$", result: "$n \\le 30$" },
      ],
      answer: "$n \\le 30$",
    },
  ],
  youDo: {
    problem: "Put the right sign between $-4$ and $-9$.",
    steps: [
      { step: "Find the bigger number", result: "$-4$, further right" },
      { step: "The open end faces it", result: "$-4 > -9$" },
    ],
    answer: "$-4 > -9$",
  },
  change: [
    { prompt: "Put $<$ or $>$ between 5 and 2.", answer: "$5 > 2$" },
    {
      prompt: "Put $<$ or $>$ between 2 and 5.",
      changed: "The numbers swap places.",
      answer: "$2 < 5$",
    },
    { prompt: "Put $<$ or $>$ between −2 and −5.", changed: "Now negatives.", answer: "$-2 > -5$" },
    {
      prompt: "Put $<$ or $>$ between 0.2 and 0.15.",
      changed: "Now decimals.",
      answer: "$0.2 > 0.15$",
    },
    {
      prompt: "Which sign goes between $2 + 3$ and 5?",
      changed: "The same value.",
      answer: "$2 + 3 = 5$",
    },
  ],
  unknown: [
    { prompt: "Write a number to make $\\square > 7$ true.", answer: "Any above 7, such as 8" },
    { prompt: "Write a number to make $-3 < \\square$ true.", answer: "Any above −3, such as 0" },
    { prompt: "Write 'at least 16' for an age a.", answer: "$a \\ge 16$" },
    { prompt: "Say $t < 10$ in words.", answer: "t is less than 10; 10 itself is not allowed" },
  ],
  contexts: [
    {
      problem:
        "Children under 5 travel free. Write the rule for the age a of a child who travels free.",
      steps: [
        { step: "Under 5 is less than 5, and 5 isn't in", result: "$<$, not $\\le$" },
        { step: "Write it with the letter", result: "$a < 5$" },
      ],
      answer: "$a < 5$",
    },
    {
      problem: "A lift holds at most 8 people. Write the rule for the number of people p.",
      steps: [
        { step: "At most 8 is 8 or fewer", result: "8 counts" },
        { step: "'At most' is $\\le$", result: "$p \\le 8$" },
      ],
      answer: "$p \\le 8$",
    },
  ],
  exit: [
    { prompt: "Put $<$ or $>$ between −1 and −4.", answer: "$-1 > -4$" },
    { prompt: "Write a number to make $\\square < -2$ true.", answer: "Any below −2, such as −3" },
    { prompt: "You must be at least 18 to vote. Write this for an age a.", answer: "$a \\ge 18$" },
  ],
};

export const y7PlaceValuePlans: TeachPlan[] = [value, negatives, decimals, signs];
