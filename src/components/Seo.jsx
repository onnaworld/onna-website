import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { SITE, pageFor } from "../seo";

// Screen-reader / crawler-only: present in the page, not drawn.
const VISUALLY_HIDDEN = {
  position: "absolute",
  width: 1,
  height: 1,
  padding: 0,
  margin: -1,
  overflow: "hidden",
  clip: "rect(0 0 0 0)",
  whiteSpace: "nowrap",
  border: 0,
};

function setMeta(selector, attr, value) {
  const el = document.head.querySelector(selector);
  if (el) el.setAttribute(attr, value);
}

// Keeps the tab title, description, canonical and share tags in step
// with the current page as visitors navigate, and gives every page one
// real <h1> (the visual design has none) for search engines and
// screen readers.
// Case-study pages (/work/:slug) aren't ready to go live — not in
// PAGES, not in the sitemap, and not linked from Work's strips yet —
// so also tell any crawler that does stumble onto one not to index it.
const isUnlistedCaseStudy = (pathname) => /^\/work\/[^/]+\/?$/.test(pathname);

function Seo() {
  const { pathname } = useLocation();
  const page = pageFor(pathname);
  const url = SITE + (pathname === "/" ? "/" : pathname.replace(/\/+$/, ""));

  useEffect(() => {
    document.title = page.title;
    setMeta('meta[name="description"]', "content", page.description);
    setMeta('link[rel="canonical"]', "href", url);
    setMeta('meta[property="og:url"]', "content", url);
    setMeta('meta[property="og:title"]', "content", page.title);
    setMeta('meta[property="og:description"]', "content", page.description);
    setMeta('meta[name="twitter:title"]', "content", page.title);
    setMeta('meta[name="twitter:description"]', "content", page.description);
    setMeta('meta[name="robots"]', "content", isUnlistedCaseStudy(pathname) ? "noindex, nofollow" : "index, follow");
  }, [page, url, pathname]);

  return <h1 style={VISUALLY_HIDDEN}>{page.h1}</h1>;
}

export default Seo;
