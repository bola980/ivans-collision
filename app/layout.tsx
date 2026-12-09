import type { Metadata, Viewport } from "next";
import { Inter, Syne } from "next/font/google";
import "./globals.css";

const syne = Syne({
  subsets: ["latin"],
  weight: ["700", "800"],
  variable: "--font-syne",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Ivan's Collision Center — Framingham, MA | Collision & Paint Specialists",
  description:
    "Framingham's 4.9★ rated collision & paint specialists since 2017. Send photos from your phone for a fast estimate — we handle the insurance, you get factory-perfect results. Call (508) 251-2302.",
  openGraph: {
    title: "Ivan's Collision Center — Back to Factory Perfection",
    description:
      "Framingham's 4.9★ rated collision & paint specialists. Send photos from your phone and let us handle the rest.",
    type: "website",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${syne.variable} ${inter.variable}`}>
      <body className="bg-obsidian text-steel font-sans antialiased overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
