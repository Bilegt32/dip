import type { LevelStatus, UserState } from "@/lib/store";
import { ROADMAP_UNITS } from "@/lib/content";

export const MODULE_COMPLETION_EXP = 30;
export const LEVEL_COMPLETION_EXP = 50;
export const TOTAL_MODULES = 75;

export interface Achievement {
  id: string;
  title: string;
  description: string;
  unlocked: boolean;
}

export function getPlacementLevel(score: number, total: number): number {
  if (total <= 0) return 0;

  const percent = score / total;
  if (percent >= 0.85) return 4;
  if (percent >= 0.7) return 3;
  if (percent >= 0.5) return 2;
  if (percent >= 0.25) return 1;
  return 0;
}

export function buildPlacementStatuses(level: number): LevelStatus[] {
  const safeLevel = Math.min(4, Math.max(0, level));
  const statuses: LevelStatus[] = ["locked", "locked", "locked", "locked", "locked"];

  for (let i = 0; i < safeLevel; i++) {
    statuses[i] = "completed";
  }

  statuses[safeLevel] = "unlocked";
  return statuses;
}

export function completeModuleProgress(
  unitsCompleted: number[][],
  level: number,
  unit: number,
): { unitsCompleted: number[][]; wasNewCompletion: boolean } {
  const next = unitsCompleted.map((row) => [...row]);
  const current = next[level]?.[unit] ?? 0;

  if (current >= 3) {
    return { unitsCompleted: next, wasNewCompletion: false };
  }

  next[level][unit] = current + 1;
  return { unitsCompleted: next, wasNewCompletion: true };
}

export function completeLevelStatus(
  levelStatuses: LevelStatus[],
  level: number,
): { levelStatuses: LevelStatus[]; wasNewCompletion: boolean } {
  const next = [...levelStatuses];
  const wasNewCompletion = next[level] !== "completed";

  next[level] = "completed";
  if (level + 1 < next.length && next[level + 1] === "locked") {
    next[level + 1] = "unlocked";
  }

  return { levelStatuses: next, wasNewCompletion };
}

export function getCompletedModules(unitsCompleted: number[][]): number {
  return unitsCompleted.flat().reduce((total, modules) => total + Math.min(3, modules), 0);
}

export function getCompletedUnits(unitsCompleted: number[][]): number {
  return unitsCompleted.flat().filter((modules) => modules >= 3).length;
}

export function getCurrentLevel(levelStatuses: LevelStatus[]): number {
  const activeLevel = levelStatuses.findIndex((status) => status === "unlocked");
  if (activeLevel >= 0) return activeLevel + 1;
  return Math.min(5, levelStatuses.filter((status) => status === "completed").length + 1);
}

export function getNextRecommendedLesson(user: UserState): string {
  for (let level = 0; level < user.unitsCompleted.length; level++) {
    if (user.levelStatuses[level] === "locked") continue;

    for (let unit = 0; unit < user.unitsCompleted[level].length; unit++) {
      const completed = user.unitsCompleted[level][unit];
      if (completed >= 3) continue;

      const moduleName = completed === 0 ? "Reading" : completed === 1 ? "Grammar" : "Vocabulary";
      const unitTitle = ROADMAP_UNITS[level]?.[unit]?.title ?? `Unit ${unit + 1}`;
      return `Level ${level + 1}, Unit ${unit + 1}: ${moduleName} - ${unitTitle}`;
    }
  }

  return "All lessons completed. Review grammar or replay arcade practice.";
}

export function getStudyStreak(studyDays: string[], today = new Date()): number {
  const uniqueDays = new Set(studyDays);
  let streak = 0;
  const cursor = new Date(today);

  while (uniqueDays.has(cursor.toISOString().slice(0, 10))) {
    streak += 1;
    cursor.setDate(cursor.getDate() - 1);
  }

  return streak;
}

export function getAchievements(user: UserState): Achievement[] {
  const completedModules = getCompletedModules(user.unitsCompleted);
  const completedLevels = user.levelStatuses.filter((status) => status === "completed").length;
  const grammarModulesCompleted = user.unitsCompleted
    .flat()
    .filter((completedInUnit) => completedInUnit >= 2).length;

  return [
    {
      id: "first-lesson",
      title: "First lesson completed",
      description: "Complete any reading, grammar, or vocabulary activity.",
      unlocked: completedModules >= 1,
    },
    {
      id: "study-streak",
      title: "7-day study streak",
      description: "Study while the app is visible for seven different days.",
      unlocked: getStudyStreak(user.studyDays) >= 7,
    },
    {
      id: "grammar-beginner",
      title: "Grammar beginner",
      description: "Finish grammar practice in at least three units.",
      unlocked: grammarModulesCompleted >= 3,
    },
    {
      id: "level-one",
      title: "Level 1 completed",
      description: "Pass the first level completion test.",
      unlocked: completedLevels >= 1,
    },
  ];
}

export function createDemoUser(): UserState {
  return {
    name: "Demo Student",
    grade: "10",
    exp: 380,
    studyMinutes: 24,
    studyDate: new Date().toISOString().slice(0, 10),
    totalStudyMinutes: 460,
    studyDays: Array.from({ length: 7 }, (_, idx) => {
      const day = new Date();
      day.setDate(day.getDate() - idx);
      return day.toISOString().slice(0, 10);
    }),
    levelStatuses: ["completed", "unlocked", "locked", "locked", "locked"],
    unitsCompleted: [
      [3, 3, 3, 3, 3],
      [3, 2, 1, 0, 0],
      [0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0],
    ],
    loggedIn: true,
    theme: "dark",
  };
}
