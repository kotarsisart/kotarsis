import "@fontsource-variable/manrope";
import "@fontsource-variable/inter";
import "@fontsource-variable/cinzel";
import "@fontsource/playfair-display-sc";
import "@fontsource-variable/exo-2";
import "@fontsource-variable/jetbrains-mono";
import "@fontsource-variable/comfortaa";
import "@fontsource/great-vibes";
import "@fontsource/balsamiq-sans";
import "@fontsource-variable/roboto-slab";
import "@fontsource-variable/jost";
import "@fontsource/m-plus-rounded-1c/500.css";
import "@fontsource/m-plus-rounded-1c/700.css";
import "@fontsource/m-plus-rounded-1c/800.css";
import "@fontsource/gowun-dodum/400.css";
import "@fontsource/lxgw-wenkai/700.css";
import "@fontsource-variable/noto-sans-sc";
import "@fontsource-variable/noto-sans-tc";
import "@fontsource-variable/noto-sans-jp";
import "@fontsource-variable/noto-sans-kr";
import "@fontsource-variable/noto-serif-sc";

import "@fontsource/shippori-mincho/400.css";
import "@fontsource/shippori-mincho/500.css";
import "@fontsource/shippori-mincho/600.css";
import "@fontsource/shippori-mincho/700.css";
import "@fontsource/shippori-mincho/800.css";

import "@fontsource/gowun-batang/400.css";
import "@fontsource/gowun-batang/700.css";

import "@fontsource-variable/m-plus-1-code/wght.css";
import "@fontsource/nanum-gothic-coding/400.css";
import "@fontsource/nanum-gothic-coding/700.css";

import "@fontsource/lxgw-wenkai/500.css";

import "@fontsource/lxgw-wenkai-mono-tc/400.css";
import "@fontsource/lxgw-wenkai-mono-tc/700.css";

import "@fontsource/zen-maru-gothic/400.css";
import "@fontsource/zen-maru-gothic/700.css";
import "@fontsource/jua/400.css";
import "@fontsource-variable/chiron-goround-tc/wght.css";
import "@fontsource/zcool-kuaile/400.css";

import "@fontsource/zen-kaku-gothic-new/400.css";
import "@fontsource/zen-kaku-gothic-new/700.css";
import "@fontsource/do-hyeon/400.css";

import "@fontsource/chiron-hei-hk/400.css";
import "@fontsource/chiron-hei-hk/700.css";


import { createFaviconSet } from "@/data/seo/createFaviconSet";

import type { Metadata } from "next";
import { Viewport } from "next";

import "@/app/globals.css"
import "@/utils/animations/animations.scss";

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

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
