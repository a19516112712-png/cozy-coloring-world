"use client";

import { useEffect } from "react";

// Auto Ads can leave injected frames behind after a client-side transition.
// Once the script is present, document navigation isolates the next page's policy.
export default function AdNavigationGuard() {
  useEffect(() => {
    const hasAds = () => document.getElementById("tiny-animal-worlds-adsense") !== null;
    const navigate = (event: MouseEvent) => {
      if (!hasAds() || event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const anchor = (event.target as Element | null)?.closest<HTMLAnchorElement>("a[href]");
      if (!anchor || anchor.download || (anchor.target && anchor.target !== "_self")) return;
      const url = new URL(anchor.href, window.location.href);
      if (url.origin !== window.location.origin || (url.pathname === window.location.pathname && url.search === window.location.search)) return;
      event.preventDefault();
      event.stopImmediatePropagation();
      window.location.assign(url.href);
    };
    const restore = () => { if (hasAds()) window.location.reload(); };
    document.addEventListener("click", navigate, true);
    window.addEventListener("popstate", restore);
    return () => {
      document.removeEventListener("click", navigate, true);
      window.removeEventListener("popstate", restore);
    };
  }, []);
  return null;
}
