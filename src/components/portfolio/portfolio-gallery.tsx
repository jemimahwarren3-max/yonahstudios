"use client";

import { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { PieceCard } from "./piece-card";
import {
  portfolio,
  portfolioCategories,
  type PortfolioCategory,
} from "@/lib/data/portfolio";

type Filter = "All" | PortfolioCategory;

/** Full portfolio: category filter plus a three-column masonry of every piece. */
export function PortfolioGallery() {
  const [active, setActive] = useState<Filter>("All");
  const reduce = useReducedMotion();
  const filters: Filter[] = [
    "All",
    ...portfolioCategories.filter((c) => portfolio.some((p) => p.category === c)),
  ];
  const visible =
    active === "All" ? portfolio : portfolio.filter((p) => p.category === active);

  return (
    <div>
      <div
        role="tablist"
        aria-label="Filter work by category"
        className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-2 sm:mx-0 sm:flex-wrap sm:px-0"
      >
        {filters.map((f) => {
          const count =
            f === "All" ? portfolio.length : portfolio.filter((p) => p.category === f).length;
          const on = active === f;
          return (
            <button
              key={f}
              role="tab"
              aria-selected={on}
              onClick={() => setActive(f)}
              className={`shrink-0 rounded-full border px-4 py-2 font-mono text-[11px] uppercase tracking-[0.08em] transition-colors duration-200 ${
                on
                  ? "border-foreground bg-foreground text-background"
                  : "border-border text-muted-foreground hover:border-foreground hover:text-foreground"
              }`}
            >
              {f}
              <span className="ml-1.5 opacity-50">{count}</span>
            </button>
          );
        })}
      </div>

      <div className="mt-10 columns-1 gap-6 sm:columns-2 lg:columns-3 lg:gap-8">
        <AnimatePresence mode="popLayout">
          {visible.map((piece, i) => (
            <motion.div
              key={piece.slug}
              layout={!reduce}
              initial={reduce ? false : { opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? undefined : { opacity: 0 }}
              transition={{ duration: 0.6, delay: Math.min(i, 8) * 0.04, ease: [0.16, 1, 0.3, 1] }}
              className="mb-10 break-inside-avoid lg:mb-12"
            >
              <PieceCard piece={piece} priority={i < 3} />
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
