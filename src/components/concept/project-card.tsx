import Link from "next/link";
import Image from "next/image";
import { ProjectVisual } from "./project-visual";
import type { Project } from "@/lib/data/projects";

// Blob shapes vary per card — never two adjacent items share one
const BLOBS = ["blob-b", "blob-d", "blob-f", "blob-a", "blob-c", "blob-e"] as const;

export function ProjectCard({
  project,
  index = 0,
}: {
  project: Project;
  index?: number;
}) {
  const blob = BLOBS[index % BLOBS.length];
  const rotation = [-2, 1.5, -1, 2, -1.5, 1][index % 6];

  return (
    <Link
      href={`/work/${project.slug}`}
      className="group flex flex-col"
      aria-label={`${project.name}, a ${project.sector} concept project`}
    >
      {/* Blob-shaped image container */}
      <div
        className={`relative overflow-hidden transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-1.5 ${blob}`}
        style={{
          aspectRatio: "4/5",
          transform: `rotate(${rotation}deg)`,
        }}
      >
        {project.image ? (
          <Image
            src={project.image}
            alt={`${project.name} — ${project.sector}`}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover transition-transform duration-700 group-hover:scale-105"
            style={{
              transform: `scale(1.25) rotate(${-rotation}deg)`,
            }}
          />
        ) : (
          <div
            className="h-full w-full"
            style={{ transform: `scale(1.15) rotate(${-rotation}deg)` }}
          >
            <ProjectVisual project={project} />
          </div>
        )}
      </div>

      <div className="mt-5 flex items-start justify-between gap-4 px-1">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="font-heading text-xl text-foreground">{project.name}</h3>
            <span className="bg-muted px-2.5 py-0.5 text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
              Studio Concept
            </span>
          </div>
          <p className="mt-1 text-sm text-muted-foreground">{project.sector}</p>
        </div>
        <span className="mt-1 shrink-0 text-muted-foreground transition-all duration-300 group-hover:translate-x-1">
          →
        </span>
      </div>
    </Link>
  );
}
