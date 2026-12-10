import "./globals.css";
import type { Metadata, Viewport } from "next";
import {
  Barlow_Condensed,
  DM_Sans,
  Geist_Mono,
} from "next/font/google";
import { brand, colors, seo } from "@/lib/brand";
import SiteHeader from "./components/SiteHeader";
import SiteFooter from "./components/SiteFooter";

const barlowCondensed = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["300", "400", "600", "700", "800", "900"],
  variable: "--font-barlow-condensed",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  display: "swap",
});

const baseUrl =
  process.env.NEXT_PUBLIC_APP_URL ||
  process.env.NEXT_PUBLIC_SITE_URL ||
  brand.url;

export const viewport: Viewport = {
  themeColor: "#050505",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: {
    default: "Finish Media | Talent Management · Events · Promotions",
    template: "%s | Finish Media",
  },
  description: brand.description,
  keywords: seo.keywords,
  authors: [{ name: "Finish Media", url: baseUrl }],
  creator: "Finish Media",
  publisher: "Finish Media",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon-48x48.png", sizes: "48x48", type: "image/png" },
      { url: "/favicon.png", sizes: "192x192", type: "image/png" },
      { url: "/icon.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [{ url: "/apple-icon.png", sizes: "180x180", type: "image/png" }],
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: baseUrl,
    siteName: "Finish Media",
    title: "Finish Media | Talent Management · Events · Promotions",
    description: brand.description,
  },
  twitter: {
    card: "summary_large_image",
    title: "Finish Media | Talent Management · Events · Promotions",
    description: brand.description,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${barlowCondensed.variable} ${dmSans.variable} ${geistMono.variable} scroll-smooth overflow-x-clip`}
      suppressHydrationWarning
    >
      <body className="antialiased bg-[#050505] text-[#6B6B6B] font-sans min-h-screen flex flex-col justify-between overflow-x-clip">
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
