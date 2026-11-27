import Link from "next/link";
import { Dove } from "@/components/brand/dove";
import { Container } from "./container";
import { nav, site, whatsappLink, mailtoLink } from "@/lib/site";

const year = new Date().getFullYear();

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-background">
      <Container className="py-14 sm:py-20">
        {/* Top row */}
        <div className="grid gap-10 sm:grid-cols-[1fr_auto_auto] sm:items-start sm:gap-16">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2.5">
              <Dove className="h-7 w-7 text-foreground" />
              <span className="font-heading text-lg font-bold tracking-tight text-foreground">
                Yonah Studios
              </span>
            </div>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted-foreground">
              {site.description}
            </p>
          </div>

          {/* Nav */}
          <nav className="flex flex-wrap gap-x-6 gap-y-2">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="relative text-sm text-muted-foreground transition-colors after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:scale-x-0 after:bg-foreground/40 after:transition-transform after:duration-300 hover:text-foreground hover:after:scale-x-100"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Contact */}
          <div className="flex flex-col gap-2.5 text-sm">
            <Link
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground transition-colors hover:text-foreground"
            >
              WhatsApp
            </Link>
            <Link
              href={mailtoLink}
              className="text-muted-foreground transition-colors hover:text-foreground"
            >
              Email
            </Link>
            <Link
              href="/contact"
              className="text-muted-foreground transition-colors hover:text-foreground"
            >
              Contact form
            </Link>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-6">
          <p className="text-xs text-muted-foreground">
            © {year} Yonah Studios
            <span className="mx-2" style={{ color: "oklch(0.86 0.22 134)" }}>
              ·
            </span>
            {site.locations}
          </p>
          <p className="text-xs text-muted-foreground/40">
            Design by Yonah Studios
          </p>
        </div>
      </Container>
    </footer>
  );
}
