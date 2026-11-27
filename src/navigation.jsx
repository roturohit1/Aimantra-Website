"use client";

import NextLink from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { forwardRef, useCallback, useSyncExternalStore } from "react";

function subscribeLocation(onStoreChange) {
  window.addEventListener("hashchange", onStoreChange);
  window.addEventListener("popstate", onStoreChange);
  return () => {
    window.removeEventListener("hashchange", onStoreChange);
    window.removeEventListener("popstate", onStoreChange);
  };
}

function readHash() {
  return window.location.hash || "";
}

function readSearch() {
  return window.location.search || "";
}

export function useLocation() {
  const pathname = usePathname() || "/";
  const hash = useSyncExternalStore(subscribeLocation, readHash, () => "");
  const search = useSyncExternalStore(subscribeLocation, readSearch, () => "");
  return { pathname, hash, search, state: null, key: pathname };
}

export function useNavigate() {
  const router = useRouter();
  return useCallback(
    (to, options) => {
      if (typeof to === "number") {
        if (to < 0) router.back();
        else window.history.go(to);
        return;
      }
      const href =
        typeof to === "string"
          ? to
          : `${to?.pathname || "/"}${to?.search || ""}${to?.hash || ""}`;
      if (options?.replace) router.replace(href);
      else router.push(href);
    },
    [router]
  );
}

function destination(to, href) {
  if (href) return href;
  if (typeof to === "string") return to;
  if (to && typeof to === "object") {
    return `${to.pathname || "/"}${to.search || ""}${to.hash || ""}`;
  }
  return "/";
}

export const Link = forwardRef(function Link({ to, href, replace, scroll, ...rest }, ref) {
  const dest = destination(to, href);
  if (/^(https?:|mailto:|tel:)/i.test(dest)) {
    return <a ref={ref} href={dest} {...rest} />;
  }
  return <NextLink ref={ref} href={dest} replace={replace} scroll={scroll} {...rest} />;
});
