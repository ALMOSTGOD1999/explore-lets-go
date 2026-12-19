import { createFileRoute, Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { PageShell, PageHeader } from "@/components/landing/PageShell";
import { DESTINATIONS } from "@/lib/site-data";

const PAGE_TITLE = "Destinations We Cover | Darjeeling, Kerala, Kashmir, Thailand & More";
const PAGE_DESCRIPTION =
  "Explore the destinations Let's Go Tour & Travel runs trips to — Darjeeling, Sikkim, Kerala, Kashmir, Rajasthan and Thailand, from Berhampore since 2009.";

export const Route = createFileRoute("/destinations")({
  head: () => ({
    meta: [
      { title: PAGE_TITLE },
      { name: "description", content: PAGE_DESCRIPTION },
      { property: "og:title", content: PAGE_TITLE },
      { property: "og:description", content: PAGE_DESCRIPTION },
      { property: "og:url", content: "https://exploreletsgo.com/destinations" },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "Let's Go Tour & Travel" },
      { name: "twitter:card", content: "summary" },
      { name: "twitter:title", content: PAGE_TITLE },
      { name: "twitter:description", content: PAGE_DESCRIPTION },
    ],
    links: [{ rel: "canonical", href: "https://exploreletsgo.com/destinations" }],
  }),
  component: DestinationsPage,
});

function DestinationsPage() {
  return (
    <PageShell>
      <PageHeader
        eyebrow="Destinations"
        title="Where do you want to go next?"
        lede="From the toy trains of Darjeeling to the longtail boats of Thailand — pick a place and we will take care of the rest."
      />

      <section className="mx-auto max-w-6xl px-4 py-16">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {DESTINATIONS.map((place) => (
            <div key={place.slug} className="reveal">
              <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-primary/10 bg-background transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={place.img}
                    alt={place.name}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <span className="w-fit rounded-full border border-primary/20 bg-primary/5 px-3 py-1 text-xs font-medium text-primary">
                    {place.region}
                  </span>
                  <h2 className="mt-3 font-display text-2xl">{place.name}</h2>
                  <p className="mt-2 flex-1 text-sm text-muted-foreground">
                    {place.blurb}
                  </p>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {place.highlights.map((highlight) => (
                      <li
                        key={highlight}
                        className="rounded-full bg-primary/[0.06] px-3 py-1 text-xs text-foreground/80"
                      >
                        {highlight}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-5">
                    <Button asChild size="sm" className="w-full sm:w-auto">
                      <Link to="/book" search={{ destination: place.name }}>
                        Plan a trip to {place.name} &rarr;
                      </Link>
                    </Button>
                  </div>
                </div>
              </article>
            </div>
          ))}
        </div>

        <div className="reveal mt-12 rounded-xl border border-primary/15 bg-primary/[0.04] p-8 text-center">
          <h2 className="font-display text-2xl">Don&rsquo;t see your destination?</h2>
          <p className="mx-auto mt-2 max-w-xl text-muted-foreground">
            We plan trips across India and beyond — tell us where you dream of
            going and we will make it happen.
          </p>
          <div className="mt-5 flex flex-wrap justify-center gap-3">
            <Button asChild>
              <Link to="/book">Plan your trip</Link>
            </Button>
            <Button asChild variant="outline">
              <Link to="/tours">Browse tour packages</Link>
            </Button>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
