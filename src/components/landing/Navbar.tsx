import { useState } from "react";
import { Link, useLocation } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import logo from "@/assets/lets-go-logo.jpg";

const NAV_LINKS = [
  { to: "/tours", label: "Tours" },
  { to: "/destinations", label: "Destinations" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
] as const;

export function Navbar() {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const onHome = location.pathname === "/";
  const quizHref = onHome ? "#quiz" : "/#quiz";

  return (
    <header className="sticky top-0 z-40 border-b border-primary/10 bg-background/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
        <Link to="/" aria-label="Let's Go — home" onClick={() => setOpen(false)}>
          <img src={logo} alt="Let's Go Tour & Travel" className="h-11 w-auto" />
        </Link>

        <nav
          className="hidden items-center gap-6 md:flex"
          aria-label="Primary navigation"
        >
          {NAV_LINKS.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className="text-sm font-medium text-foreground/80 transition-colors hover:text-primary"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Button asChild size="sm" className="hidden sm:inline-flex">
            <a href={quizHref}>Take the Quiz</a>
          </Button>
          <Button asChild size="sm" variant="outline" className="md:hidden">
            <Link to="/book" onClick={() => setOpen(false)}>
              Book a tour
            </Link>
          </Button>
          <button
            type="button"
            className="rounded-md p-2 md:hidden"
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open ? (
        <nav
          className="border-t border-primary/10 bg-background px-4 py-4 md:hidden"
          aria-label="Mobile navigation"
        >
          <div className="flex flex-col gap-4">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className="text-sm font-medium"
                onClick={() => setOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <a
              href={quizHref}
              className="text-sm font-medium"
              onClick={() => setOpen(false)}
            >
              Travel quiz
            </a>
            <Button asChild size="sm">
              <Link to="/book" onClick={() => setOpen(false)}>
                Book a tour
              </Link>
            </Button>
          </div>
        </nav>
      ) : null}
    </header>
  );
}
