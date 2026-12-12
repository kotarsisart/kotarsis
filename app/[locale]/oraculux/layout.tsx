import { messages } from "./data/messages";
import { languageConfig } from "@/data/locales";
import { createAlternates } from "@/data/seo/createAlternates";
import { createFaviconSet } from "@/data/seo/createFaviconSet";
import { createOGImage } from "@/data/seo/createOGImage";

import ProjectLayout from "@/components/layouts/ProjectLayout";

import type { Metadata, Viewport } from "next";
import { projectLocale } from "@/data/projectLocale";

export const viewport: Viewport = {
  themeColor: "#C6F3FF",
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: requestedLocale } = await params;

  const locale = projectLocale(
    requestedLocale,
    messages,
    "oraculux",
  );

  const meta = messages[locale].meta;

  const ogLocale = languageConfig[locale].og;

  const ogImage = createOGImage(
    "concentrator",
    locale,
    meta.imgAlt,
  );

  return {
    manifest: "/projects/oraculux/webmanifest",

    title: meta.title,

    description: meta.description,

    keywords: meta.keywords,

    icons: createFaviconSet(
      "oraculux"
    ),

    openGraph: {
      title: meta.title,
      description: meta.description,

      url: `https://kotarsis.com/${locale}/oraculux`,

      siteName: meta.siteName,

      images: [ogImage],

      locale: ogLocale,
      type: "website",
    },

    twitter: {
      card: "summary_large_image",

      title: meta.title,

      description: meta.description,

      images: [ogImage],
    },

    alternates: createAlternates(
      locale,
      "/oraculux",
      Object.keys(messages),
    ),
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale: requestedLocale } = await params;

  const locale = projectLocale(
    requestedLocale,
    messages,
    "oraculux",
  );

  return (
    <ProjectLayout
      locale={locale}
      messages={messages}
      withScrollReveal
    >
      {children}
    </ProjectLayout>
  );
}
