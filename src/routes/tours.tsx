import { createFileRoute, Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { PageShell, PageHeader } from "@/components/landing/PageShell";
import { DESTINATIONS } from "@/lib/site-data";

const PAGE_TITLE = "Tour Packages from Berhampore | Domestic & International Tours | Let's Go";
const PAGE_DESCRIPTION =
  "Handpicked domestic and international tour packages from Berhampore — Darjeeling, Sikkim, Kerala, Kashmir, Rajasthan, Thailand and more, planned since 2009.";

export const Route = createFileRoute("/tours")({
  head: () => ({
    meta: [
      { title: PAGE_TITLE },
      { name: "description", content: PAGE_DESCRIPTION },
      { property: "og:title", content: PAGE_TITLE },
      { property: "og:description", content: PAGE_DESCRIPTION },
      { property: "og:url", content: "https://exploreletsgo.com/tours" },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "Let's Go Tour & Travel" },
      { name: "twitter:card", content: "summary" },
      { name: "twitter:title", content: PAGE_TITLE },
      { name: "twitter:description", content: PAGE_DESCRIPTION },
    ],
    links: [{ rel: "canonical", href: "https://exploreletsgo.com/tours" }],
  }),
  component: ToursPage,
});

function ToursPage() {
  return (
    <PageShell>
      <PageHeader
        eyebrow="Our tours"
        title="Packages built around how you like to travel"
        lede="Six featured routes — every one can be customised for dates, stays and group size."
      />

      <section className="mx-auto max-w-6xl px-4 py-16">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {DESTINATIONS.map((trip) => (
            <div key={trip.slug} className="reveal">
              <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-primary/10 bg-background transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={trip.img}
                    alt={trip.name}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-primary">
                    {trip.region}
                  </p>
                  <h2 className="mt-1 font-display text-2xl">{trip.name}</h2>
                  <p className="mt-2 flex-1 text-sm text-muted-foreground">
                    {trip.blurb}
                  </p>
                  <ul className="mt-4 space-y-2 text-sm">
                    {trip.highlights.map((highlight) => (
                      <li key={highlight} className="flex items-center gap-2">
                        <span
                          className="h-1.5 w-1.5 shrink-0 rounded-full bg-brand-amber"
                          aria-hidden
                        />
                        {highlight}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-5 flex items-center justify-between gap-3">
                    <Button asChild size="sm">
                      <Link to="/book" search={{ destination: trip.name }}>
                        Plan this trip &rarr;
                      </Link>
                    </Button>
                  </div>
                </div>
              </article>
            </div>
          ))}
        </div>

        <div className="reveal mt-12 rounded-xl border border-primary/15 bg-primary/[0.04] p-8 text-center">
          <h2 className="font-display text-2xl">Want something custom?</h2>
          <p className="mx-auto mt-2 max-w-xl text-muted-foreground">
            Tell us your dates, budget and dream destination — we will build the
            itinerary around you.
          </p>
          <div className="mt-5 flex flex-wrap justify-center gap-3">
            <Button asChild>
              <Link to="/book">Request a custom quote</Link>
            </Button>
            <Button asChild variant="outline">
              <Link to="/destinations">See all destinations</Link>
            </Button>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
