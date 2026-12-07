import type { Metadata } from "next";
import { Space_Grotesk, Inter, Geist_Mono } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/site/header";
import { SiteFooter } from "@/components/site/footer";
import { PromoBanner } from "@/components/site/promo-banner";
import { JsonLd } from "@/components/site/json-ld";
import { LenisProvider } from "@/components/site/lenis-provider";
import { Cursor } from "@/components/site/cursor";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-heading",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

const siteUrl = "https://www.yonahstudios.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Yonah Studios | Brand, Web & Social Media in Zimbabwe",
    template: "%s · Yonah Studios",
  },
  description:
    "Yonah Studios designs your brand and makes sure people see it — print, social, WhatsApp, Google and the web. Zimbabwe-based, working remotely across Zimbabwe and beyond. Book a free consultation today.",
  keywords: [
    "web design Zimbabwe",
    "website design Zimbabwe",
    "graphic design Zimbabwe",
    "branding Zimbabwe",
    "logo design Zimbabwe",
    "social media management Zimbabwe",
    "WhatsApp Business setup Zimbabwe",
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
    title: "Brand, Web & Social Media in Zimbabwe | Yonah Studios",
    description:
      "Design that gets noticed. Content that gets results. Yonah Studios creates brands, websites and social content for businesses across Zimbabwe.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Brand, Web & Social Media in Zimbabwe | Yonah Studios",
    description:
      "Design that gets noticed. Content that gets results. Yonah Studios creates brands, websites and social content for businesses across Zimbabwe.",
  },
};

export const viewport = {
  themeColor: "#1a1512",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${spaceGrotesk.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <Cursor />
        <JsonLd />
        <PromoBanner />
        <LenisProvider>
          <SiteHeader />
          <main className="flex-1">{children}</main>
          <SiteFooter />
        </LenisProvider>
      </body>
    </html>
  );
}
