import type { Metadata } from "next";
import { Geist, Geist_Mono, Playfair_Display } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-display",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://naksservices.com"),
  title: {
    default: "NAKS Property Services | Luxury Exterior Care in East Texas",
    template: "%s | NAKS Property Services",
  },
  description:
    "NAKS Property Services delivers holiday lighting, window cleaning, window tinting, privacy glass tinting, gutter services, pressure washing, and exterior cleaning for East Texas properties.",
  keywords: [
    "NAKS Property Services",
    "luxury holiday lighting East Texas",
    "window care Tyler TX",
    "window tinting East Texas",
    "privacy glass tinting Tyler TX",
    "gutter cleaning East Texas",
    "pressure washing East Texas",
    "commercial exterior property services",
    "estate holiday lights",
  ],
  applicationName: "NAKS Property Services",
  authors: [{ name: "NAKS Property Services" }],
  creator: "Ghost AI Solutions",
  publisher: "NAKS Property Services",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "NAKS Property Services",
    title: "NAKS Property Services | Elevating Exceptional Properties",
    description:
      "Holiday lighting, window cleaning, privacy glass tinting, pressure washing, gutter care, and exterior property services in East Texas.",
    url: "https://naksservices.com",
    images: [
      {
        url: "/naks/wooded-estate-lighting.jpg",
        width: 1792,
        height: 1024,
        alt: "NAKS holiday lighting on a wooded estate",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "NAKS Property Services | Luxury Exterior Care",
    description:
      "Holiday lighting, window cleaning, privacy glass tinting, pressure washing, gutter care, and exterior cleaning across East Texas.",
    images: ["/naks/wooded-estate-lighting.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${playfair.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
