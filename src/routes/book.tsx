import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { PageShell, PageHeader } from "@/components/landing/PageShell";
import { FB_URL } from "@/lib/site-data";

const PAGE_TITLE = "Book a Tour | Plan Your Trip with Let's Go";
const PAGE_DESCRIPTION =
  "Send a tour enquiry to Let's Go Tour & Travel — dates, destination and group size, straight to our Facebook. Serving Berhampore, Murshidabad, Lalbag, Malda and Nadia since 2009.";

const bookSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, { message: "Please enter your name" })
    .max(120, { message: "Name is too long" }),
  contact_no: z
    .string()
    .trim()
    .min(7, { message: "Enter a valid contact number" })
    .max(25, { message: "Contact number is too long" }),
  destination: z
    .string()
    .trim()
    .min(1, { message: "Choose a destination" }),
  travelDates: z
    .string()
    .trim()
    .min(3, { message: "Tell us your travel dates" }),
  travellers: z
    .coerce.number({ message: "Enter the number of travellers" })
    .min(1, { message: "At least 1 traveller" })
    .max(200, {
      message: "For groups above 200, message us on Facebook instead",
    }),
  notes: z.string().max(1000).optional(),
});

type BookFormValues = z.infer<typeof bookSchema>;

const selectClasses =
  "h-10 w-full rounded-md border border-input bg-background px-3 text-sm ring-ring/40 outline-none focus-visible:ring-2";

const STEPS = [
  { step: "1", title: "Fill the form", body: "Share your dates, destination and group size." },
  { step: "2", title: "We open Facebook", body: "Your enquiry is composed and copied — one paste sends it." },
  { step: "3", title: "Get your itinerary", body: "We reply with a plan and an honest quote." },
];

export const Route = createFileRoute("/book")({
  validateSearch: (search: Record<string, unknown>) => ({
    destination:
      typeof search.destination === "string" ? search.destination : undefined,
  }),
  head: () => ({
    meta: [
      { title: PAGE_TITLE },
      { name: "description", content: PAGE_DESCRIPTION },
      { property: "og:title", content: PAGE_TITLE },
      { property: "og:description", content: PAGE_DESCRIPTION },
      { property: "og:url", content: "https://exploreletsgo.com/book" },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "Let's Go Tour & Travel" },
      { name: "twitter:card", content: "summary" },
      { name: "twitter:title", content: PAGE_TITLE },
      { name: "twitter:description", content: PAGE_DESCRIPTION },
    ],
    links: [{ rel: "canonical", href: "https://exploreletsgo.com/book" }],
  }),
  component: BookPage,
});

function BookPage() {
  const { destination } = Route.useSearch();
  const [composed, setComposed] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [fbBlocked, setFbBlocked] = useState(false);

  const form = useForm<BookFormValues>({
    resolver: zodResolver(bookSchema),
    defaultValues: {
      name: "",
      contact_no: "",
      destination: destination ?? "",
      travelDates: "",
      travellers: 1,
      notes: "",
    },
  });

  const onSubmit = async (values: BookFormValues) => {
    setComposed(null);
    setCopied(false);
    setFbBlocked(false);

    const lines = [
      "Tour enquiry — exploreletsgo.com",
      `Name: ${values.name}`,
      `Contact: ${values.contact_no}`,
      `Destination: ${values.destination}`,
      `Travel dates: ${values.travelDates}`,
      `Travellers: ${values.travellers}`,
      values.notes ? `Notes: ${values.notes}` : "",
    ].filter(Boolean);
    const text = lines.join("\n");

    const win = window.open(FB_URL, "_blank", "noopener,noreferrer");
    if (!win) setFbBlocked(true);

    let clipboardOk = false;
    try {
      await navigator.clipboard.writeText(text);
      clipboardOk = true;
    } catch {
      clipboardOk = false;
    }
    setComposed(text);
    setCopied(clipboardOk);
    form.reset();
  };

  const copyAgain = async () => {
    if (!composed) return;
    try {
      await navigator.clipboard.writeText(composed);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  return (
    <PageShell>
      <PageHeader
        eyebrow="Book a tour"
        title="Tell us where you want to go"
        lede="Fill the form and we will open Facebook with your enquiry ready to send — no payment needed to plan."
      />

      <section className="mx-auto grid max-w-6xl gap-10 px-4 py-16 lg:grid-cols-[2fr_1fr]">
        <div className="reveal">
          <Form {...form}>
            <form
              onSubmit={form.handleSubmit(onSubmit)}
              noValidate
              className="grid gap-5 rounded-xl border border-primary/10 bg-background p-6 sm:grid-cols-2"
            >
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Name</FormLabel>
                    <FormControl>
                      <Input placeholder="Your full name" {...field} />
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
                      <Input placeholder="Phone / WhatsApp" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="destination"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Destination</FormLabel>
                    <FormControl>
                      <select className={selectClasses} {...field}>
                        <option value="">Select a destination…</option>
                        <option value="Darjeeling">Darjeeling</option>
                        <option value="Sikkim">Sikkim</option>
                        <option value="Kerala">Kerala</option>
                        <option value="Kashmir">Kashmir</option>
                        <option value="Rajasthan">Rajasthan</option>
                        <option value="Thailand">Thailand</option>
                        <option value="Other / Custom">Other / Custom</option>
                      </select>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="travelDates"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Travel dates</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g. 14–20 Feb 2027" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="travellers"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Travellers</FormLabel>
                    <FormControl>
                      <Input type="number" min={1} max={200} {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="notes"
                render={({ field }) => (
                  <FormItem className="sm:col-span-2">
                    <FormLabel>Notes (optional)</FormLabel>
                    <FormControl>
                      <Textarea
                        rows={3}
                        placeholder="Hotel preferences, occasions, special needs…"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <div className="sm:col-span-2">
                <Button type="submit" size="lg" className="w-full sm:w-auto">
                  Send my enquiry
                </Button>
                <p className="mt-3 text-xs text-muted-foreground">
                  No payment here — planning and quotes are always free.
                </p>
              </div>
            </form>
          </Form>

          {composed ? (
            <div
              role="status"
              className="mt-6 rounded-xl border border-emerald-300 bg-emerald-50 p-6 text-emerald-950"
            >
              <h2 className="font-display text-xl">Your enquiry is ready</h2>
              <p className="mt-1 text-sm">
                {copied
                  ? "Copied to your clipboard — paste it in the Facebook chat we just opened."
                  : "Copy the text below and paste it in the Facebook chat we just opened."}
              </p>
              {fbBlocked ? (
                <p className="mt-2 text-sm font-medium">
                  Your browser blocked the pop-up — use the “Open Facebook
                  page” button below.
                </p>
              ) : null}
              <Textarea
                readOnly
                value={composed}
                rows={7}
                className="mt-4 bg-white"
                aria-label="Your tour enquiry"
              />
              <div className="mt-4 flex flex-wrap gap-3">
                <Button type="button" onClick={copyAgain}>
                  {copied ? "Copy again" : "Copy enquiry"}
                </Button>
                <Button asChild variant="outline">
                  <a href={FB_URL} target="_blank" rel="noopener noreferrer">
                    Open Facebook page
                  </a>
                </Button>
              </div>
            </div>
          ) : null}
        </div>

        <aside className="reveal space-y-6">
          <div className="rounded-xl border border-primary/10 bg-primary/[0.03] p-6">
            <h2 className="font-display text-xl">How it works</h2>
            <ol className="mt-4 space-y-4">
              {STEPS.map((item) => (
                <li key={item.step} className="flex gap-3">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-semibold text-primary-foreground">
                    {item.step}
                  </span>
                  <div>
                    <p className="text-sm font-semibold">{item.title}</p>
                    <p className="text-sm text-muted-foreground">{item.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <div className="rounded-xl border border-primary/10 p-6">
            <h2 className="font-display text-lg">Not sure yet?</h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Browse our packages and destinations first — you can always come
              back here.
            </p>
            <div className="mt-4 flex flex-col gap-2">
              <Button asChild variant="outline" size="sm">
                <Link to="/tours">Tour packages</Link>
              </Button>
              <Button asChild variant="outline" size="sm">
                <Link to="/destinations">All destinations</Link>
              </Button>
            </div>
          </div>
        </aside>
      </section>
    </PageShell>
  );
}
