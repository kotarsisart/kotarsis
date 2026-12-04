import { getLocaleDirection } from "@/data/locales";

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
    >
      <body>{children}</body>
    </html>
  );
}
