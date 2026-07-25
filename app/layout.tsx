import type { Metadata } from "next";
import { Cinzel, Manrope, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import SmoothScrollProvider from "@/components/SmoothScrollProvider";
import CustomCursor from "@/components/CustomCursor";
import LoadingScreen from "@/components/LoadingScreen";

const cinzel = Cinzel({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-cinzel",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-manrope",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains",
  display: "swap",
});

const siteUrl = "https://kcaleb-archive.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Kcaleb | The Ninth Archivist — Official Archive",
    template: "%s | Kcaleb Archive",
  },
  description:
    "The world forgot his name. He remembers everyone else's. Explore the official archive of Kcaleb, the last Archivist of the nine erased cities.",
  keywords: [
    "Kcaleb",
    "the ninth archivist",
    "fictional universe",
    "the archive",
    "the null king",
    "memory fragments",
  ],
  authors: [{ name: "The Archive" }],
  openGraph: {
    title: "Kcaleb | The Ninth Archivist",
    description:
      "The world forgot his name. He remembers everyone else's. Explore the official archive of Kcaleb.",
    url: siteUrl,
    siteName: "Kcaleb Archive",
    images: [
      {
        url: "/images/kcaleb-hero.jpg",
        width: 1408,
        height: 768,
        alt: "Kcaleb, the Ninth Archivist, in the rain-lit city",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Kcaleb | The Ninth Archivist",
    description:
      "The world forgot his name. He remembers everyone else's.",
    images: ["/images/kcaleb-hero.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: siteUrl,
  },
 verification: {
    google: "aLF4dBmpEIyd1wDorPqzdnKaz2Mpny_BeAS7vP1wi20",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Kcaleb",
    alternateName: "The Ninth Archivist",
    description:
      "Kcaleb is the last archivist of the nine cities erased in the Rewrite, a fictional character and the central figure of the Kcaleb Archive.",
    url: siteUrl,
    image: `${siteUrl}/images/kcaleb-hero.jpg`,
    ...({ fictional: true } as Record<string, unknown>),
  };

  return (
    <html lang="en" className={`${cinzel.variable} ${manrope.variable} ${jetbrains.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="bg-void font-body text-bone antialiased">
        <LoadingScreen />
        <CustomCursor />
        <SmoothScrollProvider>
          <Nav />
          <main>{children}</main>
          <Footer />
        </SmoothScrollProvider>
      </body>
    </html>
  );
}