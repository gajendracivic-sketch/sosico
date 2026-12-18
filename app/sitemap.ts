import type { MetadataRoute } from "next";
import { company } from "@/lib/company";
import { sports } from "@/lib/sports";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["", "/systems", "/products/acrylic-systems", "/products/polyurethane-systems", "/products/rubber-granules-rolls", "/engineering", "/about", "/visualiser", "/innovation", "/sports", "/sports-flooring-india", "/sports-flooring-dubai", ...sports.map((s) => `/sports/${s.slug}`)];
  const lastModified = new Date();
  return routes.map((r) => ({ url: `${company.website}${r}`, lastModified, changeFrequency: "monthly", priority: r === "" ? 1 : r.startsWith("/sports") ? 0.9 : 0.7 }));
}
