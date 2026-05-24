import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-playfair", display: "swap" });

export const metadata: Metadata = {
  title: "Annai Eye Clinic | Best Eye Doctor & Hospital in Villianur, Puducherry",
  description: "Annai Eye Clinic offers world-class eye care facilities and advanced treatments in Villianur, Puducherry. Led by top eye specialist Dr. S. Suganthi Prabakar.",
  keywords: ["Annai Eye Clinic", "Annai Eye Clinic Villianur", "Best Eye Clinic in Villianur", "Eye Doctor in Villianur", "Eye Hospital in Villianur", "Eye Specialist in Puducherry", "Dr. S. Suganthi Prabakar", "Eye Care Villianur"],
  openGraph: {
    title: "Annai Eye Clinic | Best Eye Doctor in Villianur",
    description: "World-class eye care facilities and advanced treatments in Villianur & Puducherry.",
    url: "https://annaieyeclinic.in", // Replace with actual domain when deployed
    siteName: "Annai Eye Clinic",
    locale: "en_IN",
    type: "website",
  },
  alternates: {
    canonical: "https://annaieyeclinic.in", // Replace with actual domain when deployed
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
  "name": "Annai Eye Clinic",
  "url": "https://annaieyeclinic.in",
  "telephone": "+919787326844",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "No. 14, Perumal Kovil Street",
    "addressLocality": "Villianur",
    "addressRegion": "Puducherry",
    "postalCode": "605110",
    "addressCountry": "IN"
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": 11.9038,
    "longitude": 79.7562
  },
  "openingHoursSpecification": [
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      "opens": "10:00",
      "closes": "12:30"
    },
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      "opens": "18:00",
      "closes": "21:00"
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
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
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
