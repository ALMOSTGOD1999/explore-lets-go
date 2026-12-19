import { Button } from "@/components/ui/button";
import heroPhoto from "@/assets/lets-go-official-hero.jpg";

export function CtaBand() {
  return (
    <section className="relative overflow-hidden">
      <img
        src={heroPhoto}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="cta-scrim absolute inset-0" aria-hidden="true" />
      <div className="reveal relative mx-auto max-w-3xl px-4 py-16 text-center md:py-24">
        <h2 className="font-display text-3xl font-semibold text-white sm:text-4xl">
          Your next journey starts here
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-white/85">
          Tell us where you dream of going &mdash; or take our quiz and share a
          favourite travel memory with us.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button asChild size="lg">
            <a href="#quiz">Take the Quiz</a>
          </Button>
          <Button
            asChild
            size="lg"
            variant="outline"
            className="border-white/60 bg-white/10 text-white hover:border-white hover:bg-white/20 hover:text-white"
          >
            <a
              href="https://www.facebook.com/letsgotourandtravel1/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Message us on Facebook
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}
