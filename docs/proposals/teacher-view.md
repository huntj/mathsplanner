# Proposal: Teach, a teacher view for the classroom

Status: **agreed on 1 December 2026**, as in the clickable mock-up, with the owner's answers
below.

## In short

Teach is a part of Learn Maths for a teacher at the front of a class, laid out for a computer
screen and a projector. It has two parts:

1. **Teach a lesson.** Any unit lesson, shown as the maths to model: the problem, then the
   working one step per click, and the answer only when the teacher reveals it. Pupil
   instructions (tap, drag, type), answer boxes, hints and Dot's chat are left out.
2. **Display questions.** The teacher picks up to twelve questions, each with its own skill and
   difficulty (1 to 5), and shows them as a grid on one screen. Each answer is hidden until
   revealed, any question can get new numbers, and its working can be shown step by step.

## Decided with the owner

- The working appears **one step per click**.
- Answers are **hidden until the teacher reveals them**.
- Display questions are chosen **one by one, with a skill and a difficulty each**.
- Display questions are laid out **as a grid on one screen**.
- The Teach button shows **in teacher mode only**.
- A teacher can keep **several named sets** of display questions, such as "Year 8 starter".
- A set of display questions also **prints** as a worksheet, with an answer sheet.

## Teach a lesson

**Choosing.** Year, strand, unit and lesson, from the same course as the pupils' app. It opens on
the lesson's first screen.

**The screen.** The lesson's parts (The problem, Warm-up, Discover, Worked example, Together, Your
turn, Watch out, Spot the mistake, Back to the problem, Exit check) are listed down the left, with
the number of screens in each, so the teacher can jump to any part. The stage shows the part's
name, then the problem in large type, with its picture drawn larger than on a phone. Under it, the
working builds up a line at a time. The answer waits behind a "Show answer" button.

**Controls.** A clicker or the keyboard works it:

| Key                    | Does                                                           |
| ---------------------- | -------------------------------------------------------------- |
| → or Space or PageDown | the next line of working, then the next screen                 |
| ← or PageUp            | back a line, then back a screen                                |
| A                      | show or hide the answer                                        |
| N                      | show or hide the teacher's notes (Dot's explainers and checks) |
| F                      | full screen                                                    |

Buttons do the same for a teacher with a mouse. Most presentation clickers send PageDown and
PageUp, so they work as they are.

**How each kind of screen is shown.** Every screen becomes a problem, an optional picture, lines
of working and an answer:

| Lesson screen                                  | Shown as                                                                      |
| ---------------------------------------------- | ----------------------------------------------------------------------------- |
| Explain, method card, summary                  | the title, text and picture, all at once                                      |
| Worked example, steps, calculation, balance    | the problem, then each line of working, then the answer                       |
| A question to answer, place, order, sort, fill | the question and picture; the hint as working; the answer on reveal           |
| A set of questions, exit check                 | a grid of the questions; each click shows the next one's working; A shows all |
| Choice, true or false, pair                    | the options, lettered for a show of hands; the right one marked on reveal     |
| Spot the mistake                               | the working lines; the wrong line marked, with the reason, on reveal          |
| Plot, drag a line, slider, dial, explore       | the picture with the target; the finished picture on reveal                   |

Lines of working use the lesson's own words for the method, as written for pupils. Dot's
explainers move into the teacher's notes, which stay hidden unless the teacher opens them.

## Display questions

**Choosing.** Pick a year and strand, then add questions. Each row has a skill (grouped by unit)
and a difficulty from 1 to 5. Difficulty is the question generator's depth: 1 is a first go and
5 is a real stretch. A level a skill doesn't have yet is crossed out. Up to twelve questions.

**Showing.** The questions sit in a grid of two, three or four columns, numbered, with the
difficulty as dots. "Present" hides the choosing panel so only the questions show. Each card has:

- **Show answer**, and at the top "Show all answers";
- **New**, which keeps the skill and difficulty but changes the numbers ("New numbers for all"
  does every card);
- **Working**, which opens the question large with its worked solution a step per click, then
  the answer.

**Saving.** A set can be saved under a name, such as "Year 8 starter", and opened again later,
renamed or deleted. Sets are kept on the teacher's computer (in the browser's own storage), so a
set made at home appears on the classroom computer only if it is the same browser. A set saves
its skills and difficulties, and the numbers too, so the same questions come back. Nothing about
pupils is involved.

**Printing.** "Print" makes a worksheet of the set, with a second page of answers, laid out for A4
by the same code as the question gallery's worksheets.

## The projector layout

- Made for 16:9 screens from 1280 × 720 to 1920 × 1080, with large type (about 30 px for lesson
  text and 40 px for a problem at 1366 × 768).
- **A− and A+** scale every word and picture for the size of the room.
- **Dark room** switches to light text on a dark background; the default is dark text on white,
  which projects best in a lit classroom.
- Full screen hides the browser around it.
- On a narrow screen it still works, stacked, but it is not designed for phones.

## Where it lives

At `learnmaths.jedhunt.co.uk/#teach`, so a teacher can bookmark it. A **Teach** button sits in the
top bar in teacher mode, and on the first screen under "I'm a teacher". Pupils do not see it.
Anyone with the link can open it, as nothing in it is private.

## How it is built

1. `packages/lesson-player`: `teachScreen(screen)` turns each kind of lesson screen into a problem,
   a picture, lines of working, an answer and notes. TypeScript checks every kind is covered, and
   a test runs it over every screen of every lesson: each gives a problem, and every screen with
   an answer gives one.
2. `apps/learn`: `TeachView` (the lesson presenter) and `DisplayView` (the questions), with their
   own wide layout and the keys above. Pictures use the lessons' own `Picture` component, drawn
   larger. Questions use the existing generators and `@mathsplanner/render`, as the gallery does.
3. Played through at 1366 × 768 and 1920 × 1080, in light and dark, with several lessons from
   each key stage, before each pull request.

One pull request for Teach a lesson, then one for Display questions.
