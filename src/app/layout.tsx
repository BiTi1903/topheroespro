import "./globals.css";
import "./portal.css";
import "./frames.css";
import { EffectsProvider } from "@/context/EffectsContext";
import Impact from "@/components/ui/Impact";
import type { Metadata, Viewport } from "next";
import { notoSerifHeading, beVietnamBody, cinzel } from "./fonts";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AnimationPauser from "@/components/ui/AnimationPauser";
import { SpeedInsights } from "@vercel/speed-insights/next";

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
    images: [{ url: "/images/art/rose-princess.jpg", width: 1200, height: 630, alt: "Công Chúa Tường Vi và pháo đài S1 trong Top Heroes" }],
  },
};

export const viewport: Viewport = {
  themeColor: "#070f20",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="vi"
      data-scroll-behavior="smooth"
      className={`${notoSerifHeading.variable} ${beVietnamBody.variable} ${cinzel.variable}`}
    >
      <body className="flex min-h-screen flex-col bg-obsidian text-parchment">
        <EffectsProvider>
          <LanguageProvider>
            <Impact />
            <AnimationPauser />

            <a href="#content" className="sr-only focus:not-sr-only focus:fixed focus:z-[400] focus:bg-night focus:p-3">Đến nội dung</a>
            <Navbar />
            <main id="content" tabIndex={-1} className="flex-1">{children}</main>
            <Footer />
          </LanguageProvider>
        </EffectsProvider>
        {/* Real-user Core Web Vitals (LCP, INP, CLS), shown in Vercel → Speed Insights. */}
        <SpeedInsights />
      </body>
    </html>
  );
}
