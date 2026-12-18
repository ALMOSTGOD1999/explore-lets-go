import { useEffect } from "react";

const SITE_URL = "https://www.exploreletsgo.com";

function upsertMeta(attr: "name" | "property", key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

function upsertCanonical(href: string) {
  let el = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!el) {
    el = document.createElement("link");
    el.setAttribute("rel", "canonical");
    document.head.appendChild(el);
  }
  el.setAttribute("href", href);
}

interface SEOOptions {
  title: string;
  description: string;
  /** Path starting with "/", e.g. "/tours". Omit for dynamic/functional pages. */
  path?: string;
  noindex?: boolean;
}

/**
 * Sets per-page document title, meta description, robots and canonical.
 * Static index.html values are the fallback; this overrides them on route change.
 */
export function useSEO({ title, description, path, noindex = false }: SEOOptions) {
  useEffect(() => {
    document.title = title;
    upsertMeta("name", "description", description);
    upsertMeta("name", "robots", noindex ? "noindex, nofollow" : "index, follow");
    upsertMeta("property", "og:title", title);
    upsertMeta("property", "og:description", description);
    if (path) {
      upsertCanonical(`${SITE_URL}${path}`);
      upsertMeta("property", "og:url", `${SITE_URL}${path}`);
    }
  }, [title, description, path, noindex]);
}

export default useSEO;
