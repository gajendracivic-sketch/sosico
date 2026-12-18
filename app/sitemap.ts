import type { MetadataRoute } from "next";
import { company } from "@/lib/company";
import { sports } from "@/lib/sports";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["", "/systems", "/products/acrylic-systems", "/products/polyurethane-systems", "/products/rubber-granules-rolls", "/engineering", "/about", "/visualiser", "/innovation", "/sports", ...sports.map((s) => `/sports/${s.slug}`)];
  return routes.map((r) => ({ url: `${company.website}${r}`, changeFrequency: "monthly", priority: r === "" ? 1 : 0.8 }));
}
