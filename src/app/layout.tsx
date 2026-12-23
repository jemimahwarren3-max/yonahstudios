import type { Metadata } from "next";
import { Schibsted_Grotesk } from "next/font/google";
import "./globals.css";
import "./luxe.css";
import "./studio.css";
import { SiteHeader } from "@/components/site/header";
import { SiteFooter } from "@/components/site/footer";
import { PromoBanner } from "@/components/site/promo-banner";
import { JsonLd } from "@/components/site/json-ld";
import { LenisProvider } from "@/components/site/lenis-provider";
import { ThemeProvider } from "@/components/site/theme-provider";

const studioSans = Schibsted_Grotesk({
  subsets: ["latin"],
  variable: "--font-studio",
  display: "swap",
});

const siteUrl = "https://www.yonahstudios.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Yonah Studios | Social Media Direction and Brand Design for Premium Brands",
    template: "%s · Yonah Studios",
  },
  description:
    "Yonah Studios is an independent, founder-led studio that art-directs and runs social media for a small number of premium brands, with brand identity and websites to match.",
  keywords: [
    "web design Zimbabwe",
    "website design Zimbabwe",
    "graphic design Zimbabwe",
    "branding Zimbabwe",
    "logo design Zimbabwe",
    "social media management Zimbabwe",
    "luxury social media management",
    "Google Business Profile Zimbabwe",
    "content creation Zimbabwe",
    "creative agency Zimbabwe",
    "Yonah Studios",
  ],
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
    },
  },
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName: "Yonah Studios",
    title: "Yonah Studios | Social Media Direction and Brand Design for Premium Brands",
    description:
      "An independent, founder-led studio that art-directs and runs social media for a small number of premium brands, with identities and websites to match.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Yonah Studios | Social Media Direction and Brand Design for Premium Brands",
    description:
      "An independent, founder-led studio that art-directs and runs social media for a small number of premium brands, with identities and websites to match.",
  },
};

export const viewport = {
  themeColor: "#F2F1EC",
};

const themeInitScript = `(function(){try{var s=localStorage.getItem('yonah-theme');var t=(s==='light'||s==='dark')?s:(window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light');document.documentElement.setAttribute('data-theme',t);}catch(e){}})();`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${studioSans.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <ThemeProvider>
          <JsonLd />
          <PromoBanner />
          <LenisProvider>
            <SiteHeader />
            <main className="flex-1">{children}</main>
            <SiteFooter />
          </LenisProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
