import Image from "next/image";
import Link from "next/link";
import { portfolio, pieceImage, type PortfolioPiece } from "@/lib/data/portfolio";

/**
 * The work, edge to edge. Every group of eight opens with two large pieces
 * and follows with six smaller ones, so the wall has rhythm without any
 * decoration of its own, and phones never get a lone piece in a row.
 */
const isLarge = (i: number) => i % 8 < 2;

export function WorkGrid({
  pieces = portfolio,
  priorityCount = 2,
}: {
  pieces?: PortfolioPiece[];
  priorityCount?: number;
}) {
  return (
    <div className="grid grid-cols-2 gap-x-3 gap-y-8 sm:grid-cols-6 sm:gap-x-6 sm:gap-y-12">
      {pieces.map((piece, i) => {
        const large = isLarge(i);
        return (
          <Link
            key={piece.slug}
            href={`/work/${piece.slug}`}
            className={`group block ${large ? "col-span-2 sm:col-span-3" : "col-span-1 sm:col-span-2"}`}
          >
            <div className="relative aspect-[3/4] overflow-hidden rounded-[22px] bg-muted">
              <Image
                src={pieceImage(piece)}
                alt={`${piece.title}, ${piece.category.toLowerCase()} by Yonah Studios`}
                fill
                priority={i < priorityCount}
                sizes={large ? "(max-width: 640px) 100vw, 50vw" : "(max-width: 640px) 50vw, 33vw"}
                className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
              />
            </div>
            <div className="mt-3 px-1 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-0.5 text-[15px] leading-snug">
              <span className="font-medium text-foreground underline-offset-4 group-hover:underline">
                {piece.title}
              </span>
              <span className="text-muted-foreground">{piece.category}</span>
            </div>
          </Link>
        );
      })}
    </div>
  );
}
