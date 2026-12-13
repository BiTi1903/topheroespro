import type { MetadataRoute } from "next";

import { SEASONS_DATA } from "@/data/seasons";

const BASE = new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://topheroespro.vercel.app").origin;

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "",
    "/tra-cuu",
    "/tra-cuu/trang-bi",
    "/tra-cuu/lau-dai",
    "/cong-cu",
    "/anh-hung",
    "/doi-hinh",
    "/mua-giai",
    ...SEASONS_DATA.map(s => s.href),
    ...SEASONS_DATA.flatMap(s => s.guideDocId ? [`/guides/${s.guideDocId}`] : []),
    "/vanmay",
    "/count/trangbianhhung",
    "/count/manhtrangbidocquyen",
    "/count/manhanhhung",
    "/count/petfood",
    "/count/pay",
  ];

  return routes.map((route) => ({
    url: `${BASE}${route}`,

    changeFrequency: "weekly",
    priority: route === "" ? 1 : route.startsWith("/tra-cuu") ? 0.9 : 0.7,
  }));
}
