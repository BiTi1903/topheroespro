import "./globals.css";
import type { Metadata, Viewport } from "next";
import { notoSerifHeading, beVietnamBody } from "./fonts";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AnimationPauser from "@/components/ui/AnimationPauser";
import GameFx from "@/components/ui/GameFx";
import { LanguageProvider } from "@/context/LanguageContext";
import { SITE } from "@/data/site";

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
  themeColor: "#0c111d",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="vi"
      className={`${notoSerifHeading.variable} ${beVietnamBody.variable}`}
    >
      <body className="flex min-h-screen flex-col bg-obsidian text-parchment">
        <LanguageProvider>
          <AnimationPauser />
          <GameFx />
          <div aria-hidden className="scroll-progress" />
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </LanguageProvider>
      </body>
    </html>
  );
}
