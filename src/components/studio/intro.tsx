import Link from "next/link";

/** Opening lines of the home page: what the studio does, then straight to the work. */
export function StudioIntro() {
  return (
    <section className="px-3 pb-12 pt-28 sm:px-5 sm:pb-16 sm:pt-36">
      <h1 className="max-w-[20ch] text-[clamp(2.4rem,6.2vw,6rem)] font-semibold leading-[0.97] tracking-[-0.045em] text-foreground">
        Yonah Studios designs brands, campaigns and social media that people remember.
      </h1>
      <div className="mt-10 grid gap-6 text-[1.0625rem] leading-relaxed sm:grid-cols-12">
        <p className="max-w-md text-muted-foreground sm:col-span-6 lg:col-span-4">
          An independent studio taking on a few brands at a time. Every
          identity, post and page is made in-house, start to finish.
        </p>
        <div className="flex gap-8 sm:col-span-6 sm:justify-end lg:col-span-8">
          <a href="#work" className="font-medium text-foreground underline underline-offset-4 hover:no-underline">
            See the work
          </a>
          <Link href="/contact" className="font-medium text-foreground underline underline-offset-4 hover:no-underline">
            Start a project
          </Link>
        </div>
      </div>
    </section>
  );
}
