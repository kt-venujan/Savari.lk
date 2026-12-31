import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "சவாரி (Savari) — Sri Lanka Bull Racing",
    short_name: "சவாரி",
    description:
      "Northern Province & Sri Lanka traditional bullock cart racing live schedules, points table, and heritage.",
    start_url: "/",
    display: "standalone",
    background_color: "#f8f7f3",
    theme_color: "#0b4a1e",
    orientation: "portrait",
    icons: [
      {
        src: "/images/Favicon.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
    ],
  };
}
