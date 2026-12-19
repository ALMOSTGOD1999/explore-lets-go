import { useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import logo from "@/assets/lets-go-logo.jpg";
import certificate from "@/assets/lets-go-recognition-certificate.png";

const TRUST_CHIPS = [
  "Ministry of Tourism approved",
  "Serving since 2009",
  "Domestic & international packages",
  "24/7 trip assistance",
] as const;

export function Hero() {
  const videoRef = useRef<HTMLVideoElement>(null);

  // Reduced motion: never autoplay — pause, drop the autoplay attribute and let
  // the poster image (always rendered underneath) show. styles.css also hides
  // .hero-video entirely under prefers-reduced-motion.
  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => {
      const video = videoRef.current;
      if (!video) return;
      if (query.matches) {
        video.pause();
        video.removeAttribute("autoplay");
        video.currentTime = 0;
      } else {
        video.setAttribute("autoplay", "");
        void video.play().catch(() => {});
      }
    };
    sync();
    query.addEventListener("change", sync);
    return () => query.removeEventListener("change", sync);
  }, []);

  return (
    <section id="top" className="grain relative overflow-hidden">
      <div className="absolute inset-0" aria-hidden="true">
        <img src="/hero-poster.jpg" alt="" className="h-full w-full object-cover" />
        <video
          ref={videoRef}
          className="hero-video absolute inset-0 h-full w-full object-cover"
          src="/hero-loop.mp4"
          poster="/hero-poster.jpg"
          autoPlay
          muted
          loop
          playsInline
          tabIndex={-1}
        />
        <div className="hero-scrim absolute inset-0" />
      </div>

      <div className="relative mx-auto grid max-w-6xl gap-10 px-4 py-16 md:grid-cols-[1.15fr_1fr] md:items-center md:py-24">
        <div className="reveal">
          <img
            src={logo}
            alt="Let's Go Tour & Travel"
            className="mb-6 h-16 w-auto rounded-lg bg-white/95 p-1.5 shadow-lg"
          />
          <h1 className="font-display text-3xl font-semibold leading-[1.15] text-white drop-shadow-sm sm:text-4xl lg:text-[2.75rem]">
            We are the pioneer and largest International as well as Domestic Tour Operator in North-Central Bengal since 2009
          </h1>
          <div className="mt-6 flex flex-wrap gap-2">
            {TRUST_CHIPS.map((chip) => (
              <span
                key={chip}
                className="rounded-full border border-white/30 bg-white/15 px-3.5 py-1.5 text-xs font-medium text-white backdrop-blur-sm"
              >
                {chip}
              </span>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild size="lg">
              <a href="#quiz">Take the Quiz</a>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-white/60 bg-white/10 text-white hover:border-white hover:bg-white/20 hover:text-white"
            >
              <a href="#destinations">Explore Destinations</a>
            </Button>
          </div>
        </div>

        <div className="reveal">
          <Dialog>
            <DialogTrigger asChild>
              <button
                type="button"
                className="group block w-full cursor-zoom-in overflow-hidden rounded-2xl border border-white/40 bg-white p-2 shadow-2xl transition duration-300 hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-400"
              >
                <img
                  src={certificate}
                  alt="Certificate of Approval and Recognition from the Ministry of Tourism, Government of India"
                  className="w-full rounded-xl"
                />
                <span className="block py-2 text-center text-xs font-medium text-foreground/70">
                  Tap to enlarge
                </span>
              </button>
            </DialogTrigger>
            <DialogContent className="max-w-4xl">
              <DialogTitle className="sr-only">
                Certificate of Approval and Recognition
              </DialogTitle>
              <DialogDescription className="sr-only">
                Ministry of Tourism, Government of India recognition certificate
              </DialogDescription>
              <img
                src={certificate}
                alt="Certificate of Approval and Recognition from the Ministry of Tourism, Government of India"
                className="w-full rounded-xl"
              />
            </DialogContent>
          </Dialog>
        </div>
      </div>
    </section>
  );
}
