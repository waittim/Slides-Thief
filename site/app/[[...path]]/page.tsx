import { SlidesThiefApp } from "../SlidesThiefApp";
import { ReadingPage } from "../ReadingPage";
import { resolvePage, type RouteProps } from "./resolve";

export default async function Page(props: RouteProps) {
  const page = await resolvePage(props);
  return page.kind === "home" ? <SlidesThiefApp initialLocale={page.locale} /> : <ReadingPage page={page} />;
}
