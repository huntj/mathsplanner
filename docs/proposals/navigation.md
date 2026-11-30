# Proposal: levels, years and strands in Learn Maths

Status: **agreed on 30 November 2026**, as in the clickable mock-up, with the recommended choice
in each question at the end.

## In short

Today a pupil picks one of eleven years from a single grid, then gets one long path through
that year with every topic mixed together. The new layout splits the choice into three short
steps and puts the strands of maths first:

1. **Level:** three big buttons on the first screen: Primary, Secondary and A level.
2. **Year:** the years in that level. Secondary shows Year 7, Year 8 and Year 9, then
   GCSE Foundation and GCSE Higher together under "Years 10 and 11".
3. **Strands:** the year's home screen is a card for each strand of maths, such as Number or
   Algebra. Each card shows how far the pupil has got and what is up next.
4. **Strand path:** tapping a strand opens its own path in the style pupils know now: lessons,
   skills with their levels, a review at the end of each unit, and a strand review at the end.

Progress already saved on a device carries over untouched.

## Screens

### 1. Level (first visit, and "Change year")

Dot says hello as now. "Get started" leads to three large buttons, one per level:

| Button    | Under it        | State                                      |
| --------- | --------------- | ------------------------------------------ |
| Primary   | Years 1 to 6    | open (skills and practice; no lessons yet) |
| Secondary | Years 7 to 11   | open                                       |
| A level   | Years 12 and 13 | shown as "Coming soon" and disabled        |

The same screen opens from the year chip at the top of the app, so changing year no longer
means hunting through the settings on the You tab.

### 2. Year

The years in the chosen level, as large buttons:

- **Primary:** Year 1 to Year 6.
- **Secondary:** Key Stage 3 (Year 7, Year 8, Year 9), then Years 10 and 11 (GCSE Foundation,
  GCSE Higher), each group under a small heading.

Then the daily goal, as now (first visit only).

### 3. Strands (the new home of the Path tab)

The year chip and streak stay at the top. Below, one card per strand, in a fixed order, each in
its strand's colour with its icon:

- the strand's name, such as "Algebra";
- a bar of skills finished, such as "4 of 13 skills";
- the next thing to do, such as "Up next: Solve two-step equations", or "Finished" with a star.

The card with the pupil's most recent work sits first, with Dot beside it saying "Keep going".
Below the cards sits the year review, which opens when every unit review in the year is done.

### 4. Strand path

The path pupils know, holding only that strand's units, in course order: unit banner, lesson
stops, skill nodes with their rings, the unit review, and at the end a **strand review** mixing
the strand's skills. A back arrow and the strand name sit at the top; the phone's back button
also returns to the strands. The top bar stays in place as the pupil scrolls.

A **unit rail** runs down the right-hand side and stays in view while the path scrolls. It holds
one small circle per unit, numbered, in the unit's colour: a tick when the unit is finished, a
ring on the unit with the next skill, grey when locked, and a star for the strand review at the
bottom. The unit on screen is outlined, and tapping a circle scrolls straight to that unit's
banner. Locked units can be looked at this way but not started. Each circle is announced with
the unit's name and state for screen readers. GCSE Foundation's longest strands have ten units,
which still fits on a phone screen.

Each strand unlocks on its own: the first unfinished skill in every strand is open, so a pupil
can work on Algebra one day and Geometry the next. Within a strand, skills still open in order.
Teacher mode still opens everything.

## The strands

**Secondary** follows the six strands of the Key Stage 3 and 4 programmes of study:

| Strand                      | Takes these topic families today          |
| --------------------------- | ----------------------------------------- |
| Number                      | number, calculation, fractions/decimals/% |
| Algebra                     | algebra                                   |
| Ratio, proportion and rates | ratio                                     |
| Geometry and measures       | geometry, measures                        |
| Probability                 | probability                               |
| Statistics                  | statistics                                |

**Primary** follows the domains of the Key Stage 1 and 2 programmes of study, which are the
families already in `families.ts`: Number and place value, Calculation, Fractions, Measurement,
Geometry and Statistics, with Ratio and Algebra added in Year 6.

A strand with no units in a year is left out of that year (Year 8 has no probability unit; Year 9
has no ratio or statistics unit). Units keep their own family colour on the path, so fractions
still look like fractions inside the Number strand.

Units per strand, from today's `course.json`:

| Year | Number | Algebra | Ratio | Geometry | Probability | Statistics |
| ---- | -----: | ------: | ----: | -------: | ----------: | ---------: |
| Y7   |      7 |       3 |     1 |        4 |           1 |          1 |
| Y8   |      2 |       3 |     2 |        4 |           – |          1 |
| Y9   |      2 |       4 |     – |        2 |           1 |          – |
| GF   |      7 |      10 |     4 |       10 |           2 |          2 |
| GH   |      2 |       5 |     1 |        3 |           1 |          1 |

## What stays the same

- Lessons, skills, levels, unit reviews, spaced review and the daily goal work as now.
- **Practise** stays a single tab for the whole year: it picks the skills due across every strand.
- **You** stays, without the year menu, which moves to the level and year screens.
- Saved progress is keyed by skill and unit, so nothing is lost. The saved year decides the
  level, so returning pupils land straight on their strands.

## How it is built

1. `packages/learning`: a `strands.ts` beside `families.ts`, mapping each family to its strand
   for primary and secondary; `LEVELS` grouping the years; and `buildPath` takes a strand so it
   lays out only that strand's units, with the first unfinished skill current in each.
2. `apps/learn`: `WelcomeView` gets the level step; a new `StrandsView` becomes the Path tab;
   `PathView` takes a strand, ends with the strand review and gets the unit rail; hash routes `#/path/algebra` so
   the back button works.
3. Tests for the strand mapping (every unit in exactly one strand), for each strand's path, and
   for the screens; then played through at 390 × 844 in light and dark mode.

One pull request for the data and path, one for the screens.

## Choices for the owner

My recommendation is listed first in each.

1. **Strands:** the six national curriculum strands for secondary and the primary domains for
   primary (as above), or one list for both.
2. **Order within a strand:** each strand runs only within the chosen year (Year 8 Algebra), or
   one strand path runs on through every year in the level (all of Key Stage 3 Algebra).
3. **Locking:** each strand opens on its own, or the strands stay tied to the year's order so a
   pupil cannot race ahead in one strand.
4. **Reviews:** a strand review at the end of each strand plus the year review, or the year
   review only.
5. **A level:** shown as "Coming soon", or hidden until it has content.
