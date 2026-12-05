import {
  languageConfig,
  type Locale,
  type MainGroup,
  type SubGroup,
} from "@/data/locales";

export interface LanguageItem {
  code: string;
  routeCode: Locale;
  name: string;
  flag: string;
  alt: string;
  mainGroup: MainGroup;
  subGroup: SubGroup;
}

// Display order.
const mainOrder: MainGroup[] = [
  "Slavic",
  "European",
  "Asian",
];

const subOrder: Record<MainGroup, SubGroup[]> = {
  Slavic: ["East", "West", "South"],
  European: ["Germanic", "Romance"],
  Asian: ["East", "South", "Middle East"],
};

const eastSlavicOrder: Locale[] = [
  "uk",
  "be",
  "ru",
];

// Build the public language list.
export const languages: LanguageItem[] = Object.entries(
  languageConfig,
).map(([routeCode, config]) => ({
  code: config.flag,
  routeCode: routeCode as Locale,
  name: config.name,
  flag: `/langs/${config.flag}.svg`,
  alt: `${config.name} flag`,
  mainGroup: config.mainGroup,
  subGroup: config.subGroup,
}));

// Sort languages for the selector.
languages.sort((a, b) => {
  const mainDiff =
    mainOrder.indexOf(a.mainGroup) -
    mainOrder.indexOf(b.mainGroup);

  if (mainDiff !== 0) return mainDiff;

  const subDiff =
    subOrder[a.mainGroup].indexOf(a.subGroup) -
    subOrder[b.mainGroup].indexOf(b.subGroup);

  if (subDiff !== 0) return subDiff;

  const indexA = eastSlavicOrder.indexOf(a.routeCode);
  const indexB = eastSlavicOrder.indexOf(b.routeCode);

  if (indexA !== -1 && indexB !== -1) {
    return indexA - indexB;
  }

  return a.name.localeCompare(b.name);
});
