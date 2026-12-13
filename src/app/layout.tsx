import "./globals.css";
import type { Metadata, Viewport } from "next";
import { notoSerifHeading, beVietnamBody } from "./fonts";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AnimationPauser from "@/components/ui/AnimationPauser";

import { LanguageProvider } from "@/context/LanguageContext";
import { SITE } from "@/data/site";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://topheroespro.vercel.app"),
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

          <div aria-hidden className="scroll-progress" />
          <a href="#content" className="sr-only focus:not-sr-only focus:fixed focus:z-[100] focus:bg-white focus:p-3">Đến nội dung</a>
          <Navbar />
          <main id="content" className="flex-1">{children}</main>
          <Footer />
        </LanguageProvider>
      </body>
    </html>
  );
}
