"use client";

import { usePathname } from "next/navigation";

import {
  isLocale,
  DEFAULT_LOCALE,
} from "@/data/locales";

import NotFound from "@/app/[locale]/(hub)/components/NotFound/NotFound";

export default function LocalizedNotFound() {
  const pathname = usePathname();
  const localeFromUrl = pathname.split("/")[1];

  const locale = isLocale(localeFromUrl)
    ? localeFromUrl
    : DEFAULT_LOCALE;

  return <NotFound locale={locale} />;
}
