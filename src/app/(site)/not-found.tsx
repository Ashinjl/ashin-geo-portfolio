import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-dvh max-w-3xl flex-col justify-center px-5 pb-20 pt-32 sm:px-8">
      <p className="font-script text-3xl text-muted">Lost?</p>
      <h1 className="mt-1 font-display text-4xl font-extrabold leading-[1.08] text-balance sm:text-6xl">
        This page doesn&apos;t exist.
      </h1>
      <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted text-pretty">
        The address may be mistyped, or the page may have moved.
      </p>
      <div className="mt-10">
        <Button asChild variant="outline">
          <Link href="/">
            <ArrowLeft /> Back home
          </Link>
        </Button>
      </div>
    </section>
  );
}
