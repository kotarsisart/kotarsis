import {
  I18nProvider,
  type Messages,
} from "@/data/I18nProvider";

import type { Locale } from "@/data/locales";

import ScrollRevealProvider from "@/utils/animations/ScrollRevealProvider";

interface ProjectLayoutProps {
  locale: Locale;
  messages: Messages;
  children: React.ReactNode;
  withScrollReveal?: boolean;
}

export default function ProjectLayout({
  locale,
  messages,
  children,
  withScrollReveal = false,
}: ProjectLayoutProps) {
  return (
    <I18nProvider
      initialLocale={locale}
      messages={messages}
    >
      {withScrollReveal && <ScrollRevealProvider />}
      {children}
    </I18nProvider>
  );
}
