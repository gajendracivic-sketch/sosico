import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "SOSICO Sports Flooring",
    short_name: "SOSICO",
    description: "Sports flooring manufacturer — courts, tracks, indoor floors and EPDM. India & Dubai.",
    start_url: "/",
    display: "standalone",
    background_color: "#0b132b",
    theme_color: "#0b132b",
    icons: [{ src: "/icon.png", sizes: "512x512", type: "image/png" }],
  };
}
