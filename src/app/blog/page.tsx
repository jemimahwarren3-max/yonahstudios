import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/site/container";
import { PageHeader } from "@/components/site/page-header";
import { Reveal } from "@/components/motion/reveal";
import { FinalCTA } from "@/components/sections/final-cta";
import { blogPosts } from "@/lib/data/blog";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Practical guides for Zimbabwe businesses: web design, social media, WhatsApp Business, Google Business Profile and more. Written by Yonah Studios.",
  alternates: { canonical: "/blog" },
};

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: site.url },
    { "@type": "ListItem", position: 2, name: "Blog", item: `${site.url}/blog` },
  ],
};

export default function BlogPage() {
  return (
    <>
      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <PageHeader
        eyebrow={`Blog · ${blogPosts.length} posts`}
        title="Practical guides for Zimbabwe businesses."
        intro="Straight answers to the questions we get asked most: how much things cost, how to set up your digital presence, and how to get found online."
      />

      <section className="py-12 sm:py-16">
        <Container>
          <div className="grid gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
            {blogPosts.map((post, i) => (
              <Reveal key={post.slug} delay={i * 0.06}>
                <Link
                  href={`/blog/${post.slug}`}
                  className="group flex h-full flex-col bg-background p-8 transition-colors hover:bg-muted/30"
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="eyebrow text-[10px] text-muted-foreground">
                      {post.category}
                    </span>
                    <span className="text-[11px] text-muted-foreground/60">
                      {post.readingTime}
                    </span>
                  </div>

                  <h2 className="mt-5 font-heading text-2xl font-bold leading-snug tracking-tight text-foreground transition-colors group-hover:text-accent sm:text-[1.4rem]">
                    {post.title}
                  </h2>

                  <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
                    {post.intro.length > 140
                      ? post.intro.slice(0, 137) + "…"
                      : post.intro}
                  </p>

                  <div className="mt-6 flex items-center justify-between border-t border-border pt-5">
                    <span className="text-[11px] text-muted-foreground/60">
                      {formatDate(post.publishedAt)}
                    </span>
                    <span className="text-sm font-medium text-foreground transition-transform duration-300 group-hover:translate-x-1">
                      Read →
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <FinalCTA
        heading="Have a question we haven't answered?"
        text="Message us on WhatsApp and we'll give you a straight answer — no sales pitch."
      />
    </>
  );
}
