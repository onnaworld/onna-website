// Per-page search metadata, shared by the app (sets the tab title and
// description on navigation) and scripts/prerender.mjs (writes a real
// HTML file per page at build time so crawlers that don't run JavaScript
// still get the title, description and text).
//
// When the real domain is connected, change SITE and rebuild: every
// canonical, share link and the sitemap follow it.
export const SITE = "https://www.onnaproduction.com";

export const ORG_JSONLD = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "ONNA",
  alternateName: ["ONNA Production", "ONNA Film, TV & Radio Production Services L.L.C", "ONNA Production LLC"],
  url: SITE + "/",
  logo: SITE + "/apple-touch-icon.png",
  email: "hello@onnaproduction.com",
  description:
    "ONNA is a creative production company based in Dubai and New York, producing stills and motion campaigns, editorials and branded content for fashion, luxury and hospitality brands.",
  sameAs: ["https://www.instagram.com/onnaproduction/"],
  address: [
    { "@type": "PostalAddress", streetAddress: "Iris Bay 2205, Business Bay", addressLocality: "Dubai", addressCountry: "AE" },
    { "@type": "PostalAddress", addressLocality: "Brooklyn", addressRegion: "NY", addressCountry: "US" },
  ],
  areaServed: ["United Arab Emirates", "Saudi Arabia", "GCC", "United States", "United Kingdom", "Japan"],
  knowsAbout: ["Creative production", "Film production", "Photography production", "Fashion campaigns", "Luxury hospitality campaigns", "Editorial production"],
};

export const PAGES = {
  "/": {
    title: "ONNA | Creative Production Company, Dubai & New York",
    description:
      "ONNA is a creative production company based in Dubai and New York, producing stills & motion campaigns, editorials and branded content for fashion, luxury and hospitality brands.",
    h1: "ONNA | Creative production company in Dubai and New York",
  },
  "/work": {
    title: "Work | ONNA, Creative Production for Aman, One&Only, Nike & Vogue Arabia",
    description:
      "Selected production work by ONNA: campaigns and editorials for Aman, One&Only, Cipriani, Nike, Columbia, Oysho, Vogue Arabia, Bvlgari, JA Resorts and more.",
    h1: "Work | Selected campaigns and editorials produced by ONNA",
  },
  "/information": {
    title: "About ONNA | Production Services in Dubai & New York",
    description:
      "ONNA provides end-to-end campaign, editorial and cross-market production in Dubai, New York and worldwide: creative production, film & photography, casting, locations, permits and post.",
    h1: "About ONNA | Production services in Dubai and New York",
  },
  "/careers": {
    title: "Careers | Producer Roles in New York & Dubai | ONNA",
    description:
      "Join ONNA: freelance Producer roles in New York and Dubai, plus our roster for line producers, coordinators, art buyers, casting directors and crew.",
    h1: "Careers at ONNA",
  },
  "/privacy": {
    title: "Privacy Policy | ONNA",
    description: "How ONNA collects, uses and protects personal data for contributors, crew and collaborators.",
    h1: "Privacy Policy",
  },
};

export const pageFor = (path) => PAGES[path.replace(/\/+$/, "") || "/"] || PAGES["/"];
