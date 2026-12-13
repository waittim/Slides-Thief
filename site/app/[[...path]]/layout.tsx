import { DocumentHead } from "../DocumentHead";
import { resolvePage, type RouteProps } from "./resolve";
import "../globals.css";

export default async function RootLayout({ children, params }: RouteProps & { children: React.ReactNode }) {
  const page = await resolvePage({ params });
  return (
    <html lang={page.locale} className={page.kind === "home" ? undefined : "reading"}>
      <head><DocumentHead page={page} /></head>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
