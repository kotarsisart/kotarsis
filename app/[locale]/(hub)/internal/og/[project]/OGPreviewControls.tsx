"use client";

import { useState } from "react";

import LanguageButton from "@/components/Header/LanguageButton";
import LanguagePage from "@/components/LangPage/LanguagePage";

import { useChangeLanguage } from "@/hooks/handleSelectLanguage";
import { messages } from "@/app/[locale]/(hub)/messages";

import "@/app/[locale]/(hub)/components/LangPage/_lang-page-theme.scss";

/**
 * OGPreviewControls
 *
 * Provides manual language switching for internal OG previews.
 * Excluded from generated Open Graph images.
 */
export default function OGPreviewControls() {
  const [isLangOpen, setLangOpen] = useState(false);

  const changeLanguage = useChangeLanguage();

  function handleSelectLanguage(lang: string) {
    changeLanguage(lang);
    setLangOpen(false);
  }

  return (
    <>
      <div className="og-preview-controls">
        <LanguageButton
          onClick={() => setLangOpen(true)}
        />
      </div>

      {isLangOpen && (
        <LanguagePage
          messages={messages}
          onClose={() => setLangOpen(false)}
          onSelect={handleSelectLanguage}
        />
      )}
    </>
  );
}
