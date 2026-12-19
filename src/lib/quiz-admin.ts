import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const quizAdminRequestSchema = z.object({
  key: z.string().optional(),
});

export type QuizParticipant = {
  id: string;
  name: string;
  contact_no: string;
  answer: string;
  is_correct: boolean;
  photo_path: string;
  created_at: string;
  photoUrl: string | null;
};

const PHOTO_BUCKET = "tour-quiz-photos";
const SIGNED_URL_TTL_SECONDS = 3600;

/**
 * Lists quiz submissions for the admin viewer at /admin/quiz. Runs on the
 * server only: quiz_entries is locked to the service role (RLS), so every read
 * happens here — the browser only ever receives the rows shown in the table.
 *
 * Access is gated by QUIZ_ADMIN_KEY (set it in .env for local dev, or as a
 * environment secret on deployments). Without a configured, matching key the
 * handler refuses to query at all.
 */
export const getQuizEntries = createServerFn({ method: "POST" })
  .validator((input: unknown) => quizAdminRequestSchema.parse(input ?? {}))
  .handler(async ({ data }): Promise<QuizParticipant[]> => {
    const adminKey = process.env.QUIZ_ADMIN_KEY;
    if (!adminKey) {
      throw new Error(
        "Quiz admin access is not configured. Set QUIZ_ADMIN_KEY in .env (local dev) or as an environment secret (deployed), then reopen this page with ?key=YOUR_KEY.",
      );
    }
    if (!data.key || data.key !== adminKey) {
      throw new Error("Invalid admin key. Open this page as /admin/quiz?key=YOUR_KEY.");
    }

    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { data: rows, error } = await supabaseAdmin
      .from("quiz_entries")
      .select("id, name, contact_no, answer, is_correct, photo_path, created_at")
      .order("created_at", { ascending: false })
      .limit(500);
    if (error) {
      throw new Error(`Could not load quiz entries: ${error.message}`);
    }

    // Photos live in a private bucket — hand out short-lived signed URLs so the
    // table can show thumbnails without making the bucket public.
    const entries = await Promise.all(
      (rows ?? []).map(async (row) => {
        const path = row.photo_path.startsWith(`${PHOTO_BUCKET}/`)
          ? row.photo_path.slice(PHOTO_BUCKET.length + 1)
          : row.photo_path;
        let photoUrl: string | null = null;
        const { data: signed, error: signError } = await supabaseAdmin.storage
          .from(PHOTO_BUCKET)
          .createSignedUrl(path, SIGNED_URL_TTL_SECONDS);
        if (!signError && signed?.signedUrl) {
          photoUrl = signed.signedUrl;
        }
        return { ...row, photoUrl } satisfies QuizParticipant;
      }),
    );
    return entries;
  });
