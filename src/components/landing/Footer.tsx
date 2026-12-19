import { Link } from "@tanstack/react-router";
import logo from "@/assets/lets-go-logo.jpg";
import { FB_URL, SITE_URL, SERVICE_AREAS } from "@/lib/site-data";

const PHOTO_CREDITS = [
  {
    name: "Syed Sajidul Islam",
    file: "File:Darjeeling_Himalayan_Railway,toy_train_(1).jpg",
  },
  {
    name: "Yoghya / UnpetitproleX",
    file: "File:Gurudongmar_Lake_Sikkim,_India_(edit).jpg",
  },
  {
    name: "Suhail Skindar Sofi",
    file: "File:Dal_Lake_Hazratbal_Srinagar.jpg",
  },
];

const commonsUrl = (file: string) =>
  `https://commons.wikimedia.org/wiki/${encodeURIComponent(file)}`;

export function Footer() {
  return (
    <footer id="contact" className="scroll-mt-24 bg-primary text-primary-foreground">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 md:grid-cols-3">
        <div>
          <img
            src={logo}
            alt="Let's Go Tour & Travel"
            className="h-14 w-auto rounded bg-white p-1"
          />
          <p className="mt-4 max-w-sm text-sm text-primary-foreground/80">
            The pioneer and largest international as well as domestic tour
            operator in North-Central Bengal since 2009 — Ministry of Tourism
            recognised.
          </p>
        </div>

        <nav aria-label="Explore">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-primary-foreground/60">
            Explore
          </h2>
          <ul className="mt-4 space-y-2 text-sm">
            <li>
              <Link to="/tours" className="hover:underline">
                Tours
              </Link>
            </li>
            <li>
              <Link to="/destinations" className="hover:underline">
                Destinations
              </Link>
            </li>
            <li>
              <Link to="/about" className="hover:underline">
                About
              </Link>
            </li>
            <li>
              <Link to="/contact" className="hover:underline">
                Contact
              </Link>
            </li>
            <li>
              <Link to="/book" className="hover:underline">
                Book a tour
              </Link>
            </li>
            <li>
              <a href="/#quiz" className="hover:underline">
                Travel quiz
              </a>
            </li>
            <li>
              <a
                href={FB_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:underline"
              >
                Facebook
              </a>
            </li>
            <li>
              <a
                href={SITE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:underline"
              >
                exploreletsgo.com
              </a>
            </li>
          </ul>
        </nav>

        <div>
          <h2 className="text-sm font-semibold uppercase tracking-wider text-primary-foreground/60">
            Service area
          </h2>
          <ul className="mt-4 flex flex-wrap gap-2">
            {SERVICE_AREAS.map((area) => (
              <li
                key={area}
                className="rounded-full border border-white/25 bg-white/10 px-3 py-1 text-xs"
              >
                {area}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-white/15">
        <div className="mx-auto max-w-6xl px-4 py-5 text-xs text-primary-foreground/70">
          <p>© {new Date().getFullYear()} Let's Go Tour & Travel. All rights reserved.</p>
          <p className="mt-2">
            Destination photos:{" "}
            {PHOTO_CREDITS.map((credit, i) => (
              <span key={credit.file}>
                {i > 0 ? ", " : ""}
                <a
                  href={commonsUrl(credit.file)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline"
                >
                  {credit.name}
                </a>
              </span>
            ))}{" "}
            via{" "}
            <a
              href="https://creativecommons.org/licenses/by-sa/4.0/"
              target="_blank"
              rel="noopener noreferrer"
              className="underline"
            >
              CC BY-SA 4.0
            </a>{" "}
            on{" "}
            <a
              href="https://commons.wikimedia.org/"
              target="_blank"
              rel="noopener noreferrer"
              className="underline"
            >
              Wikimedia Commons
            </a>
            .
          </p>
        </div>
      </div>
    </footer>
  );
}
