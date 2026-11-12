import type { MetadataRoute } from "next";
import { CURRICULUM, learnHref } from "@/lib/curriculum";

/**
 * Public sitemap (SEO basics, 2026-11-12): indexable pages only —
 * the marketing/static pages, every grade page, all 123 printable
 * worksheet unit pages, and all 604 lesson learn pages, built from
 * the same CURRICULUM registry the lesson pages themselves use (so
 * the URL list can never drift from the real routes). Account-state
 * and interactive surfaces (dashboard, practice, quizzes, review,
 * certificates, teach, ai-tutor) are deliberately excluded.
 */

const BASE = "https://math.nexvarlab.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  const out: MetadataRoute.Sitemap = [];

  const add = (
    path: string,
    priority: number,
    changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"] = "monthly"
  ) => {
    out.push({ url: `${BASE}${path}`, lastModified, changeFrequency, priority });
  };

  // Home + static/index pages.
  add("/", 1.0);
  add("/curriculum", 0.9);
  add("/worksheets", 0.9);
  add("/videos", 0.8);
  add("/guided", 0.7);
  add("/placement", 0.7);
  add("/parent", 0.6);
  add("/privacy", 0.3, "yearly");
  add("/terms", 0.3, "yearly");

  // One page per grade.
  for (let g = 1; g <= 10; g++) add(`/grades/${g}`, 0.8);

  // Worksheet unit pages + lesson learn pages, from the registry
  // (includes legacy Grade 6 and the spliced-in u04 fractions unit).
  for (const grade of CURRICULUM) {
    for (const unit of grade.units) {
      add(`/worksheets/${unit.unitId}`, 0.7);
      for (const lesson of unit.lessons) {
        add(learnHref(unit.unitId, lesson.id), 0.6);
      }
    }
  }

  return out;
}
