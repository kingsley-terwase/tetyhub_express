import { useEffect } from "react";
import { useLocation } from "react-router-dom";

/**
 * Every navigation lands at the top of the new page — including clicks on
 * links that point at the page you're already on (e.g. footer links).
 * `#hash` links scroll to their element instead.
 */
export default function ScrollToTop() {
  const { pathname, search, hash, key } = useLocation();

  useEffect(() => {
    if (hash) {
      const el = document.getElementById(hash.slice(1));
      if (el) {
        el.scrollIntoView();
        return;
      }
    }
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [pathname, search, hash, key]);

  return null;
}
