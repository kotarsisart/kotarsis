import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { isLocale } from "@/data/locales";

import NotFound from "@/app/[locale]/(hub)/components/NotFound/NotFound";

export const metadata: Metadata = {
  title: "404 — kotarsis",
  robots: {
    index: false,
    follow: true,
  },
};

export default async function NotFoundPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!isLocale(locale)) {
    notFound();
  }

  return <NotFound locale={locale} />;
}
