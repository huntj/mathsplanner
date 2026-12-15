# Proposal: pictures that show the method

Status: **agreed on 15 December 2026**, with the owner's answers below. Nothing is built yet. A
[sketch page](https://claude.ai/artifact/GuEY5KE4xJ6rLbt5XvRuZy) shows seven of the pictures,
step by step, as a class would see them: column adding and subtracting, the bus stop, the grid
with arrows, the bar model, the double number line and completing the square.

## In short

The owner asked for more pictures at the start of each lesson, where the method is first taught.
Examples:

- bar models for ratio;
- the column method for adding and subtracting;
- the bus stop method for short division;
- arrows for expanding brackets.

The aim is to find the best picture for each topic from Year 7 to GCSE Higher.

This proposal has five parts:

1. **A small set of pictures used again and again**, from Year 7 to GCSE Higher. The same picture
   grows with the maths: the bar model that shares £40 in the ratio 3 : 5 in Year 7 later solves
   reverse percentages and simultaneous equations. The grid that expands $(x + 3)(x + 2)$ in Year 8
   later factorises and completes the square.
2. **Pictures that build a step at a time.** Each click of the clicker adds one line of working and
   draws the matching part of the picture: one column of the column method, one digit of the bus
   stop, one box of the grid.
3. **Pictures drawn from the numbers.** A teacher writes `2.65 + 1.38`; the app works out the
   digits, carries and answer. A picture can't disagree with its working, and "More like this"
   can redraw it with new numbers.
4. **Where each picture goes**, unit by unit, Year 7 to GCSE Higher.
5. **A build plan in eight phases**, each a set of small PRs: teacher plans first, then the pupil
   lessons, then pictures pupils answer in.

The owner also asked for one change to display questions: **Just the maths**, a switch that shows
each question as the bare calculation, without the story around it (see "Just the maths" below).

## Decided with the owner

- **Expanding brackets: grid first.** The grid is the method. The numbered arrows are drawn over
  the brackets, in the colours of the boxes they fill, so pupils see the arrows as a shorthand for
  the grid.
- **Division: the bus stop only, for now.** Long division can come later if it is wanted.
- **Subtraction: exchange by crossing out**, the decomposition method most pupils learn in primary
  school.
- **Teacher plans first.** Every picture goes into the teacher plans (phases 2 to 6) before the
  pupil lessons (phase 7).
- **Interactive versions: yes.** Pupils answer in the pictures (phase 8).
- **Formula triangles stay, for now.** Speed, density and pressure keep the formula triangle, drawn
  as a picture, with the double number line beside it as the meaning behind it.
- **Just the maths** for display questions goes in the build plan as phase 1, since it is quick to
  start and stands alone.

## Why

### Where the lessons are now

An audit of the 403 teacher plans:

| Stage           |   Plans | Problem with a picture | Faded examples with a picture |
| --------------- | ------: | ---------------------: | ----------------------------: |
| Year 7          |      72 |               16 (22%) |                 4 of 216 (2%) |
| Year 8          |      51 |               12 (24%) |               15 of 153 (10%) |
| Year 9          |      38 |                8 (21%) |               18 of 114 (16%) |
| GCSE Foundation |     176 |                16 (9%) |                17 of 528 (3%) |
| GCSE Higher     |      66 |               14 (21%) |               25 of 198 (13%) |
| **All**         | **403** |           **66 (16%)** |           **79 of 1209 (7%)** |

The pictures that exist are mostly graphs, shapes and charts: the maths is already a picture there.
Pictures that show a method are missing. In 23 plans the working tells the teacher to draw
something, but nothing is drawn. Some examples:

- **Year 8, expanding two brackets:** "Draw a grid: one bracket down the side, one along the top",
  then "Multiply to fill all four boxes" gives "$x^2$, $2x$, $3x$, $6$". The grid is described,
  never shown.
- **Year 7, decimals:** "Line up the points, with zeros", then "Add column by column" gives
  "$3.95$". The columns are never shown.
- **Year 8 and GCSE Foundation, nth term:** "Write that times table under the sequence", with no
  sequence or times table drawn.
- **Year 9, combined probability:** "Draw the sample space grid", with no grid.

The pupil lessons have more pictures (24 bar models, 11 place value charts, 10 growing patterns),
but the teacher plans don't use them, and few change as the working goes on.

### What the evidence says

- **Use manipulatives and representations.** This is recommendation 2 of the Education Endowment
  Foundation's guidance, _Improving Mathematics in Key Stages Two and Three_ (2017). Its caveat
  matters as much: a picture is a tool, and what helps is how it is used. The guidance treats
  concrete, pictorial and abstract as a cycle, not a ladder: pupils move back and forth between
  them.
- **Pictures that show structure, from KS3.** The NCETM's KS3 mastery materials use
  representations to show structure, not only for lower attainers. Their algebra tiles work is
  built on an area model, the product of a tile's sides giving its value. Their algebra workshop
  notes that grid multiplication and area diagrams often show clearly why the rules for expanding
  work.
- **FOIL has a limit.** FOIL (First, Outer, Inner, Last) only works for two brackets of two terms
  each. It breaks down for $(x + 2)(x^2 + 3x + 1)$ or three brackets, which GCSE Higher asks for.
  The grid works for any size, and the arrows can be drawn on it.
- **Double number lines for proportion.** Küchemann, Hodgen and Brown (2014) argue that the double
  number line beats the ratio table because its numbers are in order, which pupils can see. They
  also warn against teaching it as a procedure.
- **How to show a picture.** Research on learning from pictures (Mayer's work on multimedia
  learning, and Sweller's on cognitive load) gives four rules. Show the picture and its words
  together, not on separate screens. Build it in small steps. Point to the part being worked on.
  Leave out decoration.

## The rules every picture follows

1. **One picture per idea, kept for years.** Pupils learn a picture once and then think with it. A
   new picture for every topic adds to what they must learn. The pictures are chosen so that each
   one carries forward (see the "spine" below).
2. **It builds with the working.** Each click adds one line of working and the matching part of the
   picture. The part just added is picked out. Earlier parts stay, in the normal colour.
3. **Side by side.** Picture on the left, working on the right on a projector; picture above the
   working on a phone. Never on separate screens.
4. **Colours mean the same everywhere.** The unknown, or the part being found, is always in the
   "find" colour. Carries and exchanges have one colour. A pair of things that match, such as a
   term and the box it fills, shares a colour. Colours come from the theme, so the pictures work in
   light and dark, and every colour also differs in another way (a label, a dash or a shape) so
   nothing depends on colour alone.
5. **Drawn from the numbers.** The teacher gives the numbers; the app draws the picture. Tests check
   the picture's answer matches the plan's answer.
6. **The picture fades.** It is used in full in the problem, I do and the first faded example.
   In the second and third faded examples, pupils fill in parts of it. You do has it as a choice,
   and the exit ticket leaves it out unless the picture is the question. This follows the
   concrete, pictorial, abstract cycle: the picture is a support to step back to, not a rule.
7. **Mistakes are drawn too.** Watch out shows the common mistake in the picture: a digit in the
   wrong column, a missing box in the grid, a bar split into the wrong number of parts.
8. **Few words.** Labels are one or two words, or maths. Any reason or explainer goes in Dot's
   bubble, as for all lesson text (part 4 of `lesson-interactive.md`).
9. **Phone, projector, print.** Each picture is checked at 390 × 844, at 1366 × 768 on a projector,
   in light and dark, and printed on a handout.

## The spine: six pictures that grow with the maths

Most topics can be taught with six pictures. Each one is met in Year 7 or 8 and reused up to GCSE
Higher.

### 1. Written methods (columns and the bus stop)

The column method for adding and subtracting, short and long multiplication, and short division
(the bus stop), each laid out as pupils write them in exercise books.

- **Adding:** digits in place value columns, with the decimal points in a line and zeros added
  where a number is shorter, shown faint. One click per column, right to left. A carried digit
  appears small under the answer line, in the carry colour, as in the national curriculum's
  written methods.
- **Subtracting:** the same, with an exchange shown by crossing out the digit and writing the new
  one small above it.
- **Multiplying:** short multiplication for one digit, and long multiplication with a row for each
  digit of the second number and a zero placeholder. The grid method for numbers sits beside it,
  as the link to expanding brackets.
- **Dividing:** the bus stop only, for now. One click per digit: how many times it goes, then the remainder
  carried small to the next digit. For decimals, zeros are added after the point and the remainder
  carries on. When a remainder repeats, both are circled: the repeat makes a recurring decimal.

Where: Year 7 calculating (integers, decimals, the four operations), Year 7 FDP ($\frac38$ as a
decimal by bus stop), Year 7 factors (prime factors by repeated division), GCSE Foundation place
value and calculation, Foundation FDP, Higher recurring decimals (the repeating remainder), and
standard form (multiplying the number parts).

### 2. The bar model

Bars of equal parts, braces for totals and parts, a "?" for the unknown, and labels in the bar or on
a brace. The existing `bars` picture becomes this.

- **Ratio:** one bar per person, with parts in the ratio. Then one part's value, then each share.
  Part : part and part : whole come from the same bar.
- **Fractions of amounts:** one bar split into the denominator's parts.
- **Percentages:** a bar of 100%, split into 10% parts. Percentage change adds or removes parts.
  Reverse percentages put the known amount on the 80% part and work back to one part, then 100%.
- **Equations:** $3x + 5 = 20$ as a bar of $3$ $x$-parts and a $5$, under a bar of 20.
- **Simultaneous equations:** two bars, such as 2 adults and 1 child cost £20 and 1 adult and 1
  child cost £13. The extra adult is the difference.
- **Comparison:** two bars, the difference marked, for "Ali has £12 more than Ben".

Where: Year 7 ratio, FDP and equations; Year 8 percentages, ratio and equations; Year 9 compound
change and simultaneous equations; GCSE Foundation ratio, ratio problems, percentages, growth and
decay, and simultaneous equations; Higher proportion.

### 3. The double number line and ratio table

Two number lines in step, one for each quantity, with 0 on both. It goes with the bar model for
proportion: the bar model shows parts, the double number line shows scaling.

- **Proportion:** 4 pens cost £3. Jumps of ×2 or ÷4 move along both lines together.
- **Rates and unit pricing:** best buy by finding one unit, or a common amount.
- **Speed, density and pressure:** distance on one line, time on the other, so the pupil sees
  speed as the distance for one hour. The formula triangle stays as the method for now (see the
  table below); the double number line sits beside it to show why it works.
- **Conversion:** miles and kilometres, pounds and euros.
- **Ratio tables:** the same pairs in a table with arrows for ×2 and ÷4, for pupils who prefer it.
  It uses the same data, so a teacher can switch between the two.

Where: Year 8 ratio and proportion, rates; Year 9 compound change and inverse proportion (where
the lines run opposite ways); GCSE Foundation proportion, compound measures and measures; Higher
proportion and rates of change.

### 4. The area model (grid and algebra tiles)

A rectangle split into parts: its sides are the factors and its area the product.

- **Multiplying numbers:** $23 \times 14$ as a grid of $20 + 3$ by $10 + 4$. This links long
  multiplication to algebra.
- **Collecting like terms:** algebra tiles ($x^2$, $x$ and 1 tiles, with negative tiles drawn
  hatched) grouped by shape.
- **Expanding one bracket:** $3(x + 4)$ as a 3 by $(x + 4)$ rectangle.
- **Expanding two brackets:** a 2 by 2 grid, one bracket down the side and one along the top, then
  one box per click. The arrows the owner asked for are drawn over the expression above the grid:
  four numbered arrows, each matching the colour of the box it fills. Pupils see FOIL and the grid
  as the same four products. For three-term brackets the grid becomes 2 by 3, and the arrows
  carry on.
- **Factorising:** the grid backwards: the boxes given, the sides to find.
- **Difference of two squares:** a square with a square corner cut out, cut and slid into a
  rectangle.
- **Completing the square:** $x^2 + 6x$ as an $x^2$ square and two $3x$ strips, with a missing
  $3 \times 3$ corner. Filling the corner is the $+ 9 - 9$.
- **Area of a trapezium, triangle and parallelogram:** the existing morph screens' still versions.

Where: Year 7 simplifying and substituting, Year 7 calculating, Year 8 expressions, Year 9
factorising, GCSE Foundation expressions, expanding and factorising, and quadratics; Higher
expressions and proof, and quadratics.

### 5. The number line (and two-coloured counters)

The existing number line picture, used more.

- **Negative numbers:** jumps for adding and subtracting. Two-coloured counters for why
  subtracting a negative adds: a zero pair added, then a negative counter taken away.
- **Rounding and error intervals:** the number between the two values it could round to, and the
  halfway mark.
- **Inequalities:** filled and open circles (exist).
- **Sequences:** jumps of the difference over the terms, with the times table under them for the
  nth term.

Where: Year 7 place value, calculating, rounding and sequences; Year 8 expressions (nth term);
GCSE Foundation negative numbers, rounding, sequences and inequalities; Higher bounds.

### 6. The function machine (and balance)

A row of boxes joined by arrows, such as $x \to \times 3 \to + 5 \to 20$, then run backwards to
undo it. It shows inverse operations, solving, substituting and rearranging formulae with one
picture, and later composite and inverse functions. The existing `machine` screen is interactive;
this is the still version for the board, building one box per click. The balance stays for
equations with the unknown on both sides.

Where: Year 7 sequences and equations, Year 7 simplifying and substituting, Year 8 formulae and
equations (rearranging), GCSE Foundation formulae and equations, Higher functions.

## Other pictures, topic by topic

These are used in fewer units, but are the clearest way to show their method.

| Picture                           | Shows                                                                                                                                                     | Where                                                                      |
| --------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------- |
| Factor tree and prime Venn        | Prime factors as a tree. For HCF and LCM, the primes go in a Venn diagram: HCF from the middle, LCM from all of it.                                       | Year 7 factors, GCSE Foundation factors, primes and listing                |
| Fraction bars and fraction area   | Equivalent fractions as bars cut further. $\frac23 \times \frac34$ as an area. Dividing by a fraction as "how many fit".                                  | Year 7 calculating (fractions, mixed numbers), Foundation FDP              |
| Hundred square                    | Fractions, decimals and percentages as the same shading (exists as `grid`).                                                                               | Year 7 FDP, Year 8 percentages                                             |
| Place value slider                | Digits moving across the columns when ×10, ÷10, and for standard form.                                                                                    | Year 7 place value, Year 8 standard form                                   |
| Area and volume units             | 1 m² as a 100 by 100 grid of cm² squares, 1 cm³ as 1000 mm³: why the conversion is 10 000 and not 100.                                                    | Year 7 measures, Foundation measures                                       |
| Squares on the sides              | Pythagoras as three squares on a right-angled triangle, the two small ones filling the big one.                                                           | Year 9, Foundation and Higher Pythagoras                                   |
| Labelled triangle for trig        | Hypotenuse, opposite and adjacent named from the angle, each in its own colour, with the ratio's two sides picked out.                                    | Year 9 trigonometry, Foundation and Higher                                 |
| The right triangle inside a solid | In 3D Pythagoras and trig, the triangle used drawn flat beside the cuboid.                                                                                | Higher Pythagoras and trigonometry                                         |
| Scale factor grids                | A shape and its enlargement: lengths ×2, area ×4 as four copies, volume ×8 as eight.                                                                      | Year 9 similarity, Foundation congruence and similarity, Higher similarity |
| Levelling bars                    | The mean as evening out: tall bars give to short ones until all are level.                                                                                | Year 7 averages                                                            |
| Frequency tree to two-way table   | The same numbers in a tree and a table, so pupils move between them.                                                                                      | Year 8 data and probability, Foundation probability                        |
| Histogram as area                 | Frequency is the bar's area: each bar split into squares worth one.                                                                                       | Higher histograms                                                          |
| Pie chart from a bar              | A bar of all the data, bent into a circle: each part's share of 360°.                                                                                     | Year 7 and Foundation data                                                 |
| Dot patterns for proof            | $2n$ as pairs, $2n + 1$ with one left over, so odd + odd makes pairs.                                                                                     | Foundation and Higher proof                                                |
| Angle facts, marked               | Angle facts with each found angle drawn in as it is found, in the find colour.                                                                            | Year 7 and 8 angles, Foundation angles                                     |
| Vectors on a grid                 | Each vector as an arrow, and a sum as one arrow after another.                                                                                            | Foundation and Higher vectors                                              |
| Formula triangle                  | Speed, distance and time (and density, pressure) in a triangle. One click covers the value to find, and the other two show whether to multiply or divide. | Year 8 rates, Foundation compound measures, Higher rates of change         |

## How it works in the app

### New picture kinds, drawn from the numbers

Each method picture is a new kind in the `Picture` union in
`packages/learning/src/unit-lessons/types.ts`, drawn by `PictureView` in
`packages/lesson-player/src/Picture.tsx`, like the pictures today. The plan gives the maths; the
renderer works out the rest. For example:

```ts
{ kind: "column", op: "+", numbers: ["2.65", "1.38"] }   // digits, carries, answer worked out
{ kind: "bus-stop", divide: "3", by: "8", places: 3 }    // 0.375, remainders carried
{ kind: "expand", left: ["x", "3"], right: ["x", "2"], arrows: true }
{ kind: "bars", rows: [...], braces: [...], find: "..." } // the bar model, extended
{ kind: "double-line", top: { label: "pens", values: [0, 4, 1, 12] }, bottom: { label: "£", values: [0, 3, 0.75, 9] } }
{ kind: "machine", start: "x", ops: ["× 3", "+ 5"], end: "20" }
```

Doing the arithmetic in the renderer means a teacher can't make a carry mistake, and a pattern in
"More like this" can redraw the picture with each copy's numbers.

### Building with the working

Each method picture has stages: the column method has one per column, the bus stop one per digit,
the grid one per box. A line of working can say how far the picture has got:

```ts
steps: [
  { step: "Line up the points", result: "$2.65 + 1.38$", show: 0 },
  { step: "Add the hundredths", result: "$13$: write 3, carry 1", show: 1 },
  { step: "Add the tenths", result: "$10$: write 0, carry 1", show: 2 },
  { step: "Add the ones", result: "$4.03$", show: 3 },
];
```

`TeachLine` already allows a picture per line, so the teacher view needs little change: a click
reveals the line and redraws the picture to that stage, picking out the newest part. The same
applies to the pupil `worked` and `steps` screens. A helper writes these steps from the numbers,
so a plan can say `...columnSteps("2.65", "+", "1.38")` and get both the words and the stages.

### Faded examples

In the faded examples, the picture's last stages are blank, as the working's last lines are. For
the column method that leaves boxes for the answer digits. For the grid, it leaves empty boxes.
The answer fills them in.

### Tests

- Each picture kind has unit tests that its arithmetic is right, including awkward cases:
  carries across a decimal point, exchanges across zeros (1000 − 1), bus stop remainders that
  repeat, and negative terms in the grid.
- A check that every plan's method picture agrees with its answer, like the diagrams package's
  truth tests.
- The existing lesson tests make sure every screen can still be completed.

### Interactive versions (phase 8)

Once the still pictures are in the pupil lessons, pupils answer in them: type the digit of each
column and its carry, fill the bus stop a digit at a time, fill the grid's boxes, split a bar into
parts and label one. Each extends the answer screens in `lesson-interactive.md` part 3, and marks
each step, so a wrong carry is caught where it happens rather than only in the final answer.

## Just the maths: display questions without the story

### What the owner asked for

Display questions (Teach, then "Display questions") sometimes need to be the pure calculation,
without the words around it. "Share £22 between Amy and Ben in the ratio 2 : 9. How much does Ben
get?" becomes "Share 22 in the ratio 2 : 9", and "The diagram shows two angles on a straight
line. Work out the value of x." becomes the diagram and "Find x."

### How wordy the questions are now

Display questions come from the generators. Of the 509 generators for Year 7 to GCSE Higher, 316
have questions at depth 1 or 2 (fluency and varied fluency) with more than 12 words outside the
maths:

| Stage           | Generators | With wordy depth 1 or 2 questions |
| --------------- | ---------: | --------------------------------: |
| Year 7          |         96 |                                55 |
| Year 8          |         67 |                                46 |
| Year 9          |         48 |                                26 |
| GCSE Foundation |        224 |                               144 |
| GCSE Higher     |         74 |                                45 |

Not all of those words are a story. Some are needed: the unit, "correct to the nearest 10", "in
its simplest form". So the words can't be stripped automatically; each generator says what its
bare question is.

### How it works

- **A switch on the display set: "Just the maths".** It is saved with the set, so a "Year 8
  starter" can be all calculation. Each box of questions can also override it.
- **A plain form from each generator.** `GeneratorDefinition` gets an optional `bare(params, depth)`
  that builds the same numbers as a plain question, with its own answer and solution. Because
  parameters don't depend on depth, the plain form uses the very numbers of the question it
  replaces, so turning the switch on and off swaps the words, not the numbers. Existing question
  keys don't change, so no generator version bumps.
- **What the plain form keeps:** the calculation, any diagram it needs, the unit, and any
  accuracy asked for. It drops names, objects and settings, and any sentence the diagram already
  shows.
- **Depths 3 to 5** test representation, reasoning and problem solving, where the words are the
  question. With the switch on, a box at those depths keeps its words, and the box says so.
- **A generator with no plain form yet** shows its question as it is, with a small "has words"
  mark, so the teacher knows. The skill picker shows which skills have a plain form.
- **Print:** worksheets and answer sheets print the plain forms when the switch is on.

### Tests

- Every `bare` form is checked like a generator's questions: across 500 seeds, it renders, its
  answer is right (by `verify` where the generator has one), and it uses no more than 12 words
  outside the maths.
- The plain form's answer matches the full question's answer wherever the question asks for the
  same thing.
- `display.test.ts` checks that the switch is saved with a set and that boxes at depths 3 to 5
  keep their words.

## The build plan

Each phase is a few small PRs, one picture kind and the lessons that use it, checked in a browser
at phone and projector size in light and dark, and merged and confirmed live before the next.

| Phase | What                                                                                                                     | Lessons it changes (about)                                                                         |
| ----- | ------------------------------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------- |
| Phase | What                                                                                                                     | Changes (about)                                                                                    |
| ---   | ---                                                                                                                      | ---                                                                                                |
| 0     | This proposal, the sketch page and the owner's answers (done)                                                            | none                                                                                               |
| 1     | Just the maths: the switch, the `bare` hook and plain forms, first for Year 7, then a stage per PR                       | 316 generators, in batches                                                                         |
| 2     | Building pictures step by step (`show` on steps), then the column method, the bus stop and the grid with arrows          | Year 7 calculating, FDP; Year 8 expressions; Foundation calculation and expanding (about 25 plans) |
| 3     | The bar model upgrade and the double number line                                                                         | ratio, percentages, proportion and rates, Year 7 to Higher (about 60 plans)                        |
| 4     | The rest of the area model: factorising, algebra tiles, difference of two squares, completing the square                 | Year 7 simplifying, Year 9 factorising, Foundation and Higher quadratics (about 30 plans)          |
| 5     | Number line jumps and counters, function machines, factor trees, fraction pictures, place value slider, formula triangle | Year 7 number units, Year 8 standard form, equations, formulae and rates (about 50 plans)          |
| 6     | Geometry and statistics: units, Pythagoras, trig, scale factor grids, levelling bars, histograms, proof dots             | Year 7 to Higher (about 50 plans)                                                                  |
| 7     | The same pictures in the pupil lessons' worked examples and steps                                                        | Year 7 to Higher                                                                                   |
| 8     | Interactive versions: pupils answer in the pictures                                                                      | Year 7 to Higher                                                                                   |

Phase 1 comes first because it is quick to start and stands alone: the switch and the hook are one
PR, and each batch of plain forms after it is useful on its own. Phase 2 holds the owner's own
examples and the step-by-step building that every later picture uses. Phases 2 to 6 change the
teacher plans only; the pupil lessons follow in phase 7, once the pictures have been used in
class.

## Sources

- Education Endowment Foundation (2017), _Improving Mathematics in Key Stages Two and Three_,
  recommendation 2. https://dera.ioe.ac.uk/30457/1/KS2_KS3_Maths_Guidance_2017.pdf
- EEF, _Five ways manipulatives can be used to develop mathematical understanding_.
  https://educationendowmentfoundation.org.uk/news/five-ways-manipulatives-can-be-used-to-develop-mathematical-understanding
- NCETM, _Using mathematical representations at KS3_.
  https://www.ncetm.org.uk/classroom-resources/secmm-using-mathematical-representations-at-ks3
- NCETM, _KS3 representations: algebra tiles_.
  https://www.ncetm.org.uk/media/dj5o223w/ncetm_ks3_representations_algebra_tilespdf.pdf
- NCETM, _Algebra departmental workshop_.
  https://ncetm.org.uk/media/8d85400c2bf6bbd/dw-algebra-departmental-workshop.pdf
- Küchemann, Hodgen and Brown (2014), on the double number line and ratio table, BCME 8.
  https://bsrlm.org.uk/wp-content/uploads/2016/09/BCME8-30.pdf
- Cambridge Mathematics, _Espresso 28: proportional reasoning_.
  https://www.cambridgemaths.org/Images/espresso_28_proportional_reasoning.pdf
- FOIL method, and its limit to two terms per bracket. https://en.wikipedia.org/wiki/FOIL_method
