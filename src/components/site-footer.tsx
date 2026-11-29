import Link from "next/link";
import { ArrowUp } from "lucide-react";
import { hasRealEmail, nav, site } from "@/lib/site";
import { CookieSettings } from "@/components/cookie-settings";
import { LinkedinIcon } from "@/components/icons";

export function SiteFooter() {
  return (
    <footer className="border-t border-line">
      <div className="wrap flex flex-col gap-8 pb-28 pt-10 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <p className="font-display text-xl font-extrabold">
            {site.name}
            <span className="text-lamp">.</span>
          </p>
          <p className="mt-1 text-sm text-muted">
            © {new Date().getFullYear()} {site.name}. {site.role}.
          </p>
          <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted">
            <Link href="/privacy" className="transition-colors hover:text-foreground">
              Privacy policy
            </Link>
            <CookieSettings />
          </div>
        </div>
        <nav aria-label="Footer" className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted">
          {nav.map((item) => (
            <Link key={item.id} href={item.href} className="transition-colors hover:text-foreground">
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="flex flex-wrap items-center gap-5">
          {hasRealEmail && (
            <a href={`mailto:${site.email}`} className="text-sm text-muted transition-colors hover:text-foreground">
              {site.email}
            </a>
          )}
          <a
            href={site.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Ashin on LinkedIn (opens in a new tab)"
            className="text-muted transition-colors hover:text-foreground"
          >
            <LinkedinIcon className="size-5" />
          </a>
          <Link href="/#home" className="flex items-center gap-1.5 whitespace-nowrap text-sm text-muted transition-colors hover:text-foreground">
            Back to top <ArrowUp className="size-4" aria-hidden />
          </Link>
        </div>
      </div>
    </footer>
  );
}
