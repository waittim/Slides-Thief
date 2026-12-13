import { StrictMode } from "react";
import { hydrateRoot } from "react-dom/client";
import { SlidesThiefApp } from "./SlidesThiefApp";
import { homeLocales } from "./paths";
import "./globals.css";

const root = document.getElementById("root");
if (!root) throw new Error("Slides Thief mount point was not found.");

const locale = homeLocales.find((value) => value === document.documentElement.lang) ?? "en";
hydrateRoot(root, <StrictMode><SlidesThiefApp initialLocale={locale} /></StrictMode>);
