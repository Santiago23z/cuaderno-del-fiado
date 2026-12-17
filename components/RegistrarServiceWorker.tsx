"use client";

import { useEffect } from "react";

/**
 * Registers the hand-written service worker only in production, so local
 * development never serves stale cached files.
 */
export default function RegistrarServiceWorker() {
  useEffect(() => {
    if (process.env.NODE_ENV !== "production") return;
    if (typeof window === "undefined" || !("serviceWorker" in navigator)) return;

    navigator.serviceWorker.register("/sw.js").catch(() => {
      // If registration fails the app keeps working online, just without offline support.
    });
  }, []);

  return null;
}
