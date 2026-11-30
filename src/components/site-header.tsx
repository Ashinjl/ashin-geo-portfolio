"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { Menu, X } from "lucide-react";
import { nav, site } from "@/lib/site";
import { ThemeToggle } from "@/components/theme-toggle";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

/**
 * Scroll-spy: the active item is the last `[data-nav]` section whose top has passed 40% of the viewport.
 * Position based rather than intersection based, so tall, short or pinned sections never confuse it.
 */
function useActiveSection(enabled: boolean) {
  const [active, setActive] = useState("home");
  useEffect(() => {
    if (!enabled) return;
    let frame = 0;
    const compute = () => {
      frame = 0;
      const line = window.innerHeight * 0.4;
      let current = "home";
      document.querySelectorAll<HTMLElement>("[data-nav]").forEach((el) => {
        if (el.getBoundingClientRect().top <= line) current = el.dataset.nav ?? current;
      });
      // Bottom of the page always belongs to the last section.
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) current = "contact";
      setActive(current);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(compute);
    };
    compute();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [enabled]);
  return active;
}

const [firstName, ...lastName] = site.name.split(" ");

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const section = useActiveSection(pathname === "/");

  const activeId = pathname.startsWith("/writing") ? "writing" : pathname === "/" ? section : "";

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3">
      <div className="glass mx-auto mt-3 flex max-w-6xl items-center justify-between gap-2 rounded-full px-3 py-2 sm:gap-3 sm:px-4">
        <Link href="/" className="whitespace-nowrap font-display text-base font-extrabold tracking-tight sm:text-lg" onClick={() => setOpen(false)}>
          {firstName}
          {/* The surname is dropped on very narrow phones so the header buttons fit. */}
          <span className="max-[359px]:hidden"> {lastName.join(" ")}</span>
          <span className="text-lamp">.</span>
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
          {nav.map((item) => (
            <Link
              key={item.id}
              href={item.href}
              aria-current={activeId === item.id ? "page" : undefined}
              className={cn(
                "rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors",
                activeId === item.id ? "bg-accent-soft text-foreground" : "text-muted hover:bg-surface-2 hover:text-foreground",
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-1.5 sm:gap-2">
          <ThemeToggle />
          <Button asChild variant="accent" className="h-9 px-3 text-sm sm:px-5">
            <Link href="/#contact" onClick={() => setOpen(false)}>
              {site.action}
            </Link>
          </Button>
          <button
            type="button"
            className="grid size-9 place-items-center rounded-full border border-line bg-paper lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="size-4" /> : <Menu className="size-4" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-nav"
            aria-label="Mobile"
            className="glass mx-1 mt-2 origin-top rounded-3xl p-2 lg:hidden"
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
          >
            {nav.map((item) => (
              <Link
                key={item.id}
                href={item.href}
                onClick={() => setOpen(false)}
                aria-current={activeId === item.id ? "page" : undefined}
                className={cn(
                  "block rounded-2xl px-4 py-3 font-display text-xl",
                  activeId === item.id ? "bg-accent-soft" : "hover:bg-surface-2",
                )}
              >
                {item.label}
              </Link>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
