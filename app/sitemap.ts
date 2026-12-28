import type { MetadataRoute } from "next";
import { TOOLS } from "@/lib/tools";
import { EXAM_PRESETS } from "@/lib/presets";
import { BLOG_POSTS } from "@/lib/blogs";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl =
    process.env.NEXT_PUBLIC_SITE_URL || "https://abhyastools.in";

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${baseUrl}/`, changeFrequency: "weekly", priority: 1 },
    { url: `${baseUrl}/exams/ojas`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${baseUrl}/exams/ojas/kit`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${baseUrl}/presets`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${baseUrl}/blog`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${baseUrl}/about`, changeFrequency: "monthly", priority: 0.5 },
    { url: `${baseUrl}/privacy`, changeFrequency: "monthly", priority: 0.5 },
    { url: `${baseUrl}/terms`, changeFrequency: "monthly", priority: 0.5 },
    { url: `${baseUrl}/contact`, changeFrequency: "monthly", priority: 0.5 },
  ];

  const toolRoutes: MetadataRoute.Sitemap = TOOLS.map((tool) => ({
    url: `${baseUrl}${tool.href}`,
    changeFrequency: "weekly",
    priority: 0.9,
  }));

  const presetRoutes: MetadataRoute.Sitemap = EXAM_PRESETS.map((preset) => ({
    url: `${baseUrl}/presets/${preset.slug}`,
    ...(preset.lastChecked ? { lastModified: new Date(preset.lastChecked) } : {}),
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  const blogRoutes: MetadataRoute.Sitemap = BLOG_POSTS.map((post) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    lastModified: new Date(post.updatedAt ?? post.publishedAt),
    changeFrequency: "monthly",
    priority: 0.85,
  }));

  return [...staticRoutes, ...toolRoutes, ...presetRoutes, ...blogRoutes];
}
