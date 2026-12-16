"use client";

import { useRouter, usePathname } from "next/navigation";
import { isLocale } from "@/data/locales";

export function useChangeLanguage() {
  const router = useRouter();
  const pathname = usePathname();

  return (locale: string) => {
    if (!isLocale(locale)) {
      return;
    }

    document.cookie = [
      `lang=${locale}`,
      "Path=/",
      "Max-Age=31536000",
      "SameSite=Lax",
      ...(window.location.protocol === "https:"
        ? ["Secure"]
        : []),
    ].join("; ");

    const segments = pathname.split("/");
    segments[1] = locale;

    const url =
      segments.join("/") +
      window.location.search +
      window.location.hash;

    router.replace(url, {
      scroll: false,
    });
  };
}
