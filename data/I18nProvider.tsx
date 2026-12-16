"use client";

import {
  createContext,
  useContext,
  type ReactNode,
} from "react";

import type { Locale } from "./locales";

export type Messages = Partial<
  Record<Locale, Record<string, unknown>>
>;

interface I18nContextType {
  locale: Locale;
  t: <T = string>(path: string) => T;
}

const I18nContext = createContext<I18nContextType | null>(
  null,
);

interface I18nProviderProps {
  children: ReactNode;
  initialLocale: Locale;
  messages: Messages;
}

export function I18nProvider({
  children,
  initialLocale,
  messages,
}: I18nProviderProps) {
  function t<T = string>(path: string): T {
    const segments = path.split(".");

    let result: unknown = messages[initialLocale];

    for (const key of segments) {
      if (
        typeof result !== "object" ||
        result === null
      ) {
        result = undefined;
        break;
      }

      result = (
        result as Record<string, unknown>
      )[key];
    }

    if (result == null) {
      console.warn(
        `[i18n] Missing translation: ${path} (${initialLocale})`,
      );

      return path as T;
    }

    return result as T;
  }

  return (
    <I18nContext.Provider
      value={{
        locale: initialLocale,
        t,
      }}
    >
      {children}
    </I18nContext.Provider>
  );
}

export function useI18n() {
  const context = useContext(I18nContext);

  if (!context) {
    throw new Error(
      "useI18n must be used within I18nProvider",
    );
  }

  return context;
}
