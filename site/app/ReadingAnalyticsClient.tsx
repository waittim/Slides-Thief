"use client";

import { useEffect } from "react";
import { mountReadingAnalytics } from "./lib/readingAnalytics";

export function ReadingAnalyticsClient() {
  useEffect(mountReadingAnalytics, []);
  return null;
}
