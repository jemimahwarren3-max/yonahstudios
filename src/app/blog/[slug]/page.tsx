import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Container } from "@/components/site/container";
import { Reveal } from "@/components/motion/reveal";
import { FinalCTA } from "@/components/sections/final-cta";
import { blogPosts, getBlogPost, type BlogPost } from "@/lib/data/blog";
import { site, whatsappLink } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return blogPosts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.description,
    alternates: { canonical: `/blog/${slug}` },
    openGraph: {
      title: post.title,
      description: post.description,
      type: "article",
      publishedTime: post.publishedAt,
    },
  };
}

function ArticleJsonLd({ post }: { post: BlogPost }) {
  const data = {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": `${site.url}/blog/${post.slug}`,
    headline: post.title,
    description: post.description,
    datePublished: post.publishedAt,
    dateModified: post.publishedAt,
    url: `${site.url}/blog/${post.slug}`,
    publisher: {
      "@type": "Organization",
      "@id": `${site.url}/#organization`,
      name: site.name,
      url: site.url,
    },
    mainEntityOfPage: { "@type": "WebPage", "@id": `${site.url}/blog/${post.slug}` },
    articleSection: post.category,
    inLanguage: "en",
    breadcrumb: {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: site.url },
        { "@type": "ListItem", position: 2, name: "Blog", item: `${site.url}/blog` },
        { "@type": "ListItem", position: 3, name: post.title, item: `${site.url}/blog/${post.slug}` },
      ],
    },
  };
  return (
    <script
      type="application/ld+json"
      // eslint-disable-next-line react/no-danger
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) notFound();

  return (
    <>
      <ArticleJsonLd post={post} />
      <section className="pt-36 pb-6 sm:pt-44">
        <Container className="max-w-3xl">
          <Reveal>
            <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
              <Link href="/blog" className="hover:text-charcoal">
                ← Blog
              </Link>
              <span className="text-muted-foreground/40">·</span>
              <span>{post.category}</span>
              <span className="text-muted-foreground/40">·</span>
              <span>{post.readingTime}</span>
              <span className="text-muted-foreground/40">·</span>
              <span>{formatDate(post.publishedAt)}</span>
            </div>

            <h1 className="mt-6 text-4xl leading-[1.1] tracking-tight text-foreground sm:text-6xl">
              {post.title}
            </h1>

            <p className="mt-6 text-xl leading-relaxed text-muted-foreground">
              {post.intro}
            </p>
          </Reveal>
        </Container>
      </section>

      <section className="py-10 sm:py-14">
        <Container className="max-w-3xl">
          <div className="border-t border-border" />

          <div className="mt-10 space-y-10">
            {post.sections.map((section, i) => (
              <Reveal key={i} delay={i * 0.04}>
                <h2 className="font-heading text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                  {section.heading}
                </h2>

                {section.body && (
                  <div className="mt-4 space-y-4">
                    {Array.isArray(section.body) ? (
                      section.body.map((para, j) => (
                        <p key={j} className="leading-relaxed text-muted-foreground">
                          {para}
                        </p>
                      ))
                    ) : (
                      <p className="leading-relaxed text-muted-foreground">
                        {section.body}
                      </p>
                    )}
                  </div>
                )}

                {section.list && (
                  <ul className="mt-4 space-y-3">
                    {section.list.map((item, j) => (
                      <li key={j} className="flex items-start gap-3">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-terracotta" />
                        <span className="leading-relaxed text-muted-foreground">
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>
                )}
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.2}>
            <div className="mt-14 border border-border bg-muted/20 p-8">
              <p className="font-heading text-xl font-bold text-foreground">
                {post.cta}
              </p>
              <div className="mt-5">
                <a
                  href={whatsappLink(post.cta)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-charcoal px-6 py-3 text-sm font-semibold text-ivory transition-opacity hover:opacity-80"
                >
                  Message us on WhatsApp →
                </a>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>

      <FinalCTA />
    </>
  );
}
