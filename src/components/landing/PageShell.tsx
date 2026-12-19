import type { ReactNode } from "react";
import { Navbar } from "@/components/landing/Navbar";
import { Footer } from "@/components/landing/Footer";
import { useReveal } from "@/components/landing/use-reveal";

export function PageShell({ children }: { children: ReactNode }) {
  useReveal();
  return (
    <>
      <Navbar />
      <main>{children}</main>
      <Footer />
    </>
  );
}

export function PageHeader({
  eyebrow,
  title,
  lede,
}: {
  eyebrow: string;
  title: string;
  lede?: string;
}) {
  return (
    <section className="border-b border-primary/10 bg-primary/[0.04] py-14">
      <div className="mx-auto max-w-6xl px-4">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
          {eyebrow}
        </p>
        <h1 className="mt-3 font-display text-4xl sm:text-5xl">{title}</h1>
        {lede ? (
          <p className="mt-4 max-w-2xl text-muted-foreground">{lede}</p>
        ) : null}
      </div>
    </section>
  );
}
