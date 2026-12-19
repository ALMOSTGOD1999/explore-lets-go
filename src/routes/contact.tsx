import { createFileRoute, Link } from "@tanstack/react-router";
import { MessageCircle, Globe, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageShell, PageHeader } from "@/components/landing/PageShell";
import { FB_URL, SITE_URL, SERVICE_AREAS } from "@/lib/site-data";

const PAGE_TITLE = "Contact Let's Go Tour & Travel | Berhampore, Murshidabad";
const PAGE_DESCRIPTION =
  "Reach Let's Go Tour & Travel on Facebook or exploreletsgo.com — serving Berhampore, Murshidabad, Lalbag, Malda and Nadia since 2009.";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: PAGE_TITLE },
      { name: "description", content: PAGE_DESCRIPTION },
      { property: "og:title", content: PAGE_TITLE },
      { property: "og:description", content: PAGE_DESCRIPTION },
      { property: "og:url", content: "https://exploreletsgo.com/contact" },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "Let's Go Tour & Travel" },
      { name: "twitter:card", content: "summary" },
      { name: "twitter:title", content: PAGE_TITLE },
      { name: "twitter:description", content: PAGE_DESCRIPTION },
    ],
    links: [{ rel: "canonical", href: "https://exploreletsgo.com/contact" }],
  }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <PageShell>
      <PageHeader
        eyebrow="Contact"
        title="We would love to hear from you"
        lede="The fastest way to reach us is Facebook — we reply to enquiries every day."
      />

      <section className="mx-auto max-w-6xl px-4 py-16">
        <div className="grid gap-6 md:grid-cols-3">
          <a
            href={FB_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="reveal group rounded-xl border border-primary/10 bg-background p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
          >
            <MessageCircle
              className="h-6 w-6 text-primary"
              aria-hidden
            />
            <h2 className="mt-4 font-display text-xl">Facebook</h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Message our page for quotes, bookings and quick questions.
            </p>
            <p className="mt-4 text-sm font-semibold text-primary group-hover:underline">
              Open Facebook chat &rarr;
            </p>
          </a>

          <a
            href={SITE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="reveal group rounded-xl border border-primary/10 bg-background p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
          >
            <Globe className="h-6 w-6 text-primary" aria-hidden />
            <h2 className="mt-4 font-display text-xl">Our website</h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Packages, destinations and travel inspiration — all in one place.
            </p>
            <p className="mt-4 text-sm font-semibold text-primary group-hover:underline">
              exploreletsgo.com &rarr;
            </p>
          </a>

          <div className="reveal rounded-xl border border-primary/10 bg-background p-6">
            <MapPin className="h-6 w-6 text-primary" aria-hidden />
            <h2 className="mt-4 font-display text-xl">Service area</h2>
            <p className="mt-2 text-sm text-muted-foreground">
              We serve travellers across:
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
          </div>
        </div>

        <div className="reveal mt-12 rounded-xl border border-primary/15 bg-primary/[0.04] p-8 text-center">
          <h2 className="font-display text-2xl">Ready to travel?</h2>
          <p className="mx-auto mt-2 max-w-xl text-muted-foreground">
            Send us your dates and destination — we will come back with an
            itinerary and an honest quote.
          </p>
          <div className="mt-5 flex flex-wrap justify-center gap-3">
            <Button asChild>
              <Link to="/book">Book a tour</Link>
            </Button>
            <Button asChild variant="outline">
              <Link to="/tours">See packages</Link>
            </Button>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
