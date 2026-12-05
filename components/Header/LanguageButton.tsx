import { useI18n } from "@/data/I18nProvider";
import { languageConfig, type Locale } from "@/data/locales";

import LangGlobe from "@/icons/LangGlobe";

interface LanguageButtonProps {
  onClick: () => void;
}

export default function LanguageButton({
  onClick,
}: LanguageButtonProps) {
  const { locale } = useI18n();

  const language =
    locale in languageConfig
      ? languageConfig[locale as Locale]
      : null;

  return (
    <button
      type="button"
      className="header__langs"
      onClick={onClick}
    >
      <span className="header__langs-text">
        {language?.name ?? locale.toUpperCase()}
      </span>

      <LangGlobe className="header__langs-icon" />
    </button>
  );
}
