import Image from "next/image";
import Link from "next/link";
import { portfolio, pieceImage, type PortfolioPiece } from "@/lib/data/portfolio";

/**
 * The work, edge to edge. Rows alternate between two large pieces and three
 * smaller ones, so the wall has rhythm without any decoration of its own.
 */
const rowPattern = [2, 3, 3];

function rows(pieces: PortfolioPiece[]) {
  const out: PortfolioPiece[][] = [];
  let i = 0;
  let r = 0;
  while (i < pieces.length) {
    const size = rowPattern[r % rowPattern.length];
    out.push(pieces.slice(i, i + size));
    i += size;
    r += 1;
  }
  return out;
}

export function WorkGrid({
  pieces = portfolio,
  priorityCount = 2,
}: {
  pieces?: PortfolioPiece[];
  priorityCount?: number;
}) {
  let n = 0;
  return (
    <div className="flex flex-col gap-10 sm:gap-14">
      {rows(pieces).map((row, ri) => (
        <div
          key={ri}
          className={
            row.length === 2
              ? "grid grid-cols-1 gap-x-2 gap-y-10 sm:grid-cols-2"
              : "grid grid-cols-2 gap-x-2 gap-y-10 sm:grid-cols-3"
          }
        >
          {row.map((piece) => {
            const index = n++;
            return (
              <Link key={piece.slug} href={`/work/${piece.slug}`} className="group block">
                <div className="relative aspect-[3/4] overflow-hidden bg-muted">
                  <Image
                    src={pieceImage(piece)}
                    alt={`${piece.title}, ${piece.category.toLowerCase()} by Yonah Studios`}
                    fill
                    priority={index < priorityCount}
                    sizes={
                      row.length === 2
                        ? "(max-width: 640px) 100vw, 50vw"
                        : "(max-width: 640px) 50vw, 33vw"
                    }
                    className="object-cover transition-opacity duration-300 group-hover:opacity-90"
                  />
                </div>
                <div className="mt-3 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-0.5 text-[15px] leading-snug">
                  <span className="font-medium text-foreground underline-offset-4 group-hover:underline">
                    {piece.title}
                  </span>
                  <span className="text-muted-foreground">{piece.category}</span>
                </div>
              </Link>
            );
          })}
        </div>
      ))}
    </div>
  );
}
