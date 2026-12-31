import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [
    "",
    "/projects/caritahub",
    "/projects/protected-digital-product-platform",
    "/projects/inspire-robotics-challenge-platform",
    "/projects/personal-finance-application",
    "/projects/congklak-kita",
  ];

  return pages.map((path, index) => ({
    url: `https://murtamadpratama.my.id${path}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: index === 0 ? 1 : 0.7,
  }));
}
