import Link from "next/link";
import { Reveal } from "@/components/motion/reveal";

/** The founder's note: luxury clients buy the person. */
export function LuxeFounder() {
  return (
    <section className="py-28 sm:py-36" aria-label="A note from the founder">
      <div className="mx-auto grid max-w-[1440px] gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:px-14">
        <Reveal className="lg:col-span-3">
          <p className="label text-muted-foreground">From the founder</p>
        </Reveal>
        <Reveal delay={0.08} className="lg:col-span-8">
          <blockquote>
            <p className="font-heading text-[clamp(2rem,4vw,3.75rem)] italic leading-[1.1] tracking-[-0.02em] text-foreground">
              &ldquo;The best brands are chosen before they are visited. My job is
              to make what people see online as considered as what they find when
              they arrive.&rdquo;
            </p>
            <footer className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-border pt-6">
              <span className="font-heading text-xl text-foreground">Jemimah Warren</span>
              <span className="label text-muted-foreground">Founder, Yonah Studios</span>
              <Link
                href="/about"
                className="label ml-auto border-b border-foreground/30 pb-1 text-foreground hover:border-accent hover:text-accent"
              >
                About the studio
              </Link>
            </footer>
          </blockquote>
        </Reveal>
      </div>
    </section>
  );
}
