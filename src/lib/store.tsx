import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { toast } from "sonner";
import {
  buildPlacementStatuses,
  completeLevelStatus,
  completeModuleProgress,
  createDemoUser,
  LEVEL_COMPLETION_EXP,
  MODULE_COMPLETION_EXP,
} from "@/lib/progress";

export type LevelStatus = "locked" | "unlocked" | "completed";
export type Theme = "dark" | "light";

export interface UserState {
  name: string;
  grade: string;
  exp: number;
  studyMinutes: number; // today
  studyDate: string; // YYYY-MM-DD
  totalStudyMinutes: number; // lifetime
  studyDays: string[]; // dates with at least one tracked study minute
  levelStatuses: LevelStatus[]; // 5 levels
  unitsCompleted: number[][]; // [level][unit] count of modules done (0-3)
  loggedIn: boolean;
  theme: Theme;
}

const todayStr = () => new Date().toISOString().slice(0, 10);

const defaultState: UserState = {
  name: "",
  grade: "",
  exp: 0,
  studyMinutes: 0,
  studyDate: todayStr(),
  totalStudyMinutes: 0,
  studyDays: [],
  levelStatuses: ["unlocked", "locked", "locked", "locked", "locked"],
  unitsCompleted: Array.from({ length: 5 }, () => [0, 0, 0, 0, 0]),
  loggedIn: false,
  theme: "dark",
};

interface StoreCtx {
  user: UserState;
  login: (name: string, grade: string) => void;
  logout: () => void;
  addExp: (amount: number) => void;
  addStudyMinutes: (m: number) => void;
  setLevelStatus: (idx: number, s: LevelStatus) => { awardedExp: number };
  completeModule: (level: number, unit: number) => { awardedExp: number };
  setPlacementLevel: (level: number) => void;
  setTheme: (theme: Theme) => void;
  loadDemoUser: () => void;
}

const Ctx = createContext<StoreCtx | null>(null);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<UserState>(defaultState);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const raw = localStorage.getItem("mes_user");
    if (raw) {
      try {
        const parsed = JSON.parse(raw) as UserState;
        if (parsed.studyDate !== todayStr()) {
          parsed.studyDate = todayStr();
          parsed.studyMinutes = 0;
        }
        setUser({ ...defaultState, ...parsed });
      } catch {
        setUser(defaultState);
      }
    }
  }, []);

  const persist = (u: UserState) => {
    setUser(u);
    if (typeof window !== "undefined") localStorage.setItem("mes_user", JSON.stringify(u));
  };

  const login = (name: string, grade: string) => {
    persist({ ...defaultState, name, grade, loggedIn: true });
  };
  const logout = () => {
    persist({ ...defaultState });
    if (typeof window !== "undefined") localStorage.removeItem("mes_user");
  };
  const addExp = (amount: number) => {
    persist({ ...user, exp: user.exp + amount });
    toast.success(`+${amount} EXP`, { description: "Keep going!" });
  };
  const addStudyMinutes = (m: number) => {
    const today = todayStr();
    const studyDays = user.studyDays.includes(today) ? user.studyDays : [...user.studyDays, today];
    persist({
      ...user,
      studyMinutes: user.studyMinutes + m,
      studyDate: today,
      totalStudyMinutes: user.totalStudyMinutes + m,
      studyDays,
    });
  };
  const setLevelStatus = (idx: number, s: LevelStatus) => {
    if (s === "completed") {
      const { levelStatuses, wasNewCompletion } = completeLevelStatus(user.levelStatuses, idx);
      const awardedExp = wasNewCompletion ? LEVEL_COMPLETION_EXP : 0;
      persist({
        ...user,
        levelStatuses,
        exp: user.exp + awardedExp,
      });
      if (awardedExp > 0) toast.success(`+${awardedExp} EXP`, { description: "Level completed." });
      return { awardedExp };
    }

    const levelStatuses = [...user.levelStatuses];
    levelStatuses[idx] = s;
    persist({ ...user, levelStatuses });
    return { awardedExp: 0 };
  };
  const completeModule = (level: number, unit: number) => {
    const { unitsCompleted, wasNewCompletion } = completeModuleProgress(
      user.unitsCompleted,
      level,
      unit,
    );
    const awardedExp = wasNewCompletion ? MODULE_COMPLETION_EXP : 0;
    persist({ ...user, unitsCompleted, exp: user.exp + awardedExp });
    if (awardedExp > 0) toast.success(`+${awardedExp} EXP`, { description: "Module completed." });
    return { awardedExp };
  };
  const setPlacementLevel = (level: number) => {
    persist({ ...user, levelStatuses: buildPlacementStatuses(level) });
  };
  const setTheme = (theme: Theme) => {
    persist({ ...user, theme });
  };
  const loadDemoUser = () => {
    persist(createDemoUser());
    toast.success("Demo profile loaded", {
      description: "Progress, EXP, and study time are ready.",
    });
  };

  return (
    <Ctx.Provider
      value={{
        user,
        login,
        logout,
        addExp,
        addStudyMinutes,
        setLevelStatus,
        completeModule,
        setPlacementLevel,
        setTheme,
        loadDemoUser,
      }}
    >
      {children}
    </Ctx.Provider>
  );
}

export function useStore() {
  const c = useContext(Ctx);
  if (!c) throw new Error("useStore must be used within StoreProvider");
  return c;
}
