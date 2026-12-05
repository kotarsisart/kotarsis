import { redirect } from "next/navigation";

export function projectLocale<T extends string>(
  locale: string,
  messages: Record<T, unknown>,
  project = "",
): T {
  if (Object.hasOwn(messages, locale)) {
    return locale as T;
  }

  redirect(`/en${project ? `/${project}` : ""}`);
}
