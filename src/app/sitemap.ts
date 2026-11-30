import type { MetadataRoute } from "next";
import { getPublishedCourses, getPublishedThreats } from "@/lib/data/repository";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";
  const [courses, threats] = await Promise.all([
    getPublishedCourses(),
    getPublishedThreats(),
  ]);

  const staticRoutes = [
    "",
    "/academy",
    "/flashcards",
    "/threats",
    "/news",
    "/glossary",
    "/about",
    "/contact",
    "/privacy",
    "/terms",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
  }));

  const courseRoutes = courses.map((c) => ({
    url: `${baseUrl}/academy/${c.slug}`,
    lastModified: new Date(c.updatedAt),
  }));

  const threatRoutes = threats.map((t) => ({
    url: `${baseUrl}/threats/${t.slug}`,
    lastModified: new Date(t.dateReported),
  }));

  return [...staticRoutes, ...courseRoutes, ...threatRoutes];
}
