import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { useStore, type UserState } from "@/lib/store";
import { useI18n } from "@/lib/i18n";
import { Button } from "@/components/ui/button";
import { BLASTER_QUESTIONS, SCRAMBLE_SENTENCES, VOCAB_POOL, shuffle } from "@/lib/content";
import {
  Clock,
  Flame,
  Gamepad2,
  Heart,
  Puzzle,
  Shuffle,
  Star,
  Target,
  Trophy,
  Zap,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

export const Route = createFileRoute("/arcade")({
  head: () => ({
    meta: [
      { title: "Arcade - Mongol English Spark" },
      {
        name: "description",
        content: "Word Scramble, Word Puzzle and Syntax Blaster - practice through play.",
      },
    ],
  }),
  component: ArcadePage,
});

type GameId = "scramble" | "puzzle" | "blaster";
type GameScreen = "menu" | GameId;
type Difficulty = "easy" | "medium" | "hard";

const DIFFICULTY: Record<
  Difficulty,
  { label: string; points: number; seconds: number; lives: number; items: number }
> = {
  easy: { label: "Easy", points: 10, seconds: 90, lives: 4, items: 4 },
  medium: { label: "Medium", points: 15, seconds: 60, lives: 3, items: 5 },
  hard: { label: "Hard", points: 25, seconds: 45, lives: 3, items: 6 },
};

const todayKey = () => new Date().toISOString().slice(0, 10);

function ArcadePage() {
  const { user, addExp } = useStore();
  const { t } = useI18n();
  const nav = useNavigate();
  const [game, setGame] = useState<GameScreen>("menu");
  const [difficulty, setDifficulty] = useState<Difficulty>("medium");
  const [timerMode, setTimerMode] = useState(true);
  const [daily, setDaily] = useDailyChallenge(addExp);

  useEffect(() => {
    if (!user.loggedIn) nav({ to: "/login" });
  }, [user.loggedIn, nav]);
  if (!user.loggedIn) return null;

  const currentLevel = getCurrentLevel(user);
  const config = DIFFICULTY[difficulty];

  const handleWin = (gameId: GameId) => {
    setDaily((current) => ({
      ...current,
      games: { ...current.games, [gameId]: Math.min(3, current.games[gameId] + 1) },
    }));
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 md:px-6">
      <header className="mb-5 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight md:text-4xl">{t("arcadeTitle")}</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            <Gamepad2 className="mr-1 inline h-4 w-4" />
            Level-aware games, streaks, lives, and daily bonus EXP.
          </p>
        </div>
        <div className="rounded-2xl border border-border/60 bg-card px-4 py-3 text-sm">
          <p className="text-xs uppercase tracking-widest text-muted-foreground">Your level</p>
          <p className="mt-1 font-bold text-accent">Level {currentLevel}</p>
        </div>
      </header>

      <DailyChallenge daily={daily} />

      <div className="mb-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-border/60 bg-card p-3">
        <div className="flex flex-wrap gap-2">
          {(["easy", "medium", "hard"] as const).map((d) => (
            <button
              key={d}
              onClick={() => setDifficulty(d)}
              className={`rounded-lg px-3 py-2 text-sm font-semibold transition ${
                difficulty === d
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted/50 text-muted-foreground hover:text-foreground"
              }`}
            >
              {DIFFICULTY[d].label}
            </button>
          ))}
        </div>
        <button
          onClick={() => setTimerMode((v) => !v)}
          className={`flex items-center gap-2 rounded-lg border px-3 py-2 text-sm font-semibold transition ${
            timerMode
              ? "border-accent/60 bg-accent/15 text-accent"
              : "border-border/60 bg-muted/40 text-muted-foreground"
          }`}
        >
          <Clock className="h-4 w-4" />
          Timer {timerMode ? "on" : "off"}
        </button>
      </div>

      {game === "menu" && (
        <div className="grid gap-4 md:grid-cols-3">
          <GameCard
            color="primary"
            icon={Shuffle}
            title={t("wordScramble")}
            desc="Build sentences from shuffled tiles before lives run out."
            bestKey="scramble"
            onClick={() => setGame("scramble")}
          />
          <GameCard
            color="accent"
            icon={Puzzle}
            title={t("wordPuzzle")}
            desc="Drag or tap words into matching definition slots."
            bestKey="puzzle"
            onClick={() => setGame("puzzle")}
          />
          <GameCard
            color="amber"
            icon={Zap}
            title={t("syntaxBlaster")}
            desc="Answer grammar blasts quickly with hearts and streaks."
            bestKey="blaster"
            onClick={() => setGame("blaster")}
          />
        </div>
      )}

      {game !== "menu" && (
        <div className="space-y-4">
          <Button variant="ghost" onClick={() => setGame("menu")}>
            {"<-"} {t("back")}
          </Button>
          {game === "scramble" && (
            <WordScramble
              config={config}
              currentLevel={currentLevel}
              timerMode={timerMode}
              onWin={() => handleWin("scramble")}
            />
          )}
          {game === "puzzle" && (
            <WordPuzzle
              config={config}
              currentLevel={currentLevel}
              timerMode={timerMode}
              onWin={() => handleWin("puzzle")}
            />
          )}
          {game === "blaster" && (
            <SyntaxBlaster
              config={config}
              currentLevel={currentLevel}
              timerMode={timerMode}
              onWin={() => handleWin("blaster")}
            />
          )}
        </div>
      )}
    </div>
  );
}

function GameCard({
  icon: Icon,
  title,
  desc,
  color,
  bestKey,
  onClick,
}: {
  icon: LucideIcon;
  title: string;
  desc: string;
  color: "primary" | "accent" | "amber";
  bestKey: GameId;
  onClick: () => void;
}) {
  const { t } = useI18n();
  const best = readBestScore(bestKey);
  const ring =
    color === "primary"
      ? "shadow-[var(--shadow-glow)]"
      : color === "accent"
        ? "shadow-[var(--shadow-cyan)]"
        : "";
  const bg =
    color === "primary"
      ? "bg-[image:var(--gradient-hero)]"
      : color === "accent"
        ? "bg-accent text-accent-foreground"
        : "bg-[image:var(--gradient-amber)] text-amber-foreground";
  return (
    <button
      onClick={onClick}
      className={`group rounded-2xl border border-border/60 bg-card p-5 text-left transition-all hover:-translate-y-1 ${ring}`}
    >
      <div className="mb-4 flex items-start justify-between gap-3">
        <div className={`grid h-12 w-12 place-items-center rounded-xl ${bg}`}>
          <Icon className="h-6 w-6" />
        </div>
        <div className="rounded-xl border border-border/60 bg-background/40 px-3 py-2 text-right">
          <p className="text-[10px] uppercase tracking-widest text-muted-foreground">Best</p>
          <p className="font-bold">{best}</p>
        </div>
      </div>
      <h3 className="text-lg font-bold">{title}</h3>
      <p className="mt-1 min-h-10 text-sm leading-5 text-muted-foreground">{desc}</p>
      <span className="mt-4 inline-block text-xs font-semibold text-primary group-hover:underline">
        {t("play")} {"->"}
      </span>
    </button>
  );
}

function DailyChallenge({ daily }: { daily: DailyState }) {
  const total = daily.games.scramble + daily.games.puzzle + daily.games.blaster;
  const complete = total >= 5;
  return (
    <section className="mb-5 rounded-2xl border border-border/60 bg-card p-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="grid h-10 w-10 place-items-center rounded-xl bg-[image:var(--gradient-amber)] text-amber-foreground">
            <Target className="h-5 w-5" />
          </div>
          <div>
            <h2 className="font-bold">Daily Challenge</h2>
            <p className="text-sm text-muted-foreground">
              Win 5 rounds across the arcade for a +30 EXP bonus.
            </p>
          </div>
        </div>
        <div className="min-w-40">
          <div className="mb-1 flex justify-between text-xs text-muted-foreground">
            <span>{Math.min(total, 5)}/5 wins</span>
            <span>{complete ? "Complete" : "In progress"}</span>
          </div>
          <div className="h-2 overflow-hidden rounded-full bg-muted">
            <div
              className="h-full rounded-full bg-accent transition-all"
              style={{ width: `${Math.min(100, (total / 5) * 100)}%` }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function WordScramble({
  config,
  currentLevel,
  timerMode,
  onWin,
}: {
  config: (typeof DIFFICULTY)[Difficulty];
  currentLevel: number;
  timerMode: boolean;
  onWin: () => void;
}) {
  const { t } = useI18n();
  const game = useGameRound("scramble", config, timerMode);
  const [round, setRound] = useState(0);
  const sentence = useMemo(
    () => shuffle(levelSentences(currentLevel, config.items))[0],
    [currentLevel, config.items, round],
  );
  const words = useMemo(() => sentence.split(" "), [sentence]);
  const [pool, setPool] = useState<string[]>(() => shuffle(words));
  const [built, setBuilt] = useState<string[]>([]);
  const [feedback, setFeedback] = useState<null | "correct" | "wrong">(null);

  useEffect(() => {
    setPool(shuffle(words));
    setBuilt([]);
    setFeedback(null);
    game.resetRound();
  }, [words]);

  const check = () => {
    if (feedback === "correct") return;
    const ok = built.join(" ") === sentence;
    setFeedback(ok ? "correct" : "wrong");
    if (ok) {
      game.award();
      onWin();
      return;
    }
    game.miss();
  };

  const next = () => {
    setRound((r) => r + 1);
  };

  return (
    <GameShell title={t("wordScramble")} game={game} config={config} timerMode={timerMode}>
      <div className="rounded-xl border border-border/60 bg-background/40 p-4">
        <p className="mb-2 text-xs uppercase tracking-widest text-muted-foreground">Build here</p>
        <div className="min-h-16 rounded-xl border border-dashed border-border/60 p-3">
          <div className="flex flex-wrap gap-2">
            {built.map((w, i) => (
              <button
                key={`b-${i}-${w}`}
                disabled={game.gameOver}
                onClick={() => {
                  setPool((p) => [...p, w]);
                  setBuilt((b) => b.filter((_, j) => j !== i));
                  setFeedback(null);
                }}
                className="rounded-lg bg-primary/20 px-3 py-1 text-sm font-medium text-primary"
              >
                {w}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        {pool.map((w, i) => (
          <button
            key={`p-${i}-${w}`}
            disabled={game.gameOver}
            onClick={() => {
              setBuilt((b) => [...b, w]);
              setPool((p) => p.filter((_, j) => j !== i));
              setFeedback(null);
            }}
            className="rounded-lg border border-border/60 bg-muted/50 px-3 py-2 text-sm hover:border-primary/60 hover:bg-primary/10 disabled:opacity-50"
          >
            {w}
          </button>
        ))}
      </div>

      {feedback === "wrong" && (
        <div className="rounded-xl border border-destructive/40 bg-destructive/10 p-3 text-sm text-destructive">
          Hint: the sentence starts with "{words[0]}" and has {words.length} words.
        </div>
      )}
      {feedback === "correct" && (
        <div className="rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-3 text-sm font-semibold text-emerald-300">
          {t("correct")} +10 EXP
        </div>
      )}

      <div className="flex flex-wrap gap-2">
        <Button
          onClick={check}
          disabled={built.length !== words.length || game.gameOver || feedback === "correct"}
        >
          {t("submit")}
        </Button>
        <Button variant="ghost" onClick={next}>
          {t("next")} {"->"}
        </Button>
      </div>
    </GameShell>
  );
}

function WordPuzzle({
  config,
  currentLevel,
  timerMode,
  onWin,
}: {
  config: (typeof DIFFICULTY)[Difficulty];
  currentLevel: number;
  timerMode: boolean;
  onWin: () => void;
}) {
  const { t } = useI18n();
  const game = useGameRound("puzzle", config, timerMode);
  const [round, setRound] = useState(0);
  const set = useMemo(
    () => shuffle(levelVocab(currentLevel)).slice(0, config.items),
    [currentLevel, config.items, round],
  );
  const defs = useMemo(() => shuffle(set.map((s) => s.def)), [set]);
  const [matches, setMatches] = useState<Record<string, string>>({});
  const [picked, setPicked] = useState<string | null>(null);
  const [dragged, setDragged] = useState<string | null>(null);

  useEffect(() => {
    setMatches({});
    setPicked(null);
    setDragged(null);
    game.resetRound();
  }, [set]);

  const match = (word: string, def: string) => {
    if (game.gameOver || matches[word]) return;
    const target = set.find((s) => s.word === word);
    const ok = target?.def === def;
    setMatches((m) => ({ ...m, [word]: def }));
    if (ok) {
      game.award();
      if (Object.keys(matches).length + 1 === set.length) onWin();
    } else {
      game.miss();
    }
    setPicked(null);
    setDragged(null);
  };

  const allDone = Object.keys(matches).length === set.length;

  return (
    <GameShell title={t("wordPuzzle")} game={game} config={config} timerMode={timerMode}>
      <p className="text-sm text-muted-foreground">
        Drag a word onto a definition. You can also tap a word, then tap its definition.
      </p>
      <div className="grid gap-4 md:grid-cols-2">
        <div className="space-y-2">
          {set.map((s) => {
            const matched = matches[s.word];
            const correct = matched && matched === s.def;
            return (
              <button
                key={s.word}
                draggable={!matched && !game.gameOver}
                onDragStart={() => setDragged(s.word)}
                onClick={() => setPicked(s.word)}
                disabled={!!matched || game.gameOver}
                className={`w-full rounded-xl border px-4 py-3 text-left text-sm transition-all ${
                  matched
                    ? correct
                      ? "border-emerald-500/60 bg-emerald-500/10 text-emerald-200"
                      : "border-destructive/60 bg-destructive/10 text-destructive"
                    : picked === s.word || dragged === s.word
                      ? "border-primary bg-primary/15"
                      : "border-border/60 bg-muted/40 hover:border-primary/60"
                }`}
              >
                <span className="font-semibold">{s.word}</span>
              </button>
            );
          })}
        </div>
        <div className="space-y-2">
          {defs.map((d) => {
            const used = Object.values(matches).includes(d);
            return (
              <button
                key={d}
                onDragOver={(e) => e.preventDefault()}
                onDrop={() => dragged && match(dragged, d)}
                onClick={() => picked && match(picked, d)}
                disabled={used || game.gameOver}
                className={`min-h-14 w-full rounded-xl border px-4 py-3 text-left text-xs leading-5 transition-all ${
                  used
                    ? "border-border/30 bg-muted/20 text-muted-foreground/60"
                    : "border-border/60 bg-muted/40 hover:border-accent/60 hover:bg-accent/10"
                }`}
              >
                {d}
              </button>
            );
          })}
        </div>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <Button onClick={() => setRound((r) => r + 1)} disabled={!allDone && !game.gameOver}>
          {t("next")} {"->"}
        </Button>
        {allDone && <span className="text-sm font-semibold text-emerald-300">{t("correct")}</span>}
      </div>
    </GameShell>
  );
}

function SyntaxBlaster({
  config,
  currentLevel,
  timerMode,
  onWin,
}: {
  config: (typeof DIFFICULTY)[Difficulty];
  currentLevel: number;
  timerMode: boolean;
  onWin: () => void;
}) {
  const { t } = useI18n();
  const game = useGameRound("blaster", config, timerMode);
  const questions = useMemo(
    () => shuffle(levelBlasterQuestions(currentLevel)).slice(0, config.items + 2),
    [currentLevel, config.items],
  );
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const q = questions[index];

  useEffect(() => {
    setIndex(0);
    setPicked(null);
    game.resetRound();
  }, [questions]);

  const choose = (idx: number) => {
    if (picked !== null || game.gameOver) return;
    setPicked(idx);
    if (idx === q.answer) {
      game.award();
      if (index + 1 === questions.length) onWin();
    } else {
      game.miss();
    }
  };

  const next = () => {
    if (index + 1 >= questions.length) {
      setIndex(0);
      game.resetRound();
      setPicked(null);
      return;
    }
    setIndex((i) => i + 1);
    setPicked(null);
  };

  return (
    <GameShell title={t("syntaxBlaster")} game={game} config={config} timerMode={timerMode}>
      <div className="rounded-2xl border border-border/60 bg-background/40 p-5">
        <div className="mb-4 flex items-center justify-between text-xs text-muted-foreground">
          <span>
            {t("question")} {index + 1} {t("of")} {questions.length}
          </span>
          <span>{picked === null ? "Choose fast" : picked === q.answer ? t("correct") : t("incorrect")}</span>
        </div>
        <h2 className="text-lg font-semibold">{q.q}</h2>
        <div className="mt-5 grid gap-2 sm:grid-cols-2">
          {q.options.map((option, idx) => {
            const show = picked !== null;
            const correct = q.answer === idx;
            const selected = picked === idx;
            return (
              <button
                key={option}
                onClick={() => choose(idx)}
                disabled={show || game.gameOver}
                className={`rounded-xl border px-4 py-3 text-left text-sm transition-all ${
                  show && correct
                    ? "border-emerald-500/60 bg-emerald-500/10 text-emerald-200"
                    : show && selected
                      ? "border-destructive/60 bg-destructive/10 text-destructive"
                      : "border-border/60 bg-muted/40 hover:border-primary/60 hover:bg-primary/10"
                }`}
              >
                {option}
              </button>
            );
          })}
        </div>
        <Button className="mt-5" onClick={next} disabled={picked === null && !game.gameOver}>
          {index + 1 >= questions.length ? t("finish") : `${t("next")} ->`}
        </Button>
      </div>
    </GameShell>
  );
}

function GameShell({
  title,
  children,
  game,
  config,
  timerMode,
}: {
  title: string;
  children: React.ReactNode;
  game: ReturnType<typeof useGameRound>;
  config: (typeof DIFFICULTY)[Difficulty];
  timerMode: boolean;
}) {
  return (
    <section className="rounded-2xl border border-border/60 bg-card p-5">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs uppercase tracking-widest text-muted-foreground">{title}</p>
          <h1 className="mt-1 text-2xl font-bold">{config.label} mode</h1>
        </div>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-5">
          <Stat icon={Trophy} label="Score" value={game.score} />
          <Stat icon={Flame} label="Streak" value={game.streak} />
          <Stat icon={Star} label="Best" value={game.best} />
          <Stat icon={Heart} label="Lives" value={game.lives} />
          <Stat icon={Clock} label="Time" value={timerMode ? game.timeLeft : "--"} />
        </div>
      </div>
      {game.gameOver && (
        <div className="mb-4 rounded-xl border border-destructive/40 bg-destructive/10 p-3 text-sm text-destructive">
          Round over. Start the next round to keep playing.
        </div>
      )}
      <div className="space-y-4">{children}</div>
      <p className="mt-4 text-xs text-muted-foreground">
        EXP earned this round: +{game.roundExp}. Correct answers are worth {config.points} score
        points and +10 EXP.
      </p>
    </section>
  );
}

function Stat({ icon: Icon, label, value }: { icon: LucideIcon; label: string; value: number | string }) {
  return (
    <div className="min-w-20 rounded-xl border border-border/60 bg-background/40 p-2 text-right">
      <div className="flex items-center justify-end gap-1 text-[10px] uppercase tracking-widest text-muted-foreground">
        <Icon className="h-3 w-3" />
        {label}
      </div>
      <p className="mt-1 text-lg font-bold">{value}</p>
    </div>
  );
}

function useGameRound(gameId: GameId, config: (typeof DIFFICULTY)[Difficulty], timerMode: boolean) {
  const { addExp } = useStore();
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [best, setBest] = useState(() => readBestScore(gameId));
  const [roundExp, setRoundExp] = useState(0);
  const [lives, setLives] = useState(config.lives);
  const [timeLeft, setTimeLeft] = useState(config.seconds);

  useEffect(() => {
    setLives(config.lives);
    setTimeLeft(config.seconds);
  }, [config.lives, config.seconds, timerMode]);

  useEffect(() => {
    if (!timerMode || timeLeft <= 0 || lives <= 0) return;
    const timer = window.setInterval(() => setTimeLeft((t) => Math.max(0, t - 1)), 1000);
    return () => window.clearInterval(timer);
  }, [lives, timeLeft, timerMode]);

  const updateBest = (nextScore: number) => {
    if (nextScore <= best) return;
    setBest(nextScore);
    if (typeof window !== "undefined") {
      localStorage.setItem(`mes_arcade_best_${gameId}`, String(nextScore));
    }
  };

  const award = () => {
    addExp(10);
    setRoundExp((v) => v + 10);
    setStreak((v) => v + 1);
    setScore((current) => {
      const nextScore = current + config.points + Math.min(streak, 5) * 2;
      updateBest(nextScore);
      return nextScore;
    });
  };

  const miss = () => {
    setStreak(0);
    setLives((v) => Math.max(0, v - 1));
  };

  const resetRound = () => {
    setLives(config.lives);
    setTimeLeft(config.seconds);
  };

  return {
    award,
    best,
    gameOver: lives <= 0 || (timerMode && timeLeft <= 0),
    lives,
    miss,
    resetRound,
    roundExp,
    score,
    streak,
    timeLeft,
  };
}

type DailyState = {
  date: string;
  bonusClaimed: boolean;
  games: Record<GameId, number>;
};

const defaultDaily = (): DailyState => ({
  date: todayKey(),
  bonusClaimed: false,
  games: { scramble: 0, puzzle: 0, blaster: 0 },
});

function useDailyChallenge(addExp: (amount: number) => void) {
  const [daily, setDailyState] = useState<DailyState>(() => {
    if (typeof window === "undefined") return defaultDaily();
    const raw = localStorage.getItem("mes_arcade_daily");
    if (!raw) return defaultDaily();
    try {
      const parsed = JSON.parse(raw) as DailyState;
      return parsed.date === todayKey() ? parsed : defaultDaily();
    } catch {
      return defaultDaily();
    }
  });

  const setDaily = (next: DailyState | ((current: DailyState) => DailyState)) => {
    setDailyState((current) => {
      const updated = typeof next === "function" ? next(current) : next;
      const total = updated.games.scramble + updated.games.puzzle + updated.games.blaster;
      const withBonus =
        total >= 5 && !updated.bonusClaimed ? { ...updated, bonusClaimed: true } : updated;
      if (total >= 5 && !updated.bonusClaimed) addExp(30);
      if (typeof window !== "undefined") {
        localStorage.setItem("mes_arcade_daily", JSON.stringify(withBonus));
      }
      return withBonus;
    });
  };

  return [daily, setDaily] as const;
}

function readBestScore(gameId: GameId) {
  if (typeof window === "undefined") return 0;
  return Number(localStorage.getItem(`mes_arcade_best_${gameId}`) ?? 0);
}

function getCurrentLevel(user: UserState) {
  const unlocked = user.levelStatuses.reduce(
    (last, status, index) => (status !== "locked" ? index : last),
    -1,
  );
  return Math.max(1, unlocked + 1);
}

function levelSentences(level: number, itemCount: number) {
  const max = Math.min(SCRAMBLE_SENTENCES.length, Math.max(itemCount + 2, level * 2 + 2));
  return SCRAMBLE_SENTENCES.slice(0, max);
}

function levelVocab(level: number) {
  const max = Math.min(VOCAB_POOL.length, Math.max(8, level * 5 + 5));
  return VOCAB_POOL.slice(0, max);
}

function levelBlasterQuestions(level: number) {
  const max = Math.min(BLASTER_QUESTIONS.length, Math.max(6, level * 3 + 3));
  return BLASTER_QUESTIONS.slice(0, max);
}
