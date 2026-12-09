import type { Metadata, Viewport } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Ivan's Collision Center | Framingham, MA Collision Repair and Auto Paint",
  description:
    "Collision repair and auto paint in Framingham, MA since 2017. Send photos from your phone for a fast estimate. We work directly with your insurance company. Call (508) 251-2302.",
  openGraph: {
    title: "Ivan's Collision Center | Framingham Collision Repair and Auto Paint",
    description:
      "Framingham collision repair and auto paint since 2017. Send photos from your phone for a fast estimate.",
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
    <html lang="en" className={`${jakarta.variable} ${inter.variable}`}>
      <body className="bg-obsidian text-steel font-sans antialiased overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
