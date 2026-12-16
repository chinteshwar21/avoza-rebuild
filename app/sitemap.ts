import type { MetadataRoute } from "next";
import { AVOZA2_PROJECTS } from "../data/avoza2Projects";
import { CONTENT } from "../data/content";

// TODO: Set NEXT_PUBLIC_SITE_URL in production environment variables.
const BASE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"
).replace(/\/$/, "");

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = ["/", "/services", "/process", "/work", "/about", "/journal"].map(
    (route) => ({
      url: `${BASE_URL}${route === "/" ? "" : route}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: route === "/" ? 1 : 0.8,
    })
  );

  const projectRoutes = AVOZA2_PROJECTS.map((p) => ({
    url: `${BASE_URL}/work/${p.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const teamRoutes = CONTENT.team.members.map((m) => ({
    url: `${BASE_URL}/team/${m.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  const journalRoutes = CONTENT.journal.posts.map((p) => ({
    url: `${BASE_URL}/journal/${p.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  return [...staticRoutes, ...projectRoutes, ...teamRoutes, ...journalRoutes];
}
