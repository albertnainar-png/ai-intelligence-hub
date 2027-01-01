import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://ai-intelligence-hub.onrender.com";
  return [
    { url: baseUrl, lastModified: new Date(), changeFrequency: "hourly", priority: 1 }
  ];
}
