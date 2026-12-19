import { createFileRoute, Link } from "@tanstack/react-router";
import { Compass, MapPin, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageShell, PageHeader } from "@/components/landing/PageShell";
import { FB_URL, SERVICE_AREAS } from "@/lib/site-data";

const PAGE_TITLE = "Careers at Let's Go | Travel Jobs in North-Central Bengal";
const PAGE_DESCRIPTION =
  "Typical and seasonal roles at Let's Go Tour & Travel — travel consultants, tour guides and driver partners across Berhampore, Murshidabad, Malda and Nadia.";

const ROLES = [
  {
    icon: Compass,
    title: "Travel consultant / tour coordinator",
    body: "Build itineraries, quote honestly and keep every trip running smoothly from office or on the road.",
  },
  {
    icon: MapPin,
    title: "Tour guide",
    body: "Lead groups on our domestic and international routes — local knowledge, calm planning, warm hospitality.",
  },
  {
    icon: Users,
    title: "Driver & logistics partner",
    body: "Safe, comfortable transport for our tours. Commercial licence and a friendly demeanour required.",
  },
];

const APPLY_STEPS = [
  "Send us a short message on Facebook with your name and the role you want.",
  "Attach your CV or a line about your experience.",
  "We call you for a quick chat — usually within a week.",
];

export const Route = createFileRoute("/careers")({
  head: () => ({
    meta: [
      { title: PAGE_TITLE },
      { name: "description", content: PAGE_DESCRIPTION },
      { property: "og:title", content: PAGE_TITLE },
      { property: "og:description", content: PAGE_DESCRIPTION },
      { property: "og:url", content: "https://exploreletsgo.com/careers" },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "Let's Go Tour & Travel" },
      { name: "twitter:card", content: "summary" },
      { name: "twitter:title", content: PAGE_TITLE },
      { name: "twitter:description", content: PAGE_DESCRIPTION },
    ],
    links: [{ rel: "canonical", href: "https://exploreletsgo.com/careers" }],
  }),
  component: CareersPage,
});

function CareersPage() {
  return (
    <PageShell>
      <PageHeader
        eyebrow="Careers"
        title="Come work with Let’s Go"
        lede="We are always glad to meet people who love travel — these are the roles we typically hire for, seasonal and full-time."
      />

      <section className="mx-auto max-w-6xl px-4 py-16">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {ROLES.map((role) => (
            <div
              key={role.title}
              className="reveal rounded-xl border border-primary/10 bg-background p-6 transition-transform duration-300 hover:-translate-y-1"
            >
              <role.icon className="h-6 w-6 text-primary" aria-hidden />
              <h2 className="mt-4 font-display text-xl">{role.title}</h2>
              <p className="mt-2 text-sm text-muted-foreground">{role.body}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 grid gap-8 md:grid-cols-2">
          <div className="reveal rounded-xl border border-primary/15 bg-primary/[0.04] p-8">
            <h2 className="font-display text-2xl">How to apply</h2>
            <ol className="mt-4 space-y-3">
              {APPLY_STEPS.map((step, i) => (
                <li key={step} className="flex gap-3 text-sm">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-semibold text-primary-foreground">
                    {i + 1}
                  </span>
                  <span className="text-muted-foreground">{step}</span>
                </li>
              ))}
            </ol>
            <Button asChild className="mt-6">
              <a href={FB_URL} target="_blank" rel="noopener noreferrer">
                Apply on Facebook
              </a>
            </Button>
          </div>

          <div className="reveal rounded-xl border border-primary/10 p-8">
            <h2 className="font-display text-2xl">Where we work</h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Our home is Berhampore — our tours start from across the region.
            </p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {SERVICE_AREAS.map((area) => (
                <li
                  key={area}
                  className="rounded-full border border-primary/20 bg-primary/5 px-3 py-1 text-xs font-medium text-primary"
                >
                  {area}
                </li>
              ))}
            </ul>
            <p className="mt-6 text-sm text-muted-foreground">
              Prefer to travel with us instead?
            </p>
            <Button asChild variant="outline" size="sm" className="mt-3">
              <Link to="/book">Plan a trip</Link>
            </Button>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
