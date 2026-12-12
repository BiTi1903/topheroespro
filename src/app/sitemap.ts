import type { MetadataRoute } from "next";

const BASE = "https://topheroespro.vercel.app";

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
    "/seasons/s1",
    "/seasons/s2",
    "/seasons/s3",
    "/seasons/s4",
    "/seasons/s5",
    "/vanmay",
    "/count/trangbianhhung",
    "/count/manhtrangbidocquyen",
    "/count/manhanhhung",
    "/count/petfood",
    "/count/pay",
  ];

  return routes.map((route) => ({
    url: `${BASE}${route}`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: route === "" ? 1 : route.startsWith("/tra-cuu") ? 0.9 : 0.7,
  }));
}
