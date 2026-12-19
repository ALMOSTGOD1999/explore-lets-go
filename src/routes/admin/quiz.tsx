import { createFileRoute } from "@tanstack/react-router";
import { Loader2, RefreshCw } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { getQuizEntries, type QuizParticipant } from "@/lib/quiz-admin";

export const Route = createFileRoute("/admin/quiz")({
  head: () => ({
    meta: [
      { title: "Quiz Participants | Let's Go" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: QuizAdminPage,
});

const ANSWER_LABELS: Record<string, string> = {
  A: "Andhra Pradesh",
  B: "Maharashtra",
  C: "Telangana",
  D: "Karnataka",
};

const KEY_STORAGE = "quizAdminKey";

type LoadState =
  | { status: "loading" }
  | { status: "error"; message: string }
  | { status: "ready"; entries: QuizParticipant[] };

function QuizAdminPage() {
  const [state, setState] = useState<LoadState>({ status: "loading" });
  const [adminKey, setAdminKey] = useState("");

  const load = useCallback(async (key: string) => {
    setState({ status: "loading" });
    try {
      const entries = await getQuizEntries({ data: { key } });
      setState({ status: "ready", entries });
    } catch (error) {
      setState({
        status: "error",
        message:
          error instanceof Error
            ? error.message
            : "Something went wrong while loading entries.",
      });
    }
  }, []);

  useEffect(() => {
    try {
      const fromUrl = new URLSearchParams(window.location.search).get("key");
      const key = fromUrl ?? window.sessionStorage.getItem(KEY_STORAGE) ?? "";
      if (fromUrl) window.sessionStorage.setItem(KEY_STORAGE, fromUrl);
      setAdminKey(key);
      void load(key);
    } catch {
      void load("");
    }
  }, [load]);

  return (
    <div className="min-h-screen bg-background px-4 py-10 text-foreground sm:px-6">
      <div className="mx-auto max-w-5xl">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-primary">
              Admin
            </p>
            <h1 className="font-display text-3xl font-semibold">
              Quiz participants
            </h1>
            <p className="mt-1 text-sm text-muted-foreground">
              {state.status === "ready"
                ? `${state.entries.length} ${state.entries.length === 1 ? "entry" : "entries"} · latest 500 shown`
                : "Name, answer and contact number of everyone who took the travel quiz."}
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="outline" size="sm" asChild>
              <a href="/">← Back to site</a>
            </Button>
            <Button
              size="sm"
              onClick={() => void load(adminKey)}
              disabled={state.status === "loading"}
            >
              {state.status === "loading" ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <RefreshCw className="h-4 w-4" />
              )}
              Refresh
            </Button>
          </div>
        </div>

        {state.status === "loading" && (
          <div className="flex items-center gap-2 rounded-xl border border-border bg-card p-6 text-sm text-muted-foreground">
            <Loader2 className="h-4 w-4 animate-spin" /> Loading entries…
          </div>
        )}

        {state.status === "error" && (
          <div
            role="alert"
            className="whitespace-pre-wrap rounded-xl border border-destructive/30 bg-destructive/10 p-4 text-sm font-medium text-destructive"
          >
            {state.message}
          </div>
        )}

        {state.status === "ready" && state.entries.length === 0 && (
          <div className="rounded-xl border border-border bg-card p-6 text-sm text-muted-foreground">
            No entries yet — share the quiz on the home page to collect
            submissions.
          </div>
        )}

        {state.status === "ready" && state.entries.length > 0 && (
          <div className="overflow-x-auto rounded-xl border border-border bg-card">
            <table className="w-full min-w-[720px] text-sm">
              <thead>
                <tr className="border-b border-border text-left text-xs uppercase tracking-wider text-muted-foreground">
                  <th className="px-4 py-3 font-medium">#</th>
                  <th className="px-4 py-3 font-medium">Name</th>
                  <th className="px-4 py-3 font-medium">Contact no</th>
                  <th className="px-4 py-3 font-medium">Answer</th>
                  <th className="px-4 py-3 font-medium">Result</th>
                  <th className="px-4 py-3 font-medium">Photo</th>
                  <th className="px-4 py-3 font-medium">Submitted</th>
                </tr>
              </thead>
              <tbody>
                {state.entries.map((row, index) => (
                  <tr
                    key={row.id}
                    className="border-b border-border/60 last:border-0 hover:bg-primary/[0.04]"
                  >
                    <td className="px-4 py-3 text-muted-foreground">
                      {index + 1}
                    </td>
                    <td className="px-4 py-3 font-medium">{row.name}</td>
                    <td className="px-4 py-3 tabular-nums">{row.contact_no}</td>
                    <td className="px-4 py-3">
                      {row.answer}. {ANSWER_LABELS[row.answer] ?? "—"}
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className={
                          row.is_correct
                            ? "rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-semibold text-emerald-800"
                            : "rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-semibold text-amber-800"
                        }
                      >
                        {row.is_correct ? "✓ Correct" : "✗ Incorrect"}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      {row.photoUrl ? (
                        <a href={row.photoUrl} target="_blank" rel="noreferrer">
                          <img
                            src={row.photoUrl}
                            alt={`Tour photo from ${row.name}`}
                            loading="lazy"
                            className="h-14 w-20 rounded-md border border-border object-cover"
                          />
                        </a>
                      ) : (
                        <span className="text-muted-foreground">—</span>
                      )}
                    </td>
                    <td className="px-4 py-3 text-muted-foreground">
                      {new Date(row.created_at).toLocaleString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
