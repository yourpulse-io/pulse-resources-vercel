import type { Metadata, Viewport } from "next";
import { Fraunces, IBM_Plex_Mono, IBM_Plex_Sans } from "next/font/google";
import "./globals.css";

const display = Fraunces({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-fraunces",
});

const sans = IBM_Plex_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-plex-sans",
  weight: ["400", "500", "600", "700"],
});

const mono = IBM_Plex_Mono({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-plex-mono",
  weight: ["400", "500", "600"],
  preload: false,
});

const SITE_URL = "https://pulse-resources-vercel.vercel.app";
const PULSEHUB_URL = "https://yourpulse.io";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Occupancy & Revenue Calculator for HMO & Co-Living",
  description:
    "Free occupancy, revenue, vacancy loss and utility split calculator for HMO, hostel, co-living and student accommodation operators. Powered by PulseHub.",
  keywords: [
    "HMO occupancy calculator",
    "student accommodation revenue calculator",
    "co-living revenue calculator",
    "hostel occupancy calculator",
    "rent arrears calculator",
    "vacancy loss calculator",
    "accommodation management software",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: SITE_URL,
    title:
      "Accommodation Occupancy & Revenue Calculator | Free HMO & Co-Living Tool",
    description:
      "Calculate your property's true occupancy, monthly rent potential, vacancy loss, and net operating profit in seconds. Built for room-based operators.",
    siteName: "Accommodation Ops Tools",
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Accommodation Occupancy & Revenue Calculator | Free HMO & Co-Living Tool",
    description:
      "Calculate your property's true occupancy, monthly rent potential, vacancy loss, and net operating profit in seconds.",
  },
  robots: {
    index: true,
    follow: true,
  },
  verification: {
    google: "WL8MBR4M3-1zPaHoJq8qCyQFQHS8ar5jGz-nUxcwxBo",
  },
};

export const viewport: Viewport = {
  themeColor: "#ffc107",
  colorScheme: "light",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "Accommodation Occupancy & Revenue Calculator",
    url: SITE_URL,
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    description:
      "Free instant occupancy, revenue, vacancy loss, and utility split calculator built for HMO, hostel, co-living, and student accommodation operators.",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
    publisher: {
      "@type": "Organization",
      name: "PulseHub",
      url: PULSEHUB_URL,
    },
  };

  return (
    <html
      lang="en"
      className={`${sans.variable} ${display.variable} ${mono.variable}`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
