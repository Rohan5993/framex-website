import { useEffect } from "react";

function upsertMeta(attr, key, content) {
  if (!content) return;
  let el = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

function upsertLink(rel, href) {
  if (!href) return;
  let el = document.head.querySelector(`link[rel="${rel}"]`);
  if (!el) {
    el = document.createElement("link");
    el.setAttribute("rel", rel);
    document.head.appendChild(el);
  }
  el.setAttribute("href", href);
}

function upsertJsonLd(id, data) {
  let el = document.getElementById(id);
  if (!el) {
    el = document.createElement("script");
    el.type = "application/ld+json";
    el.id = id;
    document.head.appendChild(el);
  }
  el.textContent = JSON.stringify(data);
}

export function usePageMeta({
  title,
  description,
  canonical,
  ogType = "website",
  jsonLd = [],
}) {
  useEffect(() => {
    const prevTitle = document.title;
    if (title) document.title = title;

    upsertMeta("name", "description", description);
    upsertMeta("property", "og:type", ogType);
    upsertMeta("property", "og:site_name", "FrameX");
    upsertMeta("property", "og:title", title);
    upsertMeta("property", "og:description", description);
    upsertMeta("property", "og:url", canonical);
    upsertMeta("property", "og:image", "https://theframex.com/favicon.svg");
    upsertMeta("name", "twitter:card", "summary_large_image");
    upsertMeta("name", "twitter:title", title);
    upsertMeta("name", "twitter:description", description);
    upsertMeta("name", "twitter:image", "https://theframex.com/favicon.svg");
    upsertLink("canonical", canonical);

    const ids = jsonLd.map((item, i) => {
      const id = `fx-route-jsonld-${i}`;
      upsertJsonLd(id, item);
      return id;
    });

    return () => {
      document.title = prevTitle;
      ids.forEach((id) => document.getElementById(id)?.remove());
    };
  }, [title, description, canonical, ogType, jsonLd]);
}
