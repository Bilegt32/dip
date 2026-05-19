import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { useStore } from "@/lib/store";
import { useI18n } from "@/lib/i18n";
import {
  GRAMMAR_TOPICS,
  GRAMMAR_QUIZZES,
  GRAMMAR_TOPIC_META,
  YOUTUBE_PLACEHOLDER,
} from "@/lib/content";
import { QuizRunner } from "@/components/QuizRunner";
import { AlertTriangle, BookOpen, Lightbulb } from "lucide-react";

export const Route = createFileRoute("/grammar")({
  head: () => ({
    meta: [
      { title: "Grammar — Mongol English Spark" },
      {
        name: "description",
        content: "26 grammar topics with video lessons and randomized practice quizzes.",
      },
    ],
  }),
  component: GrammarPage,
});

function GrammarPage() {
  const { user } = useStore();
  const { t } = useI18n();
  const nav = useNavigate();
  const [topic, setTopic] = useState<string>(GRAMMAR_TOPICS[0]);
  const [quizKey, setQuizKey] = useState(0);

  useEffect(() => {
    if (!user.loggedIn) nav({ to: "/login" });
  }, [user.loggedIn, nav]);

  if (!user.loggedIn) return null;

  const meta = GRAMMAR_TOPIC_META[topic];

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 md:px-6">
      <header className="mb-6">
        <h1 className="text-3xl font-bold tracking-tight md:text-4xl">{t("grammarHub")}</h1>
        <p className="mt-1 text-sm text-muted-foreground">{t("selectTopic")}</p>
      </header>
      <div className="grid gap-6 lg:grid-cols-[260px_1fr]">
        <aside className="rounded-2xl border border-border/60 bg-card/80 p-2 lg:max-h-[80vh] lg:overflow-y-auto">
          {GRAMMAR_TOPICS.map((tp) => (
            <button
              key={tp}
              onClick={() => {
                setTopic(tp);
                setQuizKey((k) => k + 1);
              }}
              className={`flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm transition ${
                topic === tp
                  ? "bg-primary/15 text-primary"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground"
              }`}
            >
              <BookOpen className="h-3.5 w-3.5" />
              {tp}
            </button>
          ))}
        </aside>
        <div className="space-y-6">
          <section className="rounded-2xl border border-border/60 bg-card p-5">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h2 className="text-2xl font-bold">{topic}</h2>
                <p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground">
                  {meta.description}
                </p>
              </div>
              <span className="rounded-full border border-primary/40 bg-primary/10 px-3 py-1 text-xs font-bold text-primary">
                {meta.difficulty}
              </span>
            </div>
            <div className="mt-5 grid gap-4 md:grid-cols-2">
              <div className="rounded-xl border border-border/60 bg-background/40 p-4">
                <div className="mb-3 flex items-center gap-2 text-sm font-semibold">
                  <Lightbulb className="h-4 w-4 text-accent" />
                  Examples
                </div>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  {meta.examples.map((example) => (
                    <li key={example}>- {example}</li>
                  ))}
                </ul>
              </div>
              <div className="rounded-xl border border-border/60 bg-background/40 p-4">
                <div className="mb-3 flex items-center gap-2 text-sm font-semibold">
                  <AlertTriangle className="h-4 w-4 text-amber" />
                  Common mistakes
                </div>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  {meta.commonMistakes.map((mistake) => (
                    <li key={mistake}>- {mistake}</li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          <div className="overflow-hidden rounded-2xl border border-border/60 bg-card">
            <div className="border-b border-border/60 px-5 py-3">
              <h2 className="font-semibold">{topic}</h2>
            </div>
            <div className="aspect-video w-full bg-black">
              <iframe
                key={topic}
                className="h-full w-full"
                src={YOUTUBE_PLACEHOLDER}
                title={topic}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          </div>
          <section>
            <h3 className="mb-3 text-lg font-semibold">{t("practiceQuiz")}</h3>
            <QuizRunner
              key={`${topic}-${quizKey}`}
              pool={GRAMMAR_QUIZZES[topic] ?? GRAMMAR_QUIZZES[GRAMMAR_TOPICS[0]]}
              count={5}
              onDone={() => setQuizKey((k) => k + 1)}
            />
          </section>
        </div>
      </div>
    </div>
  );
}
