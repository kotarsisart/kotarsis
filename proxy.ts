import { NextRequest, NextResponse } from "next/server";
import { locales, type Locale } from "@/data/locales";

const projects = [
  "oraculux",
  "minimalism",
  "redheart",
  "redacted",
  "concentrator",
  "birthday",
  "censored",
  "opinion",
] as const;

const localeSet = new Set<string>(locales);

function isLocale(value: string): value is Locale {
  return localeSet.has(value);
}

function getPreferredLocale(request: NextRequest): Locale {
  const cookieLocale = request.cookies.get("lang")?.value;

  if (cookieLocale && isLocale(cookieLocale)) {
    return cookieLocale;
  }

  const browserLanguages = request.headers
    .get("accept-language")
    ?.split(",") ?? [];

  for (const language of browserLanguages) {
    const tag = language.split(";")[0].trim().toLowerCase();
    const code = tag.split("-")[0];

    const normalized =
      code === "no" ? "nb" :
      code === "fil" ? "tl" :
      code;

    if (isLocale(normalized)) {
      return normalized;
    }
  }

  return "en";
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (
    pathname.startsWith("/_next/") ||
    pathname.startsWith("/favicon") ||
    pathname === "/robots.txt" ||
    pathname === "/sitemap.xml" ||
    pathname.includes(".")
  ) {
    return NextResponse.next();
  }

  const segments = pathname.split("/").filter(Boolean);
  const firstSegment = segments[0];

  if (firstSegment && isLocale(firstSegment)) {
    return NextResponse.next();
  }

  const locale = getPreferredLocale(request);

  if (pathname === "/") {
    return NextResponse.redirect(
      new URL(`/${locale}`, request.url),
    );
  }

  if (
    segments.length === 1 &&
    projects.includes(
      firstSegment as (typeof projects)[number],
    )
  ) {
    return NextResponse.redirect(
      new URL(`/${locale}/${firstSegment}`, request.url),
    );
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/:path*"],
};
