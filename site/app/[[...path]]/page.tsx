import { SlidesThiefApp } from "../SlidesThiefApp";
import { ReadingPage } from "../ReadingPage";
import { ReadingAnalyticsClient } from "../ReadingAnalyticsClient";
import { resolvePage, type RouteProps } from "./resolve";

export default async function Page(props: RouteProps) {
  const page = await resolvePage(props);
  if (page.kind === "home") return <SlidesThiefApp initialLocale={page.locale} />;
  return <><ReadingPage page={page} /><ReadingAnalyticsClient /></>;
}
