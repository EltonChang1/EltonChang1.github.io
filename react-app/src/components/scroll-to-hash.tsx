import { useLayoutEffect, useRef } from "react";
import { useLocation, useNavigationType } from "react-router-dom";

/** Scrolls to #anchor when the URL contains a hash (e.g. /#contact, /projects#marketpulse). */
export function ScrollToHash() {
  const { pathname, hash } = useLocation();
  const navigationType = useNavigationType();
  const previousPathname = useRef(pathname);

  useLayoutEffect(() => {
    const changedPage = previousPathname.current !== pathname;
    previousPathname.current = pathname;
    if (!hash) {
      if (navigationType === "PUSH" || (navigationType === "REPLACE" && changedPage)) {
        window.scrollTo({ top: 0, behavior: "instant" });
      }
      return;
    }
    const id = hash.replace("#", "");
    const el =
      document.getElementById(id) ??
      document.getElementById(`project-${id}`);
    if (el) {
      el.scrollIntoView({
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
          ? "instant"
          : "smooth",
        block: "start",
      });
    }
  }, [pathname, hash, navigationType]);

  return null;
}
