import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://sam07.vercel.app/",
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
