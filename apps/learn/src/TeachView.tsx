// Teach: a lesson shown to a class on a projector, as the maths to model. The lesson's parts sit
// down the side; the stage shows a screen's problem and picture, then its working a line per
// click, with the answer waiting until the teacher reveals it. A clicker or the keyboard works it:
// the arrows, Space and Page Up/Down step through, A shows the answer, N the teacher's notes and
// F goes full screen. Only teacher mode offers it. Its other tab shows display questions.
import type { Stage } from "@mathsplanner/core";
import { useEffect, useMemo, useState, type CSSProperties, type ReactNode } from "react";
import { sectionFor, strandsOf, YEARS, type Strand } from "@mathsplanner/learning";
import {
  copiesOf,
  lessonId,
  lessonsFor,
  MAX_COPIES,
  teachLesson,
  TEACH_PLANS,
  type Copy,
  type TeachItem,
  type TeachLine,
  type TeachSlide,
  type UnitLesson,
} from "@mathsplanner/learning/unit-lessons";
import { PictureView, W } from "@mathsplanner/lesson-player";
import { DisplayView } from "./DisplayView.tsx";
import { Handout } from "./Handout.tsx";
import "./teach.css";

const LETTERS = "ABCDEFGH";
const PREFS = "learn-maths:teach";

interface Prefs {
  scale: number;
  dark: boolean;
  /** The lesson last taught, to open on next time. */
  lesson?: string;
  stage?: Stage;
  /** Teaching a lesson, or showing display questions. */
  tab: "lesson" | "questions";
  /** How many questions "More like this" shows. */
  copies: number;
}

const COPIES = 6;

function loadPrefs(): Prefs {
  try {
    const saved = JSON.parse(localStorage.getItem(PREFS) ?? "{}") as Partial<Prefs>;
    return {
      scale: typeof saved.scale === "number" ? Math.min(1.6, Math.max(0.7, saved.scale)) : 1,
      dark: saved.dark === true,
      tab: saved.tab === "questions" ? "questions" : "lesson",
      copies:
        typeof saved.copies === "number" && saved.copies >= 1 && saved.copies <= MAX_COPIES
          ? Math.round(saved.copies)
          : COPIES,
      ...(typeof saved.lesson === "string" ? { lesson: saved.lesson } : {}),
      ...(typeof saved.stage === "string" ? { stage: saved.stage } : {}),
    };
  } catch {
    return { scale: 1, dark: false, tab: "lesson", copies: COPIES };
  }
}

function savePrefs(prefs: Prefs) {
  try {
    localStorage.setItem(PREFS, JSON.stringify(prefs));
  } catch {
    // Storage may be blocked; the view still works without remembering.
  }
}

/** A set with one number added, or taken out if it was there. */
function toggle(set: ReadonlySet<number>, i: number): Set<number> {
  const next = new Set(set);
  if (next.has(i)) next.delete(i);
  else next.add(i);
  return next;
}

/** Lines of working revealed by clicks: all but those given from the start. */
const revealed = (s: TeachSlide) => s.lines.filter((l) => !l.given).length;

/** Clicks a slide takes: a line of working each, then each item in a grid that has working. */
const stepsIn = (s: TeachSlide) =>
  revealed(s) + (s.items.some((i) => i.lines.length) ? s.items.length : 0);

/** Each line's place among the revealed ones, or -1 for a line given from the start. */
const revealOrder = (s: TeachSlide) => {
  let n = 0;
  return s.lines.map((l) => (l.given ? -1 : n++));
};

/** The years with lessons to teach. */
const yearsWithLessons = YEARS.filter((y) =>
  sectionFor(y.stage)?.units.some((u) => lessonsFor(u.id, true).length > 0),
);

/** The lessons of a strand, with the unit each is in. */
const lessonsOf = (strand: Strand) =>
  strand.section.units.flatMap((u) =>
    lessonsFor(u.id, true).map((lesson) => ({ unit: u, lesson })),
  );

function findLesson(id: string | undefined, stage: Stage) {
  const section = sectionFor(stage);
  if (!section) return undefined;
  for (const strand of strandsOf(section)) {
    const found = lessonsOf(strand).find((l) => lessonId(l.lesson) === id);
    if (found) return { strand, ...found };
  }
  return undefined;
}

/** A slide's picture: once answered its reveal, else the last picture its working has reached. */
function pictureFor(slide: TeachSlide, step: number, answered: boolean) {
  if (answered && slide.revealPicture) return slide.revealPicture;
  const order = revealOrder(slide);
  const reached = [...slide.lines]
    .filter((_, i) => (order[i] ?? 0) < step)
    .reverse()
    .find((l) => l.picture)?.picture;
  return reached ?? slide.picture;
}

function Choices({ slide, answered }: { slide: TeachSlide; answered: boolean }) {
  if (!slide.choices) return null;
  return (
    <ol className="teach-choices">
      {slide.choices.map((c, i) => (
        <li key={i} className={answered ? (c.correct ? "teach-right" : "teach-faded") : undefined}>
          <span className="teach-letter">{LETTERS[i]}</span>
          <W text={c.text} />
        </li>
      ))}
    </ol>
  );
}

function Slide({
  slide,
  step,
  answered,
  open,
  onAnswer,
  onItem,
  onMore,
}: {
  slide: TeachSlide;
  step: number;
  answered: boolean;
  open: ReadonlySet<number>;
  onAnswer: () => void;
  onItem: (i: number) => void;
  onMore: (i: number) => void;
}) {
  const picture = pictureFor(slide, step, answered);
  const order = revealOrder(slide);
  const itemsWorked = Math.max(0, step - revealed(slide));
  // A line shows once given or revealed; before that a faded example shows it with its gap.
  const lines = slide.lines.flatMap((l, i): (TeachLine & { state: "shown" | "blank" })[] => {
    const place = order[i] ?? 0;
    if (place < step) return [{ ...l, state: "shown" }];
    return l.blank ? [{ ...l, state: "blank" }] : [];
  });
  const isProblem = slide.lines.length > 0 || slide.answer !== undefined;
  // A picture with working beside it sits to one side on a wide screen, so both fit at once.
  const split = picture !== undefined && (slide.lines.length > 0 || slide.shown !== undefined);
  const pictureView = picture && (
    <div className="teach-picture">
      <PictureView picture={picture} />
    </div>
  );
  const body = (
    <SlideBody
      slide={slide}
      lines={lines}
      answered={answered}
      open={open}
      itemsWorked={itemsWorked}
      onAnswer={onAnswer}
      onItem={onItem}
      onMore={onMore}
    />
  );
  return (
    <>
      <h1 className={isProblem ? "teach-problem" : "teach-title"}>
        <W text={slide.title} />
      </h1>
      {slide.text.length > 0 &&
        (slide.numbered ? (
          <ol className="teach-text teach-method">
            {slide.text.map((t, i) => (
              <li key={i}>
                <W text={t} />
              </li>
            ))}
          </ol>
        ) : (
          <div className="teach-text">
            {slide.text.map((t, i) => (
              <p key={i}>
                <W text={t} />
              </p>
            ))}
          </div>
        ))}
      {picture && !split && pictureView}
      {split ? (
        <div className="teach-split">
          {pictureView}
          <div className="teach-split-main">{body}</div>
        </div>
      ) : (
        body
      )}
    </>
  );
}

/** Everything on a slide below its problem and picture: choices, working, items and answer. */
function SlideBody({
  slide,
  lines,
  answered,
  open,
  itemsWorked,
  onAnswer,
  onItem,
  onMore,
}: {
  slide: TeachSlide;
  lines: (TeachLine & { state: "shown" | "blank" })[];
  answered: boolean;
  open: ReadonlySet<number>;
  itemsWorked: number;
  onAnswer: () => void;
  onItem: (i: number) => void;
  onMore: (i: number) => void;
}) {
  return (
    <>
      <Choices slide={slide} answered={answered} />
      {slide.boxes?.map((b, i) => (
        <div key={i} className="teach-box">
          <p className="teach-box-label">{b.label}</p>
          <W text={b.text} />
          {answered && b.reveal && <W text={b.reveal} className="teach-box-reveal" />}
        </div>
      ))}
      {slide.shown && (
        // Someone's working to check reads down the page; cards to sort or order sit in a row.
        <ol className={slide.wrong === undefined ? "teach-shown teach-cards" : "teach-shown"}>
          {slide.shown.map((t, i) => (
            <li key={i} className={answered && i === slide.wrong ? "teach-wrong" : undefined}>
              <W text={t} />
            </li>
          ))}
        </ol>
      )}
      {lines.length > 0 && (
        <ol className="teach-working">
          {lines.map((l, i) => (
            <li key={i} className={l.state === "blank" ? "teach-gap" : undefined}>
              <W text={l.state === "blank" ? (l.blank ?? "") : l.line} />
              {l.state === "shown" && l.reason && (
                <span className="teach-reason">
                  {" "}
                  (<W text={l.reason} />)
                </span>
              )}
            </li>
          ))}
        </ol>
      )}
      {slide.items.length > 0 && (
        <ol className="teach-items">
          {slide.items.map((item, i) => {
            const shown = answered || open.has(i);
            return (
              <li key={i}>
                <button type="button" className="teach-item" onClick={() => onItem(i)}>
                  <span className="teach-item-number">{i + 1}</span>
                  {item.changed && (
                    <span className="teach-changed">
                      What changed: <W text={item.changed} />
                    </span>
                  )}
                  {item.prompt && <W text={item.prompt} className="teach-item-prompt" />}
                  {item.picture && (
                    <span className="teach-item-picture">
                      <PictureView picture={item.picture} />
                    </span>
                  )}
                  {item.options && (
                    <span className="teach-item-options">
                      {item.options.map((o, k) => (
                        <span key={k}>
                          <span className="teach-letter">{LETTERS[k]}</span> <W text={o} />
                        </span>
                      ))}
                    </span>
                  )}
                  {i < itemsWorked &&
                    item.lines.map((l, k) => (
                      <W key={k} text={l.line} className="teach-item-working" />
                    ))}
                  {shown ? (
                    <W text={item.answer} className="teach-item-answer" />
                  ) : (
                    <span className="teach-item-reveal">Tap to show the answer</span>
                  )}
                </button>
                {item.vary && (
                  <button
                    type="button"
                    className="teach-more"
                    aria-label={`More like question ${i + 1}`}
                    onClick={(e) => {
                      e.currentTarget.blur();
                      onMore(i);
                    }}
                  >
                    <span aria-hidden="true">⤢</span> More like this
                  </button>
                )}
              </li>
            );
          })}
        </ol>
      )}
      {slide.answer &&
        (answered ? (
          <div className="teach-answer" role="status">
            <W text={slide.answer} />
          </div>
        ) : (
          <button type="button" className="teach-reveal" onClick={onAnswer}>
            Show the answer (A)
          </button>
        ))}
      {!slide.answer && slide.boxes?.some((b) => b.reveal) && !answered && (
        <button type="button" className="teach-reveal" onClick={onAnswer}>
          Show why (A)
        </button>
      )}
      {slide.items.length > 1 && !answered && (
        <button type="button" className="teach-reveal" onClick={onAnswer}>
          Show all answers (A)
        </button>
      )}
    </>
  );
}

/**
 * One question from a variation set, expanded: up to ten more like it with new numbers, each
 * with its answer to reveal. The teacher picks how many, and can ask for new numbers.
 */
function MoreLike({
  item,
  number,
  copies,
  count,
  open,
  onCount,
  onNew,
  onItem,
  onAll,
  onClose,
}: {
  item: TeachItem;
  number: number;
  copies: readonly Copy[];
  count: number;
  open: ReadonlySet<number>;
  onCount: (n: number) => void;
  onNew: () => void;
  onItem: (i: number) => void;
  onAll: () => void;
  onClose: () => void;
}) {
  const shown = copies.slice(0, count);
  // Copies that ask the same words with a new picture, such as "Find x.", show the words once,
  // in the title, so a card holds just its picture and answer.
  const sameWords = shown.every((c) => c.prompt === item.prompt);
  return (
    <>
      <h1 className="teach-title teach-more-title">
        More like question {number}: <W text={item.prompt} className="teach-like" />
      </h1>
      <div className="teach-more-bar">
        <span className="teach-more-label" id="teach-how-many">
          How many?
        </span>
        <span className="teach-counts" role="group" aria-labelledby="teach-how-many">
          {copies.map((_, i) => (
            <button
              key={i}
              type="button"
              aria-pressed={i + 1 === shown.length}
              onClick={(e) => {
                e.currentTarget.blur();
                onCount(i + 1);
              }}
            >
              {i + 1}
            </button>
          ))}
        </span>
        <button
          type="button"
          className="button"
          onClick={(e) => {
            e.currentTarget.blur();
            onNew();
          }}
        >
          New numbers
        </button>
        {shown.some((_, i) => !open.has(i)) && (
          <button type="button" className="teach-reveal" onClick={onAll}>
            Show all answers (A)
          </button>
        )}
        <button type="button" className="button" onClick={onClose}>
          ‹ Back to the set (Esc)
        </button>
      </div>
      <ol className="teach-items teach-copies">
        {shown.map((c, i) => (
          <li key={`${i}-${c.prompt}`}>
            <button type="button" className="teach-item" onClick={() => onItem(i)}>
              <span className="teach-item-number">{i + 1}</span>
              {!sameWords && <W text={c.prompt} className="teach-item-prompt" />}
              {c.picture && (
                <span className="teach-item-picture">
                  <PictureView picture={c.picture} />
                </span>
              )}
              {open.has(i) ? (
                <W text={c.answer} className="teach-item-answer" />
              ) : (
                <span className="teach-item-reveal">Tap to show the answer</span>
              )}
            </button>
          </li>
        ))}
      </ol>
    </>
  );
}

function Select({
  label,
  value,
  onChange,
  children,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  children: ReactNode;
}) {
  return (
    <label className="teach-select">
      <span>{label}</span>
      <select value={value} onChange={(e) => onChange(e.target.value)}>
        {children}
      </select>
    </label>
  );
}

export function TeachView({ stage: startStage, onExit }: { stage: Stage; onExit: () => void }) {
  const [prefs, setPrefs] = useState(loadPrefs);
  const firstStage =
    prefs.stage && sectionFor(prefs.stage)
      ? prefs.stage
      : sectionFor(startStage)
        ? startStage
        : "Y7";
  const [stage, setStage] = useState<Stage>(firstStage);
  const section = sectionFor(stage);
  const strands = useMemo(
    () => (section ? strandsOf(section).filter((s) => lessonsOf(s).length > 0) : []),
    [section],
  );
  const remembered = findLesson(prefs.lesson, stage);
  const [strandId, setStrandId] = useState(remembered?.strand.id ?? strands[0]?.id);
  const strand = strands.find((s) => s.id === strandId) ?? strands[0];
  const lessons = strand ? lessonsOf(strand) : [];
  const [lessonKey, setLessonKey] = useState(
    remembered ? lessonId(remembered.lesson) : lessons[0] && lessonId(lessons[0].lesson),
  );
  const chosen = lessons.find((l) => lessonId(l.lesson) === lessonKey) ?? lessons[0];
  const lesson: UnitLesson | undefined = chosen?.lesson;
  const slides = useMemo(() => (lesson ? teachLesson(lesson) : []), [lesson]);

  const [at, setAt] = useState({ slide: 0, step: 0 });
  const [answered, setAnswered] = useState(false);
  const [notes, setNotes] = useState(false);
  /** The method card, pinned on screen during practice. */
  const [pinned, setPinned] = useState(false);
  const [open, setOpen] = useState<ReadonlySet<number>>(new Set());
  /** A question expanded into more like it: which one, a round of numbers, answers shown. */
  const [more, setMore] = useState<{
    item: number;
    round: number;
    open: ReadonlySet<number>;
  } | null>(null);
  const slide = slides[Math.min(at.slide, slides.length - 1)];

  const update = (next: Partial<Prefs>) =>
    setPrefs((p) => {
      const merged = { ...p, ...next };
      savePrefs(merged);
      return merged;
    });

  // A new lesson starts at its first screen, and is remembered for next time.
  const id = lesson ? lessonId(lesson) : undefined;
  useEffect(() => {
    setAt({ slide: 0, step: 0 });
    setAnswered(false);
    setOpen(new Set());
    setMore(null);
    if (id) update({ lesson: id, stage });
  }, [id]);

  // The room's lighting: dark text on white projects best in a lit room. Put back on the way out.
  useEffect(() => {
    const root = document.documentElement;
    const before = root.getAttribute("data-theme");
    root.setAttribute("data-theme", prefs.dark ? "dark" : "light");
    return () => {
      if (before === null) root.removeAttribute("data-theme");
      else root.setAttribute("data-theme", before);
    };
  }, [prefs.dark]);

  const goTo = (slideIndex: number, step = 0) => {
    setAt({ slide: slideIndex, step });
    setAnswered(false);
    setOpen(new Set());
    setMore(null);
  };

  const moreItem = more ? slide?.items[more.item] : undefined;
  const copies = useMemo(
    () =>
      more && moreItem
        ? copiesOf(moreItem, MAX_COPIES, `${id ?? ""}|${at.slide}|${more.item}|${more.round}`)
        : [],
    [moreItem, more?.item, more?.round, id, at.slide],
  );
  const copyCount = Math.min(prefs.copies, copies.length);
  const setCopiesOpen = (next: (o: ReadonlySet<number>) => Set<number>) =>
    setMore((m) => (m ? { ...m, open: next(m.open) } : m));

  const forward = () => {
    if (!slide) return;
    // With a question expanded, a click shows the next answer.
    if (more) {
      const next = [...Array(copyCount).keys()].find((i) => !more.open.has(i));
      if (next !== undefined) setCopiesOpen((o) => new Set(o).add(next));
      return;
    }
    if (at.step < stepsIn(slide)) setAt({ ...at, step: at.step + 1 });
    else if (at.slide < slides.length - 1) goTo(at.slide + 1);
  };
  const back = () => {
    if (more) {
      const last = Math.max(-1, ...[...more.open].filter((i) => i < copyCount));
      if (last < 0) setMore(null);
      else
        setCopiesOpen((o) => {
          const next = new Set(o);
          next.delete(last);
          return next;
        });
      return;
    }
    if (at.step > 0) setAt({ ...at, step: at.step - 1 });
    else if (at.slide > 0) {
      const previous = slides[at.slide - 1];
      goTo(at.slide - 1, previous ? stepsIn(previous) : 0);
    }
  };
  const fullScreen = () => {
    if (document.fullscreenElement) void document.exitFullscreen().catch(() => undefined);
    else void document.documentElement.requestFullscreen?.().catch(() => undefined);
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement).closest("select, input, textarea")) return;
      if (e.altKey || e.ctrlKey || e.metaKey) return;
      if (e.key === "f" || e.key === "F") return fullScreen();
      // Display questions has its own keys, in its working panel.
      if (prefs.tab !== "lesson") return;
      if (more && e.key === "Escape") return setMore(null);
      if (more && (e.key === "a" || e.key === "A")) {
        return setCopiesOpen((o) =>
          [...Array(copyCount).keys()].every((i) => o.has(i))
            ? new Set()
            : new Set(Array(copyCount).keys()),
        );
      }
      if (e.key === "ArrowRight" || e.key === " " || e.key === "PageDown") {
        e.preventDefault();
        forward();
      } else if (e.key === "ArrowLeft" || e.key === "PageUp") {
        e.preventDefault();
        back();
      } else if (e.key === "a" || e.key === "A") setAnswered((a) => !a);
      else if (e.key === "n" || e.key === "N") setNotes((n) => !n);
      else if (e.key === "m" || e.key === "M") setPinned((m) => !m);
    };
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  });

  // The parts of the lesson, each with its first screen and how many screens it has.
  const parts: {
    name: string;
    first: number;
    count: number;
    minutes?: number | undefined;
    optional?: boolean;
  }[] = [];
  slides.forEach((s, i) => {
    const name = s.part || "Lesson";
    const last = parts.at(-1);
    if (last && last.name === name) last.count++;
    else parts.push({ name, first: i, count: 1, minutes: s.minutes, optional: !!s.optional });
  });
  const minutes = parts.reduce((sum, p) => sum + (p.minutes ?? 0), 0);
  const plan = id ? TEACH_PLANS.get(id) : undefined;

  const total = slide ? stepsIn(slide) : 0;
  const copiesShown = more ? [...more.open].filter((i) => i < copyCount).length : 0;
  const atEnd = more ? copiesShown >= copyCount : at.slide >= slides.length - 1 && at.step >= total;

  return (
    <div className="teach" style={{ "--teach-scale": prefs.scale } as CSSProperties}>
      <header className="teach-bar">
        <span className="teach-brand">Learn Maths · Teach</span>
        <span className="teach-tabs" role="tablist">
          <button
            type="button"
            role="tab"
            aria-selected={prefs.tab === "lesson"}
            onClick={() => update({ tab: "lesson" })}
          >
            Teach a lesson
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={prefs.tab === "questions"}
            onClick={() => update({ tab: "questions" })}
          >
            Display questions
          </button>
        </span>
        <span className="teach-spacer" />
        <button
          type="button"
          className="teach-tool"
          onClick={() => update({ scale: Math.max(0.7, +(prefs.scale - 0.1).toFixed(1)) })}
        >
          A−<span className="visually-hidden"> smaller</span>
        </button>
        <button
          type="button"
          className="teach-tool"
          onClick={() => update({ scale: Math.min(1.6, +(prefs.scale + 0.1).toFixed(1)) })}
        >
          A+<span className="visually-hidden"> bigger</span>
        </button>
        <button type="button" className="teach-tool" onClick={() => update({ dark: !prefs.dark })}>
          {prefs.dark ? "Bright room" : "Dark room"}
        </button>
        <button type="button" className="teach-tool" onClick={fullScreen}>
          Full screen
        </button>
        <button type="button" className="teach-tool" onClick={onExit}>
          Back to the app
        </button>
      </header>

      {prefs.tab === "questions" ? (
        <DisplayView stage={stage} />
      ) : (
        <>
          <div className="teach-choose">
            <Select
              label="Year"
              value={stage}
              onChange={(v) => {
                const next = v as Stage;
                setStage(next);
                const s = sectionFor(next);
                const first = s ? strandsOf(s).find((x) => lessonsOf(x).length > 0) : undefined;
                setStrandId(first?.id);
                const l = first ? lessonsOf(first)[0] : undefined;
                setLessonKey(l ? lessonId(l.lesson) : undefined);
              }}
            >
              {yearsWithLessons.map((y) => (
                <option key={y.stage} value={y.stage}>
                  {y.name}
                </option>
              ))}
            </Select>
            {strand && (
              <Select
                label="Strand"
                value={strand.id}
                onChange={(v) => {
                  setStrandId(v as Strand["id"]);
                  const s = strands.find((x) => x.id === v);
                  const l = s ? lessonsOf(s)[0] : undefined;
                  setLessonKey(l ? lessonId(l.lesson) : undefined);
                }}
              >
                {strands.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name}
                  </option>
                ))}
              </Select>
            )}
            {lesson && (
              <Select label="Lesson" value={lessonId(lesson)} onChange={setLessonKey}>
                {strand?.section.units.map((u) => {
                  const own = lessons.filter((l) => l.unit.id === u.id);
                  return own.length ? (
                    <optgroup key={u.id} label={u.name}>
                      {own.map((l) => (
                        <option key={lessonId(l.lesson)} value={lessonId(l.lesson)}>
                          {l.lesson.title.replace(/\$/g, "")}
                        </option>
                      ))}
                    </optgroup>
                  ) : null;
                })}
              </Select>
            )}
          </div>

          {!lesson || !slide ? (
            <p className="teach-empty">There are no lessons for this year yet.</p>
          ) : (
            <div className="teach-body">
              <nav className="teach-parts" aria-label="Parts of the lesson">
                <h2>
                  <W text={lesson.title} />
                </h2>
                {minutes > 0 && <p className="teach-length">About {minutes} minutes</p>}
                <ol>
                  {parts.map((p) => {
                    const here = at.slide >= p.first && at.slide < p.first + p.count;
                    return (
                      <li key={p.first}>
                        <button
                          type="button"
                          aria-current={here ? "step" : undefined}
                          onClick={(e) => {
                            // Leave the keys to step through, rather than press this again.
                            e.currentTarget.blur();
                            goTo(p.first);
                          }}
                        >
                          <span>
                            {p.name}
                            {p.optional && <span className="teach-optional"> optional</span>}
                          </span>
                          <span className="teach-count">
                            {p.minutes ? `${p.minutes} min` : p.count}
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ol>
              </nav>
              <main className="teach-stage">
                <div className="teach-slide" aria-live="polite">
                  <p className="teach-part">{slide.part || lesson.title.replace(/\$/g, "")}</p>
                  {more && moreItem ? (
                    <MoreLike
                      key={`${id}-${at.slide}-${more.item}`}
                      item={moreItem}
                      number={more.item + 1}
                      copies={copies}
                      count={copyCount}
                      open={more.open}
                      onCount={(n) => update({ copies: n })}
                      onNew={() =>
                        setMore((m) => (m ? { ...m, round: m.round + 1, open: new Set() } : m))
                      }
                      onItem={(i) => setCopiesOpen((o) => toggle(o, i))}
                      onAll={() => setCopiesOpen(() => new Set(Array(copyCount).keys()))}
                      onClose={() => setMore(null)}
                    />
                  ) : (
                    <Slide
                      key={`${id}-${at.slide}`}
                      slide={slide}
                      step={at.step}
                      answered={answered}
                      open={open}
                      onAnswer={() => setAnswered(true)}
                      onItem={(i) => setOpen((o) => toggle(o, i))}
                      onMore={(i) => setMore({ item: i, round: 0, open: new Set() })}
                    />
                  )}
                </div>
                {pinned && lesson.method && (
                  <aside className="teach-pin" aria-label="The method">
                    <p className="teach-box-label">The method</p>
                    <ol>
                      {lesson.method.map((m, i) => (
                        <li key={i}>
                          <W text={m} />
                        </li>
                      ))}
                    </ol>
                  </aside>
                )}
                {notes && slide.notes.length > 0 && (
                  <aside className="teach-notes">
                    <strong>Notes for you</strong>
                    <ul>
                      {slide.notes.map((n, i) => (
                        <li key={i}>
                          <W text={n} />
                        </li>
                      ))}
                    </ul>
                  </aside>
                )}
                <div className="teach-controls">
                  <button
                    type="button"
                    className="button"
                    disabled={!more && at.slide === 0 && at.step === 0}
                    onClick={back}
                  >
                    ‹ Back
                  </button>
                  <button
                    type="button"
                    className="button primary"
                    disabled={atEnd}
                    onClick={forward}
                  >
                    {more ? "Next answer ›" : at.step < total ? "Next step ›" : "Next screen ›"}
                  </button>
                  <span className="teach-status">
                    Screen {at.slide + 1} of {slides.length}
                    {more
                      ? ` · ${copiesShown} of ${copyCount} answers`
                      : total > 0 && ` · step ${at.step} of ${total}`}
                  </span>
                  {slide.notes.length > 0 && (
                    <button type="button" className="button" onClick={() => setNotes((n) => !n)}>
                      {notes ? "Hide notes" : "Notes (N)"}
                    </button>
                  )}
                  {lesson.method && (
                    <button type="button" className="button" onClick={() => setPinned((m) => !m)}>
                      {pinned ? "Unpin method" : "Method (M)"}
                    </button>
                  )}
                  {plan && (
                    <button type="button" className="button" onClick={() => window.print()}>
                      Print handout
                    </button>
                  )}
                  <span className="teach-keys">
                    <kbd>→</kbd> next · <kbd>←</kbd> back · <kbd>A</kbd> answer · <kbd>N</kbd> notes
                    · <kbd>M</kbd> method · <kbd>F</kbd> full screen
                  </span>
                </div>
              </main>
            </div>
          )}
          {plan && lesson && <Handout plan={plan} lesson={lesson} />}
        </>
      )}
    </div>
  );
}
