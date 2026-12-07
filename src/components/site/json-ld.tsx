import { site, nav } from "@/lib/site";
import { services } from "@/lib/data/services";
import { faqs } from "@/lib/data/faq";

/** Organization + WebSite + FAQPage structured data for rich search results. */
export function JsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfessionalService",
        "@id": `${site.url}/#organization`,
        name: site.name,
        url: site.url,
        logo: `${site.url}/icon.svg`,
        image: `${site.url}/icon.svg`,
        description: site.description,
        email: site.email,
        telephone: `+${site.phoneRaw}`,
        priceRange: "$5-$500",
        foundingDate: "2024",
        address: {
          "@type": "PostalAddress",
          addressLocality: "Zimbabwe",
          addressCountry: "ZW",
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: -19.45,
          longitude: 29.8167,
        },
        areaServed: [
          { "@type": "Country", name: "Zimbabwe" },
          { "@type": "Country", name: "South Africa" },
        ],
        contactPoint: {
          "@type": "ContactPoint",
          contactType: "customer service",
          telephone: `+${site.phoneRaw}`,
          email: site.email,
          areaServed: ["ZW", "ZA"],
          availableLanguage: ["English"],
        },
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Services",
          itemListElement: services.map((s) => ({
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: s.title,
              description: s.short,
              areaServed: [
                { "@type": "Country", name: "Zimbabwe" },
                { "@type": "Country", name: "South Africa" },
              ],
            },
          })),
        },
      },
      {
        "@type": "WebSite",
        "@id": `${site.url}/#website`,
        url: site.url,
        name: site.name,
        publisher: { "@id": `${site.url}/#organization` },
        potentialAction: {
          "@type": "SearchAction",
          target: {
            "@type": "EntryPoint",
            urlTemplate: `${site.url}/blog?q={search_term_string}`,
          },
          "query-input": "required name=search_term_string",
        },
      },
      {
        "@type": "SiteNavigationElement",
        "@id": `${site.url}/#nav`,
        name: site.name,
        hasPart: nav.map((item) => ({
          "@type": "SiteNavigationElement",
          name: item.label,
          url: `${site.url}${item.href}`,
        })),
      },
      {
        "@type": "FAQPage",
        "@id": `${site.url}/#faq`,
        mainEntity: faqs.map((f) => ({
          "@type": "Question",
          name: f.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: f.answer,
          },
        })),
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      // eslint-disable-next-line react/no-danger
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
