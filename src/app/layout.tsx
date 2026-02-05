import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import MetaPixel from "@/components/analytics/MetaPixel";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://talesofgrey.in"),
  title: {
    default: "Tales of Grey | Newborn & Baby Photography in Kochi",
    template: "%s | Tales of Grey",
  },
  description:
    "Professional newborn and baby photography studio in Kochi. Capturing the first chapter of your baby's story with gentle care and artistic vision. Book your session today.",
  keywords: [
    "newborn photography kochi",
    "baby photographer ernakulam",
    "newborn photoshoot kerala",
    "baby milestone photography",
    "cake smash photography kochi",
    "family portraits kochi",
    "maternity photography kerala",
    "tales of grey",
  ],
  authors: [{ name: "Tales of Grey", url: "https://talesofgrey.in" }],
  creator: "Tales of Grey",
  publisher: "Tales of Grey",

  openGraph: {
    title: "Tales of Grey | Newborn & Baby Photography",
    description:
      "Capturing the first chapter of your baby's story. Professional newborn photography in Kochi.",
    url: "https://talesofgrey.in",
    siteName: "Tales of Grey",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Tales of Grey - Newborn Photography",
      },
    ],
    locale: "en_IN",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "Tales of Grey | Newborn & Baby Photography",
    description: "Professional newborn photography in Kochi, Kerala.",
    images: ["/og-image.jpg"],
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },

  icons: {
    icon: "/favicon.ico",
    apple: "/apple-icon.png",
  },

  alternates: {
    canonical: "https://talesofgrey.in",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        {/* LocalBusiness Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "LocalBusiness",
              name: "Tales of Grey",
              description:
                "Professional newborn and baby photography studio in Kochi, Kerala.",
              url: "https://talesofgrey.in",
              telephone: "+91-98765-43210",
              email: "hello@talesofgrey.in",
              address: {
                "@type": "PostalAddress",
                addressLocality: "Kochi",
                addressRegion: "Kerala",
                addressCountry: "IN",
              },
              geo: {
                "@type": "GeoCoordinates",
                latitude: "9.9312",
                longitude: "76.2673",
              },
              image: "https://talesofgrey.in/og-image.jpg",
              priceRange: "₹₹",
              openingHours: "Mo-Su 09:00-18:00",
              sameAs: ["https://www.instagram.com/tales.of.grey/"],
            }),
          }}
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
        <MetaPixel />
      </body>
    </html>
  );
}
