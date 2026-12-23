import { type ReactNode } from "react";

/** Plain page opening: a large title with a short line beside it. */
export function PageHeader({
  title,
  intro,
  children,
}: {
  eyebrow?: string;
  title: ReactNode;
  intro?: string;
  children?: ReactNode;
}) {
  return (
    <section className="px-3 pb-10 pt-28 sm:px-5 sm:pb-14 sm:pt-36">
      <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
        <h1 className="max-w-[18ch] text-[clamp(2.4rem,6.2vw,6rem)] font-semibold leading-[0.97] tracking-[-0.045em] text-foreground lg:col-span-8">
          {title}
        </h1>
        {intro && (
          <p className="max-w-md self-end text-[1.0625rem] leading-relaxed text-muted-foreground lg:col-span-4">
            {intro}
          </p>
        )}
      </div>
      {children}
    </section>
  );
}
