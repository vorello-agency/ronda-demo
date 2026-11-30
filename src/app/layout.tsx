import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { homeDescription, homeTitle, openGraphBase, site, themeColor } from "@/config/site";
import "./globals.css";

const display = localFont({ src: "./fonts/anton-latin.woff2", variable: "--font-display", weight: "400", display: "swap" });
const body = localFont({ src: "./fonts/dm-sans-latin.woff2", variable: "--font-body", weight: "100 900", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: homeTitle,
  description: homeDescription,
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
  openGraph: { ...openGraphBase, url: "/", title: homeTitle, description: homeDescription },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="es-UY" className={`${display.variable} ${body.variable}`}><body>{children}</body></html>;
}
