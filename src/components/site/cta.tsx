import Link from "next/link";
import { type ReactNode } from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "outline" | "light";

const styles: Record<Variant, string> = {
  primary:
    "bg-foreground text-background hover:bg-accent hover:text-accent-foreground",
  outline:
    "border border-border text-foreground hover:border-foreground hover:bg-foreground hover:text-background",
  light:
    "border border-background/30 text-background hover:bg-accent hover:text-accent-foreground hover:border-accent",
};

export function ButtonLink({
  href,
  children,
  variant = "primary",
  external,
  className,
}: {
  href: string;
  children: ReactNode;
  variant?: Variant;
  external?: boolean;
  className?: string;
}) {
  const classes = cn(
    "group inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-medium uppercase tracking-[0.04em] transition-all duration-300",
    styles[variant],
    className,
  );
  const arrow = (
    <span className="transition-transform duration-300 group-hover:translate-x-0.5">
      →
    </span>
  );

  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
        {children}
        {arrow}
      </a>
    );
  }
  return (
    <Link href={href} className={classes}>
      {children}
      {arrow}
    </Link>
  );
}
