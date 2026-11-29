import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, PenLine } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/reveal";

export const metadata: Metadata = {
  title: "Writing",
  description: "Practical articles by Ashin Geo on building better websites and online shops.",
  alternates: { canonical: "/writing" },
};

export default function WritingPage() {
  return (
    <section className="mx-auto flex min-h-dvh max-w-3xl flex-col justify-center px-5 pb-20 pt-32 sm:px-8">
      <Reveal>
        <div className="grid size-14 place-items-center rounded-2xl bg-accent-soft text-foreground">
          <PenLine className="size-7" aria-hidden />
        </div>
        <p className="font-script mt-8 text-3xl text-muted">Coming soon.</p>
        <h1 className="mt-1 font-display text-5xl font-extrabold leading-[1.02] text-balance sm:text-7xl">
          Articles are on the way.
        </h1>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted text-pretty">
          This is where I&apos;ll share practical advice on websites and online shops. Nothing is published yet, but
          you&apos;re welcome to ask me a question directly.
        </p>
      </Reveal>
      <Reveal delay={0.15} className="mt-10 flex flex-wrap gap-3">
        <Button asChild variant="outline">
          <Link href="/">
            <ArrowLeft /> Back home
          </Link>
        </Button>
        <Button asChild variant="accent">
          <Link href="/#contact">Say hello</Link>
        </Button>
      </Reveal>
    </section>
  );
}
