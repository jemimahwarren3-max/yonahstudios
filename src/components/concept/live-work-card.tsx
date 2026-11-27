import Image from "next/image";
import type { LiveProject } from "@/lib/data/work";

// Clip shapes vary per card — the cut reveals a tinted accent panel
const CLIPS = ["clip-a", "clip-b", "clip-c"] as const;
const PANELS = [
  "oklch(0.86 0.22 134 / 0.14)",   // lime
  "oklch(0.72 0.18 220 / 0.14)",   // blue
  "oklch(0.78 0.16 32 / 0.14)",    // amber
];

export function LiveWorkCard({
  project,
  index = 0,
}: {
  project: LiveProject;
  index?: number;
}) {
  const clip = CLIPS[index % CLIPS.length];
  const panelColor = PANELS[index % PANELS.length];

  return (
    <a
      href={project.url}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex flex-col"
      aria-label={`Visit ${project.name}'s live site`}
    >
      {/* Image with diagonal clip + accent reveal panel */}
      <div className="relative transition-transform duration-500 group-hover:-translate-y-1.5">
        {/* Accent panel behind the clip-cut */}
        <div
          aria-hidden
          className={`absolute inset-0 ${clip}`}
          style={{ background: panelColor }}
        />
        <div
          className={`relative aspect-[4/3] overflow-hidden ${clip}`}
          style={{ transform: `rotate(${index % 2 === 0 ? "-1" : "1"}deg)` }}
        >
          <Image
            src={project.image}
            alt={`${project.name} website, ${project.sector}`}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
            style={{ transform: "scale(1.22) rotate(1deg)" }}
          />
        </div>
      </div>

      <div className="mt-5 flex items-start justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h3 className="font-heading text-xl text-foreground">{project.name}</h3>
            <span
              className="px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.12em]"
              style={{
                background: "oklch(0.86 0.22 134 / 0.12)",
                color: "oklch(0.86 0.22 134)",
              }}
            >
              Live
            </span>
          </div>
          <p className="mt-1 text-sm text-muted-foreground">{project.sector}</p>
        </div>
        <span
          className="mt-1 shrink-0 text-muted-foreground transition-all duration-300 group-hover:translate-x-0.5"
          style={{ color: "inherit" }}
        >
          ↗
        </span>
      </div>
    </a>
  );
}
