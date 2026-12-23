import { type ReactNode } from "react";
import { Container } from "./container";
import { Reveal } from "@/components/motion/reveal";

export function PageHeader({
  eyebrow,
  title,
  intro,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  intro?: string;
  children?: ReactNode;
}) {
  return (
    <section className="pt-32 pb-8 sm:pt-40">
      <Container size="wide">
        <Reveal>
          <div className="border-b border-border pb-5">
            <span className="label text-muted-foreground">{eyebrow}</span>
          </div>
          <div className="grid gap-8 pt-10 lg:grid-cols-12 lg:gap-10">
            <h1 className="font-heading text-[clamp(2.9rem,6.6vw,6.75rem)] leading-[0.98] tracking-[-0.035em] text-foreground lg:col-span-9">
              {title}
            </h1>
            {intro && (
              <p className="max-w-md self-end text-[1.0625rem] leading-relaxed text-muted-foreground lg:col-span-3">
                {intro}
              </p>
            )}
          </div>
          {children}
        </Reveal>
      </Container>
    </section>
  );
}
