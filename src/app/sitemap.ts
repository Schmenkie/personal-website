import type { MetadataRoute } from "next";
import { PROJECTS } from "@/lib/work";

const BASE = "https://spencercurnow.com";

// Every public page. /admin and the example site stay out (both noindex).
export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/work", "/about", "/resume", "/web"];
  const projects = PROJECTS.map((p) => `/work/${p.slug}`);
  return [...pages, ...projects].map((path) => ({
    url: `${BASE}${path}`,
    lastModified: new Date(),
  }));
}
