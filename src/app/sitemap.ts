import type { MetadataRoute } from "next";
import { portfolioProjects } from "@/data/projects";

const routes = [
  "",
  "/about",
  "/services",
  "/projects",
  "/skills",
  "/process",
  "/contact",
  "/privacy",
  "/terms",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const base = (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, "");
  const projects = portfolioProjects.map(({ slug }) => `/projects/${slug}`);
  return [...routes, ...projects].map((route) => ({
    url: `${base}${route}`,
    changeFrequency: route.startsWith("/projects") ? "monthly" : "weekly",
    priority: route === "" ? 1 : route.startsWith("/projects") ? 0.85 : 0.7,
  }));
}
