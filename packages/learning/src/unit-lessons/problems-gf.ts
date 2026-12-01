// GCSE Foundation's real-world problems: each stepped lesson starts with one and asks it again
// just before the exit check. See `Problem` in stepped.ts. Where a lesson's own last question was
// an exam question, the problem gives it a real-world story with the same numbers.
import type { Problem } from "./stepped.ts";

const R = " : ";

export const gfProblems: Record<string, Problem> = {
  // Calculation.
  "gf-calculation/order": {
    title: "The long jump",
    text: [
      "Four jumpers clear 0.6 m, $\\frac23$ m, 0.65 m and $\\frac58$ m above the bar.",
      "Who cleared it by least, and who by most?",
    ],
    back: { text: "Order 0.6, $\\frac23$, 0.65 and $\\frac58$, smallest first." },
  },
  "gf-calculation/symbols": {
    title: "The lift sign",
    text: [
      "A lift sign says “Maximum 8 people”.",
      "How do we write that rule for the number of people, p, with a symbol?",
    ],
    back: { text: "At most 8 people, p. Which inequality?" },
  },
  "gf-calculation/negatives": {
    title: "The diver",
    text: [
      "A diver is at −12 m. She rises 5 m, then dives until she is 3 times as deep.",
      "Where does she end up?",
    ],
    back: { text: "A diver at −12 m rises 5 m, then goes 3 times as deep. Where is she?" },
  },
  "gf-calculation/decimals": {
    title: "Cutting rope",
    text: [
      "A 7.2 m rope is cut into pieces 0.06 m long. There's no calculator.",
      "How many pieces are there?",
    ],
    back: { text: "How many 0.06 m pieces from a 7.2 m rope?" },
  },
  "gf-calculation/fractions": {
    title: "Shelves",
    text: [
      "A plank is $5\\frac14$ m long. Each shelf is $\\frac34$ m.",
      "How many shelves can you cut?",
    ],
    back: { text: "How many $\\frac34$ m shelves from $5\\frac14$ m?" },
  },
  "gf-calculation/big-and-small": {
    title: "Headlines",
    text: ["A headline says: “UK population: 67.4 million.”", "How do we write that in figures?"],
    back: { text: "Write 67.4 million in figures." },
  },
  "gf-calculation/inverse": {
    title: "Think of a number",
    text: [
      "Zoe thinks of a number. She multiplies it by 3, then takes away 5. She gets 16.",
      "What was her number?",
    ],
    back: { text: "× 3, then − 5, gives 16. Find the number." },
  },
  "gf-calculation/priority": {
    title: "Two calculators",
    text: [
      "Two pupils type $3 + 4 \\times 2^2$ into different calculators. One gets 28, the other 19.",
      "Which is right?",
    ],
    back: { text: "Work out $3 + 4 \\times 2^2$. Which pupil is right?" },
  },

  // Expressions.
  "gf-expressions-1/notation": {
    title: "The phone bill",
    text: [
      "A phone costs £12 a month, plus 5p a text.",
      "How do we write the cost in pounds of m months and t texts?",
    ],
    back: { text: "m months at £12, plus 5p a text. Cost in £?" },
  },
  "gf-expressions-1/vocabulary": {
    title: "The coder's notes",
    text: [
      "A coder's notes say $3x + 2$, $3x + 2 = 11$, $A = lw$ and $2(x + 1) \\equiv 2x + 2$.",
      "Which is an expression, equation, formula or identity?",
    ],
    back: {
      text: "$3x + 2$; $3x + 2 = 11$; $A = lw$; $2(x + 1) \\equiv 2x + 2$. Label each: E, Q, F or I.",
    },
  },
  "gf-expressions-1/like-terms": {
    title: "The fence",
    text: [
      "A garden's sides are $2x + 3$, $x - 1$, $2x + 3$ and $x - 1$ metres.",
      "How much fence goes all the way round?",
    ],
    back: { text: "Sides $2x + 3$, $x - 1$, $2x + 3$, $x - 1$. Perimeter?" },
  },
  "gf-expressions-1/expand": {
    title: "Concert tickets",
    text: ["Tickets cost £$(x + 4)$ each.", "What do 6 tickets cost, without brackets?"],
    back: { text: "6 tickets at £$(x + 4)$, without brackets." },
  },
  "gf-expressions-1/factorise": {
    title: "The carpet",
    text: [
      "A rectangle of carpet has an area of $12x + 20$ m². One side is 4 m.",
      "How long is the other side?",
    ],
    back: { text: "Factorise fully $12x + 20$." },
  },

  // Formulae.
  "gf-formulae/expressions": {
    title: "The game score",
    text: [
      "A game scores $a^2 - 4b$. Ana gets $a = 3$ and $b = -2$. Two friends work it out as 1 and 17.",
      "Who is right?",
    ],
    back: { text: "$a = 3$, $b = -2$. Work out $a^2 - 4b$." },
  },
  "gf-formulae/formulae": {
    title: "The falling stone",
    text: [
      "A dropped stone falls $s = \\frac12 g t^2$ metres in t seconds, with $g = 9.8$.",
      "How far does it fall in 3 seconds?",
    ],
    back: { text: "$s = \\frac12 g t^2$, $g = 9.8$. How far in 3 seconds?" },
  },
  "gf-formulae/standard": {
    title: "The flower bed",
    text: [
      "A flower bed is a trapezium. Its parallel sides are 6 m and 10 m, and they are 4 m apart.",
      "What is its area?",
    ],
    back: { text: "Find the area of the flower bed, in m²." },
  },
  "gf-formulae/rearrange": {
    title: "How long will it take?",
    text: [
      "A car's speed is $v = u + at$. You know v, u and a, and want the time, t.",
      "How do we make t the subject?",
    ],
    back: { text: "Rearrange $v = u + at$ to make $t$ the subject." },
  },

  // Straight-line graphs.
  "gf-straight-line/functions": {
    title: "The exchange booth",
    text: [
      "A booth changes pounds to euros: it times by 1.2, then takes a €2 fee. Leah gets €40.",
      "How many pounds did she change?",
    ],
    back: { text: "× 1.2, then − 2. Leah gets €40. Pounds in?" },
  },
  "gf-straight-line/plot": {
    title: "The robot's path",
    text: [
      "A robot moves along the line $y = 2x - 1$. It is checked at x = −2, −1, 0, 1 and 2.",
      "What is y at each?",
    ],
    back: { text: "$y = 2x - 1$: the y-values for $x = -2$ to 2?" },
  },
  "gf-straight-line/parallel": {
    title: "Railway tracks",
    text: [
      "Two straight rails never meet. One follows $y = 3x + 1$.",
      "Which line could the other follow?",
    ],
    back: { text: "One rail is $y = 3x + 1$. Which line is parallel to it?" },
  },
  "gf-straight-line/point-gradient": {
    title: "The ramp",
    text: ["On a plan, a ramp has gradient 2 and goes through $(3, 11)$.", "What is its equation?"],
    back: { text: "Gradient 2, through $(3, 11)$. Equation?" },
  },
  "gf-straight-line/two-points": {
    title: "Two readings",
    text: [
      "A taxi meter reads £7 after 2 miles and £13 after 5 miles. The graph is a straight line.",
      "What is its equation?",
    ],
    back: { text: "£7 after 2 miles, £13 after 5. The line?" },
  },
  "gf-straight-line/gradients": {
    title: "Filling a bath",
    text: [
      "A bath fills from 20 litres to 80 litres in 5 minutes, at a steady rate.",
      "What is the gradient of its graph, and what does it mean?",
    ],
    back: { text: "20 to 80 litres in 5 minutes. The gradient means?" },
  },
  "gf-straight-line/intercepts": {
    title: "The plumber",
    text: [
      "A plumber charges £50 for 1 hour and £80 for 2 hours. The graph is straight.",
      "What does it cost before any work starts?",
    ],
    back: { text: "£50 for 1 hour, £80 for 2. The y-intercept means?" },
  },

  // Shapes.
  "gf-shapes/notation": {
    title: "The roof plan",
    text: ["A roof plan says: “AB = AC and ∠BAC = 40°.”", "What is the angle ABC?"],
    back: { text: "AB = AC and ∠BAC = 40°. Work out ∠ABC." },
  },
  "gf-shapes/quadrilaterals": {
    title: "Is it a square?",
    text: ["A shape has four sides of 5 cm. A builder says it must be a square.", "Is he right?"],
    back: { text: "Four equal sides. Must it be a square?" },
  },
  "gf-shapes/triangles": {
    title: "The roof truss",
    text: [
      "A roof truss is an isosceles triangle with 50° at the top.",
      "What are the two angles at the bottom?",
    ],
    back: { text: "The roof truss is isosceles. Find the base angles." },
  },
  "gf-shapes/solids": {
    title: "The chocolate box",
    text: [
      "A chocolate box is a triangular prism, made from card.",
      "How many faces of card, and how many edges to glue?",
    ],
    back: { text: "A chocolate box is a triangular prism. How many faces and edges?" },
  },
  "gf-shapes/plans": {
    title: "The architect",
    text: [
      "An architect builds a model from cubes. The builders need the view from above.",
      "What does it look like from above?",
    ],
    back: { text: "What is the plan of this building?" },
  },
  "gf-shapes/elevations": {
    title: "The architect again",
    text: [
      "The builders now need the view of the same building from the front.",
      "What does it look like from the front?",
    ],
    back: { text: "What is the front elevation of this building?" },
  },

  // Coordinates and transformations.
  "gf-transformations/coordinates": {
    title: "The orienteering map",
    text: [
      "An orienteering map puts its axes through the start. A checkpoint is at $(4, -5)$.",
      "Where is it?",
    ],
    back: { text: "Mark checkpoint $(4, -5)$ on the map." },
  },
  "gf-transformations/problems": {
    title: "The missing corner",
    text: [
      "A rectangular field has corners at A(1, 1), B(5, 1) and C(5, 4).",
      "Where is the fourth corner, D? Where is the middle of AC?",
    ],
    back: { text: "A(1, 1), B(5, 1), C(5, 4). Find corner D, and the midpoint of AC." },
  },
  "gf-transformations/rotate": {
    title: "The game piece",
    text: [
      "In a game, a piece turns from A to B. The program needs the turn described exactly.",
      "How do we describe it?",
    ],
    back: { text: "Describe fully how the piece turns from A to B." },
  },
  "gf-transformations/reflect": {
    title: "The logo",
    text: ["A designer flips a logo from A to B.", "How do we describe the flip exactly?"],
    back: { text: "Describe fully the transformation of the logo from A to B." },
  },
  "gf-transformations/translate": {
    title: "The game sprite",
    text: [
      "In a computer game, a sprite slides from A to B.",
      "How do we describe the slide exactly?",
    ],
    back: { text: "Describe fully how the sprite moves from A to B." },
  },
  "gf-transformations/enlarge": {
    title: "The badge",
    text: [
      "A photo is shrunk to half size for a badge, from the corner at $(0, 0)$.",
      "Where does the point $(6, 2)$ go?",
    ],
    back: { text: "Scale factor $\\frac12$, centre $(0, 0)$. Where does $(6, 2)$ go?" },
  },

  // Similarity and congruence.
  "gf-similarity/ratio": {
    title: "The bigger box",
    text: [
      "A box is made twice as long, twice as wide and twice as tall. Most people guess it holds twice as much.",
      "Does it?",
    ],
    back: { text: "Each length of the box doubles. How many times more does it hold?" },
  },
  "gf-similarity/congruence": {
    title: "The roof trusses",
    text: [
      "A builder checks that two roof trusses match: AB = DE, BC = EF and AC = DF.",
      "Are they exactly the same? Why?",
    ],
    back: { text: "AB = DE, BC = EF, AC = DF. Why are the trusses congruent?" },
  },
  "gf-similarity/similar": {
    title: "The tree's shadow",
    text: [
      "A 2 m pole casts a 3 m shadow. At the same time, a tree casts a 15 m shadow.",
      "How tall is the tree?",
    ],
    back: { text: "Pole 2 m, shadow 3 m. Tree's shadow 15 m. Its height?" },
  },

  // Angles.
  "gf-angles/parallel": {
    title: "The gate",
    text: [
      "A gate has two parallel bars and a sloping brace. The brace makes 65° with one bar.",
      "What is angle x? Why?",
    ],
    back: { text: "Find angle $x$ on the gate. Give reasons for your answer." },
  },
  "gf-angles/triangles": {
    title: "The roof",
    text: [
      "A roof is an isosceles triangle. Each base angle is 35°.",
      "What is the angle at the top? Why?",
    ],
    back: { text: "The roof is isosceles. Find the top angle, with reasons." },
  },
  "gf-angles/polygons": {
    title: "The tiled floor",
    text: [
      "Regular hexagons tile a floor with no gaps. Regular pentagons don't.",
      "Why can't pentagons do it?",
    ],
    back: { text: "Show why regular pentagons can't tile a floor." },
  },
  "gf-angles/proof": {
    title: "Torn corners",
    text: [
      "Tear the corners off a paper triangle and put them together. They make a straight line.",
      "Will that work for every triangle?",
    ],
    back: { text: "Prove a triangle's angles add to 180°. What is the key step?" },
  },

  // Factors and multiples.
  "gf-factors/primes": {
    title: "Locker numbers",
    text: [
      "Six lockers are numbered 9, 12, 17, 21, 24 and 29. The prime-numbered ones get a gold sticker.",
      "Which get a sticker?",
    ],
    back: { text: "Which locker numbers are prime: 9, 12, 17, 21, 24, 29?" },
  },
  "gf-factors/prime-factors": {
    title: "Stacking boxes",
    text: [
      "A shop stacks 360 boxes in a block. First, the manager writes 360 as a product of primes.",
      "What is it?",
    ],
    back: { text: "Write 360 as a product of primes, in index form." },
  },
  "gf-factors/hcf-lcm": {
    title: "Two buses",
    text: [
      "Bus A leaves every 12 minutes, and bus B every 18 minutes. Both leave at 9 am.",
      "When do they next leave together?",
    ],
    back: { text: "Buses every 12 and 18 minutes from 9 am. Next together?" },
  },
  "gf-factors/listing": {
    title: "The menu",
    text: ["A café has 3 starters and 4 mains.", "How many different two-course meals are there?"],
    back: { text: "3 starters, 4 mains. How many different two-course meals?" },
  },

  // Expressions and indices.
  "gf-expressions-2/expand": {
    title: "The new patio",
    text: [
      "A square patio, x m wide, is made 5 m longer and 3 m narrower.",
      "What is its area, without brackets?",
    ],
    back: { text: "The patio is $(x + 5)$ by $(x - 3)$ m. Expand and simplify its area." },
  },
  "gf-expressions-2/factorise-quadratics": {
    title: "The rug",
    text: ["A rectangular rug has an area of $x^2 + 7x + 12$ m².", "How long are its sides?"],
    back: { text: "The rug's area is $x^2 + 7x + 12$. Factorise it." },
  },
  "gf-expressions-2/difference-of-squares": {
    title: "The square frame",
    text: [
      "A square frame is cut from a square of side x. The hole is 7 by 7. So the frame's area is $x^2 - 49$.",
      "How else can we write it?",
    ],
    back: { text: "The frame's area is $x^2 - 49$. Factorise it." },
  },
  "gf-expressions-2/indices": {
    title: "The tiles",
    text: [
      "A tile is $3x^4$ cm long and $5x^2$ cm wide.",
      "What is its area, as simply as possible?",
    ],
    back: { text: "The tile is $3x^4$ by $5x^2$. Simplify $3x^4 \\times 5x^2$." },
  },

  // Fractions, decimals and percentages.
  "gf-fdp/decimals-fractions": {
    title: "The recipe",
    text: [
      "A recipe needs 0.375 kg of butter. The packs are labelled in fractions of a kilogram.",
      "What fraction is 0.375?",
    ],
    back: { text: "Write 0.375 as a fraction in its simplest form." },
  },
  "gf-fdp/fraction-of": {
    title: "The savings",
    text: [
      "Sam has spent $\\frac34$ of her savings. That was £60.",
      "How much did she start with?",
    ],
    back: { text: "Sam spent $\\frac34$ of her savings: £60. Her savings?" },
  },
  "gf-fdp/percent-of": {
    title: "Pay rise",
    text: ["A wage of £420 a week rises by 3%.", "What is the new wage?"],
    back: { text: "£420 a week rises by 3%. The new wage?" },
  },

  // Probability.
  "gf-probability-1/frequency-trees": {
    title: "The school trip",
    text: [
      "100 pupils choose a trip. 60 are boys, and 35 of them choose the zoo. 25 girls choose the zoo.",
      "How many girls choose the museum?",
    ],
    back: { text: "How many girls chose the museum?" },
  },
  "gf-probability-1/expected": {
    title: "The fair",
    text: [
      "At a fair, a fair dice is rolled 300 times. You win a prize on a six.",
      "How many prizes should the fair expect to give?",
    ],
    back: { text: "A fair dice, 300 rolls. How many sixes to expect?" },
  },
  "gf-probability-1/relative-frequency": {
    title: "The drawing pin",
    text: [
      "A drawing pin is dropped 200 times. It lands point up 130 times.",
      "What is the chance it lands point up?",
    ],
    back: { text: "130 point up in 200 drops. Estimate P(point up)." },
  },
  "gf-probability-1/sum-to-one": {
    title: "The biased spinner",
    text: [
      "A spinner lands on red with 0.2, and blue with 0.35. Green and yellow are equally likely.",
      "What is P(green)?",
    ],
    back: { text: "Red 0.2, blue 0.35; green and yellow equal. P(green)?" },
  },
  "gf-probability-1/large-samples": {
    title: "Is it biased?",
    text: [
      "Amir rolls a dice 12 times and gets three 6s. Bea rolls it 600 times and gets 104.",
      "Whose estimate is better?",
    ],
    back: { text: "Amir: 3 sixes in 12. Bea: 104 in 600. More reliable?" },
  },
  "gf-probability-1/sample-space": {
    title: "Two dice",
    text: [
      "In a board game, you roll two dice and add them. You need a total of 8.",
      "What is the chance?",
    ],
    back: { text: "Two fair dice. Probability of a total of 8?" },
  },

  // Powers and roots.
  "gf-powers/powers": {
    title: "The chain message",
    text: [
      "A message goes to 3 people. Each sends it to 3 more, and so on, for 5 rounds.",
      "How many get it in round 5?",
    ],
    back: { text: "Round 5 is $3^5$ people. Work it out." },
  },
  "gf-powers/roots": {
    title: "The square garden",
    text: ["A square garden has an area of 196 m².", "How long is each side?"],
    back: { text: "A square garden: 196 m². Its side length?" },
  },
  "gf-powers/recognise": {
    title: "The tournament",
    text: [
      "A tournament has 81 players. Each round, a third of them go through: 81, 27, 9, 3, 1.",
      "How do we write 81 as a power of 3?",
    ],
    back: { text: "Write 81 as a power of 3." },
  },
  "gf-powers/with-roots": {
    title: "The shortcut",
    text: [
      "A path cuts across a field, 3 m one way and 4 m the other. Its length is $\\sqrt{3^2 + 4^2}$ m.",
      "How long is it?",
    ],
    back: { text: "Work out $\\sqrt{3^2 + 4^2}$." },
  },
  "gf-powers/indices": {
    title: "Halving the bacteria",
    text: [
      "A dish has $2^3 = 8$ cells. Going back in time, each hour halves them: $2^2$, $2^1$, $2^0$, $2^{-1}$.",
      "What do $2^0$ and $2^{-1}$ mean?",
    ],
    back: { text: "Write the value of $2^0$ and $2^{-1}$." },
  },
  "gf-powers/exact-fractions": {
    title: "The pizza",
    text: [
      "Ali eats $\\frac23$ of a pizza and Ben eats $\\frac15$. A calculator shows 0.8666666…",
      "How much did they eat, exactly?",
    ],
    back: { text: "$\\frac23 + \\frac15$, as a fraction in its simplest form?" },
  },
  "gf-powers/exact-pi": {
    title: "The coaster",
    text: [
      "A round coaster has a radius of 5 cm. A calculator says its area is 78.5398… cm².",
      "What is it exactly, in terms of π?",
    ],
    back: { text: "The coaster's radius is 5 cm. Find its area, in terms of π." },
  },

  // Equations.
  "gf-equations/one-side": {
    title: "The taxi",
    text: [
      "A taxi charges £5 a mile, minus a £7 discount. Your ride costs £23.",
      "How many miles was it?",
    ],
    back: { text: "The ride: $5x - 7 = 23$. Solve it." },
  },
  "gf-equations/both-sides": {
    title: "Two phone plans",
    text: [
      "Plan A costs £5 plus £2 a GB. Plan B costs £17 plus 50p a GB.",
      "For how much data do they cost the same?",
    ],
    back: { text: "Plans: $5 + 2x = 17 + 0.5x$. When equal?" },
  },
  "gf-equations/brackets": {
    title: "Concert tickets",
    text: [
      "Four friends each pay for a ticket plus a £3 booking fee. They pay £68 in all.",
      "How much is a ticket?",
    ],
    back: { text: "$4(t + 3) = 68$. The ticket price?" },
  },
  "gf-equations/form": {
    title: "The kite",
    text: [
      "A triangle on a kite has angles $x$, $2x$ and $3x + 30$.",
      "How big is the largest angle?",
    ],
    back: { text: "Angles $x$, $2x$ and $3x + 30$. The largest angle?" },
  },

  // Area and volume.
  "gf-area/area": {
    title: "The flower bed",
    text: [
      "A flower bed has an area of 32 m². A bag of compost covers 5 m².",
      "How many bags do you need?",
    ],
    back: { text: "A 32 m² bed; a bag covers 5 m². Bags?" },
  },
  "gf-area/prisms": {
    title: "The chocolate bar",
    text: [
      "A chocolate bar is a triangular prism. Its end has base 4 cm and height 3 cm, and it's 20 cm long.",
      "What is its volume?",
    ],
    back: { text: "Find the chocolate bar's volume." },
  },
  "gf-area/cylinders": {
    title: "The tin of soup",
    text: [
      "A soup tin has a radius of 4 cm and a height of 11 cm.",
      "Does it hold 500 cm³ of soup?",
    ],
    back: { text: "Radius 4 cm, height 11 cm. Does it hold 500 cm³?" },
  },

  // Ratio.
  "gf-ratio-1/fractions-in-ratio": {
    title: "The class",
    text: [`In a class, boys${R}girls is 3${R}5.`, "What fraction of the class are girls?"],
    back: { text: "Boys : girls = 3 : 5. What fraction are girls?" },
  },
  "gf-ratio-1/fraction-of-another": {
    title: "Screen time",
    text: [
      "Kai spends 40 minutes of his 2-hour evening gaming.",
      "What fraction of the evening is that?",
    ],
    back: { text: "40 minutes of a 2-hour evening. What fraction?" },
  },
  "gf-ratio-1/notation": {
    title: "The recipe",
    text: [
      "A recipe uses 400 g of flour and 1.5 kg of potatoes.",
      "What is the ratio of flour to potatoes, as simply as possible?",
    ],
    back: { text: "400 g flour : 1.5 kg potatoes, simplest form?" },
  },
  "gf-ratio-1/part-part": {
    title: "The prize",
    text: [`Ali and Ben share a £120 prize in the ratio 3${R}5.`, "How much does each get?"],
    back: { text: "Ali and Ben share a £120 prize in 3 : 5. How much each?" },
  },
  "gf-ratio-1/part-whole": {
    title: "The orange drink",
    text: [
      "Orange squash is $\\frac15$ of a drink. The rest is water.",
      "What is the ratio of water to squash?",
    ],
    back: { text: "Squash is $\\frac15$ of the drink. Water : squash?" },
  },

  // Rounding and estimating.
  "gf-rounding/estimate": {
    title: "Is the calculator right?",
    text: [
      "A builder works out $\\dfrac{48.7 \\times 3.1}{0.52}$ for some tiles. The calculator says 290.3.",
      "Is that about right?",
    ],
    back: { text: "Estimate $\\dfrac{48.7 \\times 3.1}{0.52}$, rounding each to 1 s.f." },
  },
  "gf-rounding/decimal-places": {
    title: "The bill",
    text: [
      "Three friends split a £47 bill. The calculator shows 15.666666…",
      "How much does each pay?",
    ],
    back: { text: "£47 split between 3. Each share to 2 d.p.?" },
  },
  "gf-rounding/significant-figures": {
    title: "Big and small",
    text: [
      "A stadium holds 54 837 people. A grain of sand weighs 0.000674 g.",
      "How do we round each to 2 significant figures?",
    ],
    back: { text: "54 837 and 0.000674, each to 2 s.f.?" },
  },
  "gf-rounding/error-intervals": {
    title: "The plank",
    text: ["A plank is 2.4 m long, to 1 decimal place.", "How long could it really be?"],
    back: { text: "The plank, $l$, is 2.4 m to 1 d.p. Its error interval?" },
  },
  "gf-rounding/truncation": {
    title: "The chopped number",
    text: [
      "A scale's display shows only 1 decimal place. It chops off the rest, so 3.89 shows as 3.8.",
      "It shows 3.8. What could it be?",
    ],
    back: { text: "It shows 3.8, chopped to 1 d.p. Error interval?" },
  },
  "gf-rounding/limits": {
    title: "The fence",
    text: [
      "A fence panel is 1.8 m long, to 1 decimal place. You put 10 in a row.",
      "What is the greatest the fence could be?",
    ],
    back: { text: "10 panels, each 1.8 m to 1 d.p. Greatest total?" },
  },
  "gf-rounding/standard-form": {
    title: "The Sun",
    text: [
      "The Sun is 150 000 000 km from Earth.",
      "How do scientists write that in standard form?",
    ],
    back: { text: "The Sun is 150 000 000 km away. In standard form?" },
  },
  "gf-rounding/calculate": {
    title: "The stadium",
    text: [
      "$3 \\times 10^4$ fans each have $5 \\times 10^6$ bytes of photos.",
      "How many bytes is that in all?",
    ],
    back: { text: "$(3 \\times 10^4) \\times (5 \\times 10^6)$ in standard form?" },
  },

  // Sequences.
  "gf-sequences/term-to-term": {
    title: "The savings jar",
    text: ["Mia has £5 in a jar. She adds £3 every week.", "How much will she have after 6 weeks?"],
    back: { text: "Mia has £5 and adds £3 a week. How much after 6 weeks?" },
  },
  "gf-sequences/position-to-term": {
    title: "The seats",
    text: ["In a theatre, row n has $4n - 1$ seats.", "How many seats are in row 100?"],
    back: { text: "Row n has $4n - 1$ seats. Work out row 100." },
  },
  "gf-sequences/special-numbers": {
    title: "Patterns of dots",
    text: [
      "Dots make triangles: 1, 3, 6, 10, … and squares: 1, 4, 9, 16, …",
      "Can a number of dots make both?",
    ],
    back: { text: "A number of dots that makes a square and a triangle?" },
  },
  "gf-sequences/arithmetic-geometric": {
    title: "Bea's savings",
    text: [
      "Bea's savings go £100, £110, £121, £133.10, …",
      "What kind of sequence is it? What comes next?",
    ],
    back: { text: "100, 110, 121, 133.1: what type? The next term?" },
  },
  "gf-sequences/fibonacci": {
    title: "Rabbits",
    text: [
      "Rabbit pairs grow like Fibonacci: each month is the last two months added. Start with $a$, then $b$.",
      "How many in month 4?",
    ],
    back: { text: "The first two months are $a$ and $b$. Find month 4." },
  },
  "gf-sequences/quadratic-sequences": {
    title: "Growing squares",
    text: ["Square patios use 4, 9, 16, 25, … tiles.", "Is the sequence linear or quadratic?"],
    back: { text: "Tiles: 4, 9, 16, 25. Linear or quadratic? Why?" },
  },
  "gf-sequences/nth-term": {
    title: "Table seats",
    text: ["Tables in a row seat 5, 8, 11, 14, … people.", "What is the rule for n tables?"],
    back: { text: "5, 8, 11, 14 seats. The nth term?" },
  },

  // Data.
  "gf-data/categorical": {
    title: "The survey",
    text: [
      "60 pupils choose their favourite sport. 24 choose football.",
      "How big is football's slice of a pie chart?",
    ],
    back: { text: "60 pupils; 24 chose football. Football's angle?" },
  },
  "gf-data/discrete": {
    title: "Goals per match",
    text: [
      "A bar chart shows a team's goals in each of 20 matches.",
      "How many goals did they score in all?",
    ],
    back: { text: "How many goals in total?" },
  },
  "gf-data/time-series": {
    title: "Ice cream sales",
    text: [
      "A café records its ice cream sales every three months, for two years.",
      "What do the sales do over time?",
    ],
    back: { text: "Describe the trend and the pattern in ice cream sales." },
  },
  "gf-data/grouped": {
    title: "Pupil heights",
    text: ["30 pupils' heights are grouped in a table.", "How many are from 150 cm up to 170 cm?"],
    back: { text: "From 150 cm up to 170 cm: how many pupils?" },
  },
  "gf-data/frequency-polygons": {
    title: "Two classes",
    text: [
      "Two classes' test marks are drawn as frequency polygons on one grid.",
      "How do we compare the classes?",
    ],
    back: { text: "Compare the two classes' frequency polygons." },
  },
  "gf-data/histograms": {
    title: "The heights again",
    text: ["The pupils' heights go on a histogram.", "What must it have?"],
    back: { text: "A histogram of the heights must have…" },
  },
  "gf-data/sampling": {
    title: "The dinner survey",
    text: [
      "A school wants to know if pupils like the dinners. The head asks 20 pupils in the dinner queue.",
      "Is that fair?",
    ],
    back: { text: "The head asks 20 in the dinner queue. Why biased?" },
  },

  // Ratio in context.
  "gf-ratio-2/applying": {
    title: "Holiday money",
    text: ["£1 is worth €1.15. You change £240 for a holiday.", "How many euros do you get?"],
    back: { text: "£1 = €1.15. How many euros for £240?" },
  },
  "gf-ratio-2/multiplicative": {
    title: "Rope and cable",
    text: ["A rope is $\\frac25$ the length of a cable.", "What is the ratio of rope to cable?"],
    back: { text: "A rope is $\\frac25$ of a cable's length. Rope : cable?" },
  },
  "gf-ratio-2/equal-ratios": {
    title: "Is it the same mix?",
    text: [
      "Recipe A uses 3 cups of oats to 2 of milk. Recipe B uses 7.5 cups of oats to 5 of milk.",
      "Is it the same mix?",
    ],
    back: { text: "Are 3 : 2 and 7.5 : 5 in proportion?" },
  },
  "gf-ratio-2/linear-functions": {
    title: "Paint mixes",
    text: [
      `Paint is red${R}white in the ratio 1${R}3. You plot white against red for different amounts.`,
      "What does the graph look like?",
    ],
    back: { text: "Red : white = 1 : 3. Describe the graph and its equation." },
  },

  // Percentages.
  "gf-percentages/change": {
    title: "The price rise",
    text: ["A season ticket rose from £480 to £516.", "By what percentage did it go up?"],
    back: { text: "£480 rose to £516. The percentage increase?" },
  },
  "gf-percentages/over-100": {
    title: "The house",
    text: [
      "A house was bought for £150 000. It is now worth 160% of that.",
      "What is it worth now?",
    ],
    back: { text: "A £150 000 house is now worth 160% of that. Value?" },
  },
  "gf-percentages/reverse": {
    title: "Before the sale",
    text: [
      "A coat costs £42 after 30% off. Most people add 30% back on.",
      "What did it cost before the sale?",
    ],
    back: { text: "£42 after a 30% reduction. The original price?" },
  },
  "gf-percentages/simple-interest": {
    title: "Saving up",
    text: ["£2500 is saved at 3% simple interest a year.", "How long until it earns £450?"],
    back: { text: "£2500 at 3% simple interest. Years to earn £450?" },
  },

  // Measures.
  "gf-measures/units": {
    title: "The road trip",
    text: ["A journey is 3.6 km, then 850 m, then 1.2 km.", "How far is it in metres?"],
    back: { text: "3.6 km, 850 m and 1.2 km: total in metres?" },
  },
  "gf-measures/compound": {
    title: "Which is faster?",
    text: [
      "A cyclist goes 12 km in 40 minutes. A runner goes 100 m in 12.5 seconds.",
      "Who is faster?",
    ],
    back: { text: "Cyclist: 12 km in 40 min. Runner: 100 m in 12.5 s. Faster?" },
  },
  "gf-measures/area-volume-units": {
    title: "The carpet",
    text: [
      "A room's floor is 12 m². The carpet tiles are measured in cm².",
      "How many cm² is the floor?",
    ],
    back: { text: "Write 12 m² in cm²." },
  },

  // Constructions and maps.
  "gf-constructions/scale": {
    title: "The walk",
    text: [
      `A map's scale is 1${R}25 000. A path is 8 cm on the map.`,
      "How long is the real path, in km?",
    ],
    back: { text: `1${R}25 000; 8 cm on the map. Real length in km?` },
  },
  "gf-constructions/constructions": {
    title: "A fair place to meet",
    text: [
      "Two friends live at A and B. They want to meet just as far from each home.",
      "How do we draw every place they could meet?",
    ],
    back: { text: "Construct the perpendicular bisector of AB. How?" },
  },
  "gf-constructions/loci": {
    title: "The goat",
    text: ["A goat is tied to a post in a field with a 2 m rope.", "Where can the goat reach?"],
    back: { text: "A goat on a 2 m rope. Which region can it reach?" },
  },
  "gf-constructions/measure": {
    title: "The ramp angle",
    text: [
      "A protractor on a ramp's drawing reads 50 on one scale and 130 on the other. The angle is obtuse.",
      "How big is it?",
    ],
    back: { text: "It shows 50 and 130; the angle is obtuse. Size?" },
  },
  "gf-constructions/maps": {
    title: "The house plan",
    text: [
      "A house plan uses 1 cm to 2 m. The kitchen is 2.5 cm by 2 cm on the plan.",
      "What is the real floor area?",
    ],
    back: { text: "1 cm to 2 m; kitchen 2.5 cm by 2 cm. Real area?" },
  },
  "gf-constructions/bearings": {
    title: "The lighthouse",
    text: [
      "A ship sails from the lighthouse at A on a bearing of 060°.",
      "What is the bearing of A from the ship?",
    ],
    back: { text: "A ship sails 060° from A. A from the ship?" },
  },

  // Simultaneous equations and inequalities.
  "gf-simultaneous/elimination": {
    title: "Café prices",
    text: [
      "3 coffees and 2 teas cost £10.50. 3 coffees and 1 tea cost £9.",
      "What do a coffee and a tea cost?",
    ],
    back: { text: "3 coffees, 2 teas: £10.50. 3 coffees, 1 tea: £9. Prices?" },
  },
  "gf-simultaneous/substitution": {
    title: "Ages",
    text: ["Amy is 4 years older than Ben. Their ages add up to 30.", "How old is each?"],
    back: { text: "$a = b + 4$ and $a + b = 30$. How old is each?" },
  },
  "gf-simultaneous/graphs": {
    title: "Two taxis",
    text: [
      "Taxi A costs $y = x + 4$ pounds for x miles. Taxi B costs $y = 2x + 1$.",
      "When do they cost the same?",
    ],
    back: { text: "Use the graph to find when the taxis cost the same." },
  },
  "gf-simultaneous/inequalities": {
    title: "The budget",
    text: [
      "You have £20. The bus is £3.50, and cinema tickets are £4 each.",
      "How many tickets can you afford?",
    ],
    back: { text: "Solve $4t + 3.5 \\le 20$. How many £4 tickets?" },
  },

  // Averages and spread.
  "gf-averages/averages": {
    title: "The salaries",
    text: [
      "A small firm pays £18k, £20k, £21k, £22k and £99k. The boss says the mean pay is fair.",
      "Is it?",
    ],
    back: { text: "Pay: £18k, £20k, £21k, £22k, £99k. Is the mean fair?" },
  },
  "gf-averages/grouped": {
    title: "Homework times",
    text: [
      "20 pupils' homework times are grouped in a table.",
      "About how long does a pupil spend, on average?",
    ],
    back: { text: "Work out an estimate for the mean homework time." },
  },
  "gf-averages/range-outliers": {
    title: "Two teams",
    text: [
      "Team A scores 12, 14, 15, 15, 16. Team B scores 5, 10, 15, 20, 25.",
      "How do the teams compare?",
    ],
    back: { text: "Compare the scores of Team A and Team B." },
  },
  "gf-averages/populations": {
    title: "The survey report",
    text: [
      "50 pupils from a school of 1000 have a mean screen time of 3.2 hours a day.",
      "What can we say about the whole school?",
    ],
    back: { text: "What can you say about the whole school?" },
  },
  "gf-averages/correlation": {
    title: "Revision and results",
    text: [
      "A scatter graph shows pupils' hours of revision against their test scores.",
      "Does revising cause higher scores?",
    ],
    back: { text: "Describe the correlation. Does revising cause higher scores?" },
  },
  "gf-averages/best-fit": {
    title: "Predict a score",
    text: [
      "A line of best fit links hours of revision to test scores, for 1 to 8 hours.",
      "Can it predict the score for 20 hours?",
    ],
    back: { text: "Why is it unwise to estimate the score for 20 hours?" },
  },

  // Proportion.
  "gf-proportion/direct": {
    title: "Pens",
    text: ["6 pens cost £4.20.", "How much do 10 pens cost?"],
    back: { text: "6 pens cost £4.20. Work out the cost of 10 pens." },
  },
  "gf-proportion/inverse": {
    title: "Painting a fence",
    text: ["4 painters take 6 hours to paint a fence.", "How long would 3 painters take?"],
    back: { text: "4 painters take 6 hours. How long would 3 painters take?" },
  },
  "gf-proportion/graphs": {
    title: "The spring",
    text: [
      "A spring's stretch is in direct proportion to the mass on it. 3 kg stretches it 15 cm.",
      "How far does 7 kg stretch it?",
    ],
    back: { text: "Stretch $\\propto$ mass. 15 cm for 3 kg. Stretch for 7 kg, in cm?" },
  },
  "gf-proportion/interpret": {
    title: "The balloon",
    text: [
      "The pressure of the gas in a balloon is inversely proportional to its volume.",
      "What happens to the pressure when the volume doubles?",
    ],
    back: { text: "Pressure $P \\propto \\frac1V$. The volume $V$ doubles. What happens to $P$?" },
  },

  // Circles.
  "gf-circles/vocabulary": {
    title: "The pizza",
    text: [
      "A pizza is cut straight across, not through the middle.",
      "What is the smaller piece called?",
    ],
    back: { text: "The region between a chord and the minor arc is the" },
  },
  "gf-circles/circumference-area": {
    title: "The round table",
    text: ["A round table top is 1.2 m across.", "What is its area?"],
    back: { text: "A round table top. Its area, to 2 d.p.?" },
  },
  "gf-circles/composite": {
    title: "The running track",
    text: [
      "A running track is a 100 m by 60 m rectangle with a semicircle on each short end.",
      "What area is inside it?",
    ],
    back: { text: "What area is inside the running track?" },
  },
  "gf-circles/spheres": {
    title: "The football",
    text: ["A football has a radius of 11 cm.", "How much air does it hold?"],
    back: { text: "A football. Work out its volume." },
  },
  "gf-circles/cones-pyramids": {
    title: "The ice-cream cone",
    text: [
      "An ice-cream cone has a radius of 3 cm and a height of 10 cm.",
      "How much ice cream fits inside?",
    ],
    back: { text: "An ice-cream cone. Work out its volume." },
  },
  "gf-circles/arcs": {
    title: "The pizza crust",
    text: [
      "A pizza of radius 15 cm is cut into 72° slices.",
      "How long is the crust on one slice?",
    ],
    back: { text: "A pizza slice. How long is the crust?" },
  },
  "gf-circles/sectors": {
    title: "The lawn sprinkler",
    text: ["A sprinkler turns through 135° and reaches 4 m.", "What area of lawn does it water?"],
    back: { text: "A garden sprinkler. What area does it water?" },
  },
  "gf-circles/sector-angle": {
    title: "The fan",
    text: ["A paper fan is 6 cm long. Its curved edge is 5π cm.", "How wide does it open?"],
    back: { text: "A fan opens to this arc. Find its angle." },
  },

  // Quadratics.
  "gf-quadratics/factorising": {
    title: "The garden",
    text: ["A garden is $x$ m wide and $(x + 3)$ m long. Its area is 28 m².", "How wide is it?"],
    back: { text: "A garden is $x$ by $x + 3$, area 28 m². Width?" },
  },
  "gf-quadratics/from-graph": {
    title: "The underwater drone",
    text: [
      "An underwater drone's height is $y = x^2 - 2x - 3$ metres, after x seconds. The surface is y = 0.",
      "When is it at the surface?",
    ],
    back: { text: "Use the graph to solve $x^2 - 2x - 3 = 0$." },
  },
  "gf-quadratics/roots-intercepts": {
    title: "The underwater drone",
    text: [
      "An underwater drone's height is $y = x^2 - 2x - 3$ metres, after x seconds. The surface is y = 0.",
      "Where does it start? When does it surface?",
    ],
    back: { text: "Write down the roots and the $y$-intercept of $y = x^2 - 2x - 3$." },
  },
  "gf-quadratics/turning-points": {
    title: "The dip",
    text: ["A skate ramp dips along $y = x^2 - 2x - 3$.", "Where is its lowest point?"],
    back: { text: "Write down the turning point of $y = x^2 - 2x - 3$." },
  },
  "gf-quadratics/deduce-roots": {
    title: "The valley",
    text: [
      "A valley's floor follows $y = x^2 + 2x - 8$, where y = 0 is the river.",
      "Where does it meet the river?",
    ],
    back: { text: "Sketch $y = x^2 + 2x - 8$. Where does it cross the $x$-axis?" },
  },

  // Rates.
  "gf-rates/units": {
    title: "The cheetah",
    text: ["A cheetah runs at 30 m/s. A car on the motorway goes 110 km/h.", "Which is faster?"],
    back: { text: "Cheetah 30 m/s, car 110 km/h. Which is faster?" },
  },
  "gf-rates/speed": {
    title: "The train timetable",
    text: [
      "A train leaves at 09:40 and arrives at 11:25. It goes 210 km.",
      "What is its average speed?",
    ],
    back: { text: "210 km from 09:40 to 11:25. Work out the average speed." },
  },
  "gf-rates/pay-pricing": {
    title: "The job offer",
    text: [
      "Job A pays £432 for a 36-hour week. Job B pays £11.75 an hour.",
      "Which pays more per hour?",
    ],
    back: { text: "Job A pays £432 for 36 hours; Job B £11.75 an hour. Which pays more per hour?" },
  },
  "gf-rates/density": {
    title: "The gold bar",
    text: ["A gold bar is 2 cm by 5 cm by 10 cm. Its mass is 1930 g.", "What is its density?"],
    back: { text: "A gold bar: 1930 g, 2 cm × 5 cm × 10 cm. Density?" },
  },
  "gf-rates/pressure": {
    title: "Snowshoes",
    text: [
      "A 600 N walker sinks into snow in boots (0.03 m²) but not in snowshoes (0.2 m²).",
      "What is the pressure each time?",
    ],
    back: { text: "600 N on boots (0.03 m²) and snowshoes (0.2 m²). Pressures?" },
  },
  "gf-rates/rate-of-change": {
    title: "The cyclist",
    text: [
      "A graph shows a cyclist's distance against time: a straight line through (0, 0) and (5, 10).",
      "How fast is she going?",
    ],
    back: { text: "Work out the gradient and say what it represents." },
  },

  // Pythagoras and trigonometry.
  "gf-trigonometry/pythagoras": {
    title: "The ladder",
    text: [
      "A 5 m ladder leans on a wall. Its foot is 1.5 m from the wall.",
      "How high up the wall does it reach?",
    ],
    back: { text: "A 5 m ladder, foot 1.5 m from the wall. How high does it reach, to 2 d.p.?" },
  },
  "gf-trigonometry/length": {
    title: "The ramp",
    text: ["A ramp is 5 m long and slopes at 12°.", "How high does it rise?"],
    back: { text: "A 5 m ramp at 12°. How high does it rise, to 3 s.f.?" },
  },
  "gf-trigonometry/angle": {
    title: "The roof pitch",
    text: ["A roof rises 2.4 m over 6 m across.", "What angle does it make with the horizontal?"],
    back: { text: "The roof rises 2.4 m over 6 m. Find the angle, to 1 d.p." },
  },
  "gf-trigonometry/exact-sin-cos": {
    title: "The playground slide",
    text: [
      "A slide slopes at 60° to the ground. Its length times $\\cos 60°$ gives the ground it covers. There's no calculator.",
      "What is $\\cos 60°$?",
    ],
    back: { text: "Write down the exact value of $\\cos 60°$." },
  },
  "gf-trigonometry/exact-tan": {
    title: "The steep ramp",
    text: [
      "A ramp slopes at 60°. Its height is its run times $\\tan 60°$. There's no calculator.",
      "What is $\\tan 60°$, exactly?",
    ],
    back: { text: "Write down the exact value of $\\tan 60°$." },
  },

  // Graphs.
  "gf-graphs/linear-quadratic": {
    title: "The fountain",
    text: ["A fountain's water follows $y = -x^2 + 4$.", "What shape is its graph?"],
    back: { text: "Match $y = -x^2 + 4$ to its graph." },
  },
  "gf-graphs/cubic": {
    title: "The cube tanks",
    text: [
      "A cube tank with sides x m holds $y = x^3$ m³ of water.",
      "What shape is the graph of $y = x^3$?",
    ],
    back: { text: "Sketch $y = x^3$. The shape:" },
  },
  "gf-graphs/reciprocal": {
    title: "Sharing a prize",
    text: [
      "£1000 is shared by x people, so each gets $\\frac{1000}{x}$ pounds.",
      "What happens as more and more people share it?",
    ],
    back: { text: "Each share is $\\frac{1000}{x}$. What happens as $x$ gets very large?" },
  },
  "gf-graphs/distance-time": {
    title: "The walk to the shop",
    text: [
      "Sam walks 2 km to a shop in 20 minutes, stays 10 minutes, then walks home.",
      "How fast did he walk there?",
    ],
    back: { text: "What was his speed on the way to the shop, in km/h?" },
  },
  "gf-graphs/real-life": {
    title: "Filling the vase",
    text: [
      "Water pours into a vase at a steady rate. The vase is narrow at the bottom and wide at the top.",
      "How does the depth rise?",
    ],
    back: { text: "Narrow at the bottom, wide at the top. Sketch depth against time." },
  },

  // Growth and decay.
  "gf-growth-decay/growth": {
    title: "The rabbit warren",
    text: [
      "A warren has 200 rabbits. The number grows by 20% each year.",
      "How many rabbits will there be after 3 years?",
    ],
    back: { text: "How many rabbits after 3 years, to the nearest whole number?" },
  },
  "gf-growth-decay/decay": {
    title: "The car",
    text: [
      "A car costs £12 000. Its value falls by 15% each year.",
      "What is it worth after 4 years?",
    ],
    back: { text: "A £12 000 car loses 15% a year. Its value after 4 years?" },
  },
  "gf-growth-decay/compound-interest": {
    title: "Two savings accounts",
    text: [
      "You save £2000 for 5 years. Account A pays 3% simple interest. Account B pays 2.8% compound.",
      "Which pays more?",
    ],
    back: { text: "£2000 for 5 years: 3% simple or 2.8% compound?" },
  },

  // Probability.
  "gf-probability-2/venn": {
    title: "Football and tennis",
    text: [
      "30 pupils say which sports they play. The Venn diagram shows the results.",
      "What's the chance a pupil plays both?",
    ],
    back: { text: "Find P(Football ∩ Tennis), simplified." },
  },
  "gf-probability-2/trees": {
    title: "The late bus",
    text: [
      "The bus is late with a probability of 0.3 each day.",
      "What is the chance it is late on exactly one of two days?",
    ],
    back: { text: "Find the probability it is late on exactly one day." },
  },
  "gf-probability-2/sample-spaces": {
    title: "Spinner and dice",
    text: [
      "A game uses a spinner (A, B or C) and a dice. You win with B and an even number.",
      "What is the chance?",
    ],
    back: { text: "Find the probability of getting B and an even number." },
  },
  "gf-probability-2/independent": {
    title: "Penalties",
    text: [
      "Ana scores 80% of her penalties. Each kick is independent.",
      "What's the chance she scores all three of her next three?",
    ],
    back: { text: "Ana scores 80% of penalties. P(she scores all three)?" },
  },
  "gf-probability-2/dependent": {
    title: "Sweets from a bag",
    text: [
      "A bag has 3 red and 2 green sweets. Tom takes one, eats it, then takes another.",
      "What's the chance both are red?",
    ],
    back: { text: "Find the probability both are red, simplified." },
  },

  // Proof.
  "gf-proof/equation-identity": {
    title: "Two price tags",
    text: [
      "One shop's price is $3(x + 2)$; another's is $3x + 6$. A third says $3x + 2 = 11$.",
      "Which is always true?",
    ],
    back: { text: "Which is an identity? Give a reason." },
  },
  "gf-proof/show-equivalent": {
    title: "The garden path",
    text: [
      "A square garden of side $x + 3$ has a 3 m square cut out: $(x + 3)^2 - 9$ m².",
      "Is that the same as $x(x + 6)$?",
    ],
    back: { text: "After expanding, $(x + 3)^2 - 9$ becomes" },
  },
  "gf-proof/argument": {
    title: "Three days' steps",
    text: [
      "Lily walks a whole number of km on three days in a row: n, n + 1, then n + 2.",
      "Is her total always a multiple of 3?",
    ],
    back: { text: "Prove three consecutive whole numbers add to a multiple of 3. The key line:" },
  },

  // Vectors.
  "gf-vectors/column-vectors": {
    title: "The robot",
    text: ["A robot moves from P by 4 right and 3 up.", "What move takes it back?"],
    back: {
      text: "Write the vector that takes the robot back after $\\begin{pmatrix} 4 \\\\ 3 \\end{pmatrix}$.",
    },
  },
  "gf-vectors/add-subtract": {
    title: "The drone",
    text: [
      "A drone flies $\\begin{pmatrix} 3 \\\\ 3 \\end{pmatrix}$, then $\\begin{pmatrix} 3 \\\\ -3 \\end{pmatrix}$.",
      "What single move does the same?",
    ],
    back: { text: "Write the single vector for the drone's whole journey." },
  },
  "gf-vectors/scalar": {
    title: "The boat",
    text: [
      "A boat makes 3 trips along **a** and goes back 2 along **b**. **a** is $\\begin{pmatrix} 2 \\\\ 1 \\end{pmatrix}$ and **b** is $\\begin{pmatrix} 1 \\\\ -2 \\end{pmatrix}$.",
      "Where does it end up?",
    ],
    back: {
      text: "**a** = $\\begin{pmatrix} 2 \\\\ 1 \\end{pmatrix}$, **b** = $\\begin{pmatrix} 1 \\\\ -2 \\end{pmatrix}$. Write 3**a** − 2**b** as a column vector. Its top number?",
    },
  },
  "gf-vectors/diagrams": {
    title: "The park paths",
    text: [
      "A park is a parallelogram OABC. One path goes O to A, **a**, and one O to C, **c**.",
      "What is the path from A to C?",
    ],
    back: { text: "Write $\\overrightarrow{AC}$ in terms of **a** and **c**." },
  },
};
