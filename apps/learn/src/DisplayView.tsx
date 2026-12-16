// Display questions, in Teach: the teacher adds boxes of questions to the board, each box one
// question type (a skill) at one difficulty, with one more of the same a click away, and shows them
// on the projector. Each answer waits until revealed; New changes a question's numbers; Working
// opens it large with its solution a step per click. Just the maths takes the stories out of the
// easier questions. Sets can be saved by name in this browser, and print as a worksheet with an
// answer sheet.
import type { Depth, Question, Stage } from "@mathsplanner/core";
import { useEffect, useMemo, useState } from "react";
import { sectionFor, skillText, strandsOf, YEARS } from "@mathsplanner/learning";
import {
  renderAnswer,
  renderQuestion,
  renderSolution,
  renderWorksheet,
  worksheetStyles,
} from "@mathsplanner/render";
import {
  boxBare,
  countOf,
  depthsOf,
  displayQuestion,
  hasWords,
  loadSets,
  MAX_QUESTIONS,
  nearestDepth,
  newGroup,
  newSeed,
  plainAvailable,
  renamed,
  saveSets,
  withoutSet,
  withSet,
  wordsKept,
  type DisplayGroup,
  type DisplaySet,
} from "./display.ts";

const DEPTHS: Depth[] = [1, 2, 3, 4, 5];
const COLUMNS = [2, 3, 4] as const;

/** Every part's answer, as a teacher reads it. */
const answerHtml = (q: Question) =>
  q.parts
    .map((p) => `<p>${p.label ? `${p.label} ` : ""}${renderAnswer(p.answer, q.diagrams)}</p>`)
    .join("");

function Html({ html, className }: { html: string; className?: string }) {
  return <div {...(className ? { className } : {})} dangerouslySetInnerHTML={{ __html: html }} />;
}

function Dots({ depth }: { depth: Depth }) {
  return (
    <span className="display-dots" title={`Difficulty ${depth} of 5`}>
      {DEPTHS.map((d) => (
        <i key={d} className={d <= depth ? "on" : undefined} />
      ))}
      <span className="visually-hidden">Difficulty {depth} of 5</span>
    </span>
  );
}

/** A question opened large, its working a step per click, then its answer. */
function Working({
  number,
  question,
  onClose,
}: {
  number: number;
  question: Question;
  onClose: () => void;
}) {
  const [step, setStep] = useState(0);
  const steps = question.solution;
  const next = () => (step > steps.length ? onClose() : setStep(step + 1));
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowRight" || e.key === " " || e.key === "PageDown") {
        e.preventDefault();
        setStep((s) => Math.min(s + 1, steps.length + 1));
      } else if (e.key === "ArrowLeft" || e.key === "PageUp") {
        e.preventDefault();
        setStep((s) => Math.max(s - 1, 0));
      }
    };
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, [onClose, steps.length]);
  return (
    <div className="display-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div
        className="display-panel"
        role="dialog"
        aria-modal="true"
        aria-label={`Question ${number}`}
      >
        <p className="teach-part">Question {number} · working</p>
        <Html html={renderQuestion(question)} className="display-question" />
        <ol className="display-steps">
          {steps.slice(0, step).map((s, i) => (
            <li key={i}>
              <Html html={renderSolution([s], question.diagrams)} />
            </li>
          ))}
        </ol>
        {step > steps.length && <Html html={answerHtml(question)} className="teach-answer" />}
        <div className="display-panel-controls">
          <button type="button" className="button primary" onClick={next} autoFocus>
            {step < steps.length
              ? "Next step ›"
              : step === steps.length
                ? "Show the answer"
                : "Done"}
          </button>
          <button type="button" className="button" onClick={onClose}>
            Close
          </button>
          <span className="teach-keys">
            <kbd>→</kbd> next step · <kbd>Esc</kbd> close
          </span>
        </div>
      </div>
    </div>
  );
}

/** How many of a new type to add, at most. */
const MOST_AT_ONCE = 6;

/**
 * The window for adding a question type: the year and strand, a topic from the strand's units,
 * a difficulty and how many, with an example of what the questions will look like.
 */
function AddType({
  stage,
  strandId,
  room,
  bare,
  onPlace,
  onAdd,
  onClose,
}: {
  stage: Stage;
  strandId: string | undefined;
  room: number;
  /** Just the maths is on, so the example shows the plain form. */
  bare: boolean;
  onPlace: (stage: Stage, strand: string | undefined) => void;
  onAdd: (skill: string, depth: Depth, count: number) => void;
  onClose: () => void;
}) {
  const years = YEARS.filter((y) => sectionFor(y.stage));
  const section = sectionFor(stage);
  const strands = useMemo(() => (section ? strandsOf(section) : []), [section]);
  const strand = strands.find((s) => s.id === strandId) ?? strands[0];
  const units = useMemo(
    () =>
      (strand?.section.units ?? [])
        .map((u) => ({ ...u, skills: u.skills.filter((k) => depthsOf(k).length) }))
        .filter((u) => u.skills.length),
    [strand],
  );
  const [skill, setSkill] = useState<string | undefined>(units[0]?.skills[0]);
  const chosen = units.some((u) => u.skills.includes(skill ?? "")) ? skill : units[0]?.skills[0];
  const depths = chosen ? depthsOf(chosen) : [];
  const [depth, setDepth] = useState<Depth>(2);
  const level = chosen ? nearestDepth(chosen, depth) : depth;
  const most = Math.min(MOST_AT_ONCE, room);
  const [count, setCount] = useState(Math.min(3, most));
  const [seed, setSeed] = useState(newSeed);
  const example = chosen ? displayQuestion({ skill: chosen, depth: level, seed }, bare) : undefined;

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <div className="display-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div
        className="display-panel display-add-panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby="add-type-title"
      >
        <h2 id="add-type-title">Add a question type</h2>
        <div className="display-pick">
          <label className="teach-select">
            <span>Year</span>
            <select
              value={stage}
              onChange={(e) => {
                const next = e.target.value as Stage;
                const s = sectionFor(next);
                onPlace(next, s ? strandsOf(s)[0]?.id : undefined);
              }}
            >
              {years.map((y) => (
                <option key={y.stage} value={y.stage}>
                  {y.name}
                </option>
              ))}
            </select>
          </label>
          {strand && (
            <label className="teach-select">
              <span>Strand</span>
              <select value={strand.id} onChange={(e) => onPlace(stage, e.target.value)}>
                {strands.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name}
                  </option>
                ))}
              </select>
            </label>
          )}
        </div>

        <div className="display-add-grid">
          <fieldset className="display-topics">
            <legend>Topic</legend>
            {units.map((u) => (
              <div key={u.id} className="display-unit">
                <p className="display-unit-name">{u.name}</p>
                {u.skills.map((k) => (
                  <label
                    key={k}
                    className={k === chosen ? "display-topic chosen" : "display-topic"}
                  >
                    <input
                      type="radio"
                      name="topic"
                      checked={k === chosen}
                      onChange={() => {
                        setSkill(k);
                        setSeed(newSeed());
                      }}
                    />
                    {skillText(k)}
                  </label>
                ))}
              </div>
            ))}
          </fieldset>

          <div className="display-add-side">
            <div className="display-levels" role="group" aria-label="Difficulty">
              <span>Difficulty</span>
              {DEPTHS.map((d) => (
                <button
                  key={d}
                  type="button"
                  aria-pressed={level === d}
                  disabled={!depths.includes(d)}
                  title={depths.includes(d) ? `Difficulty ${d}` : "Not available for this topic"}
                  onClick={() => {
                    setDepth(d);
                    setSeed(newSeed());
                  }}
                >
                  {d}
                </button>
              ))}
            </div>
            <div className="display-levels" role="group" aria-label="How many questions">
              <span>How many</span>
              <button
                type="button"
                aria-label="One fewer"
                disabled={count <= 1}
                onClick={() => setCount(count - 1)}
              >
                −
              </button>
              <output className="display-count">{count}</output>
              <button
                type="button"
                aria-label="One more"
                disabled={count >= most}
                onClick={() => setCount(count + 1)}
              >
                +
              </button>
            </div>
            <p className="display-hint">
              1 is a first go; 5 is a real stretch. A crossed-out level is one this topic does not
              have.
            </p>
            <div className="display-example">
              <p className="teach-part">Example</p>
              {example ? (
                <Html html={renderQuestion(example)} className="display-question" />
              ) : (
                <p className="display-hint">Choose a topic to see an example.</p>
              )}
              {bare && example && hasWords(example) && (
                <p className="display-hint">
                  This one keeps its words: no version without them yet.
                </p>
              )}
            </div>
          </div>
        </div>

        <div className="display-panel-controls">
          <button
            type="button"
            className="button primary"
            disabled={!chosen || room <= 0}
            onClick={() => chosen && onAdd(chosen, level, Math.min(count, most))}
          >
            Add {Math.min(count, most)} question{Math.min(count, most) === 1 ? "" : "s"}
          </button>
          <button type="button" className="button" onClick={onClose}>
            Cancel
          </button>
          <span className="display-hint">
            {room} more question{room === 1 ? "" : "s"} fit on the board.
          </span>
        </div>
      </div>
    </div>
  );
}

/** Where a question is: its box, and its place in the box. */
type At = [group: number, index: number];
const key = ([g, k]: At) => `${g}:${k}`;

export function DisplayView({ stage: startStage }: { stage: Stage }) {
  const [stage, setStage] = useState<Stage>(sectionFor(startStage) ? startStage : "Y7");
  const [strandId, setStrandId] = useState<string>();
  const [groups, setGroups] = useState<DisplayGroup[]>([]);
  const [shown, setShown] = useState<ReadonlySet<string>>(new Set());
  const [columns, setColumns] = useState<(typeof COLUMNS)[number]>(3);
  const [presenting, setPresenting] = useState(false);
  const [adding, setAdding] = useState(false);
  const [working, setWorking] = useState<At>();
  const [sets, setSets] = useState(loadSets);
  const [name, setName] = useState("");
  const [renaming, setRenaming] = useState<{ from: string; to: string }>();
  const [deleting, setDeleting] = useState<string>();
  const [savedNote, setSavedNote] = useState("");
  const [bare, setBare] = useState(false);

  const questions = useMemo(
    () =>
      groups.map((g) =>
        g.seeds.map((seed) =>
          displayQuestion({ skill: g.skill, depth: g.depth, seed }, boxBare(g, bare)),
        ),
      ),
    [groups, bare],
  );
  const count = countOf(groups);
  const room = MAX_QUESTIONS - count;
  /** Each box's first question number. */
  const starts = groups.map((_, i) => 1 + countOf(groups.slice(0, i)));

  const changeSets = (next: DisplaySet[]) => {
    setSets(next);
    saveSets(next);
  };

  const change = (next: DisplayGroup[]) => {
    setGroups(next);
    setSavedNote("");
  };

  /** A box's questions changed: forget which of its answers were showing. */
  const changeGroup = (g: number, group: DisplayGroup | undefined) => {
    const next = groups.flatMap((x, i) => (i === g ? (group ? [group] : []) : [x]));
    change(next);
    setShown(
      new Set(
        [...shown]
          .map((k) => k.split(":").map(Number) as At)
          .filter(([i]) => i !== g)
          .map(([i, k]) => key([group || i < g ? i : i - 1, k])),
      ),
    );
  };

  const allKeys = groups.flatMap((g, i) => g.seeds.map((_, k) => key([i, k])));
  const allShown = count > 0 && allKeys.every((k) => shown.has(k));

  const save = () => {
    const trimmed = name.trim();
    if (!trimmed || count === 0) return;
    changeSets(
      withSet(sets, {
        name: trimmed,
        stage,
        strand: strandId ?? "",
        groups,
        ...(bare ? { bare: true as const } : {}),
      }),
    );
    setSavedNote(`Saved as “${trimmed}”.`);
  };

  const open = (set: DisplaySet) => {
    if (sectionFor(set.stage)) setStage(set.stage);
    setStrandId(set.strand);
    setGroups(set.groups);
    setBare(set.bare === true);
    setName(set.name);
    setShown(new Set());
    setSavedNote("");
  };

  const printable = questions.flat().filter((q): q is Question => q !== undefined);
  const worksheet = useMemo(
    () =>
      printable.length
        ? renderWorksheet(printable, {
            title: name.trim() || "Questions",
            subtitle: `${printable.length} question${printable.length === 1 ? "" : "s"}`,
            answers: true,
            solutions: true,
          })
        : "",
    [printable.length, questions, name],
  );

  const workingQuestion = working ? questions[working[0]]?.[working[1]] : undefined;

  const addButton = !presenting && (
    <button
      type="button"
      className="display-add"
      disabled={room <= 0}
      onClick={() => setAdding(true)}
    >
      <span aria-hidden="true">+</span> Add question type
      <span className="display-hint">
        {room > 0
          ? "Choose a topic and a difficulty"
          : `The board is full: ${MAX_QUESTIONS} questions`}
      </span>
    </button>
  );

  return (
    <>
      <div className={`display${presenting ? " display-presenting" : ""}`}>
        {!presenting && (
          <aside className="display-builder" aria-label="Saved sets">
            <section className="display-sets" aria-labelledby="sets-title">
              <h2 id="sets-title">Saved sets</h2>
              <div className="display-save">
                <label htmlFor="set-name" className="visually-hidden">
                  Name for this set
                </label>
                <input
                  id="set-name"
                  value={name}
                  placeholder="Name, such as Year 8 starter"
                  onChange={(e) => {
                    setName(e.target.value);
                    setSavedNote("");
                  }}
                  onKeyDown={(e) => e.key === "Enter" && save()}
                />
                <button
                  type="button"
                  className="button"
                  disabled={!name.trim() || count === 0}
                  onClick={save}
                >
                  Save
                </button>
              </div>
              {savedNote && (
                <p className="display-hint" role="status">
                  {savedNote}
                </p>
              )}
              {sets.length === 0 ? (
                <p className="display-hint">
                  Sets you save are kept in this browser on this computer.
                </p>
              ) : (
                <ul className="display-set-list">
                  {sets.map((s) => (
                    <li key={s.name}>
                      {renaming?.from === s.name ? (
                        <form
                          className="display-rename"
                          onSubmit={(e) => {
                            e.preventDefault();
                            changeSets(renamed(sets, renaming.from, renaming.to));
                            if (name.trim() === renaming.from) setName(renaming.to.trim());
                            setRenaming(undefined);
                          }}
                        >
                          <label htmlFor="rename" className="visually-hidden">
                            New name for {s.name}
                          </label>
                          <input
                            id="rename"
                            autoFocus
                            value={renaming.to}
                            onChange={(e) => setRenaming({ from: s.name, to: e.target.value })}
                          />
                          <button type="submit" className="mini-button">
                            Rename
                          </button>
                          <button
                            type="button"
                            className="mini-button"
                            onClick={() => setRenaming(undefined)}
                          >
                            Cancel
                          </button>
                        </form>
                      ) : deleting === s.name ? (
                        <span className="display-confirm">
                          Delete “{s.name}”?{" "}
                          <button
                            type="button"
                            className="mini-button"
                            onClick={() => {
                              changeSets(withoutSet(sets, s.name));
                              setDeleting(undefined);
                            }}
                          >
                            Delete
                          </button>
                          <button
                            type="button"
                            className="mini-button"
                            onClick={() => setDeleting(undefined)}
                          >
                            Keep it
                          </button>
                        </span>
                      ) : (
                        <>
                          <button
                            type="button"
                            className="display-set-name"
                            onClick={() => open(s)}
                          >
                            {s.name}
                            <span className="display-hint">
                              {" "}
                              · {countOf(s.groups)} question{countOf(s.groups) === 1 ? "" : "s"}
                            </span>
                          </button>
                          <button
                            type="button"
                            className="mini-button"
                            onClick={() => setRenaming({ from: s.name, to: s.name })}
                          >
                            Rename
                          </button>
                          <button
                            type="button"
                            className="mini-button"
                            onClick={() => setDeleting(s.name)}
                          >
                            Delete
                          </button>
                        </>
                      )}
                    </li>
                  ))}
                </ul>
              )}
            </section>
            <p className="display-hint">
              Add boxes of questions on the board: each box is one topic at one difficulty. Up to{" "}
              {MAX_QUESTIONS} questions in all.
            </p>
          </aside>
        )}

        <section className="display-board" aria-label="Questions">
          <div className="display-bar">
            <button
              type="button"
              className="button primary"
              disabled={count === 0}
              onClick={() => setPresenting(!presenting)}
            >
              {presenting ? "Back to choosing" : "Present"}
            </button>
            <button
              type="button"
              className="button"
              disabled={count === 0}
              onClick={() => setShown(allShown ? new Set() : new Set(allKeys))}
            >
              {allShown ? "Hide answers" : "Show all answers"}
            </button>
            <button
              type="button"
              className="button"
              disabled={count === 0}
              onClick={() => {
                change(groups.map((g) => ({ ...g, seeds: g.seeds.map(newSeed) })));
                setShown(new Set());
              }}
            >
              ↻ New numbers for all
            </button>
            <button
              type="button"
              className="button"
              aria-pressed={bare}
              title="Take the stories out of difficulties 1 and 2"
              onClick={() => {
                setBare(!bare);
                setSavedNote("");
              }}
            >
              Just the maths
            </button>
            <button
              type="button"
              className="button"
              disabled={printable.length === 0}
              onClick={() => window.print()}
            >
              Print
            </button>
            {count > 0 && !presenting && (
              <button
                type="button"
                className="button"
                onClick={() => {
                  change([]);
                  setShown(new Set());
                  setName("");
                }}
              >
                Clear
              </button>
            )}
            <span className="display-columns" role="group" aria-label="Columns">
              <span>Columns</span>
              {COLUMNS.map((c) => (
                <button
                  key={c}
                  type="button"
                  aria-pressed={columns === c}
                  onClick={() => setColumns(c)}
                >
                  {c}
                </button>
              ))}
            </span>
          </div>

          <div className="display-boxes">
            {groups.map((group, g) => (
              <section key={g} className="display-box" aria-label={skillText(group.skill)}>
                <header className="display-box-head">
                  <h3>{skillText(group.skill)}</h3>
                  <Dots depth={group.depth} />
                  {!presenting && (
                    <span className="display-card-tools">
                      {plainAvailable(group.skill, group.depth) && (
                        <button
                          type="button"
                          className="mini-button"
                          aria-pressed={boxBare(group, bare)}
                          aria-label={`Just the maths for ${skillText(group.skill)}`}
                          onClick={() => {
                            const on = !boxBare(group, bare);
                            const box: DisplayGroup = {
                              skill: group.skill,
                              depth: group.depth,
                              seeds: group.seeds,
                              ...(on === bare ? {} : { bare: on }),
                            };
                            change(groups.map((x, i) => (i === g ? box : x)));
                          }}
                        >
                          Just the maths
                        </button>
                      )}
                      <button
                        type="button"
                        className="mini-button"
                        disabled={room <= 0}
                        onClick={() =>
                          changeGroup(g, { ...group, seeds: [...group.seeds, newSeed()] })
                        }
                      >
                        + One more
                      </button>
                      <button
                        type="button"
                        className="mini-button"
                        onClick={() =>
                          changeGroup(g, { ...group, seeds: group.seeds.map(newSeed) })
                        }
                      >
                        ↻ New numbers
                      </button>
                      <button
                        type="button"
                        className="mini-button"
                        aria-label={`Remove the box: ${skillText(group.skill)}`}
                        onClick={() => changeGroup(g, undefined)}
                      >
                        Remove
                      </button>
                    </span>
                  )}
                </header>
                {!presenting && wordsKept(group, bare) && (
                  <p className="display-hint display-words-kept">{wordsKept(group, bare)}</p>
                )}
                <ol
                  className="display-cards"
                  start={starts[g]}
                  style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` }}
                >
                  {group.seeds.map((_, k) => {
                    const q = questions[g]?.[k];
                    const n = (starts[g] ?? 1) + k;
                    const at: At = [g, k];
                    return (
                      <li key={k} className="display-card">
                        <div className="display-card-head">
                          <span className="display-number">{n}</span>
                          {q &&
                            !presenting &&
                            hasWords(q) &&
                            boxBare(group, bare) &&
                            !wordsKept(group, bare) && (
                              <span className="display-has-words">Has words</span>
                            )}
                          <span className="display-card-tools">
                            <button
                              type="button"
                              className="mini-button"
                              onClick={() =>
                                changeGroup(g, {
                                  ...group,
                                  seeds: group.seeds.map((s, i) => (i === k ? newSeed() : s)),
                                })
                              }
                            >
                              ↻ New
                              <span className="visually-hidden"> numbers for question {n}</span>
                            </button>
                            <button
                              type="button"
                              className="mini-button"
                              disabled={!q}
                              onClick={() => setWorking(at)}
                            >
                              Working<span className="visually-hidden"> for question {n}</span>
                            </button>
                            {!presenting && group.seeds.length > 1 && (
                              <button
                                type="button"
                                className="display-remove"
                                aria-label={`Remove question ${n}`}
                                onClick={() =>
                                  changeGroup(g, {
                                    ...group,
                                    seeds: group.seeds.filter((_, i) => i !== k),
                                  })
                                }
                              >
                                ×
                              </button>
                            )}
                          </span>
                        </div>
                        {q ? (
                          <Html html={renderQuestion(q)} className="display-question" />
                        ) : (
                          <p className="display-hint">This question could not be made. Try New.</p>
                        )}
                        {q &&
                          (shown.has(key(at)) ? (
                            <Html html={answerHtml(q)} className="display-answer" />
                          ) : (
                            <button
                              type="button"
                              className="teach-reveal"
                              onClick={() => setShown(new Set([...shown, key(at)]))}
                            >
                              Show answer
                            </button>
                          ))}
                      </li>
                    );
                  })}
                </ol>
              </section>
            ))}
            {addButton}
            {count === 0 && (
              <p className="display-empty">
                Each box is one topic at one difficulty. Add boxes of different topics and
                difficulties, or open a saved set.
              </p>
            )}
          </div>
        </section>
      </div>
      {adding && (
        <AddType
          stage={stage}
          strandId={strandId}
          room={room}
          bare={bare}
          onPlace={(s, strand) => {
            setStage(s);
            setStrandId(strand);
          }}
          onAdd={(skill, depth, n) => {
            change(newGroup(groups, skill, depth, n));
            setAdding(false);
          }}
          onClose={() => setAdding(false)}
        />
      )}
      {workingQuestion && working && (
        <Working
          number={(starts[working[0]] ?? 1) + working[1]}
          question={workingQuestion}
          onClose={() => setWorking(undefined)}
        />
      )}
      {worksheet && (
        <div className="teach-print">
          <style>{worksheetStyles}</style>
          <Html html={worksheet} />
        </div>
      )}
    </>
  );
}
