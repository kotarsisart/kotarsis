import "@/styles/fonts";
import "@/app/globals.css";
import "@/utils/animations/animations.scss";

import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";

import { createFaviconSet } from "@/data/seo/createFaviconSet";

import {
  locales,
  isLocale,
  getLocaleDirection,
  getLocaleScript,
} from "@/data/locales";

export const viewport: Viewport = {
  themeColor: "#F6F4FF",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://kotarsis.com"),

  title: "kotarsis — where thoughts become transparent",

  description:
    "A place where thoughts become clear as glass. Step inside and let the light pass through you — this is where your catharsis begins.",

  keywords:
    "kotarsis, catharsis, project hub, digital worlds, philosophy, transparency, glass, enlightenment, creative path, atmosphere, personal universe",

  icons: createFaviconSet(),

  openGraph: {
    title: "kotarsis — where thoughts become transparent",

    description:
      "A place where thoughts become clear as glass. Step inside and let the light pass through you — this is where your catharsis begins.",

    url: "https://kotarsis.com",

    siteName: "kotarsis",

    images: [
      {
        url: "https://kotarsis.com/preview-2.jpg",
        width: 1200,
        height: 630,
        alt: "kotarsis preview image",
      },
    ],

    type: "website",
  },

  twitter: {
    card: "summary_large_image",

    title: "kotarsis — where thoughts become transparent",

    description:
      "A place where thoughts become clear as glass. Step inside and let the light pass through you — this is where your catharsis begins.",

    images: [
      "https://kotarsis.com/preview-2.jpg",
    ],
  },
};

export function generateStaticParams() {
  return locales.map((locale) => ({
    locale,
  }));
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!isLocale(locale)) {
    notFound();
  }

  return (
    <html
      lang={locale}
      dir={getLocaleDirection(locale)}
      data-script={getLocaleScript(locale)}
    >
      <body>{children}</body>
    </html>
  );
}
