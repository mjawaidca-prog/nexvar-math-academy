import type { MetadataRoute } from "next";

/**
 * Web app manifest (Stage 1 — installable web app). Served by Next at
 * /manifest.webmanifest and linked automatically. Colours match the site
 * theme tokens in globals.css (cream background, maple red).
 */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Nexvar Math Academy",
    short_name: "Math Academy",
    description:
      "Alberta-curriculum math for Grades 1–10: guided lessons, hint-first practice, quizzes and Maple, a math coach who gives hints — never answers.",
    start_url: "/",
    scope: "/",
    display: "standalone",
    orientation: "portrait-primary",
    background_color: "#FBF7F1",
    theme_color: "#C8392B",
    lang: "en-CA",
    categories: ["education"],
    // SVG icons on purpose: they are text files, so they live in the repo
    // and in every deployment. (PNG icons kept only on a build machine were
    // silently missing from production — the same trap as favicon.ico.)
    icons: [
      { src: "/icons/icon.svg", sizes: "any", type: "image/svg+xml", purpose: "any" },
      { src: "/icons/icon-maskable.svg", sizes: "any", type: "image/svg+xml", purpose: "maskable" },
    ],
  };
}
