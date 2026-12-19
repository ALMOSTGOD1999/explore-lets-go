import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/landing/Navbar";
import { Hero } from "@/components/landing/Hero";
import { About } from "@/components/landing/About";
import { Destinations } from "@/components/landing/Destinations";
import { Quiz } from "@/components/landing/Quiz";
import { CtaBand } from "@/components/landing/CtaBand";
import { Footer } from "@/components/landing/Footer";
import { useReveal } from "@/components/landing/use-reveal";

const PAGE_TITLE =
  "Best Tour Operator in Berhampore | Premium Travel Agency in Murshidabad | Let's Go";
const PAGE_DESCRIPTION =
  "Let's Go Tour & Travel — the pioneer and largest international as well as domestic tour operator in North-Central Bengal since 2009. Ministry of Tourism recognised. Tours from Berhampore, Murshidabad, Malda and Nadia.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: PAGE_TITLE },
      { name: "description", content: PAGE_DESCRIPTION },
      { property: "og:title", content: PAGE_TITLE },
      { property: "og:description", content: PAGE_DESCRIPTION },
      { property: "og:url", content: "https://exploreletsgo.com/" },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "Let's Go Tour & Travel" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: PAGE_TITLE },
      { name: "twitter:description", content: PAGE_DESCRIPTION },
    ],
    links: [{ rel: "canonical", href: "https://exploreletsgo.com/" }],
  }),
  component: HomePage,
});

function HomePage() {
  useReveal();
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Destinations />
        <Quiz />
        <CtaBand />
      </main>
      <Footer />
    </>
  );
}

