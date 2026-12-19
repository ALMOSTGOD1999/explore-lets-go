import { useEffect, useMemo, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { CheckCircle2, Loader2, XCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { submitQuizEntry } from "@/lib/quiz-submit";
import { supabase } from "@/integrations/supabase/client";

const HAMPI_OPTIONS = [
  { value: "A", label: "Andhra Pradesh" },
  { value: "B", label: "Maharashtra" },
  { value: "C", label: "Telangana" },
  { value: "D", label: "Karnataka" },
] as const;

const PHOTO_BUCKET = "tour-quiz-photos";

const quizFormSchema = z.object({
  answer: z.enum(["A", "B", "C", "D"], { message: "Please choose an answer" }),
  photo: z
    .instanceof(File, { message: "Please attach a photo from your last tour" })
    .refine((file) => ["image/jpeg", "image/png", "image/webp"].includes(file.type), {
      message: "Only JPG, PNG or WebP images are allowed",
    })
    .refine((file) => file.size <= 5 * 1024 * 1024, {
      message: "Photo must be 5MB or smaller",
    }),
  name: z.string().trim().min(2, { message: "Please enter your name" }).max(120),
  contact_no: z
    .string()
    .trim()
    .min(7, { message: "Please enter a valid contact number" })
    .max(25, { message: "Contact number is too long" }),
});

type QuizFormValues = z.infer<typeof quizFormSchema>;

type Status = "idle" | "uploading" | "success" | "error";

function extensionFor(type: string): string {
  if (type === "image/png") return "png";
  if (type === "image/webp") return "webp";
  return "jpg";
}

export function Quiz() {
  const [status, setStatus] = useState<Status>("idle");
  const [isCorrect, setIsCorrect] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const form = useForm<QuizFormValues>({
    resolver: zodResolver(quizFormSchema),
    defaultValues: { name: "", contact_no: "" },
  });

  const photo = form.watch("photo");
  const previewUrl = useMemo(
    () => (photo instanceof File ? URL.createObjectURL(photo) : null),
    [photo],
  );
  useEffect(() => () => {
    if (previewUrl) URL.revokeObjectURL(previewUrl);
  }, [previewUrl]);

  async function onSubmit(values: QuizFormValues) {
    setStatus("uploading");
    setErrorMsg("");
    try {
      // Storage policy only accepts UUID-named images in the tour-quiz-photos bucket.
      const filename = `${crypto.randomUUID()}.${extensionFor(values.photo.type)}`;
      const { error: uploadError } = await supabase.storage
        .from(PHOTO_BUCKET)
        .upload(filename, values.photo, {
          contentType: values.photo.type,
          upsert: false,
        });
      if (uploadError) throw new Error(uploadError.message);

      // Row insert happens server-side through the service role (RLS has no
      // anon policy on quiz_entries).
      const result = await submitQuizEntry({
        data: {
          name: values.name,
          contact_no: values.contact_no,
          answer: values.answer,
          photo_path: `${PHOTO_BUCKET}/${filename}`,
        },
      });

      setIsCorrect(result.isCorrect);
      setStatus("success");
      form.reset();
      if (fileInputRef.current) fileInputRef.current.value = "";
    } catch (error) {
      const message = error instanceof Error ? error.message : "";
      const friendly =
        message.startsWith("Missing") || message.startsWith("Could not save")
          ? message
          : "We couldn't submit your entry right now. Please check your connection and try again.";
      setErrorMsg(friendly);
      setStatus("error");
    }
  }

  return (
    <section id="quiz" className="mx-auto max-w-6xl scroll-mt-24 px-4 py-16 md:py-24">
      <div className="reveal mx-auto max-w-2xl text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
          Travel quiz
        </p>
        <h2 className="font-display mt-3 text-3xl font-semibold sm:text-4xl">
          Test your travel knowledge
        </h2>
        <p className="mt-3 text-foreground/70">
          Answer our question and attach your favourite photo from your last tour
          &mdash; we&rsquo;d love to see where you&rsquo;ve been.
        </p>
      </div>

      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(onSubmit)}
          noValidate
          className="mt-10 grid gap-6 md:grid-cols-2"
        >
          <div className="reveal rounded-2xl border border-border/70 bg-card p-6 shadow-sm">
            <p className="text-xs font-semibold uppercase tracking-widest text-primary">
              Question 1
            </p>
            <h3 className="font-display mt-2 text-lg font-semibold leading-snug">
              Hampi, the UNESCO-listed capital of the Vijayanagara Empire, is in
              which state?
            </h3>
            <FormField
              control={form.control}
              name="answer"
              render={({ field }) => (
                <FormItem className="mt-4">
                  <FormControl>
                    <RadioGroup
                      onValueChange={field.onChange}
                      value={field.value}
                      className="gap-2.5"
                    >
                      {HAMPI_OPTIONS.map((option) => (
                        <FormItem
                          key={option.value}
                          className="flex items-center gap-3 rounded-lg border border-border/60 px-3.5 py-2.5 transition hover:border-primary/40 has-[button:checked]:border-primary has-[button:checked]:bg-primary/10"
                        >
                          <FormControl>
                            <RadioGroupItem
                              value={option.value}
                              id={`hampi-${option.value}`}
                            />
                          </FormControl>
                          <FormLabel
                            htmlFor={`hampi-${option.value}`}
                            className="flex-1 cursor-pointer font-normal"
                          >
                            <span className="font-semibold text-foreground">
                              {option.value}.
                            </span>{" "}
                            {option.label}
                          </FormLabel>
                        </FormItem>
                      ))}
                    </RadioGroup>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          <div className="reveal rounded-2xl border border-border/70 bg-card p-6 shadow-sm">
            <p className="text-xs font-semibold uppercase tracking-widest text-primary">
              Question 2
            </p>
            <h3 className="font-display mt-2 text-lg font-semibold leading-snug">
              Attach your favorite photo from your last tour
            </h3>

            <div className="mt-4 space-y-4">
              <FormField
                control={form.control}
                name="photo"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Your travel photo</FormLabel>
                    <FormControl>
                      <input
                        type="file"
                        accept="image/jpeg,image/png,image/webp"
                        name={field.name}
                        onBlur={field.onBlur}
                        ref={(node) => {
                          fileInputRef.current = node;
                          field.ref(node);
                        }}
                        onChange={(event) => {
                          field.onChange(event.target.files?.[0] ?? undefined);
                        }}
                        className="flex h-11 w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm file:mr-3 file:rounded-md file:border-0 file:bg-primary/10 file:px-3 file:py-1.5 file:text-sm file:font-medium file:text-primary"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {previewUrl ? (
                <img
                  src={previewUrl}
                  alt="Preview of the photo you selected"
                  className="h-40 w-full rounded-lg object-cover"
                />
              ) : null}

              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Name</FormLabel>
                    <FormControl>
                      <Input placeholder="Your name" autoComplete="name" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="contact_no"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Contact no</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="Your phone number"
                        inputMode="tel"
                        autoComplete="tel"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {status === "success" ? (
                <div
                  role="status"
                  className={`rounded-xl border p-4 text-sm ${
                    isCorrect
                      ? "border-primary/40 bg-primary/10 text-primary"
                      : "border-amber-400/60 bg-amber-50 text-amber-900"
                  }`}
                >
                  <p className="flex items-center gap-2 font-semibold">
                    {isCorrect ? (
                      <CheckCircle2 className="h-4 w-4 shrink-0" />
                    ) : (
                      <XCircle className="h-4 w-4 shrink-0" />
                    )}
                    {isCorrect ? "Correct answer — well travelled!" : "Thanks for playing!"}
                  </p>
                  <p className="mt-1">
                    {isCorrect
                      ? "Your photo has been submitted. We hope to see you on a tour soon."
                      : "The correct answer is D. Karnataka. Your photo has been submitted anyway — thanks for sharing it!"}
                  </p>
                </div>
              ) : null}

              {status === "error" ? (
                <div
                  role="alert"
                  className="rounded-xl border border-destructive/40 bg-destructive/10 p-4 text-sm text-destructive"
                >
                  {errorMsg}
                </div>
              ) : null}

              <Button
                type="submit"
                size="lg"
                className="w-full"
                disabled={status === "uploading"}
              >
                {status === "uploading" ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Submitting&hellip;
                  </>
                ) : (
                  "Submit my entry"
                )}
              </Button>
            </div>
          </div>
        </form>
      </Form>
    </section>
  );
}
