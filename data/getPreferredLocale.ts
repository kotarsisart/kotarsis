import {
  isLocale,
  DEFAULT_LOCALE,
  type Locale,
} from "@/data/locales";

function normalizeLocale(value: string): Locale | undefined {
  const tag = value.trim().toLowerCase();
  const [language, ...subtags] = tag.split("-");

  if (language === "zh") {
    if (subtags.includes("hans")) {
      return "zh";
    }

    if (
      subtags.includes("hant") ||
      subtags.includes("tw") ||
      subtags.includes("hk") ||
      subtags.includes("mo")
    ) {
      return "zh-TW";
    }

    return "zh";
  }

  const normalized =
    language === "no" ? "nb" :
    language === "fil" ? "tl" :
    language;

  return isLocale(normalized)
    ? normalized
    : undefined;
}

export function getPreferredLocale(
  cookieLocale?: string,
  acceptLanguage?: string | null,
): Locale {
  if (cookieLocale && isLocale(cookieLocale)) {
    return cookieLocale;
  }

  const browserLanguages = (acceptLanguage ?? "")
    .split(",")
    .map((entry) => {
      const [tag, ...params] = entry.split(";");

      const quality = params
        .map((param) => param.trim())
        .find((param) => param.startsWith("q="));

      return {
        tag: tag.trim(),
        quality: quality
          ? Number(quality.slice(2))
          : 1,
      };
    })
    .filter(
      ({ tag, quality }) =>
        tag &&
        Number.isFinite(quality) &&
        quality > 0 &&
        quality <= 1,
    )
    .sort((a, b) => b.quality - a.quality);

  for (const { tag } of browserLanguages) {
    const locale = normalizeLocale(tag);

    if (locale) {
      return locale;
    }
  }

  return DEFAULT_LOCALE;
}
