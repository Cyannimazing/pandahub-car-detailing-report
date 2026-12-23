import { Poppins, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-poppins",
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-ibm-plex-mono",
  display: "swap",
});

export const metadata = {
  title: "Car Detailing Industry Report (2026): Market Size, US Stats & State Data | Panda Hub",
  description:
    "Explore the 2026 US & Global Car Detailing Industry Report: $45.9B global market forecast, 73,083 active US Google Business listings across 51 jurisdictions, NAICS 811192 labor totals, and open CC BY 4.0 CSV data.",
  openGraph: {
    title: "US & Global Car Detailing Industry Report (2026) | Panda Hub",
    description:
      "Open, citation-ready dataset tracking the $45.9B global car detailing market, 73,083 active US Google listings across 51 jurisdictions, and Panda Hub mobile benchmarks.",
    type: "article",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Dataset",
      name: "US & Global Car Detailing Industry Report (2026) Open Dataset",
      description:
        "Comprehensive 2026 benchmark covering $45.9B global car detailing market forecasts (Grand View Research & Mordor Intelligence), 73,083 active US Google Business Profile listings across 51 jurisdictions, NAICS 811192 labor totals, and Panda Hub mobile detailing benchmarks.",
      license: "https://creativecommons.org/licenses/by/4.0/",
      temporalCoverage: "2025/2033",
      creator: {
        "@type": "Organization",
        name: "Panda Hub Research Desk",
        url: "https://www.pandahub.com/",
      },
      isAbout: [
        "Car Detailing Industry Statistics",
        "US Car Detailing Market Size",
        "Mobile Car Detailing Growth",
      ],
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.pandahub.com/" },
        { "@type": "ListItem", position: 2, name: "Studies", item: "https://www.pandahub.com/studies" },
        { "@type": "ListItem", position: 3, name: "Car Detailing Industry Report (2026)" },
      ],
    },
    {
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "How large is the car detailing industry in 2026?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "The global car detailing services market is estimated at $45.9B in 2026 (Grand View Research; $45.21B per Mordor Intelligence) and is projected to reach $59.63B by 2031 and $70.8B by 2033 at a 5.69% to 6.4% CAGR. North America holds the largest global revenue share at 34.4%.",
          },
        },
        {
          "@type": "Question",
          name: "Which US states have the most car detailing businesses?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Texas leads the United States with 5,635 active Google Business Profile listings, followed by California (3,556 verified directory listings; 9,000+ broader estimates), Florida (2,733), Pennsylvania (2,600), and Washington (2,179).",
          },
        },
      ],
    },
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${poppins.variable} ${ibmPlexMono.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="font-sans text-panda-ink bg-white selection:bg-panda-blue100 selection:text-panda-blueInk">
        {children}
      </body>
    </html>
  );
}
