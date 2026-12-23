import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { pieceImage, pieceSize, type PortfolioPiece } from "@/lib/data/portfolio";

/** One portfolio piece: the image, then its title and category. Links to its page. */
export function PieceCard({
  piece,
  sizes = "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw",
  priority,
  className,
  showMeta = true,
}: {
  piece: PortfolioPiece;
  sizes?: string;
  priority?: boolean;
  className?: string;
  showMeta?: boolean;
}) {
  const { width, height } = pieceSize(piece);
  return (
    <Link href={`/work/${piece.slug}`} className={cn("group block", className)}>
      <div className="relative overflow-hidden bg-muted">
        <Image
          src={pieceImage(piece)}
          alt={`${piece.title}, ${piece.category.toLowerCase()} design by Yonah Studios`}
          width={width}
          height={height}
          sizes={sizes}
          priority={priority}
          className="h-auto w-full transition-transform duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.035]"
        />
      </div>
      {showMeta && (
        <div className="mt-4 flex items-baseline justify-between gap-4 border-t border-border pt-3">
          <h3 className="font-heading text-[1.4rem] leading-tight text-foreground transition-colors duration-200 group-hover:text-accent">
            {piece.title}
          </h3>
          <span className="label shrink-0 text-muted-foreground">
            {piece.category}
          </span>
        </div>
      )}
    </Link>
  );
}

/** A plain image of a piece, no link or caption (for collages and backdrops). */
export function PieceImage({
  piece,
  sizes = "33vw",
  priority,
  className,
}: {
  piece: PortfolioPiece;
  sizes?: string;
  priority?: boolean;
  className?: string;
}) {
  const { width, height } = pieceSize(piece);
  return (
    <Image
      src={pieceImage(piece)}
      alt={`${piece.title} by Yonah Studios`}
      width={width}
      height={height}
      sizes={sizes}
      priority={priority}
      className={cn("h-auto w-full", className)}
    />
  );
}
