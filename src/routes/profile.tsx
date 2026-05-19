import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect } from "react";
import { useStore } from "@/lib/store";
import { useI18n } from "@/lib/i18n";
import {
  getAchievements,
  getCompletedModules,
  getCurrentLevel,
  getNextRecommendedLesson,
  getStudyStreak,
  TOTAL_MODULES,
} from "@/lib/progress";
import { Trophy, Sparkles, Moon, Sun, Medal, Clock, Target } from "lucide-react";

export const Route = createFileRoute("/profile")({
  head: () => ({
    meta: [
      { title: "Account — Mongol English Spark" },
      { name: "description", content: "Your profile, level progress and EXP Trophy Room." },
    ],
  }),
  component: ProfilePage,
});

function ProfilePage() {
  const { user, setTheme } = useStore();
  const { t, lang, setLang } = useI18n();
  const nav = useNavigate();

  useEffect(() => {
    if (!user.loggedIn) nav({ to: "/login" });
  }, [user.loggedIn, nav]);
  if (!user.loggedIn) return null;

  const currentLevel = getCurrentLevel(user.levelStatuses);
  const unitsDone = user.unitsCompleted.flat().filter((n) => n >= 3).length;
  const totalUnits = 25;
  const progressPct = Math.min(100, Math.round((unitsDone / totalUnits) * 100));
  const completedModules = getCompletedModules(user.unitsCompleted);
  const achievements = getAchievements(user);
  const streak = getStudyStreak(user.studyDays);
  const nextLesson = getNextRecommendedLesson(user);

  return (
    <div className="mx-auto max-w-5xl space-y-6 px-4 py-8 md:px-6">
      <h1 className="text-3xl font-bold tracking-tight md:text-4xl">{t("personalAccount")}</h1>

      <section className="grid gap-4 md:grid-cols-4">
        <ProfileStat
          icon={Trophy}
          label={t("currentLevel")}
          value={`${t("level")} ${currentLevel}`}
        />
        <ProfileStat
          icon={Medal}
          label={t("completedModules")}
          value={`${completedModules}/${TOTAL_MODULES}`}
        />
        <ProfileStat icon={Clock} label={t("totalStudy")} value={`${user.totalStudyMinutes} min`} />
        <ProfileStat icon={Target} label="Study streak" value={`${streak} days`} />
      </section>

      <div className="grid gap-4 md:grid-cols-3">
        <div className="md:col-span-2 rounded-3xl border border-border/60 bg-card p-6">
          <div className="flex items-center gap-4">
            <div className="grid h-16 w-16 place-items-center rounded-2xl bg-[image:var(--gradient-hero)] text-2xl font-bold text-primary-foreground">
              {user.name.charAt(0).toUpperCase()}
            </div>
            <div>
              <p className="text-xs uppercase tracking-widest text-muted-foreground">{t("name")}</p>
              <p className="text-xl font-bold">{user.name}</p>
              <p className="text-sm text-muted-foreground">
                {t("grade")}: {user.grade}
              </p>
            </div>
          </div>

          <div className="mt-6">
            <div className="mb-2 flex items-center justify-between text-sm">
              <span className="text-muted-foreground">
                {t("progress")} · {t("level")} {currentLevel}
              </span>
              <span className="font-semibold">{progressPct}%</span>
            </div>
            <div className="h-3 overflow-hidden rounded-full bg-muted">
              <div
                className="h-full rounded-full bg-[image:var(--gradient-hero)] transition-all duration-700"
                style={{ width: `${progressPct}%` }}
              />
            </div>
            <p className="mt-2 text-xs text-muted-foreground">
              {unitsDone}/{totalUnits} {t("unit")}
            </p>
          </div>

          <div className="mt-6 rounded-2xl border border-border/60 bg-background/40 p-4">
            <p className="text-xs uppercase tracking-widest text-muted-foreground">
              {t("nextLesson")}
            </p>
            <p className="mt-2 text-sm font-semibold">{nextLesson}</p>
          </div>

          <div className="mt-6">
            <label className="text-xs uppercase tracking-widest text-muted-foreground">
              {t("language")}
            </label>
            <select
              value={lang}
              onChange={(e) => setLang(e.target.value as "en" | "mn")}
              className="mt-1 block w-full rounded-lg border border-border/60 bg-input px-3 py-2 text-sm"
            >
              <option value="en">English</option>
              <option value="mn">Монгол</option>
            </select>
          </div>

          <div className="mt-6">
            <label className="text-xs uppercase tracking-widest text-muted-foreground">Theme</label>
            <div className="mt-2 flex gap-2">
              <button
                onClick={() => setTheme("dark")}
                className={`flex flex-1 items-center justify-center gap-2 rounded-lg border px-3 py-2 text-sm transition-all ${
                  user.theme === "dark"
                    ? "border-primary bg-primary/20 text-primary"
                    : "border-border/60 bg-muted/40 hover:border-primary/60"
                }`}
              >
                <Moon className="h-4 w-4" />
                Dark
              </button>
              <button
                onClick={() => setTheme("light")}
                className={`flex flex-1 items-center justify-center gap-2 rounded-lg border px-3 py-2 text-sm transition-all ${
                  user.theme === "light"
                    ? "border-primary bg-primary/20 text-primary"
                    : "border-border/60 bg-muted/40 hover:border-primary/60"
                }`}
              >
                <Sun className="h-4 w-4" />
                Light
              </button>
            </div>
          </div>
        </div>

        <div className="rounded-3xl border border-border/60 bg-[image:var(--gradient-amber)] p-6 text-amber-foreground shadow-[0_0_40px_-8px_oklch(0.82_0.17_80_/_0.5)]">
          <Trophy className="h-8 w-8" />
          <p className="mt-3 text-xs uppercase tracking-widest opacity-80">{t("expRoom")}</p>
          <p className="mt-1 text-5xl font-bold">{user.exp}</p>
          <p className="mt-1 text-sm opacity-90">{t("totalExp")}</p>
          <div className="mt-5 rounded-2xl bg-background/20 p-3">
            <p className="text-xs uppercase tracking-widest opacity-80">Lifetime study</p>
            <p className="mt-1 text-2xl font-bold">{user.totalStudyMinutes} min</p>
          </div>
        </div>
      </div>

      <div className="rounded-3xl border border-border/60 bg-card p-6">
        <h2 className="mb-4 text-lg font-bold">{t("achievements")}</h2>
        <div className="grid gap-3 md:grid-cols-4">
          {achievements.map((achievement) => (
            <div
              key={achievement.id}
              className={`rounded-2xl border p-4 ${
                achievement.unlocked
                  ? "border-amber/60 bg-amber/10"
                  : "border-border/40 bg-muted/20 opacity-70"
              }`}
            >
              <Medal
                className={`h-5 w-5 ${achievement.unlocked ? "text-amber" : "text-muted-foreground"}`}
              />
              <p className="mt-3 text-sm font-semibold">{achievement.title}</p>
              <p className="mt-1 text-xs leading-5 text-muted-foreground">
                {achievement.description}
              </p>
            </div>
          ))}
        </div>
      </div>

      <div className="rounded-3xl border border-border/60 bg-card p-6">
        <h2 className="mb-4 text-lg font-bold">{t("levels")}</h2>
        <div className="grid gap-3 sm:grid-cols-5">
          {user.levelStatuses.map((s, i) => (
            <div
              key={i}
              className={`rounded-2xl border p-4 text-center ${s === "completed" ? "border-emerald-500/60 bg-emerald-500/10" : s === "unlocked" ? "border-primary/60 bg-primary/10" : "border-border/40 bg-muted/30 opacity-60"}`}
            >
              <Sparkles className="mx-auto h-5 w-5" />
              <p className="mt-2 text-sm font-semibold">
                {t("level")} {i + 1}
              </p>
              <p className="mt-1 text-[10px] uppercase tracking-widest text-muted-foreground">
                {s === "completed"
                  ? t("completed")
                  : s === "unlocked"
                    ? t("unlocked")
                    : t("locked")}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function ProfileStat({
  icon: Icon,
  label,
  value,
}: {
  icon: typeof Trophy;
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-2xl border border-border/60 bg-card p-4">
      <div className="mb-3 flex items-center gap-2 text-xs uppercase tracking-widest text-muted-foreground">
        <Icon className="h-4 w-4 text-accent" />
        {label}
      </div>
      <p className="text-xl font-bold">{value}</p>
    </div>
  );
}
