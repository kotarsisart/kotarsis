import type { MetadataRoute } from "next";

import { locales } from "@/data/locales";
import { indexableRoutes } from "@/data/routes";

const baseUrl = "https://kotarsis.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const today = new Date("2026-12-2");

  return locales.flatMap((locale) =>
    indexableRoutes.map((route) => {
      const languages = Object.fromEntries(
        locales.map((lang) => [
          lang,
          `${baseUrl}/${lang}${route}`,
        ]),
      );

      languages["x-default"] =
        `${baseUrl}/en${route}`;

      return {
        url: `${baseUrl}/${locale}${route}`,

        lastModified: today,

        changeFrequency: route ? "monthly" : "weekly",

        priority: route ? 0.8 : 1.0,

        alternates: {
          languages,
        },
      };
    }),
  );
}
