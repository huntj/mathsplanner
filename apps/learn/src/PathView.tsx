// The path through one strand of a year: a banner for each unit in its topic's colour, then its
// skills as a winding line of nodes, ending in the unit review, and the strand review at the very
// end. Dot waits beside the current skill; a finished skill due for review fades until it is
// refreshed. A rail down the side jumps to any unit and shows which one is on screen.
import type { CourseSection } from "@mathsplanner/core";
import { Fragment, useEffect, useRef, useState, type CSSProperties } from "react";
import {
  skillText,
  topicName,
  type PathNode,
  type PathUnit,
  type ReviewState,
  type Strand,
} from "@mathsplanner/learning";
import { Dot } from "@mathsplanner/lesson-player";
import { familyOf } from "@mathsplanner/learning";
import {
  CheckIcon,
  FamilyIcon,
  IdeaIcon,
  LockIcon,
  RefreshIcon,
  ReviewIcon,
  StarIcon,
} from "@mathsplanner/lesson-player";
import { strandReviewId } from "@mathsplanner/learning";
import { pathFor } from "./path.ts";
import type { Progress } from "@mathsplanner/learning";
import {
  lessonId,
  lessonsFor,
  OPEN_TO_PUPILS,
  type UnitLesson,
} from "@mathsplanner/learning/unit-lessons";

/** How far each node sits from the middle, in rem, repeating down the path. */
const SWAY = [0, 2.6, 4, 2.6, 0, -2.6, -4, -2.6];

export type Selection =
  | { kind: "skill"; unit: PathUnit; node: PathNode; before?: string }
  | { kind: "review"; unit: PathUnit }
  | { kind: "lesson"; unit: PathUnit; lesson: UnitLesson; done: boolean; open: boolean }
  | { kind: "strand"; strand: Strand; state: ReviewState }
  | { kind: "year"; section: CourseSection; state: ReviewState };

const REVIEW_WORDS: Record<ReviewState, string> = {
  locked: "locked",
  open: "open",
  done: "done",
};

/** The levels done, as segments around the node. */
function Ring({ done, total }: { done: number; total: number }) {
  const r = 46;
  const circumference = 2 * Math.PI * r;
  const gap = total > 1 ? 7 : 0;
  const length = circumference / total - gap;
  return (
    <svg className="ring" viewBox="0 0 100 100" aria-hidden="true">
      {Array.from({ length: total }, (_, i) => (
        <circle
          key={i}
          cx="50"
          cy="50"
          r={r}
          className={i < done ? "ring-done" : "ring-todo"}
          strokeDasharray={`${length} ${circumference - length}`}
          strokeDashoffset={-(i * (length + gap)) + circumference / 4}
        />
      ))}
    </svg>
  );
}

const STATE_WORDS: Record<PathNode["state"], string> = {
  locked: "locked",
  current: "up next",
  started: "started",
  done: "finished",
  mastered: "mastered",
  legendary: "legendary",
};

function NodeFace({ node, family }: { node: PathNode; family: ReturnType<typeof familyOf> }) {
  if (node.state === "locked") return <LockIcon size={26} />;
  if (node.state === "legendary") return <StarIcon size={30} />;
  if (node.state === "mastered") return <CheckIcon size={30} />;
  return <FamilyIcon family={family} size={30} />;
}

type RailState = "done" | "current" | "open" | "locked";

const RAIL_WORDS: Record<RailState, string> = {
  done: "finished",
  current: "up next",
  open: "started",
  locked: "locked",
};

/** A unit's state on the rail: finished, holding the next skill, started, or not reached yet. */
function railState(u: PathUnit): RailState {
  if (u.nodes.every((n) => n.level >= n.info.pathLevels)) return "done";
  if (u.nodes.some((n) => n.state === "current")) return "current";
  return u.nodes.some((n) => n.state !== "locked") ? "open" : "locked";
}

const unitAnchor = (id: string) => `unit-${id}`;
const END_ANCHOR = "strand-end";

/** The rail: a circle for each unit and one for the strand review, jumping to it when tapped. */
function UnitRail({ strand, units }: { strand: Strand; units: PathUnit[] }) {
  const [here, setHere] = useState<string>();
  const anchors = [...units.map((u) => unitAnchor(u.unit.id)), END_ANCHOR].join(" ");
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const watcher = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setHere(e.target.id);
      },
      // A unit counts as on screen when it crosses a line just under halfway down.
      { rootMargin: "-45% 0px -50% 0px" },
    );
    for (const id of anchors.split(" ")) {
      const el = document.getElementById(id);
      if (el) watcher.observe(el);
    }
    // The strand review is too near the bottom to reach the line, so the bottom of the page marks it.
    const onScroll = () => {
      const root = document.documentElement;
      if (innerHeight + scrollY >= root.scrollHeight - 8) setHere(END_ANCHOR);
    };
    addEventListener("scroll", onScroll, { passive: true });
    return () => {
      watcher.disconnect();
      removeEventListener("scroll", onScroll);
    };
  }, [anchors]);
  const jump = (id: string) => {
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    document.getElementById(id)?.scrollIntoView({ behavior: still ? "auto" : "smooth" });
  };
  return (
    <nav className="unit-rail" aria-label={`Units in ${strand.name}`}>
      <ol>
        {units.map((u) => {
          const state = railState(u);
          const id = unitAnchor(u.unit.id);
          return (
            <li key={u.unit.id} className={`fam-${familyOf(u.unit.topic)}`}>
              <button
                type="button"
                className={`rail-dot rail-${state}${here === id ? " rail-here" : ""}`}
                aria-current={here === id ? "location" : undefined}
                title={u.unit.name}
                onClick={() => jump(id)}
              >
                {state === "done" ? <CheckIcon size={16} /> : u.number}
                <span className="visually-hidden">
                  Unit {u.number}: {u.unit.name}, {RAIL_WORDS[state]}
                </span>
              </button>
            </li>
          );
        })}
        <li>
          <button
            type="button"
            className={`rail-dot rail-end${here === END_ANCHOR ? " rail-here" : ""}`}
            aria-current={here === END_ANCHOR ? "location" : undefined}
            title={`${strand.name} review`}
            onClick={() => jump(END_ANCHOR)}
          >
            <StarIcon size={16} />
            <span className="visually-hidden">{strand.name} review</span>
          </button>
        </li>
      </ol>
    </nav>
  );
}

export function PathView({
  strand,
  progress,
  today,
  onBack,
  onSelect,
}: {
  strand: Strand;
  progress: Progress;
  today: string;
  onBack: () => void;
  onSelect: (selection: Selection) => void;
}) {
  const section = strand.section;
  const units = pathFor(section, progress, today);
  const strandState: ReviewState = units.some((u) => u.review === "locked")
    ? "locked"
    : strandReviewId(section.stage, strand.id) in progress.reviews
      ? "done"
      : "open";
  const currentRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    currentRef.current?.scrollIntoView({ block: "center" });
  }, [section.stage, strand.id, progress.example]);

  let step = 0;
  let previous: string | undefined;
  return (
    <div className="strand-page">
      <div className="strand-bar-top">
        <button type="button" className="back-button" onClick={onBack}>
          <span aria-hidden="true">‹</span>
          <span className="visually-hidden">Back to the strands</span>
        </button>
        <h1 className={`strand-heading fam-${strand.id}`}>
          <FamilyIcon family={strand.id} size={22} />
          {strand.name}
        </h1>
      </div>
      <div className="path-with-rail">
        <div className="path">
          {units.map((u) => {
            const family = familyOf(u.unit.topic);
            const done = u.nodes.filter((n) => n.level >= n.info.pathLevels).length;
            const lessons = lessonsFor(u.unit.id, progress.settings.teacher);
            const stop = (lesson: UnitLesson, sway: number) => {
              const done = lessonId(lesson) in progress.unitLessons;
              return (
                <li
                  key={`lesson-${lessonId(lesson)}`}
                  className="node-row"
                  style={{ "--sway": `${sway}rem` } as CSSProperties}
                >
                  <div className="node-wrap">
                    <button
                      type="button"
                      className={`lesson-stop${done ? " lesson-stop-done" : ""}`}
                      onClick={() =>
                        onSelect({
                          kind: "lesson",
                          unit: u,
                          lesson,
                          done,
                          open: OPEN_TO_PUPILS.has(u.unit.id),
                        })
                      }
                    >
                      {done ? <CheckIcon size={30} /> : <IdeaIcon size={32} />}
                      <span className="visually-hidden">
                        Lesson: {lesson.title}, {done ? "done" : "not done yet"}
                      </span>
                    </button>
                    <span className="node-label" aria-hidden="true">
                      Lesson: {lesson.title}
                    </span>
                  </div>
                </li>
              );
            };
            return (
              <section
                key={u.unit.id}
                id={unitAnchor(u.unit.id)}
                className={`unit fam-${family}`}
                aria-labelledby={u.unit.id}
              >
                <header className="unit-banner">
                  <div>
                    <p className="eyebrow">
                      Unit {u.number} · {topicName(u.unit.topic)}
                    </p>
                    <h2 id={u.unit.id}>{u.unit.name}</h2>
                  </div>
                  <p className="unit-count">
                    {done}/{u.nodes.length}
                    <span className="visually-hidden"> skills finished</span>
                  </p>
                </header>
                <ol className="nodes">
                  {lessons.filter((l) => !l.before).map((l) => stop(l, 0))}
                  {u.nodes.map((node) => {
                    const sway = SWAY[step++ % SWAY.length] ?? 0;
                    const before = previous;
                    previous = node.skill;
                    const style = { "--sway": `${sway}rem` } as CSSProperties;
                    const current = node.state === "current";
                    return (
                      <Fragment key={node.skill}>
                        {lessons.filter((l) => l.before === node.skill).map((l) => stop(l, sway))}
                        <li className="node-row" style={style}>
                          <div className="node-wrap" ref={current ? currentRef : undefined}>
                            {current && (
                              <div className={`dot-beside ${sway > 0 ? "left" : "right"}`}>
                                <Dot size={58} family={family} />
                                <span className="bubble">
                                  {node.level > 0 ? "Keep going" : "Start here"}
                                </span>
                              </div>
                            )}
                            <button
                              type="button"
                              className={`node node-${node.state}${node.due ? " node-due" : ""}`}
                              onClick={() =>
                                onSelect({
                                  kind: "skill",
                                  unit: u,
                                  node,
                                  ...(before ? { before } : {}),
                                })
                              }
                            >
                              {node.state !== "locked" && (
                                <Ring done={node.level} total={node.info.levels.length} />
                              )}
                              <span className="node-face">
                                <NodeFace node={node} family={family} />
                              </span>
                              {node.due && (
                                <span className="due-badge" aria-hidden="true">
                                  <RefreshIcon size={16} />
                                </span>
                              )}
                              <span className="visually-hidden">
                                {skillText(node.skill)}, {STATE_WORDS[node.state]}, level{" "}
                                {node.level} of {node.info.levels.length}
                                {node.due ? ", due for review" : ""}
                              </span>
                            </button>
                            <span className="node-label" aria-hidden="true">
                              {skillText(node.skill)}
                            </span>
                          </div>
                        </li>
                      </Fragment>
                    );
                  })}
                  <li className="node-row" style={{ "--sway": "0rem" } as CSSProperties}>
                    <div className="node-wrap">
                      <button
                        type="button"
                        className={`review review-${u.review}`}
                        onClick={() => onSelect({ kind: "review", unit: u })}
                      >
                        {u.review === "done" ? <CheckIcon size={30} /> : <ReviewIcon size={28} />}
                        <span className="visually-hidden">
                          Unit {u.number} review, {REVIEW_WORDS[u.review]}
                        </span>
                      </button>
                      <span className="node-label" aria-hidden="true">
                        Unit review
                      </span>
                    </div>
                  </li>
                </ol>
              </section>
            );
          })}
          <footer className={`path-end fam-${strand.id}`} id={END_ANCHOR}>
            <button
              type="button"
              className={`review year-review review-${strandState}`}
              onClick={() => onSelect({ kind: "strand", strand, state: strandState })}
            >
              {strandState === "done" ? <StarIcon size={34} /> : <ReviewIcon size={34} />}
              <span className="visually-hidden">
                {strand.name} review, {REVIEW_WORDS[strandState]}
              </span>
            </button>
            <span className="node-label" aria-hidden="true">
              {strand.name} review
            </span>
            <Dot size={72} mood="cheer" />
            <p>That is the end of {strand.name}.</p>
          </footer>
        </div>
        <UnitRail strand={strand} units={units} />
      </div>
    </div>
  );
}
