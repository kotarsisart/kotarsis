import { NextRequest, NextResponse } from "next/server";

import { isLocale } from "@/data/locales";
import { getPreferredLocale } from "@/data/getPreferredLocale";
import { projectRoutes, isKnownRoute } from "@/data/routes";

const projectSegments = new Set(
  projectRoutes.map((route) => route.slice(1)),
);

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const segments = pathname.split("/").filter(Boolean);
  const firstSegment = segments[0];

  if (firstSegment && isLocale(firstSegment)) {
    const localizedPath = segments.length > 1
      ? `/${segments.slice(1).join("/")}`
      : "";

    if (isKnownRoute(localizedPath)) {
      return NextResponse.next();
    }

    const url = request.nextUrl.clone();

    url.pathname = `/${firstSegment}/404`;

    return NextResponse.rewrite(url, {
      status: 404,
    });
  }

  const locale = getPreferredLocale(
    request.cookies.get("lang")?.value,
    request.headers.get("accept-language"),
  );

  const url = request.nextUrl.clone();

  if (
    pathname === "/" ||
    projectSegments.has(firstSegment)
  ) {
    url.pathname =
      pathname === "/"
        ? `/${locale}`
        : `/${locale}${pathname}`;

    const response = NextResponse.redirect(url);

    response.headers.set(
      "Cache-Control",
      "private, no-store",
    );

    return response;
  }

  url.pathname = `/${locale}/404`;

  const response = NextResponse.rewrite(url, {
    status: 404,
  });

  response.headers.set(
    "Cache-Control",
    "private, no-store",
  );

  return response;
}

export const config = {
  matcher: [
    "/((?!_next/|projects/|previews/|og/|favicon|robots\\.txt|sitemap\\.xml|.*\\.).*)",
  ],
};
