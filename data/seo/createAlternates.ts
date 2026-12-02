const BASE_URL = "https://kotarsis.com";
const DEFAULT_LOCALE = "en";

export function createAlternates(
  locale: string,
  path: string,
  locales: readonly string[],
) {
  const languages = Object.fromEntries(
    locales.map((lang) => [
      lang,
      `${BASE_URL}/${lang}${path}`,
    ]),
  );

  return {
    canonical: `${BASE_URL}/${locale}${path}`,

    languages: {
      ...languages,
      "x-default": `${BASE_URL}/${DEFAULT_LOCALE}${path}`,
    },
  };
}
