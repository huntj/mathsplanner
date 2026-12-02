// Learn Maths: the first visit, the year's strands and each strand's path, lessons, practice and the
// pupil's page. Progress is kept in this browser and saved after every change. Views are named in
// the address (#welcome, #year, #practise, #you, #teach, and #path/algebra for a strand's path), so
// the back button works; the strands are the start view. Teach, for a class, is in teacher mode.
import type { Stage } from "@mathsplanner/core";
import { useEffect, useRef, useState } from "react";
import { course, sectionFor, skillText, strandIn, unitOf } from "@mathsplanner/learning";
import { exampleProgress } from "./example.ts";
import { planLesson, type LessonPlan, type LessonSummary } from "@mathsplanner/learning";
import { LessonView, type LessonEnding } from "@mathsplanner/lesson-player";
import {
  PathIcon,
  PersonIcon,
  RefreshIcon,
  SnowflakeIcon,
  StarIcon,
  StreakIcon,
  TeacherIcon,
} from "@mathsplanner/lesson-player";
import { PathView, type Selection } from "./PathView.tsx";
import {
  finishLesson as recordLesson,
  mistakesPlan,
  mistakesToFix,
  refreshPlan,
  reviewPlan,
  speedPlan,
  strandPlan,
  unitPlan,
  yearPlan,
} from "@mathsplanner/learning";
import { PractiseView, type PracticeStart } from "./PractiseView.tsx";
import {
  lessonById,
  lessonId,
  lessonsFor,
  lessonTeaches,
  type UnitLesson,
} from "@mathsplanner/learning/unit-lessons";
import { UnitLessonView, type UnitLessonEnding } from "@mathsplanner/lesson-player";
import {
  dayKey,
  levelOf,
  emptyProgress,
  finishUnitLesson,
  lessonsOn,
  loadProgress,
  rememberForms,
  saveProgress,
  streak,
  withSettings,
  type DailyGoal,
  type Progress,
  type Settings,
} from "@mathsplanner/learning";
import { settleStreak } from "@mathsplanner/learning";
import { SkillSheet, type Start } from "./SkillSheet.tsx";
import { levelsOf, misconceptionsOf, skillsShowing } from "@mathsplanner/learning";
import { StrandsView } from "./StrandsView.tsx";
import { TeachView } from "./TeachView.tsx";
import { WelcomeView } from "./WelcomeView.tsx";
import { YearPicker } from "./YearPicker.tsx";
import { YouView } from "./YouView.tsx";

type View = "path" | "welcome" | "year" | "practise" | "you" | "teach";

/** A view, and for the path the strand open in it (none for the strands themselves). */
interface Route {
  view: View;
  strand?: string;
}

const routeFromHash = (): Route => {
  const name = location.hash.replace(/^#\/?/, "");
  if (name.startsWith("path/")) return { view: "path", strand: name.slice("path/".length) };
  return {
    view:
      name === "welcome" ||
      name === "year" ||
      name === "practise" ||
      name === "you" ||
      name === "teach"
        ? name
        : "path",
  };
};

const newSeed = () => 1 + Math.floor(Math.random() * 2_147_483_000);

/** Makes a lesson from a seed; undefined when there is nothing to practise. */
type Make = (seed: number) => LessonPlan | undefined;

/** The theme the page was opened with (a host page may set one), kept when "Match device" is chosen. */
const initialTheme = document.documentElement.getAttribute("data-theme");

function GoalRing({ done, goal }: { done: number; goal: number }) {
  const r = 9;
  const c = 2 * Math.PI * r;
  const part = Math.min(done / goal, 1);
  return (
    <svg className="goal-ring" width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r={r} className="goal-track" />
      <circle
        cx="12"
        cy="12"
        r={r}
        className="goal-fill"
        strokeDasharray={`${part * c} ${c}`}
        transform="rotate(-90 12 12)"
      />
    </svg>
  );
}

export function App() {
  const [progress, setProgress] = useState<Progress>(() => loadProgress());
  const [route, setRoute] = useState<Route>(routeFromHash);
  // The top bar's height, so a strand's own bar can stick just below it however it wraps.
  const topBar = useRef<HTMLElement>(null);
  useEffect(() => {
    const bar = topBar.current;
    if (!bar || !("ResizeObserver" in window)) return;
    const watcher = new ResizeObserver(() =>
      document.documentElement.style.setProperty("--top-bar-height", `${bar.offsetHeight}px`),
    );
    watcher.observe(bar);
    return () => watcher.disconnect();
  });
  const view = route.view;
  const [selection, setSelection] = useState<Selection>();
  /** The lesson being played, how to make another like it (for "Try again"), and its ending. */
  const [lesson, setLesson] = useState<{ plan: LessonPlan; make: Make; ending?: LessonEnding }>();
  /** The unit lesson being played, and its ending once done. */
  const [unitLesson, setUnitLesson] = useState<{ lesson: UnitLesson; ending?: UnitLessonEnding }>();
  const today = dayKey(new Date());
  // Freezes spent on missed days when the app opened, to say so once.
  const [frozeDays, setFrozeDays] = useState(0);

  // On opening, and when the day changes: spend freezes on missed days to keep the streak going.
  useEffect(() => {
    setProgress((p) => {
      const settled = settleStreak(p, today);
      if (settled.used) setFrozeDays(settled.used);
      return settled.progress;
    });
  }, [today]);

  useEffect(() => {
    const onHash = () => setRoute(routeFromHash());
    addEventListener("hashchange", onHash);
    return () => removeEventListener("hashchange", onHash);
  }, []);

  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  const theme = progress.settings.theme;
  const teaching = view === "teach" && progress.settings.teacher;
  useEffect(() => {
    // Teach sets its own room lighting, and puts the theme back on the way out.
    if (teaching) return;
    const root = document.documentElement;
    if (theme !== "system") root.setAttribute("data-theme", theme);
    else if (initialTheme) root.setAttribute("data-theme", initialTheme);
    else root.removeAttribute("data-theme");
  }, [theme, teaching]);

  const go = (next: View, strand?: string) => {
    location.hash = next !== "path" ? next : strand ? `path/${strand}` : "";
    setRoute(strand ? { view: next, strand } : { view: next });
    scrollTo({ top: 0 });
  };

  const section = sectionFor(progress.settings.stage);
  const showExample = () => {
    // The example is of the pilot year, whichever year the pupil chose.
    const pilot = sectionFor("Y7") ?? course.sections[0];
    if (!pilot) return;
    setProgress(withSettings(exampleProgress(pilot, levelsOf, today, misconceptionsOf), { theme }));
    go("path");
  };

  /** Starts a lesson made with a fresh seed, keeping the recipe for "Try again". */
  const begin = (make: Make) => {
    const plan = make(newSeed());
    if (!plan || plan.items.length === 0) return;
    setSelection(undefined);
    setLesson({ plan, make });
    scrollTo({ top: 0 });
  };

  /** A lesson from a sheet on the path. */
  const startFromPath = (start: Start) => {
    if (!section) return;
    if (start.kind === "lesson") {
      const lesson = lessonById(start.id, progress.settings.teacher);
      if (!lesson) return;
      setSelection(undefined);
      setUnitLesson({ lesson });
      scrollTo({ top: 0 });
    } else if (start.kind === "skill") {
      // Review questions come from the skills already finished in this year.
      const reviewFrom = section.units
        .flatMap((u) => u.skills)
        .filter((s) => s !== start.skill && levelOf(progress, s) >= levelsOf(s).pathLevels)
        .map((s) => ({ skill: s, info: levelsOf(s) }));
      const info = levelsOf(start.skill);
      // A level a teacher picked, or the skill's next one.
      const done = start.level ? start.level - 1 : levelOf(progress, start.skill);
      const picked = start.level ? { picked: true as const } : {};
      // A lesson done that teaches this skill already showed the idea, so it skips its worked
      // example.
      const unit = unitOf(start.skill);
      const taught =
        unit !== undefined &&
        lessonsFor(unit.id, true).some(
          (l) =>
            lessonId(l) in progress.unitLessons &&
            lessonTeaches(l, unit.skills).includes(start.skill),
        );
      begin((seed) => {
        const { example, ...plan } = planLesson(start.skill, info, done, reviewFrom, seed);
        return { ...plan, ...(example && !taught ? { example } : {}), ...picked };
      });
    } else if (start.kind === "refresh")
      begin((seed) => refreshPlan(start.skill, skillText(start.skill), levelsOf, seed));
    else if (start.kind === "unit") begin((seed) => unitPlan(start.unit, levelsOf, seed));
    else if (start.kind === "strand") {
      const strand = strandIn(section, start.id);
      if (strand) begin((seed) => strandPlan(progress, strand.section, strand.id, levelsOf, seed));
    } else begin((seed) => yearPlan(progress, section, levelsOf, seed));
  };

  /** A lesson from the Practise tab. */
  const startPractice = (start: PracticeStart) => {
    if (!section) return;
    if (start.kind === "review")
      begin((seed) => reviewPlan(progress, section, levelsOf, today, seed));
    else if (start.kind === "unit") begin((seed) => unitPlan(start.unit, levelsOf, seed));
    else if (start.kind === "speed") begin((seed) => speedPlan(progress, section, levelsOf, seed));
    else
      begin((seed) =>
        mistakesPlan(mistakesToFix(progress, section, skillsShowing), levelsOf, seed),
      );
  };

  const finishLesson = (summary: LessonSummary, shown: Record<string, string[]>) => {
    if (!lesson) return;
    const recorded = recordLesson(progress, lesson.plan, summary, levelsOf, today);
    const { message, badges, freeze } = recorded;
    const next = rememberForms(recorded.progress, shown);
    setProgress(next);
    setLesson({
      ...lesson,
      ending: {
        summary,
        message,
        streak: streak(next, today),
        today: lessonsOn(next, today),
        goal: next.settings.dailyGoal,
        badges,
        freeze,
      },
    });
  };

  if (view === "teach" && progress.settings.teacher) {
    return <TeachView stage={progress.settings.stage ?? "Y7"} onExit={() => go("path")} />;
  }

  if (unitLesson) {
    return (
      <UnitLessonView
        lesson={unitLesson.lesson}
        ending={unitLesson.ending}
        sound={progress.settings.sound}
        onComplete={() => {
          const next = finishUnitLesson(progress, lessonId(unitLesson.lesson), today);
          setProgress(next);
          setUnitLesson({
            ...unitLesson,
            ending: {
              xp: next.xp - progress.xp,
              streak: streak(next, today),
              today: lessonsOn(next, today),
              goal: next.settings.dailyGoal,
            },
          });
        }}
        onClose={() => setUnitLesson(undefined)}
      />
    );
  }

  if (lesson && section) {
    return (
      <LessonView
        key={lesson.plan.items[0]?.seed}
        plan={lesson.plan}
        ending={lesson.ending}
        challenge={progress.settings.challenge}
        recent={[...new Set(lesson.plan.items.flatMap((i) => progress.recent[i.skill] ?? []))]}
        sound={progress.settings.sound}
        onComplete={finishLesson}
        onRetry={() => begin(lesson.make)}
        onClose={() => setLesson(undefined)}
      />
    );
  }

  if (!section || view === "welcome") {
    return (
      <WelcomeView
        onDone={(stage: Stage, dailyGoal: DailyGoal, teacher: boolean) => {
          setProgress((p) =>
            withSettings(p.example ? emptyProgress() : p, { stage, dailyGoal, teacher }),
          );
          go("path");
        }}
        onExample={showExample}
      />
    );
  }

  if (view === "year") {
    return (
      <main className="welcome">
        <YearPicker
          teacher={false}
          current={section.stage}
          onPick={(stage) => {
            setProgress((p) => withSettings(p, { stage }));
            go("path");
          }}
          onBack={() => go("path")}
        />
      </main>
    );
  }

  const strand = route.strand ? strandIn(section, route.strand) : undefined;
  const done = lessonsOn(progress, today);
  const goal = progress.settings.dailyGoal;
  const days = streak(progress, today);

  return (
    <div className="app">
      <header className="top-bar" ref={topBar}>
        <div className="top-left">
          <button type="button" className="year-chip" onClick={() => go("year")}>
            {section.name}
          </button>
          {progress.settings.teacher && (
            <button type="button" className="teacher-chip" onClick={() => go("you")}>
              <TeacherIcon size={16} />
              Teacher
            </button>
          )}
          {progress.settings.teacher && (
            <button type="button" className="teacher-chip teach-chip" onClick={() => go("teach")}>
              Teach
            </button>
          )}
        </div>
        <div className="top-stats">
          <span className="stat streak" title="Days in a row you met your goal">
            <StreakIcon size={20} />
            {days}
            <span className="visually-hidden"> day streak</span>
          </span>
          <span className="stat xp">
            <StarIcon size={20} />
            {progress.xp}
            <span className="visually-hidden"> XP</span>
          </span>
          <span className="stat goal">
            <GoalRing done={done} goal={goal} />
            {Math.min(done, goal)}/{goal}
            <span className="visually-hidden"> lessons today</span>
          </span>
        </div>
      </header>

      {frozeDays > 0 && (
        <div className="freeze-banner" role="status">
          <SnowflakeIcon size={22} />
          <p>
            Dot used {frozeDays === 1 ? "a streak freeze" : `${frozeDays} streak freezes`} to keep
            your streak going.
          </p>
          <button type="button" className="button small-button" onClick={() => setFrozeDays(0)}>
            OK
          </button>
        </div>
      )}

      {progress.example && view === "path" && (
        <div className="example-banner" role="note">
          <p>
            <strong>Example progress.</strong> This is {section.name} about halfway through.
          </p>
          <button
            type="button"
            className="button small-button"
            onClick={() => {
              setProgress(withSettings(emptyProgress(), { theme }));
              go("welcome");
            }}
          >
            Start my own
          </button>
        </div>
      )}

      {view === "practise" ? (
        <PractiseView section={section} progress={progress} today={today} onStart={startPractice} />
      ) : view === "you" ? (
        <YouView
          section={section}
          progress={progress}
          today={today}
          onSettings={(s: Partial<Settings>) => setProgress((p) => withSettings(p, s))}
          onExample={showExample}
          onReset={() => {
            setProgress(withSettings(emptyProgress(), { theme }));
            go("welcome");
          }}
          onChangeYear={() => go("year")}
          onTeach={() => go("teach")}
        />
      ) : (
        <main>
          {strand ? (
            <PathView
              strand={strand}
              progress={progress}
              today={today}
              onBack={() => go("path")}
              onSelect={setSelection}
            />
          ) : (
            <StrandsView
              section={section}
              progress={progress}
              today={today}
              onOpen={(s) => go("path", s.id)}
              onSelect={setSelection}
            />
          )}
        </main>
      )}

      <nav className="tabs" aria-label="Main">
        <button
          type="button"
          className={view === "path" ? "on" : undefined}
          aria-current={view === "path" ? "page" : undefined}
          onClick={() => go("path")}
        >
          <PathIcon />
          Path
        </button>
        <button
          type="button"
          className={view === "practise" ? "on" : undefined}
          aria-current={view === "practise" ? "page" : undefined}
          onClick={() => go("practise")}
        >
          <RefreshIcon />
          Practise
        </button>
        <button
          type="button"
          className={view === "you" ? "on" : undefined}
          aria-current={view === "you" ? "page" : undefined}
          onClick={() => go("you")}
        >
          <PersonIcon />
          You
        </button>
      </nav>

      <SkillSheet
        selection={selection}
        teacher={progress.settings.teacher}
        onClose={() => setSelection(undefined)}
        onStart={startFromPath}
      />
    </div>
  );
}
