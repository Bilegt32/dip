import { useMemo, useState } from "react";
import type { QuizQ } from "@/lib/content";
import { shuffle } from "@/lib/content";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/lib/i18n";
import { Check, X } from "lucide-react";

export function QuizRunner({
  pool,
  count = 5,
  onDone,
}: {
  pool: QuizQ[];
  count?: number;
  onDone?: (score: number, total: number) => void;
}) {
  const { t } = useI18n();
  const questions = useMemo(
    () => shuffle(pool).slice(0, Math.min(count, pool.length)),
    [pool, count],
  );
  const [i, setI] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [answers, setAnswers] = useState<Array<number | null>>(() =>
    Array.from({ length: questions.length }, () => null),
  );
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);

  if (done) {
    return (
      <div className="rounded-2xl border border-border/60 bg-card p-6">
        <div className="text-center">
          <p className="text-sm uppercase tracking-widest text-muted-foreground">
            {t("testScore")}
          </p>
          <p className="mt-2 text-5xl font-bold text-primary">
            {score}/{questions.length}
          </p>
        </div>
        <div className="mt-6 max-h-[45vh] space-y-3 overflow-y-auto pr-1">
          {questions.map((question, idx) => {
            const selected = answers[idx];
            const correct = selected === question.answer;
            return (
              <div
                key={`${question.q}-${idx}`}
                className={`rounded-xl border p-4 text-left ${
                  correct
                    ? "border-emerald-500/40 bg-emerald-500/10"
                    : "border-destructive/40 bg-destructive/10"
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <p className="text-sm font-semibold">{question.q}</p>
                  <span
                    className={`rounded-full px-2 py-0.5 text-[10px] font-bold uppercase ${
                      correct
                        ? "bg-emerald-500/20 text-emerald-200"
                        : "bg-destructive/20 text-destructive"
                    }`}
                  >
                    {correct ? t("correct") : t("incorrect")}
                  </span>
                </div>
                <div className="mt-3 grid gap-2 text-xs text-muted-foreground sm:grid-cols-2">
                  <p>
                    {t("yourAnswer")}:{" "}
                    <span className="text-foreground">
                      {selected === null ? "-" : question.options[selected]}
                    </span>
                  </p>
                  <p>
                    {t("correctAnswer")}:{" "}
                    <span className="text-foreground">{question.options[question.answer]}</span>
                  </p>
                </div>
                <p className="mt-3 text-xs leading-5 text-muted-foreground">
                  {question.explanation ??
                    `Use "${question.options[question.answer]}" because it fits the grammar pattern in this sentence.`}
                </p>
              </div>
            );
          })}
        </div>
        <div className="mt-6 flex justify-center">
          <Button onClick={() => onDone?.(score, questions.length)}>{t("finish")}</Button>
        </div>
      </div>
    );
  }

  const q = questions[i];
  const correct = picked !== null && picked === q.answer;

  const next = () => {
    if (picked === null) return;
    if (i + 1 >= questions.length) {
      setDone(true);
      return;
    }
    setI(i + 1);
    setPicked(null);
  };

  const choose = (idx: number) => {
    if (picked !== null) return;
    setPicked(idx);
    setAnswers((current) => {
      const next = [...current];
      next[i] = idx;
      return next;
    });
    if (idx === q.answer) {
      setScore((s) => s + 1);
    }
  };

  return (
    <div className="rounded-2xl border border-border/60 bg-card p-6">
      <div className="mb-4 flex items-center justify-between text-xs text-muted-foreground">
        <span>
          {t("question")} {i + 1} {t("of")} {questions.length}
        </span>
        <span className="rounded-full bg-primary/15 px-2 py-0.5 font-semibold text-primary">
          {score}/{questions.length}
        </span>
      </div>
      <h3 className="mb-5 text-lg font-semibold">{q.q}</h3>
      <div className="grid gap-2">
        {q.options.map((opt, idx) => {
          const isPicked = picked === idx;
          const isCorrect = q.answer === idx;
          const show = picked !== null;
          return (
            <button
              key={idx}
              onClick={() => choose(idx)}
              className={`flex items-center justify-between rounded-xl border px-4 py-3 text-left text-sm transition-all ${
                show && isCorrect
                  ? "border-emerald-500/60 bg-emerald-500/10 text-emerald-200"
                  : show && isPicked && !isCorrect
                    ? "border-destructive/60 bg-destructive/10 text-destructive"
                    : "border-border/60 bg-muted/40 hover:border-primary/60 hover:bg-primary/5"
              }`}
            >
              <span>{opt}</span>
              {show && isCorrect && <Check className="h-4 w-4" />}
              {show && isPicked && !isCorrect && <X className="h-4 w-4" />}
            </button>
          );
        })}
      </div>
      <div className="mt-5 flex items-center justify-between">
        <span className="text-xs text-muted-foreground">
          {picked === null ? "" : correct ? t("correct") : t("incorrect")}
        </span>
        <Button onClick={next} disabled={picked === null}>
          {i + 1 >= questions.length ? t("finish") : t("next")}
        </Button>
      </div>
    </div>
  );
}
