import type { Metadata } from "next";
import { Inter, Playfair_Display, Montserrat, Cinzel, Syne } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-playfair", display: "swap" });
const montserrat = Montserrat({ subsets: ["latin"], variable: "--font-montserrat", display: "swap" });
const cinzel = Cinzel({ subsets: ["latin"], variable: "--font-cinzel", display: "swap" });
const syne = Syne({ subsets: ["latin"], variable: "--font-syne", display: "swap" });

export const metadata: Metadata = {
  title: "Arthur Eye Clinic | Best Eye Doctor & Hospital in Puducherry",
  description: "Arthur Eye Clinic offers world-class eye care facilities and advanced treatments in Puducherry. Led by top eye specialist Dr. Dinu Kumar Arthur.",
  keywords: ["Arthur Eye Clinic", "Arthur Eye Hospital", "Best Eye Clinic in Puducherry", "Eye Doctor in Puducherry", "Eye Hospital in Puducherry", "Eye Specialist in Puducherry", "Dr. Dinu Kumar Arthur", "Eye Care Puducherry"],
  openGraph: {
    title: "Arthur Eye Clinic | Best Eye Doctor in Puducherry",
    description: "World-class eye care facilities and advanced treatments in Puducherry.",
    url: "https://arthureyeclinic.com", // Replace with actual domain when deployed
    siteName: "Arthur Eye Clinic",
    locale: "en_IN",
    type: "website",
  },
  alternates: {
    canonical: "https://arthureyeclinic.com", // Replace with actual domain when deployed
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "MedicalClinic",
  "name": "Arthur Eye Clinic",
  "url": "https://arthureyeclinic.com",
  "telephone": "+919487931539",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Shop No. 39, Villianur Main Road, Near Indira Gandhi Statue, Ellaipillaichavadi, Natesan Nagar",
    "addressLocality": "Puducherry",
    "addressRegion": "Puducherry",
    "postalCode": "605005",
    "addressCountry": "IN"
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": 11.9304,
    "longitude": 79.8037
  },
  "openingHoursSpecification": [
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      "opens": "09:30",
      "closes": "12:30"
    },
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      "opens": "17:30",
      "closes": "19:30"
    }
  ],
  "medicalSpecialty": "Optometry"
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable} ${montserrat.variable} ${cinzel.variable} ${syne.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
