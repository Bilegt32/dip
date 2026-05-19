import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { useStore } from "@/lib/store";
import { useI18n } from "@/lib/i18n";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { BookOpen, PlayCircle, Sparkles, Trophy } from "lucide-react";

export const Route = createFileRoute("/login")({
  head: () => ({
    meta: [
      { title: "Log in - Mongol English Spark" },
      {
        name: "description",
        content: "Create a local learner profile or open a seeded demo account.",
      },
    ],
  }),
  component: LoginPage,
});

function LoginPage() {
  const { login, user, loadDemoUser } = useStore();
  const { t } = useI18n();
  const nav = useNavigate();
  const [mode, setMode] = useState<"login" | "signup">("signup");
  const [name, setName] = useState("");
  const [grade, setGrade] = useState("10");

  useEffect(() => {
    if (user.loggedIn) nav({ to: "/" });
  }, [user.loggedIn, nav]);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    login(name.trim(), grade);
    nav({ to: "/" });
  };

  const openDemo = () => {
    loadDemoUser();
    nav({ to: "/" });
  };

  return (
    <div className="min-h-[calc(100vh-65px)] bg-background">
      <div className="mx-auto grid min-h-[calc(100vh-65px)] max-w-6xl items-center gap-8 px-4 py-8 md:grid-cols-[1.05fr_0.95fr] md:px-6">
        <section className="space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-border/60 bg-card px-3 py-1 text-xs font-semibold text-muted-foreground">
            <Sparkles className="h-3.5 w-3.5 text-primary" />
            {t("appName")}
          </div>
          <div>
            <h1 className="max-w-xl text-4xl font-bold tracking-tight md:text-5xl">
              {t("startJourney")}
            </h1>
            <p className="mt-4 max-w-lg text-sm leading-6 text-muted-foreground">
              Build a local learner profile, take a placement test, and follow a visible English
              roadmap with grammar practice and study tracking.
            </p>
          </div>
          <div className="grid max-w-xl gap-3 sm:grid-cols-3">
            <Feature icon={BookOpen} label="26 grammar topics" />
            <Feature icon={Trophy} label="Progress roadmap" />
            <Feature icon={PlayCircle} label="Presentation mode" />
          </div>
        </section>

        <section className="rounded-3xl border border-border/60 bg-card p-6 shadow-[var(--shadow-glow)] md:p-8">
          <div className="mb-6">
            <h2 className="text-2xl font-bold">
              {mode === "login" ? t("welcome") : "Create learner profile"}
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              This prototype uses local learner data until MongoDB integration is added.
            </p>
          </div>

          <form onSubmit={submit} className="space-y-4">
            <div>
              <Label htmlFor="name">{t("name")}</Label>
              <Input
                id="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                placeholder="Bat-Erdene"
              />
            </div>
            <div>
              <Label htmlFor="grade">{t("grade")}</Label>
              <Input
                id="grade"
                value={grade}
                onChange={(e) => setGrade(e.target.value)}
                placeholder="10"
              />
            </div>
            <Button
              type="submit"
              className="w-full bg-[image:var(--gradient-hero)] text-primary-foreground hover:opacity-90"
            >
              {t("continue")}
            </Button>
          </form>

          <button
            type="button"
            onClick={openDemo}
            className="mt-4 flex w-full items-center justify-center gap-2 rounded-lg border border-border/60 bg-background/40 px-3 py-2 text-sm font-medium text-muted-foreground transition hover:border-primary/60 hover:text-foreground"
          >
            <PlayCircle className="h-4 w-4" />
            Load sample progress for presentation
          </button>

          <p className="mt-5 text-center text-sm text-muted-foreground">
            {mode === "login" ? t("noAccount") : t("haveAccount")}{" "}
            <button
              onClick={() => setMode(mode === "login" ? "signup" : "login")}
              className="font-semibold text-accent hover:underline"
            >
              {mode === "login" ? t("signup") : t("login")}
            </button>
          </p>
        </section>
      </div>
    </div>
  );
}

function Feature({ icon: Icon, label }: { icon: typeof BookOpen; label: string }) {
  return (
    <div className="rounded-2xl border border-border/60 bg-card p-4">
      <Icon className="h-5 w-5 text-accent" />
      <p className="mt-3 text-sm font-semibold">{label}</p>
    </div>
  );
}
