type ErrorContext = Record<string, unknown>;

// Central client-side error reporter.
export function reportError(error: unknown, context: ErrorContext = {}) {
  console.error("[Error]", error, context);
  if (typeof window === "undefined") return;
  const w = window as unknown as {
    __reportError?: (payload: { error: unknown; context: ErrorContext }) => void;
  };
  try {
    w.__reportError?.({ error, context });
  } catch {
    // never let the reporter break the app
  }
}