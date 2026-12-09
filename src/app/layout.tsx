import "./globals.css";
import type { Metadata, Viewport } from "next";
import { Be_Vietnam_Pro, Playfair_Display } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { LanguageProvider } from "@/context/LanguageContext";
import { SITE } from "@/data/site";

const beVietnamPro = Be_Vietnam_Pro({
  subsets: ["vietnamese", "latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-be-vietnam-pro",
  display: "swap",
});

const playfairDisplay = Playfair_Display({
  subsets: ["vietnamese", "latin"],
  weight: ["600", "700", "800", "900"],
  variable: "--font-playfair-display",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: `${SITE.name} — Cẩm Nang & Bảng Nâng Cấp Top Heroes Việt Nam`,
    template: `%s · ${SITE.name}`,
  },
  description: SITE.taglineVi,
  openGraph: {
    title: `${SITE.name} — Cẩm Nang & Bảng Nâng Cấp Top Heroes Việt Nam`,
    description: SITE.taglineVi,
    type: "website",
    images: [{ url: "/images/art/hero-adventure.png", width: 1200, height: 675, alt: "Thế giới Top Heroes" }],
  },
};

export const viewport: Viewport = {
  themeColor: "#0b0a12",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi" className={`${beVietnamPro.variable} ${playfairDisplay.variable}`}>
      <body className="flex min-h-screen flex-col bg-obsidian text-parchment">
        <LanguageProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </LanguageProvider>
      </body>
    </html>
  );
}
