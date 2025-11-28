import { MetadataRoute } from "next";
import fs from "fs";
import path from "path";

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://aioffer.me";

  // 1. Scan blog folder
  const blogDirectory = path.join(process.cwd(), "src/app/blog");
  const files = fs.readdirSync(blogDirectory);

  const blogUrls = files
    .filter((fileName) => {
      // Filter out non-folder, non-article pages
      const fullPath = path.join(blogDirectory, fileName);
      return fs.statSync(fullPath).isDirectory();
    })
    .map((folderName) => ({
      url: `${baseUrl}/blog/${folderName}`,
      lastModified: new Date().toISOString(),
      changeFrequency: "daily" as const,
      priority: 0.7,
    }));

  // 2. Add static routes
  const staticUrls: MetadataRoute.Sitemap = [
    { url: `${baseUrl}`, lastModified: new Date(), changeFrequency: "daily", priority: 0.7 },
    { url: `${baseUrl}/about-us`, lastModified: new Date(), changeFrequency: "daily", priority: 0.7 },
    { url: `${baseUrl}/ai-resume`, lastModified: new Date(), changeFrequency: "daily", priority: 0.7 },
    { url: `${baseUrl}/ai-interview`, lastModified: new Date(), changeFrequency: "daily", priority: 0.7 },
    { url: `${baseUrl}/blog`, lastModified: new Date(), changeFrequency: "daily", priority: 0.7 },
    { url: `${baseUrl}/pricing`, lastModified: new Date(), changeFrequency: "daily", priority: 0.7 },
  ];

  return [...staticUrls, ...blogUrls];
}