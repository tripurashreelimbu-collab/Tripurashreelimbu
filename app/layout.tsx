import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-brand",
  subsets: ["latin"],
  display: "swap",
});

const siteUrl = "https://sara-ads.example.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Meta Ads Lead Generation Expert | Predictable Customer Acquisition",
  description:
    "Build a complete Facebook and Instagram lead generation system that brings qualified inquiries, stronger follow-up, and predictable growth.",
  openGraph: {
    title: "Stop Wasting Money on Ads That Don't Bring Customers",
    description:
      "A conversion-focused Meta Ads system for serious leads, better tracking, and predictable business growth.",
    url: siteUrl,
    siteName: "Meta Ads Growth Partner",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Meta Ads Lead Generation Expert",
    description:
      "Turn Facebook and Instagram into a consistent source of qualified buyers.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable} h-full scroll-smooth`}>
      <body className="min-h-full bg-white font-sans text-slate-950 antialiased">
        {children}
      </body>
    </html>
  );
}
