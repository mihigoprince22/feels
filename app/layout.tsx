import type { Metadata } from "next";
import { Abril_Fatface, Figtree } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import StickyCtaBar from "@/components/StickyCtaBar";
import IntroOverlay from "@/components/IntroOverlay";
import { site } from "@/data/site";
import { images } from "@/data/images";

const abril = Abril_Fatface({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-abril",
  display: "swap",
});

const figtree = Figtree({
  subsets: ["latin"],
  variable: "--font-figtree",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Feels — Café & Restaurant in Kigali | Where every bite and sip feels like home",
    template: "%s | Feels — Café & Restaurant in Kigali",
  },
  description:
    "Feels is a specialty coffee shop and fusion restaurant on a green terrace in Rugando, Kigali. Hand-roasted coffee, breakfast to late dinner, laptop-friendly by day, candlelit by night.",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: site.url,
    siteName: "Feels",
    title: "Feels — Café & Restaurant in Kigali",
    description: site.tagline,
    images: [{ url: images.heroTableSpread.path, width: images.heroTableSpread.width, height: images.heroTableSpread.height, alt: images.heroTableSpread.alt }],
  },
  twitter: {
    card: "summary_large_image",
  },
};

// Restaurant schema. NOTE: address + hours are pending owner confirmation
// (see DECISIONS.md). Geo is Rugando-area approximate — replace with exact
// coordinates from the Google Maps place page (TODO_MAPS_LINK).
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Restaurant",
  name: "Feels",
  alternateName: site.legalName,
  slogan: site.tagline,
  url: site.url,
  telephone: "+250791938496",
  servesCuisine: ["Coffee", "Rwandan", "European", "American", "Fusion"],
  priceRange: "RWF 500 - 25,000",
  address: {
    "@type": "PostalAddress",
    streetAddress: `${site.address.street}, ${site.address.area}`,
    addressLocality: site.address.city,
    addressCountry: "RW",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: -1.9536,
    longitude: 30.0916,
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: site.hours.days,
      opens: site.hours.opens,
      closes: site.hours.closes,
    },
  ],
  hasMenu: `${site.url}/menu/`,
  hasMap: site.mapsLink,
  openingHours: "Mo-Su 07:30-23:00",
  sameAs: [site.instagram.url],
  image: `${site.url}${images.heroTableSpread.path}`,
  acceptsReservations: "True",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${abril.variable} ${figtree.variable}`} suppressHydrationWarning>
      <body>
        {/* Pre-hydration: hide the intro for visitors who already saw it this session */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{if(sessionStorage.getItem('feels-intro-seen'))document.documentElement.setAttribute('data-intro-seen','')}catch(e){}",
          }}
        />
        <IntroOverlay />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-chocolate focus:px-4 focus:py-2 focus:text-cream"
        >
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <StickyCtaBar />
      </body>
    </html>
  );
}
