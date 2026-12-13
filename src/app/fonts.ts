import localFont from "next/font/local";

export const notoSerifHeading = localFont({
  src: [
    {
      path: "./fonts/noto-serif-700-vi-latin.woff2",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-season-heading",
  display: "swap",
  fallback: ["Georgia", "Times New Roman", "serif"],
});

export const beVietnamBody = localFont({
  src: [
    {
      path: "./fonts/be-vietnam-pro-400-vi-latin.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "./fonts/be-vietnam-pro-500-vi-latin.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "./fonts/be-vietnam-pro-600-vi-latin.woff2",
      weight: "600",
      style: "normal",
    },
    {
      path: "./fonts/be-vietnam-pro-700-vi-latin.woff2",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-season-body",
  display: "swap",
  fallback: ["system-ui", "-apple-system", "Segoe UI", "Roboto", "sans-serif"],
});

export const cinzel = localFont({
  src: "./fonts/cinzel-brand.woff",
  weight: "700",
  display: "swap",
  variable: "--font-brand",
});
