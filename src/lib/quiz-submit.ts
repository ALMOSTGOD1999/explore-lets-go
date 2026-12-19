import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

export const quizEntrySchema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(120),
  contact_no: z
    .string()
    .trim()
    .min(7, "Please enter a valid contact number")
    .max(25, "Contact number is too long"),
  answer: z.enum(["A", "B", "C", "D"]),
  photo_path: z.string().min(1),
});

export type QuizEntry = z.infer<typeof quizEntrySchema>;

/**
 * Persists a quiz submission. Runs on the server only: TanStack Start strips
 * the handler from the client bundle, so the service-role insert never ships
 * to the browser. `supabaseAdmin` throws a friendly configuration error when
 * SUPABASE_SERVICE_ROLE_KEY is not available (e.g. local dev without secrets).
 */
export const submitQuizEntry = createServerFn({ method: "POST" })
  .validator((input: unknown) => quizEntrySchema.parse(input))
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const isCorrect = data.answer === "D";
    const { error } = await supabaseAdmin.from("quiz_entries").insert({
      name: data.name,
      contact_no: data.contact_no,
      answer: data.answer,
      is_correct: isCorrect,
      photo_path: data.photo_path,
    });
    if (error) {
      throw new Error(`Could not save your entry: ${error.message}`);
    }
    return { ok: true as const, isCorrect };
  });
