export type MainGroup = "Slavic" | "European" | "Asian";

export type SubGroup =
  | "East"
  | "West"
  | "South"
  | "Germanic"
  | "Romance"
  | "Middle East";

interface LanguageConfig {
  name: string;
  flag: string;
  og: string;
  mainGroup: MainGroup;
  subGroup: SubGroup;
  dir?: "rtl",
}

export const languageConfig = {
  uk: {
    name: "Українська",
    flag: "ukrainian",
    og: "uk_UA",
    mainGroup: "Slavic",
    subGroup: "East",
  },
  be: {
    name: "Беларуская",
    flag: "belorussian",
    og: "be_BY",
    mainGroup: "Slavic",
    subGroup: "East",
  },
  ru: {
    name: "Русский",
    flag: "russian",
    og: "ru_RU",
    mainGroup: "Slavic",
    subGroup: "East",
  },
  pl: {
    name: "Polski",
    flag: "polish",
    og: "pl_PL",
    mainGroup: "Slavic",
    subGroup: "West",
  },
  cs: {
    name: "Čeština",
    flag: "czech",
    og: "cs_CZ",
    mainGroup: "Slavic",
    subGroup: "West",
  },
  sk: {
    name: "Slovenčina",
    flag: "slovak",
    og: "sk_SK",
    mainGroup: "Slavic",
    subGroup: "West",
  },
  bg: {
    name: "Български",
    flag: "bulgarian",
    og: "bg_BG",
    mainGroup: "Slavic",
    subGroup: "South",
  },
  sr: {
    name: "Srpski",
    flag: "serbian",
    og: "sr_RS",
    mainGroup: "Slavic",
    subGroup: "South",
  },
  hr: {
    name: "Hrvatski",
    flag: "croatian",
    og: "hr_HR",
    mainGroup: "Slavic",
    subGroup: "South",
  },
  sl: {
    name: "Slovenščina",
    flag: "slovenian",
    og: "sl_SI",
    mainGroup: "Slavic",
    subGroup: "South",
  },
  mk: {
    name: "Македонски",
    flag: "macedonian",
    og: "mk_MK",
    mainGroup: "Slavic",
    subGroup: "South",
  },

  en: {
    name: "English",
    flag: "english",
    og: "en_US",
    mainGroup: "European",
    subGroup: "Germanic",
  },
  de: {
    name: "Deutsch",
    flag: "german",
    og: "de_DE",
    mainGroup: "European",
    subGroup: "Germanic",
  },
  nl: {
    name: "Nederlands",
    flag: "dutch",
    og: "nl_NL",
    mainGroup: "European",
    subGroup: "Germanic",
  },
  sv: {
    name: "Svenska",
    flag: "swedish",
    og: "sv_SE",
    mainGroup: "European",
    subGroup: "Germanic",
  },
  nb: {
    name: "Norsk",
    flag: "norwegian",
    og: "nb_NO",
    mainGroup: "European",
    subGroup: "Germanic",
  },

  fr: {
    name: "Français",
    flag: "french",
    og: "fr_FR",
    mainGroup: "European",
    subGroup: "Romance",
  },
  es: {
    name: "Español",
    flag: "spanish",
    og: "es_ES",
    mainGroup: "European",
    subGroup: "Romance",
  },
  pt: {
    name: "Português",
    flag: "portuguese",
    og: "pt_BR",
    mainGroup: "European",
    subGroup: "Romance",
  },
  it: {
    name: "Italiano",
    flag: "italian",
    og: "it_IT",
    mainGroup: "European",
    subGroup: "Romance",
  },
  ro: {
    name: "Română",
    flag: "romanian",
    og: "ro_RO",
    mainGroup: "European",
    subGroup: "Romance",
  },

  zh: {
    name: "中文",
    flag: "chinese",
    og: "zh_CN",
    mainGroup: "Asian",
    subGroup: "East",
  },
  ja: {
    name: "日本語",
    flag: "japanese",
    og: "ja_JP",
    mainGroup: "Asian",
    subGroup: "East",
  },
  ko: {
    name: "한국어",
    flag: "korean",
    og: "ko_KR",
    mainGroup: "Asian",
    subGroup: "East",
  },

  hi: {
    name: "हिन्दी",
    flag: "hindi",
    og: "hi_IN",
    mainGroup: "Asian",
    subGroup: "South",
  },
  bn: {
    name: "বাংলা",
    flag: "bengali",
    og: "bn_BD",
    mainGroup: "Asian",
    subGroup: "South",
  },
  vi: {
    name: "Tiếng Việt",
    flag: "vietnamese",
    og: "vi_VN",
    mainGroup: "Asian",
    subGroup: "South",
  },
  tl: {
    name: "Filipino",
    flag: "filipino",
    og: "fil_PH",
    mainGroup: "Asian",
    subGroup: "South",
  },

  ar: {
    name: "العربية",
    flag: "arabic",
    og: "ar_SA",
    mainGroup: "Asian",
    subGroup: "Middle East",
    dir: "rtl",
  },
  fa: {
    name: "فارسی",
    flag: "persian",
    og: "fa_IR",
    mainGroup: "Asian",
    subGroup: "Middle East",
    dir: "rtl",
  },
} as const satisfies Record<string, LanguageConfig>;

export type Locale = keyof typeof languageConfig;

export const locales = Object.keys(
  languageConfig,
) as Locale[];

export function getLocaleDirection(
  locale: string,
): "ltr" | "rtl" {
  if (!(locale in languageConfig)) {
    return "ltr";
  }

  const config = languageConfig[locale as Locale]

  return "dir" in config ? config.dir : "ltr";
}
