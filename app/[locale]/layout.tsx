import {
  getLocaleDirection,
  getLocaleScript,
} from "@/data/locales";

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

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
