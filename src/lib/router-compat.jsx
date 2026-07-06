"use client";

import NextLink from "next/link";
import { usePathname, useRouter, useSearchParams as useNextSearchParams } from "next/navigation";
import {
  createContext,
  forwardRef,
  useCallback,
  useContext,
  useMemo,
} from "react";

const RouterContext = createContext({ params: {} });

export function RouterCompatProvider({ params, children }) {
  return (
    <RouterContext.Provider value={{ params }}>
      {children}
    </RouterContext.Provider>
  );
}

export const Link = forwardRef(function Link(
  { to, replace, state: _state, ...props },
  ref
) {
  return <NextLink ref={ref} href={to || "/"} replace={replace} {...props} />;
});

export function useNavigate() {
  const router = useRouter();
  return useCallback(
    (to, options = {}) => {
      if (typeof to === "number") {
        if (to < 0) router.back();
        else router.forward();
        return;
      }
      (options.replace ? router.replace : router.push)(to);
    },
    [router]
  );
}

export function useLocation() {
  const pathname = usePathname();
  const searchParams = useNextSearchParams();
  const search = searchParams.toString();
  return useMemo(
    () => ({
      pathname,
      search: search ? `?${search}` : "",
      hash: typeof window === "undefined" ? "" : window.location.hash,
      state: null,
      key: pathname,
    }),
    [pathname, search]
  );
}

export function useParams() {
  return useContext(RouterContext).params;
}

export function useSearchParams() {
  const current = useNextSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const setSearchParams = useCallback(
    (next, options = {}) => {
      const value =
        typeof next === "function"
          ? next(new URLSearchParams(current.toString()))
          : next;
      const query = new URLSearchParams(value).toString();
      const url = query ? `${pathname}?${query}` : pathname;
      (options.replace ? router.replace : router.push)(url);
    },
    [current, pathname, router]
  );
  return [new URLSearchParams(current.toString()), setSearchParams];
}

export function Navigate({ to, replace = false }) {
  const navigate = useNavigate();
  if (typeof window !== "undefined") {
    queueMicrotask(() => navigate(to, { replace }));
  }
  return null;
}

export function Outlet() {
  return null;
}
