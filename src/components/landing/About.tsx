const SERVICE_AREAS = ["Berhampore", "Murshidabad", "Lalbag", "Malda", "Nadia"] as const;

export function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl scroll-mt-24 px-4 py-16 md:py-24">
      <div className="grid gap-10 md:grid-cols-2 md:gap-14">
        <div className="reveal">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
            Who we are
          </p>
          <h2 className="font-display mt-3 text-3xl font-semibold leading-tight sm:text-4xl">
            Your trusted travel partner in North-Central Bengal
          </h2>
          <p className="mt-4 text-foreground/75">
            Let&rsquo;s Go Tour &amp; Travel has been crafting journeys since 2009 —
            recognised by the Ministry of Tourism, Government of India, and trusted
            by travellers across the region.
          </p>
        </div>

        <div className="reveal space-y-4 text-foreground/75">
          <p>
            From weekend getaways in Bengal to dream holidays across India and
            abroad, we handle every detail — planning, bookings, stays and on-trip
            support — so you can travel with complete peace of mind.
          </p>
          <p>
            Our team specialises in both domestic and international packages, with
            24/7 assistance whenever you need us.
          </p>
          <div>
            <h3 className="text-sm font-semibold text-foreground">Proudly serving</h3>
            <div className="mt-3 flex flex-wrap gap-2">
              {SERVICE_AREAS.map((area) => (
                <span
                  key={area}
                  className="rounded-full border border-primary/20 bg-primary/5 px-3.5 py-1.5 text-sm font-medium text-primary"
                >
                  {area}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
