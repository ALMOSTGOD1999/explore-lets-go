type Destination = {
  name: string;
  blurb: string;
  image: string;
  alt: string;
  credit?: { name: string; file: string };
};

const DESTINATIONS: Destination[] = [
  {
    name: "Darjeeling",
    blurb: "Heritage toy trains, tea gardens and Himalayan sunrises.",
    image:
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/08/Darjeeling_Himalayan_Railway%2Ctoy_train_%281%29.jpg/960px-Darjeeling_Himalayan_Railway%2Ctoy_train_%281%29.jpg",
    alt: "Blue heritage steam locomotives of the Darjeeling Himalayan Railway",
    credit: {
      name: "Syed Sajidul Islam",
      file: "https://commons.wikimedia.org/wiki/File:Darjeeling_Himalayan_Railway,toy_train_(1).jpg",
    },
  },
  {
    name: "Sikkim",
    blurb: "Turquoise alpine lakes, monasteries and snow-capped peaks.",
    image:
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5f/Gurudongmar_Lake_Sikkim%2C_India_%28edit%29.jpg/960px-Gurudongmar_Lake_Sikkim%2C_India_%28edit%29.jpg",
    alt: "Gurudongmar Lake in Sikkim with turquoise water and snow-covered mountains",
    credit: {
      name: "Yoghya / UnpetitproleX",
      file: "https://commons.wikimedia.org/wiki/File:Gurudongmar_Lake_Sikkim,_India_(edit).jpg",
    },
  },
  {
    name: "Kerala",
    blurb: "Backwater cruises, houseboats and lush green hills.",
    image:
      "https://images.pexels.com/photos/17928231/pexels-photo-17928231/free-photo-of-passenger-ship-sailing-on-tropical-river.jpeg?auto=compress&cs=tinysrgb&w=800",
    alt: "Traditional houseboats along the green backwaters of Alleppey, Kerala",
  },
  {
    name: "Kashmir",
    blurb: "Shikara rides on Dal Lake and snow-dusted valleys.",
    image:
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e1/Dal_Lake_Hazratbal_Srinagar.jpg/960px-Dal_Lake_Hazratbal_Srinagar.jpg",
    alt: "Shikara boats on Dal Lake near the Char Chinar island in Srinagar, Kashmir",
    credit: {
      name: "Suhail Skindar Sofi",
      file: "https://commons.wikimedia.org/wiki/File:Dal_Lake_Hazratbal_Srinagar.jpg",
    },
  },
  {
    name: "Rajasthan",
    blurb: "Majestic forts, colourful palaces and desert sunsets.",
    image:
      "https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=800&q=80",
    alt: "The pink Hawa Mahal palace facade in Jaipur, Rajasthan",
  },
  {
    name: "Thailand",
    blurb: "Longtail boats, island beaches and vibrant street food.",
    image:
      "https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?auto=format&fit=crop&w=800&q=80",
    alt: "Longtail boats moored on a turquoise beach in Krabi, Thailand",
  },
];

export function Destinations() {
  return (
    <section id="destinations" className="scroll-mt-24 bg-primary/[0.04] py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4">
        <div className="reveal mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
            Where we&rsquo;ll take you
          </p>
          <h2 className="font-display mt-3 text-3xl font-semibold sm:text-4xl">
            Handpicked destinations
          </h2>
          <p className="mt-3 text-foreground/70">
            From the Himalayas to tropical shores — domestic favourites and
            international escapes, curated by travel experts.
          </p>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {DESTINATIONS.map((place) => (
            <div key={place.name} className="reveal">
              <article className="group h-full overflow-hidden rounded-2xl border border-border/70 bg-card shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl">
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={place.image}
                    alt={place.alt}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-5">
                  <h3 className="font-display text-xl font-semibold">{place.name}</h3>
                  <p className="mt-1.5 text-sm text-foreground/70">{place.blurb}</p>
                  <a
                    href="#quiz"
                    className="mt-3 inline-block text-sm font-semibold text-primary underline-offset-4 transition hover:underline"
                  >
                    Plan this trip &rarr;
                  </a>
                </div>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
