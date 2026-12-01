// Year 7's real-world problems: each stepped lesson starts with one and asks it again just before
// the exit check. See `Problem` in stepped.ts. The stories match the teacher plans' problems.
import { choose } from "./build.ts";
import type { Problem } from "./stepped.ts";

export const y7Problems: Record<string, Problem> = {
  // Place value.
  "y7-place-value/value": {
    text: [
      "A house is for sale for £1 250 000. Sam says the 2 is worth £2000.",
      "What is the 2 really worth?",
    ],
  },
  "y7-place-value/negatives": {
    text: [
      "One winter morning: Moscow −12 °C, London 3 °C, Oslo −5 °C, Paris 0 °C.",
      "Which city is coldest? Which is warmest?",
    ],
  },
  "y7-place-value/decimals": {
    text: [
      "Amy jumps 4.5 m, Ben 4.45 m and Cara 4.06 m. Ben says he won: 45 is more than 5.",
      "Who really jumped furthest?",
    ],
  },
  "y7-place-value/signs": {
    text: [
      "Riders must be at least 120 cm tall. Mia is exactly 120 cm.",
      "Can she ride? How do we write the rule?",
    ],
  },

  // Algebra notation.
  "y7-notation/products": {
    text: [
      "Pens cost p pence each. Pencils cost q pence each.",
      "How do we write the cost of 4 pens, and of 3 pencils?",
    ],
  },
  "y7-notation/powers": {
    text: [
      "A square garden has sides of s metres. Its area is $s \\times s$.",
      "How do we write that the short way? What is it when $s = 7$?",
    ],
  },
  "y7-notation/fractions-brackets": {
    text: [
      "Four friends share a bill of b pounds. Another day, three friends each pay n pounds plus a £2 tip.",
      "How do we write each?",
    ],
  },
  "y7-notation/words": {
    title: "Phone plans",
    text: [
      "A phone plan costs £10, plus £2 for each GB. Ben writes $10 + 2g = 16$.",
      "Is that an expression, an equation or an inequality?",
    ],
    question: choose(
      "Real life",
      "Phone plans",
      "An equation",
      "It has an = sign: it's true for one value of g.",
      [
        ["An expression", "An expression has no = sign. This one has."],
        ["An inequality", "An inequality has a < or > sign. This has =."],
      ],
      { text: "£10 plus £2 a GB. Ben writes $10 + 2g = 16$. What has he written?" },
    ),
  },

  // Calculating.
  "y7-calculating/negatives": {
    text: [
      "A diver starts 4 m below the surface. She dives down 8 m, then rises 5 m.",
      "Where does she end up?",
    ],
  },
  "y7-calculating/decimals": {
    text: [
      "Max buys things for £3.45 and £1.20, and two apples at 65p each. He pays with a £10 note.",
      "How much change does he get?",
    ],
  },
  "y7-calculating/fractions": {
    text: [
      "Pancake batter needs $\\frac23$ of a cup of milk and $\\frac14$ of a cup of water.",
      "Will it all fit in a 1-cup jug?",
    ],
  },
  "y7-calculating/mixed-numbers": {
    text: [
      "A plank is $3\\frac12$ m long. Ali cuts $1\\frac34$ m off it for a shelf.",
      "How long is the plank now?",
    ],
  },
  "y7-calculating/inverse": {
    title: "The taxi",
    text: [
      "A taxi charges £3, plus £2 for every mile. Zara's ride costs £15.",
      "How many miles did she go?",
    ],
    back: { text: "£3, plus £2 a mile. A ride costs £15. How many miles?" },
  },

  // Lines and symmetry.
  "y7-lines/words": {
    text: [
      "A builder's plan says: '∠ABC is a right angle, and AB is parallel to DC.'",
      "What does that tell the builder?",
    ],
  },
  "y7-lines/symmetry": {
    text: [
      "A company's logo is a regular hexagon.",
      "How many lines of symmetry does it have? What is its order of rotational symmetry?",
    ],
  },
  "y7-lines/measuring": {
    text: [
      "A clock face is a full turn, split into 12 hours.",
      "What angle do the hands make at 2 o'clock? And at 4 o'clock?",
    ],
  },
  "y7-lines/scale": {
    text: [
      "On a map, 1 cm stands for 2 km. Two villages are 3.4 cm apart on the map.",
      "How far apart are they really?",
    ],
  },

  // Order of operations.
  "y7-order-of-operations/brackets": {
    title: "At the stationer's",
    text: [
      "A ruler costs £2. Pens cost £4 each. Ana buys a ruler and three pens.",
      "Tom says that's $2 + 3 \\times 4 = 20$. Is he right?",
    ],
    back: { text: "A ruler is £2. Three pens are £4 each. What's the total?" },
  },
  "y7-order-of-operations/powers": {
    text: [
      "A 2 m square flower bed is cut out of a 3 m square patio.",
      "Ella says $(3 - 2)^2 = 1$ m² is left. Is she right?",
    ],
  },
  "y7-order-of-operations/reciprocals": {
    title: "Ribbon pieces",
    text: [
      "A ribbon is 6 m long. It is cut into pieces $\\frac25$ m long.",
      "How many pieces are there?",
    ],
    back: { text: "A 6 m ribbon is cut into pieces $\\frac25$ m long. How many pieces?" },
  },
  "y7-order-of-operations/calculator": {
    text: [
      "A trip costs £385 for the coach, and 28 tickets at £12.50. The 28 pupils share it.",
      "What does each pupil pay?",
    ],
  },

  // Simplifying and substituting.
  "y7-simplifying/like-terms": {
    text: [
      "A shop orders 3 boxes of apples and 2 of bananas. Then 4 more of apples and 1 of bananas.",
      "How do we write the whole order simply?",
    ],
  },
  "y7-simplifying/expand": {
    text: [
      "Each of 4 party bags holds x sweets and 3 stickers.",
      "How many things are there in all, without brackets?",
    ],
  },
  "y7-simplifying/substitute": {
    text: [
      "A phone bill is $5m + 2t$ pence, for m minutes and t texts. Lucy uses 12 minutes and 30 texts.",
      "What is her bill?",
    ],
  },
  "y7-simplifying/formulae": {
    text: [
      "A cyclist rides 45 km in 3 hours. Speed is $s = \\frac{d}{t}$.",
      "How fast does she go?",
    ],
  },

  // Factors, multiples and primes.
  "y7-factors/primes": {
    text: [
      "24 chairs are set out in equal rows for the school play.",
      "How many ways are there to set them out?",
    ],
  },
  "y7-factors/prime-factors": {
    title: "Stacking cans",
    text: [
      "A shop stacks 72 cans in a solid block. First, the manager writes 72 as a product of primes.",
      "What is it?",
    ],
    question: choose(
      "Real life",
      "Stacking cans",
      "$2^3 \\times 3^2$",
      "$72 = 8 \\times 9 = 2 \\times 2 \\times 2 \\times 3 \\times 3$.",
      [
        ["$8 \\times 9$", "8 and 9 aren't prime. Keep splitting."],
        ["$2^2 \\times 3^3$", "That's $4 \\times 27 = 108$."],
        ["$2 \\times 36$", "36 isn't prime. Keep splitting."],
      ],
      { text: "72 cans. What is 72 as a product of primes?" },
    ),
  },
  "y7-factors/hcf": {
    text: [
      "18 sweets and 30 stickers go into identical party bags, with none left over.",
      "What is the most bags you can make?",
    ],
  },
  "y7-factors/lcm": {
    text: [
      "A bus leaves every 6 minutes and a tram every 8 minutes. Both leave at 9:00.",
      "When do they next leave together?",
    ],
  },

  // Angles.
  "y7-angles/full-turn": {
    text: [
      "A pizza is cut into four slices. At the centre, three of them make 80°, 115° and 95°.",
      "What angle is the last slice?",
    ],
  },
  "y7-angles/half-turn": {
    text: [
      "A laptop's keyboard lies flat on the desk. The screen tilts back 110° from the keyboard.",
      "What angle is the back of the screen to the desk?",
    ],
  },
  "y7-angles/crossing-lines": {
    text: [
      "The blades of open scissors make 35°. The blades and handles cross at the pivot.",
      "What angle do the handles make?",
    ],
  },
  "y7-angles/triangle": {
    text: [
      "The end of a roof is a triangle. Each slope makes 35° with the beam along the bottom.",
      "What angle do the slopes make at the top?",
    ],
  },
  "y7-angles/polygons": {
    text: [
      "A garden is a pentagon. Four of its corners are 100°, 120°, 110° and 95°.",
      "What angle is the last corner?",
    ],
  },
  "y7-angles/regular": {
    text: [
      "A designer tiles a floor with regular pentagons. Three meet at a corner.",
      "Do they fit? How big is any gap?",
    ],
  },

  // Fractions, decimals and percentages.
  "y7-fdp/decimals-fractions": {
    text: [
      "A recipe needs $\\frac38$ kg of flour. The scales show 0.4 kg.",
      "Is that too much or too little?",
    ],
  },
  "y7-fdp/percentages": {
    text: [
      "In a test, Ali scored 70%, Ben scored $\\frac{18}{25}$ and Cara scored 0.68.",
      "Who did best?",
    ],
  },
  "y7-fdp/changes": {
    text: [
      "In a sale, an £80 coat is 25% off. After the sale, a £60 coat goes up 10%.",
      "What does each coat cost now?",
    ],
  },

  // Sequences and equations.
  "y7-equations/term-to-term": {
    text: [
      "A fence needs 3 rails for 1 panel, 5 for 2 panels and 7 for 3 panels. Kai says 6 panels need 14.",
      "Is he right?",
    ],
  },
  "y7-equations/position-to-term": {
    text: [
      "A fence needs 3, 5, 7, … rails for 1, 2, 3, … panels.",
      "How many rails do 100 panels need, without counting up?",
    ],
  },
  "y7-equations/one-step": {
    text: [
      "A balance has a bag of x kg and a 4 kg weight on one side, and 9 kg on the other. It balances.",
      "How heavy is the bag?",
    ],
  },
  "y7-equations/two-step": {
    text: [
      "A taxi charges £3, plus £2 for each mile. Leah's ride costs £17.",
      "How many miles did she go?",
    ],
  },

  // Powers and roots.
  "y7-powers/squares": {
    text: [
      "A square lawn has an area of 49 m². Josh says each side must be 24.5 m.",
      "How long is each side really?",
    ],
  },
  "y7-powers/cubes": {
    text: [
      "64 small sugar cubes are stacked to make one big cube.",
      "How many small cubes are along each edge?",
    ],
  },
  "y7-powers/higher-powers": {
    text: [
      "Each time you fold paper in half, the layers double. Sam folds a sheet 6 times.",
      "How many layers are there?",
    ],
  },
  "y7-powers/exact": {
    text: [
      "A square table has an area of 2 m², so its side is $\\sqrt{2}$ m. A calculator says 1.414213562 m.",
      "Is that exact?",
    ],
  },

  // Ratio.
  "y7-ratio/notation": {
    text: [
      "A flapjack recipe uses 150 g of oats and 100 g of syrup.",
      "What is the ratio of oats to syrup, as simply as possible?",
    ],
  },
  "y7-ratio/sharing": {
    text: ["Amy and Ben share a £40 prize in the ratio 3 : 2.", "How much does Amy get?"],
  },
  "y7-ratio/part-whole": {
    text: [
      "A 1500 ml jug of drink has squash to whole drink in the ratio 1 : 5.",
      "How much of it is squash?",
    ],
  },
  "y7-ratio/division": {
    text: [
      "A cake recipe uses 600 g of flour. A bakery's batch uses 2400 g.",
      "How many times bigger is the batch?",
    ],
  },
  "y7-ratio/fraction-of": {
    text: [
      "In a 1-hour lesson, a class spends 45 minutes using screens.",
      "What fraction of the lesson is that?",
    ],
  },
  "y7-ratio/more-than-one": {
    text: [
      "A plant grew from 80 cm tall to 120 cm tall.",
      "What fraction of its old height is it now?",
    ],
  },

  // Measures.
  "y7-measures/metric": {
    text: [
      "A rucksack can weigh 5 kg at most. It holds a 1.8 kg tent, a 750 g sleeping bag and two 1.5 kg bottles.",
      "Is it too heavy?",
    ],
  },
  "y7-measures/area-volume": {
    text: ["A floor has an area of 3 m². Sam says that's 300 cm².", "How many cm² is it really?"],
  },
  "y7-measures/time": {
    text: ["A film starts at 7:45 pm and lasts 2.5 hours.", "When does it end?"],
  },

  // Area and volume.
  "y7-area/perimeter": {
    text: [
      "A garden has sides of 10 m, 5 m, 4 m and 5 m. Fencing costs £12 a metre.",
      "What does fencing all the way round cost?",
    ],
  },
  "y7-area/triangle": {
    text: [
      "The end wall of a shed is a triangle. A tin of paint covers 5 m².",
      "How many tins are needed to paint it?",
    ],
  },
  "y7-area/parallelogram": {
    text: [
      "A parking space is a parallelogram, so the car can park at a slope.",
      "What is the area of the space?",
    ],
  },
  "y7-area/trapezium": {
    text: [
      "A garden bed is a trapezium. A bag of compost covers 4 m².",
      "How many bags are needed?",
    ],
  },
  "y7-area/cuboid": {
    text: [
      "A fish tank is 50 cm long, 30 cm wide and 40 cm high. 1000 cm³ of water is 1 litre.",
      "How many litres does it hold?",
    ],
  },
  "y7-area/prism": {
    text: ["A tent is a triangular prism.", "How much space is inside it?"],
  },

  // Rounding and estimating.
  "y7-rounding/decimal-places": {
    title: "Sharing a bill",
    text: [
      "Three friends split a £20 bill equally. The calculator shows 6.666666667.",
      "How much does each pay, to the nearest penny?",
    ],
  },
  "y7-rounding/significant-figures": {
    text: [
      "37 482 fans watched a match. A headline rounds the crowd to 1 significant figure.",
      "What number does it give?",
    ],
  },
  "y7-rounding/estimating": {
    text: [
      "A school buys 29 calculators at £6.85 each. The invoice says £1986.50.",
      "Is the bill about right?",
    ],
  },
  "y7-rounding/error-intervals": {
    text: [
      "A bridge's sign says 4 m, to the nearest metre. A lorry is 4.4 m tall.",
      "Can the driver be sure it fits?",
    ],
  },

  // Averages and range.
  "y7-averages/mean": {
    text: [
      "Four friends get £4, £7, £5 and £8 a week. Ella says their average is £6.",
      "Is she right?",
    ],
  },
  "y7-averages/median-mode": {
    text: [
      "Five people at a firm earn £20k, £22k, £22k, £25k and £161k. The boss says average pay is £50k.",
      "Is that fair?",
    ],
  },
  "y7-averages/range": {
    text: [
      "In five shots, Amy scores 8, 9, 8, 9, 8. Ben scores 10, 3, 10, 9, 10.",
      "Who is the more consistent archer?",
    ],
  },
  "y7-averages/compare": {
    text: [
      "The Reds score a mean of 14 goals, with a range of 4. The Blues score 20, 4, 18, 6 and 22.",
      "Which team would you pick?",
    ],
  },

  // Probability.
  "y7-probability/scale": {
    text: [
      "Tomorrow's forecast: a 0.8 chance of rain, and a 0.1 chance of snow.",
      "What should you take out with you?",
    ],
  },
  "y7-probability/experiments": {
    text: [
      "A drawing pin is dropped 100 times. It lands point up 62 times.",
      "What is the chance it lands point up?",
    ],
  },
  "y7-probability/sum-to-one": {
    text: [
      "A football team's chance of winning is 0.5. Its chance of a draw is 0.2.",
      "What is its chance of losing?",
    ],
  },
};
