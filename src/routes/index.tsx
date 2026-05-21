import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { useStore } from "@/lib/store";
import { useI18n } from "@/lib/i18n";
import { Button } from "@/components/ui/button";
import {
  PLACEMENT_QUESTIONS,
  READING_PASSAGES,
  GRAMMAR_QUIZZES,
  VOCAB_POOL,
  ROADMAP_UNITS,
  shuffle,
} from "@/lib/content";
import { QuizRunner } from "@/components/QuizRunner";
import {
  getPlacementLevel,
} from "@/lib/progress";
import {
  Sparkles,
  Lock,
  Check,
  ChevronDown,
  BookOpen,
  Brain,
  Trophy,
} from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Home — Mongol English Spark" },
      {
        name: "description",
        content: "Placement test, daily study tracker, and your English learning roadmap.",
      },
    ],
  }),
  component: HomePage,
});

type ActiveModule = { level: number; unit: number; kind: "reading" | "grammar" | "vocab" } | null;

function HomePage() {
  const { user, setPlacementLevel, completeModule, setLevelStatus } = useStore();
  const { t, lang } = useI18n();
  const nav = useNavigate();

  useEffect(() => {
    if (!user.loggedIn) nav({ to: "/login" });
  }, [user.loggedIn, nav]);

  const [placementOpen, setPlacementOpen] = useState(false);
  const [openLevel, setOpenLevel] = useState<number | null>(0);
  const [active, setActive] = useState<ActiveModule>(null);
  const [levelTestFor, setLevelTestFor] = useState<number | null>(null);
  const [result, setResult] = useState<{
    title: string;
    score?: number;
    total?: number;
    awardedExp: number;
    message: string;
  } | null>(null);

  if (!user.loggedIn) return null;

  

  return (
    <div className="mx-auto max-w-7xl space-y-8 px-4 py-8 md:px-6">
      {/* Hero greeting */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-sm text-muted-foreground">
            {t("greeting")}, <span className="text-foreground font-semibold">{user.name}</span>
          </p>
          <h1 className="mt-1 text-3xl font-bold tracking-tight md:text-4xl">{t("home")}</h1>
        </div>
        <div className="flex items-center gap-2 rounded-full border border-border/60 bg-card/60 px-4 py-2 text-sm">
          <Trophy className="h-4 w-4 text-amber" />
          <span className="font-semibold">{user.exp}</span>
          <span className="text-muted-foreground">{t("totalExp")}</span>
        </div>
      </div>

      {/* Placement banner + study tracker */}
      <div className="grid gap-4 md:grid-cols-2">
        <button
          onClick={() => setPlacementOpen(true)}
          className="group relative overflow-hidden rounded-2xl border border-border/60 bg-[image:var(--gradient-hero)] p-5 text-left shadow-[var(--shadow-glow)] transition-transform hover:scale-[1.01]"
        >
          <div className="absolute -right-6 -top-8 h-28 w-28 rounded-full bg-white/10 blur-2xl" />
          <div className="relative flex h-full items-center justify-between gap-4">
            <div>
              <div className="mb-3 flex items-center gap-2 text-primary-foreground">
                <Sparkles className="h-5 w-5" />
                <h2 className="text-xl font-bold">{t("placementTest")}</h2>
              </div>
              <p className="max-w-md text-sm leading-5 text-primary-foreground/80">
                {t("placementDesc")}
              </p>
            </div>
            <span className="shrink-0 rounded-full bg-background/20 px-3 py-1 text-xs font-semibold text-primary-foreground backdrop-blur">
              {t("startTest")} →
            </span>
          </div>
        </button>

        <div className="rounded-2xl border border-border/60 bg-card p-5">
          <div className="flex h-full items-center justify-between gap-4">
            <div>
              <p className="text-xs uppercase tracking-widest text-muted-foreground">
                {t("dailyStudy")}
              </p>
              <p className="mt-2 text-3xl font-bold text-accent">{user.studyMinutes} min</p>
              <p className="mt-1 text-xs text-muted-foreground">{t("studyAuto")}</p>
            </div>
            <div className="min-w-28 rounded-xl border border-border/60 bg-background/40 p-3 text-right">
              <p className="text-xs uppercase tracking-widest text-muted-foreground">
                {t("totalStudy")}
              </p>
              <p className="mt-1 text-xl font-bold">{user.totalStudyMinutes} min</p>
            </div>
          </div>
        </div>
      </div>

     

      {/* Roadmap */}
      <section>
        <h2 className="mb-4 text-xl font-bold tracking-tight">{t("levels")}</h2>
        <div className="space-y-3">
          {user.levelStatuses.map((status, lvlIdx) => {
            const isOpen = openLevel === lvlIdx;
            const locked = status === "locked";
            const completedUnits = user.unitsCompleted[lvlIdx].filter((u) => u >= 3).length;
            const allDone = completedUnits === 5;
            return (
              <div
                key={lvlIdx}
                className={`rounded-2xl border ${locked ? "border-border/40 opacity-60" : "border-border/60"} bg-card/80 transition-all`}
              >
                <button
                  disabled={locked}
                  onClick={() => setOpenLevel(isOpen ? null : lvlIdx)}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                >
                  <div className="flex items-center gap-4">
                    <div
                      className={`grid h-12 w-12 place-items-center rounded-xl ${status === "completed" ? "bg-emerald-500/20 text-emerald-300" : status === "unlocked" ? "bg-[image:var(--gradient-hero)] text-primary-foreground" : "bg-muted text-muted-foreground"}`}
                    >
                      {status === "locked" ? (
                        <Lock className="h-5 w-5" />
                      ) : status === "completed" ? (
                        <Check className="h-5 w-5" />
                      ) : (
                        <span className="font-bold">{lvlIdx + 1}</span>
                      )}
                    </div>
                    <div>
                      <p className="font-semibold">
                        {t("level")} {lvlIdx + 1}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {completedUnits}/5 {t("unit")} ·{" "}
                        {status === "locked"
                          ? t("locked")
                          : status === "completed"
                            ? t("completed")
                            : t("unlocked")}
                      </p>
                    </div>
                  </div>
                  {!locked && (
                    <ChevronDown className={`h-4 w-4 transition ${isOpen ? "rotate-180" : ""}`} />
                  )}
                </button>
                {isOpen && !locked && (
                  <div className="border-t border-border/60 px-5 py-4 space-y-3">
                    {[0, 1, 2, 3, 4].map((unitIdx) => {
                      const done = user.unitsCompleted[lvlIdx][unitIdx];
                      const unit = ROADMAP_UNITS[lvlIdx]?.[unitIdx];
                      return (
                        <div
                          key={unitIdx}
                          className="rounded-xl border border-border/40 bg-background/40 p-3"
                        >
                          <div className="mb-2 flex items-center justify-between">
                            <div>
                              <p className="text-sm font-semibold">
                                {t("unit")} {unitIdx + 1}: {unit?.title}
                              </p>
                              <p className="mt-1 text-xs text-muted-foreground">{unit?.goal}</p>
                            </div>
                            <span className="text-xs text-muted-foreground">{done}/3</span>
                          </div>
                          <div className="grid grid-cols-3 gap-2">
                            {(["reading", "grammar", "vocab"] as const).map((k, ki) => {
                              const Icon =
                                k === "reading" ? BookOpen : k === "grammar" ? Brain : Sparkles;
                              const label =
                                k === "reading"
                                  ? t("reading")
                                  : k === "grammar"
                                    ? t("grammar")
                                    : t("vocabulary");
                              const isDone = ki < done;
                              return (
                                <button
                                  key={k}
                                  onClick={() =>
                                    setActive({ level: lvlIdx, unit: unitIdx, kind: k })
                                  }
                                  className={`flex flex-col items-center gap-1 rounded-lg border px-2 py-3 text-xs transition-all ${isDone ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-200" : "border-border/50 hover:border-primary/60 hover:bg-primary/5"}`}
                                >
                                  <Icon className="h-4 w-4" />
                                  <span>{label}</span>
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      );
                    })}
                    <Button
                      disabled={!allDone}
                      className="w-full bg-[image:var(--gradient-amber)] text-amber-foreground hover:opacity-90"
                      onClick={() => setLevelTestFor(lvlIdx)}
                    >
                      <Trophy className="mr-2 h-4 w-4" />
                      {t("levelTest")}
                    </Button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {placementOpen && (
        <Modal onClose={() => setPlacementOpen(false)} title={t("placementTest")}>
          <QuizRunner
            pool={PLACEMENT_QUESTIONS}
            count={12}
            onDone={(score, total) => {
              const level = getPlacementLevel(score, total);
              setPlacementLevel(level);
              setPlacementOpen(false);
              setResult({
                title: t("placementTest"),
                score,
                total,
                awardedExp: 0,
                message:
                  lang === "en"
                    ? `Your roadmap now starts at Level ${level + 1}.`
                    : `Таны сургалтын зам ${level + 1}-р түвшнээс эхэлнэ.`,
              });
            }}
          />
          <p className="mt-3 text-center text-xs text-muted-foreground">
            {t("tip")}:{" "}
            {lang === "en"
              ? "Your score determines your starting level."
              : "Таны оноо эхлэх түвшинг тогтооно."}
          </p>
        </Modal>
      )}

      {active && (
        <Modal
          onClose={() => setActive(null)}
          title={`${t("level")} ${active.level + 1} · ${t("unit")} ${active.unit + 1}`}
        >
          <ModuleRunner
            level={active.level}
            unit={active.unit}
            kind={active.kind}
            onComplete={(score, total) => {
              const { awardedExp } = completeModule(active.level, active.unit);
              setResult({
                title: `${t("level")} ${active.level + 1} · ${t("unit")} ${active.unit + 1}`,
                score,
                total,
                awardedExp,
                message: awardedExp > 0 ? t("moduleCompleted") : t("moduleAlreadyCompleted"),
              });
              setActive(null);
            }}
          />
        </Modal>
      )}

      {levelTestFor !== null && (
        <Modal
          onClose={() => setLevelTestFor(null)}
          title={`${t("levelTest")} — ${t("level")} ${levelTestFor + 1}`}
        >
          <QuizRunner
            pool={shuffle(Object.values(GRAMMAR_QUIZZES).flat()).slice(0, 10)}
            count={10}
            onDone={(score, total) => {
              const pass = score / total >= 0.7;
              let awardedExp = 0;
              if (pass) {
                awardedExp = setLevelStatus(levelTestFor, "completed").awardedExp;
              }
              setResult({
                title: `${t("levelTest")} · ${t("level")} ${levelTestFor + 1}`,
                score,
                total,
                awardedExp,
                message: pass ? t("passed") : t("failed"),
              });
              setLevelTestFor(null);
            }}
          />
        </Modal>
      )}

      {result && (
        <Modal onClose={() => setResult(null)} title={result.title}>
          <CompletionResult
            score={result.score}
            total={result.total}
            awardedExp={result.awardedExp}
            message={result.message}
            onClose={() => setResult(null)}
          />
        </Modal>
      )}
    </div>
  );
}

function Modal({
  title,
  children,
  onClose,
}: {
  title: string;
  children: React.ReactNode;
  onClose: () => void;
}) {
  return (
    <div
      className="fixed inset-0 z-50 grid place-items-center bg-background/80 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="flex max-h-[calc(100dvh-2rem)] w-full max-w-2xl flex-col overflow-hidden rounded-3xl border border-border/60 bg-card p-6 shadow-[var(--shadow-glow)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-4 flex shrink-0 items-center justify-between">
          <h3 className="font-bold">{title}</h3>
          <button className="text-muted-foreground hover:text-foreground" onClick={onClose}>
            ✕
          </button>
        </div>
        <div className="min-h-0 overflow-y-auto pr-1">{children}</div>
      </div>
    </div>
  );
}

function StatCard({
  icon: Icon,
  label,
  value,
  wide = false,
}: {
  icon: typeof Trophy;
  label: string;
  value: string;
  wide?: boolean;
}) {
  return (
    <div
      className={`rounded-2xl border border-border/60 bg-card p-4 ${wide ? "md:col-span-2" : ""}`}
    >
      <div className="mb-3 flex items-center gap-2 text-xs uppercase tracking-widest text-muted-foreground">
        <Icon className="h-4 w-4 text-accent" />
        {label}
      </div>
      <p className="text-lg font-bold leading-snug">{value}</p>
    </div>
  );
}

function CompletionResult({
  score,
  total,
  awardedExp,
  message,
  onClose,
}: {
  score?: number;
  total?: number;
  awardedExp: number;
  message: string;
  onClose: () => void;
}) {
  const { t } = useI18n();

  return (
    <div className="space-y-5 text-center">
      {score !== undefined && total !== undefined && (
        <div>
          <p className="text-xs uppercase tracking-widest text-muted-foreground">
            {t("testScore")}
          </p>
          <p className="mt-2 text-5xl font-bold text-primary">
            {score}/{total}
          </p>
        </div>
      )}
      <p className="text-sm text-muted-foreground">{message}</p>
      <div className="rounded-2xl border border-border/60 bg-background/40 p-4">
        <p className="text-xs uppercase tracking-widest text-muted-foreground">{t("expEarned")}</p>
        <p className="mt-1 text-3xl font-bold text-amber">+{awardedExp}</p>
      </div>
      <Button onClick={onClose}>{t("continue")}</Button>
    </div>
  );
}

function ModuleRunner({
  level,
  unit,
  kind,
  onComplete,
}: {
  level: number;
  unit: number;
  kind: "reading" | "grammar" | "vocab";
  onComplete: (score: number, total: number) => void;
}) {
  const { t } = useI18n();
  const roadmapUnit = ROADMAP_UNITS[level]?.[unit];
  if (kind === "reading") {
    const passage = shuffle(READING_PASSAGES)[0];
    return (
      <div className="space-y-4">
        {roadmapUnit && (
          <LessonIntro
            title={roadmapUnit.title}
            goal={roadmapUnit.goal}
            detail={`Reading focus: ${roadmapUnit.readingTheme}`}
          />
        )}
        <div className="rounded-xl border border-border/60 bg-background/40 p-4">
          <h4 className="mb-2 font-semibold text-accent">{passage.title}</h4>
          <p className="text-sm leading-relaxed text-muted-foreground">{passage.text}</p>
        </div>
        <QuizRunner pool={passage.questions} count={3} onDone={onComplete} />
      </div>
    );
  }
  if (kind === "grammar") {
    const topic = roadmapUnit?.grammarTopic;
    const pool = topic ? GRAMMAR_QUIZZES[topic] : shuffle(Object.values(GRAMMAR_QUIZZES).flat());
    return (
      <div className="space-y-4">
        {roadmapUnit && (
          <LessonIntro
            title={roadmapUnit.title}
            goal={roadmapUnit.goal}
            detail={`Grammar focus: ${roadmapUnit.grammarTopic}`}
          />
        )}
        <QuizRunner pool={pool.slice(0, 12)} count={5} onDone={onComplete} />
      </div>
    );
  }
  // vocab matching
  const items = shuffle(VOCAB_POOL).slice(0, 5);
  const pool = items.map((it) => {
    const others = shuffle(VOCAB_POOL.filter((v) => v.word !== it.word))
      .slice(0, 3)
      .map((v) => v.def);
    const options = shuffle([it.def, ...others]);
    return {
      q: `"${it.word}" - ${t("vocabulary")}`,
      options,
      answer: options.indexOf(it.def),
      explanation: `"${it.word}" means "${it.def}".`,
    };
  });
  return (
    <div className="space-y-4">
      {roadmapUnit && (
        <LessonIntro
          title={roadmapUnit.title}
          goal={roadmapUnit.goal}
          detail={`Vocabulary focus: ${roadmapUnit.vocabularyTheme}`}
        />
      )}
      <QuizRunner pool={pool} count={5} onDone={onComplete} />
    </div>
  );
}

function LessonIntro({ title, goal, detail }: { title: string; goal: string; detail: string }) {
  return (
    <div className="rounded-xl border border-border/60 bg-background/40 p-4">
      <p className="text-xs uppercase tracking-widest text-muted-foreground">{detail}</p>
      <h4 className="mt-2 font-semibold text-accent">{title}</h4>
      <p className="mt-1 text-sm text-muted-foreground">{goal}</p>
    </div>
  );
}
