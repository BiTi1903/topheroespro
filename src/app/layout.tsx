import "./globals.css";
import type { Metadata, Viewport } from "next";
import { Mulish, Noto_Serif } from "next/font/google";
import { notoSerifHeading, beVietnamBody } from "./fonts";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { LanguageProvider } from "@/context/LanguageContext";
import { SITE } from "@/data/site";

const mulish = Mulish({
  subsets: ["vietnamese", "latin"],
  weight: ["600", "700", "800", "900"],
  variable: "--font-mulish",
  display: "swap",
});

const notoSerif = Noto_Serif({
  subsets: ["vietnamese", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-noto-serif",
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
  themeColor: "#faf6ee",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="vi"
      className={`${mulish.variable} ${notoSerif.variable} ${notoSerifHeading.variable} ${beVietnamBody.variable}`}
    >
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
