import { createFileRoute, Link } from "@tanstack/react-router";
import { Award, CalendarCheck, Map, Headphones } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageShell, PageHeader } from "@/components/landing/PageShell";
import certificate from "@/assets/lets-go-recognition-certificate.png";
import { SERVICE_AREAS } from "@/lib/site-data";

const PAGE_TITLE = "About Let's Go | Tour Operator Since 2009 in North-Central Bengal";
const PAGE_DESCRIPTION =
  "Let's Go Tour & Travel — pioneer and largest international & domestic tour operator in North-Central Bengal since 2009, recognised by the Ministry of Tourism.";

const VALUES = [
  {
    icon: Award,
    title: "Ministry of Tourism approved",
    body: "Recognised by the Ministry of Tourism, Government of India for tour operating excellence.",
  },
  {
    icon: CalendarCheck,
    title: "Serving since 2009",
    body: "Seventeen years of journeys planned for families, groups and solo travellers.",
  },
  {
    icon: Map,
    title: "Domestic & international",
    body: "From Himalayan hill stations to Southeast Asian beaches — all under one roof.",
  },
  {
    icon: Headphones,
    title: "24/7 assistance",
    body: "We stay reachable before, during and after every single trip.",
  },
];

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: PAGE_TITLE },
      { name: "description", content: PAGE_DESCRIPTION },
      { property: "og:title", content: PAGE_TITLE },
      { property: "og:description", content: PAGE_DESCRIPTION },
      { property: "og:url", content: "https://exploreletsgo.com/about" },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "Let's Go Tour & Travel" },
      { name: "twitter:card", content: "summary" },
      { name: "twitter:title", content: PAGE_TITLE },
      { name: "twitter:description", content: PAGE_DESCRIPTION },
    ],
    links: [{ rel: "canonical", href: "https://exploreletsgo.com/about" }],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <PageShell>
      <PageHeader
        eyebrow="Who we are"
        title="Your trusted travel partner in North-Central Bengal"
        lede="Since 2009 we have planned journeys across India and abroad — with the Ministry of Tourism's recognition behind every itinerary."
      />

      <section className="mx-auto grid max-w-6xl items-start gap-10 px-4 py-16 md:grid-cols-2">
        <div className="reveal">
          <h2 className="font-display text-3xl">The Let&rsquo;s Go story</h2>
          <p className="mt-4 text-muted-foreground">
            From our home in Berhampore, we have grown into the pioneer and
            largest international as well as domestic tour operator in
            North-Central Bengal. Every package — whether a weekend in
            Murshidabad or a fortnight in Thailand — is planned by people who
            have walked the route themselves.
          </p>
          <p className="mt-4 text-muted-foreground">
            We are proudly recognised by the Ministry of Tourism, Government of
            India, and we serve travellers across Berhampore, Murshidabad,
            Lalbag, Malda and Nadia with the same promise: honest prices,
            comfortable travel and a human on the other end of the phone.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button asChild>
              <Link to="/tours">Explore our tours</Link>
            </Button>
            <Button asChild variant="outline">
              <Link to="/book">Plan a trip</Link>
            </Button>
          </div>
          <ul className="mt-8 flex flex-wrap gap-2">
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

        <figure className="reveal">
          <img
            src={certificate}
            alt="Certificate of Approval & Recognition — Ministry of Tourism, Government of India"
            className="w-full rounded-xl border border-primary/10 shadow-sm"
            loading="lazy"
            decoding="async"
          />
          <figcaption className="mt-3 text-center text-xs text-muted-foreground">
            Certificate of Approval &amp; Recognition — Ministry of Tourism,
            Government of India
          </figcaption>
        </figure>
      </section>

      <section className="border-t border-primary/10 bg-primary/[0.03]">
        <div className="mx-auto grid max-w-6xl gap-6 px-4 py-16 sm:grid-cols-2 lg:grid-cols-4">
          {VALUES.map((value) => (
            <div
              key={value.title}
              className="reveal rounded-xl border border-primary/10 bg-background p-6 transition-transform duration-300 hover:-translate-y-1"
            >
              <value.icon className="h-6 w-6 text-primary" aria-hidden />
              <h3 className="mt-4 font-display text-lg">{value.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{value.body}</p>
            </div>
          ))}
        </div>
      </section>
    </PageShell>
  );
}
