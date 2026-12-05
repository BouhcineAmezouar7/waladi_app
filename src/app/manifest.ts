import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Wladi",
    short_name: "Wladi",
    description: "School transport and parent-school information",
    start_url: "/fr",
    display: "standalone",
    background_color: "#FBF7F0",
    theme_color: "#FF7900",
    orientation: "portrait-primary",
    icons: [{ src: "/logo/logo-icon.svg", sizes: "any", type: "image/svg+xml", purpose: "any" }],
  };
}
