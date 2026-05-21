import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { useStore } from "@/lib/store";
import { useI18n } from "@/lib/i18n";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { PlayCircle } from "lucide-react";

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
      <div className="mx-auto flex min-h-[calc(100vh-65px)] max-w-xl items-center px-4 py-8 md:px-6">
        <section className="w-full rounded-3xl border border-border/60 bg-card p-6 shadow-[var(--shadow-glow)] md:p-8">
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
            Open demo profile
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
