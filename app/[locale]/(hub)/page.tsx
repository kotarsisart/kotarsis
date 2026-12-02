"use client"

import Hero from "@/app/[locale]/(hub)/components/Hero/Hero";
import About from "@/app/[locale]/(hub)/components/About/About";
import Indie from "@/app/[locale]/(hub)/components/Indie/Indie";
import AppLayout from "@/app/[locale]/(hub)/components/AppLayout/AppLayout";

import SeoSchema from "@/utils/SeoSchema/SeoSchema";

import { useI18n } from "@/data/I18nProvider";

import '../../globals.css'

export default function HomePage() {
  const { t, locale } = useI18n();

  return (
    <>
      <SeoSchema
        title={t("meta.title")}
        description={t("meta.description")}
        url={`https://kotarsis.com/${locale}`}
      />

      <AppLayout>
        <Hero />
        <About />
        <Indie />
      </AppLayout>
    </>
  )
}
