export type MainGroup = "Slavic" | "European" | "Asian";

export type SubGroup =
  | "East"
  | "West"
  | "South"
  | "Germanic"
  | "Romance"
  | "Middle East";

export type WritingScript =
  | "latin"
  | "cyrillic"
  | "japanese"
  | "hangul"
  | "han-simplified"
  | "han-traditional"
  | "devanagari"
  | "bengali"
  | "arabic";

interface LanguageConfig {
  name: string;
  flag: string;
  og: string;
  mainGroup: MainGroup;
  subGroup: SubGroup;
  script: WritingScript;
  dir?: "rtl",
}

export const languageConfig = {
  uk: {
    name: "Українська",
    flag: "ukrainian",
    og: "uk_UA",
    mainGroup: "Slavic",
    subGroup: "East",
    script: "cyrillic",
  },
  be: {
    name: "Беларуская",
    flag: "belorussian",
    og: "be_BY",
    mainGroup: "Slavic",
    subGroup: "East",
    script: "cyrillic",
  },
  ru: {
    name: "Русский",
    flag: "russian",
    og: "ru_RU",
    mainGroup: "Slavic",
    subGroup: "East",
    script: "cyrillic",
  },
  pl: {
    name: "Polski",
    flag: "polish",
    og: "pl_PL",
    mainGroup: "Slavic",
    subGroup: "West",
    script: "latin",
  },
  cs: {
    name: "Čeština",
    flag: "czech",
    og: "cs_CZ",
    mainGroup: "Slavic",
    subGroup: "West",
    script: "latin",
  },
  sk: {
    name: "Slovenčina",
    flag: "slovak",
    og: "sk_SK",
    mainGroup: "Slavic",
    subGroup: "West",
    script: "latin",
  },
  bg: {
    name: "Български",
    flag: "bulgarian",
    og: "bg_BG",
    mainGroup: "Slavic",
    subGroup: "South",
    script: "cyrillic",
  },
  sr: {
    name: "Srpski",
    flag: "serbian",
    og: "sr_RS",
    mainGroup: "Slavic",
    subGroup: "South",
    script: "latin",
  },
  hr: {
    name: "Hrvatski",
    flag: "croatian",
    og: "hr_HR",
    mainGroup: "Slavic",
    subGroup: "South",
    script: "latin",
  },
  sl: {
    name: "Slovenščina",
    flag: "slovenian",
    og: "sl_SI",
    mainGroup: "Slavic",
    subGroup: "South",
    script: "latin",
  },
  mk: {
    name: "Македонски",
    flag: "macedonian",
    og: "mk_MK",
    mainGroup: "Slavic",
    subGroup: "South",
    script: "cyrillic",
  },

  en: {
    name: "English",
    flag: "english",
    og: "en_US",
    mainGroup: "European",
    subGroup: "Germanic",
    script: "latin",
  },
  de: {
    name: "Deutsch",
    flag: "german",
    og: "de_DE",
    mainGroup: "European",
    subGroup: "Germanic",
    script: "latin",
  },
  nl: {
    name: "Nederlands",
    flag: "dutch",
    og: "nl_NL",
    mainGroup: "European",
    subGroup: "Germanic",
    script: "latin",
  },
  sv: {
    name: "Svenska",
    flag: "swedish",
    og: "sv_SE",
    mainGroup: "European",
    subGroup: "Germanic",
    script: "latin",
  },
  nb: {
    name: "Norsk",
    flag: "norwegian",
    og: "nb_NO",
    mainGroup: "European",
    subGroup: "Germanic",
    script: "latin",
  },

  fr: {
    name: "Français",
    flag: "french",
    og: "fr_FR",
    mainGroup: "European",
    subGroup: "Romance",
    script: "latin",
  },
  es: {
    name: "Español",
    flag: "spanish",
    og: "es_ES",
    mainGroup: "European",
    subGroup: "Romance",
    script: "latin",
  },
  pt: {
    name: "Português",
    flag: "portuguese",
    og: "pt_BR",
    mainGroup: "European",
    subGroup: "Romance",
    script: "latin",
  },
  it: {
    name: "Italiano",
    flag: "italian",
    og: "it_IT",
    mainGroup: "European",
    subGroup: "Romance",
    script: "latin",
  },
  ro: {
    name: "Română",
    flag: "romanian",
    og: "ro_RO",
    mainGroup: "European",
    subGroup: "Romance",
    script: "latin",
  },

  zh: {
    name: "简体中文",
    flag: "chinese",
    og: "zh_CN",
    mainGroup: "Asian",
    subGroup: "East",
    script: "han-simplified",
  },

  "zh-TW": {
    name: "繁體中文",
    flag: "taiwanese",
    og: "zh_TW",
    mainGroup: "Asian",
    subGroup: "East",
    script: "han-traditional",
  },
  ja: {
    name: "日本語",
    flag: "japanese",
    og: "ja_JP",
    mainGroup: "Asian",
    subGroup: "East",
    script: "japanese",
  },
  ko: {
    name: "한국어",
    flag: "korean",
    og: "ko_KR",
    mainGroup: "Asian",
    subGroup: "East",
    script: "hangul",
  },

  hi: {
    name: "हिन्दी",
    flag: "hindi",
    og: "hi_IN",
    mainGroup: "Asian",
    subGroup: "South",
    script: "devanagari",
  },
  bn: {
    name: "বাংলা",
    flag: "bengali",
    og: "bn_BD",
    mainGroup: "Asian",
    subGroup: "South",
    script: "bengali",
  },
  vi: {
    name: "Tiếng Việt",
    flag: "vietnamese",
    og: "vi_VN",
    mainGroup: "Asian",
    subGroup: "South",
    script: "latin",
  },
  tl: {
    name: "Filipino",
    flag: "filipino",
    og: "fil_PH",
    mainGroup: "Asian",
    subGroup: "South",
    script: "latin",
  },
  
  ar: {
    name: "العربية",
    flag: "arabic",
    og: "ar_SA",
    mainGroup: "Asian",
    subGroup: "Middle East",
    dir: "rtl",
    script: "arabic",
  },
  fa: {
    name: "فارسی",
    flag: "persian",
    og: "fa_IR",
    mainGroup: "Asian",
    subGroup: "Middle East",
    dir: "rtl",
    script: "arabic",
  },
} as const satisfies Record<string, LanguageConfig>;

export type Locale = keyof typeof languageConfig;

export const locales = Object.keys(
  languageConfig,
) as Locale[];

export const DEFAULT_LOCALE: Locale = "en";

export function isLocale(
  value: string,
): value is Locale {
  return Object.hasOwn(languageConfig, value);
}

export function getLocaleDirection(
  locale: string,
): "ltr" | "rtl" {
  if (!isLocale(locale)) {
    return "ltr";
  }

  const config: LanguageConfig =
    languageConfig[locale];

  return config.dir ?? "ltr";
}

export function getLocaleScript(
  locale: string,
): WritingScript {
  if (!isLocale(locale)) {
    return "latin";
  }

  return languageConfig[locale].script;
}
