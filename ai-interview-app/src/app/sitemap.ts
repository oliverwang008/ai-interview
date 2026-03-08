import { MetadataRoute } from "next";
import fs from "fs";
import path from "path";

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://aioffer.me";

  // Scan blog folder for article directories
  const blogDirectory = path.join(process.cwd(), "src/app/blog");
  const files = fs.readdirSync(blogDirectory);

  const blogUrls = files
    .filter((fileName) => {
      const fullPath = path.join(blogDirectory, fileName);
      return fs.statSync(fullPath).isDirectory();
    })
    .map((folderName) => ({
      url: `${baseUrl}/blog/${folderName}`,
      lastModified: new Date().toISOString(),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    }));

  // Static marketing / public pages only — no auth-required app pages
  const staticUrls: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: 1.0,
    },
    {
      url: `${baseUrl}/blog`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: 0.9,
    },
    {
      url: `${baseUrl}/pricing`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    },
    {
      url: `${baseUrl}/about-us`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.6,
    },
    {
      url: `${baseUrl}/privacy-policy`,
      lastModified: new Date(),
      changeFrequency: "yearly" as const,
      priority: 0.3,
    },
  ];

  return [...staticUrls, ...blogUrls];
}
