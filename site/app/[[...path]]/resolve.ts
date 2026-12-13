import { notFound } from "next/navigation";
import { headers } from "next/headers";
import { pageByPath } from "../catalog";
import { homePath } from "../paths";
import { detectAcceptLanguageLocale } from "../i18n";

export type RouteProps = { params: Promise<{ path?: string[] }> };

export async function resolvePage({ params }: RouteProps) {
  const { path } = await params;
  let key = path?.length ? path.join("/") + "/" : "";
  if (!key) {
    // Only the default entry negotiates language. Named pages are stable across requests.
    const requestHeaders = await headers();
    key = homePath(detectAcceptLanguageLocale(requestHeaders.get("accept-language")));
  }
  return pageByPath.get(key) ?? notFound();
}
