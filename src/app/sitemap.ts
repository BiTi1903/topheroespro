import type { MetadataRoute } from "next";

import { KINGDOM_TABLES } from "@/data/site";
import { CHRONICLES } from "@/data/seasons";

const BASE = new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://topheroespro.vercel.app").origin;

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "",
    "/thuat-ngu",
    "/cong-cu/chieu-mo",
    "/cong-cu/trang-bi",
    ...KINGDOM_TABLES.map(item => item.href),
    "/cong-cu",
    "/anh-hung",
    "/doi-hinh",
    "/bang-xep-hang",
    "/bang-xep-hang?muc=doi-hinh",
    "/bang-xep-hang?muc=phao-dai",
    "/mao-hiem",
    "/skin-phao-dai",
    "/skin-anh-hung",
    "/mua-giai",
    "/dai-chien",
    "/dai-chien?phim=co-thu",
    ...CHRONICLES.map(s => s.href),
    ...CHRONICLES.flatMap(s => s.guideDocId ? [`/guides/${s.guideDocId}`] : []),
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
    priority: route === "" ? 1 : route.startsWith("/cong-cu") ? 0.9 : 0.7,
  }));
}
