import { useEffect, useState } from "react";

export type Route =
  | { name: "store" }
  | { name: "product"; id: number }
  | { name: "cart" };

export function readRoute(hash: string): Route {
  const path = hash.replace(/^#/, "");
  if (path === "/cart") return { name: "cart" };
  const match = /^\/product\/(\d+)$/.exec(path);
  if (match) return { name: "product", id: Number(match[1]) };
  return { name: "store" };
}

/** Hash routing keeps the store a static build with no router dependency. */
export function useRoute(): Route {
  const [route, setRoute] = useState<Route>(() => readRoute(window.location.hash));

  useEffect(() => {
    const onChange = () => setRoute(readRoute(window.location.hash));
    window.addEventListener("hashchange", onChange);
    return () => window.removeEventListener("hashchange", onChange);
  }, []);

  return route;
}

export function navigate(path: string): void {
  if (window.location.hash === `#${path}`) return;
  window.location.hash = path;
}
